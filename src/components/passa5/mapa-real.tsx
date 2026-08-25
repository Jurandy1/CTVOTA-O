import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { cn } from "@/lib/utils";
import { AREA_VIEW, MAX_ZOOM_PRIVACIDADE } from "@/data/geo-saoluis";

export interface RegiaoMapa {
  id: string;
  nome: string;
  lat: number;
  lng: number;
  /** Total agregado de apoios na região. */
  apoios: number;
  /** Variação dos últimos 7 dias. */
  ritmo_7d: number;
  /** false quando a região tem menos apoios que o mínimo de privacidade. */
  visivel: boolean;
}

export interface CamadasMapa {
  apoios: boolean;
  crescimento: boolean;
  regioes: boolean;
}

/** Estilo raster Carto/OpenStreetMap — não exige chave de API. */
const STYLE = {
  version: 8 as const,
  sources: {
    carto: {
      type: "raster" as const,
      tiles: [
        "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 256,
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · © <a href="https://carto.com/attributions">CARTO</a>',
    },
  },
  layers: [{ id: "base", type: "raster" as const, source: "carto" }],
};

function toGeoJSON(regioes: RegiaoMapa[]) {
  return {
    type: "FeatureCollection" as const,
    features: regioes.map((r) => ({
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [r.lng, r.lat] },
      properties: {
        id: r.id,
        nome: r.nome,
        apoios: r.apoios,
        ritmo_7d: r.ritmo_7d,
        visivel: r.visivel ? 1 : 0,
      },
    })),
  };
}

function corApoios(n: number) {
  if (n >= 70) return "#12603a";
  if (n >= 30) return "#2f9e63";
  return "#7fc79a";
}

function tamanhoBolha(n: number, visivel: boolean) {
  if (!visivel) return 16;
  return Math.round(Math.min(56, Math.max(28, 14 + Math.sqrt(n) * 4.2)));
}

function criarMarcador(
  r: RegiaoMapa,
  camadas: CamadasMapa,
  onSelecionar?: (id: string) => void,
) {
  const wrap = document.createElement("div");
  wrap.style.cssText =
    "display:flex;flex-direction:column;align-items:center;pointer-events:auto;";

  if (camadas.apoios) {
    const bolha = document.createElement("button");
    bolha.type = "button";
    const size = tamanhoBolha(r.apoios, r.visivel);
    bolha.style.cssText = [
      `width:${size}px`,
      `height:${size}px`,
      "border-radius:9999px",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "font:600 12px/1 Geist,system-ui,sans-serif",
      "color:#fff",
      "cursor:pointer",
      "box-shadow:0 1px 4px rgba(0,0,0,0.25)",
      r.visivel
        ? `background:${corApoios(r.apoios)};border:2px solid #fff`
        : "background:#fff;border:1.5px solid #71717a;color:#71717a",
    ].join(";");
    bolha.textContent = r.visivel ? String(r.apoios) : "";
    bolha.setAttribute(
      "aria-label",
      r.visivel
        ? `${r.nome}: ${r.apoios} apoios`
        : `${r.nome}: poucos apoios para exibir o número`,
    );
    bolha.addEventListener("click", (e) => {
      e.stopPropagation();
      onSelecionar?.(r.id);
    });
    wrap.appendChild(bolha);
  }

  if (camadas.regioes) {
    const nome = document.createElement("span");
    nome.textContent = r.nome;
    nome.style.cssText =
      "margin-top:3px;padding:0 4px;font:500 11px/1.2 Geist,system-ui,sans-serif;color:#18181b;background:rgba(255,255,255,0.86);border-radius:4px;white-space:nowrap;pointer-events:none;";
    wrap.appendChild(nome);
  }

  return wrap;
}

export interface MapaCampanhaProps {
  regioes: RegiaoMapa[];
  areaSlug: string;
  camadas?: CamadasMapa;
  interativo?: boolean;
  controles?: boolean;
  className?: string;
  /** Chamado ao clicar numa região (apenas regiões com métrica visível). */
  onSelecionar?: (id: string) => void;
  /** Resumo em texto do mapa, obrigatório para leitores de tela. */
  descricao: string;
  /** Mude este número para reenquadrar o mapa na área da campanha. */
  recentrarKey?: number;
}

export function MapaCampanha({
  regioes,
  areaSlug,
  camadas = { apoios: true, crescimento: false, regioes: true },
  interativo = true,
  controles = true,
  className,
  onSelecionar,
  descricao,
  recentrarKey = 0,
}: MapaCampanhaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const libRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const roRef = useRef<ResizeObserver | null>(null);
  const onSelRef = useRef(onSelecionar);
  onSelRef.current = onSelecionar;
  const [pronto, setPronto] = useState(false);
  const [erro, setErro] = useState(false);

  const view = AREA_VIEW[areaSlug] ?? AREA_VIEW["itaqui-bacanga"]!;

  function limparMarcadores() {
    for (const m of markersRef.current) m.remove();
    markersRef.current = [];
  }

  function desenharMarcadores(lista: RegiaoMapa[], atual: CamadasMapa) {
    const map = mapRef.current;
    const maplibregl = libRef.current;
    if (!map || !maplibregl) return;
    limparMarcadores();
    if (!atual.apoios && !atual.regioes) return;
    for (const r of lista) {
      const el = criarMarcador(r, atual, (id) => onSelRef.current?.(id));
      const marker = new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([r.lng, r.lat])
        .addTo(map);
      markersRef.current.push(marker);
    }
  }

  useEffect(() => {
    let cancelado = false;
    let map: any;

    (async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        if (cancelado || !containerRef.current) return;

        try {
          const workerMod = await import(
            "maplibre-gl/dist/maplibre-gl-worker.mjs?url"
          );
          maplibregl.setWorkerUrl(workerMod.default);
        } catch {
          // Sem worker o mapa-base e os marcadores DOM ainda funcionam.
        }

        libRef.current = maplibregl;
        map = new maplibregl.Map({
          container: containerRef.current,
          style: STYLE,
          center: view.center,
          zoom: view.zoom,
          minZoom: 9,
          maxZoom: MAX_ZOOM_PRIVACIDADE,
          interactive: interativo,
          attributionControl: { compact: true },
        });
        mapRef.current = map;

        if (controles) {
          map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
          map.addControl(new maplibregl.FullscreenControl(), "top-right");
        }

        const ro = new ResizeObserver(() => map.resize());
        ro.observe(containerRef.current);
        roRef.current = ro;

        map.on("load", () => {
          if (cancelado) return;
          map.resize();
          map.fitBounds(view.bounds, { padding: 36, duration: 0 });
          map.addSource("regioes", { type: "geojson", data: toGeoJSON(regioes) });

          map.addLayer({
            id: "heat",
            type: "heatmap",
            source: "regioes",
            filter: ["==", ["get", "visivel"], 1],
            paint: {
              "heatmap-weight": ["interpolate", ["linear"], ["get", "apoios"], 0, 0.1, 90, 1],
              "heatmap-intensity": 1.6,
              "heatmap-radius": ["interpolate", ["linear"], ["zoom"], 10, 34, 14, 120],
              "heatmap-opacity": 0.7,
              "heatmap-color": [
                "interpolate",
                ["linear"],
                ["heatmap-density"],
                0, "rgba(22,101,52,0)",
                0.25, "rgba(134,199,150,0.45)",
                0.55, "rgba(52,153,90,0.65)",
                1, "rgba(15,94,55,0.85)",
              ],
            },
            layout: {
              visibility: camadas.crescimento ? "visible" : "none",
            },
          });

          desenharMarcadores(regioes, camadas);
          setPronto(true);
        });
      } catch {
        setErro(true);
      }
    })();

    return () => {
      cancelado = true;
      limparMarcadores();
      roRef.current?.disconnect();
      mapRef.current = null;
      libRef.current = null;
      map?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaSlug, interativo, controles]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pronto) return;
    map.getSource("regioes")?.setData(toGeoJSON(regioes));
    desenharMarcadores(regioes, camadas);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regioes, camadas, pronto]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pronto) return;
    map.setLayoutProperty(
      "heat",
      "visibility",
      camadas.crescimento ? "visible" : "none",
    );
  }, [camadas, pronto]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pronto || recentrarKey === 0) return;
    map.fitBounds(view.bounds, { padding: 36, duration: 700 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recentrarKey, pronto]);

  return (
    <div className={cn("relative isolate overflow-hidden rounded-lg bg-surface-2", className)}>
      <div ref={containerRef} className="size-full" aria-hidden />
      <p className="sr-only">{descricao}</p>
      {erro ? (
        <p className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-md bg-background px-3 py-1.5 text-micro text-muted-foreground">
          Não foi possível carregar o mapa agora. Os números por região continuam
          na lista abaixo.
        </p>
      ) : null}
    </div>
  );
}
