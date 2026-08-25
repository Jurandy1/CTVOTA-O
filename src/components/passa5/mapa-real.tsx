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
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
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
        visivel: r.visivel,
        rotulo: r.visivel ? String(r.apoios) : "",
      },
    })),
  };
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
  const roRef = useRef<ResizeObserver | null>(null);
  const onSelRef = useRef(onSelecionar);
  onSelRef.current = onSelecionar;
  const [pronto, setPronto] = useState(false);
  const [erro, setErro] = useState(false);

  const view = AREA_VIEW[areaSlug] ?? AREA_VIEW["itaqui-bacanga"]!;

  useEffect(() => {
    let cancelado = false;
    let map: any;

    (async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        if (cancelado || !containerRef.current) return;

        map = new maplibregl.Map({
          container: containerRef.current,
          style: STYLE,
          center: view.center,
          zoom: view.zoom,
          minZoom: 9,
          maxZoom: MAX_ZOOM_PRIVACIDADE,
          interactive: interativo,
          attributionControl: { compact: true },
          canvasContextAttributes: { preserveDrawingBuffer: true },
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
            filter: ["==", ["get", "visivel"], true],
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
          });

          // Regiões sem métrica: círculo neutro, vazado, sem número.
          map.addLayer({
            id: "insuficiente",
            type: "circle",
            source: "regioes",
            filter: ["==", ["get", "visivel"], false],
            paint: {
              "circle-radius": 7,
              "circle-color": "rgba(255,255,255,0.9)",
              "circle-stroke-color": "#71717a",
              "circle-stroke-width": 1.5,
              "circle-stroke-opacity": 0.9,
            },
          });

          map.addLayer({
            id: "bolhas",
            type: "circle",
            source: "regioes",
            filter: ["==", ["get", "visivel"], true],
            paint: {
              "circle-radius": [
                "interpolate",
                ["linear"],
                ["sqrt", ["get", "apoios"]],
                2, 12,
                9.2, 28,
              ],
              "circle-color": [
                "interpolate",
                ["linear"],
                ["get", "apoios"],
                5, "#7fc79a",
                40, "#2f9e63",
                85, "#12603a",
              ],
              "circle-opacity": 0.92,
              "circle-stroke-color": "#ffffff",
              "circle-stroke-width": 2,
            },
          });

          map.addLayer({
            id: "numeros",
            type: "symbol",
            source: "regioes",
            filter: ["==", ["get", "visivel"], true],
            layout: {
              "text-field": ["get", "rotulo"],
              "text-font": ["Noto Sans Bold"],
              "text-size": 13,
              "text-allow-overlap": true,
            },
            paint: { "text-color": "#ffffff" },
          });

          map.addLayer({
            id: "nomes",
            type: "symbol",
            source: "regioes",
            minzoom: 11.2,
            layout: {
              "text-field": ["get", "nome"],
              "text-font": ["Noto Sans Regular"],
              "text-size": 12,
              "text-offset": [0, 1.9],
              "text-anchor": "top",
            },
            paint: {
              "text-color": "#18181b",
              "text-halo-color": "#ffffff",
              "text-halo-width": 1.6,
            },
          });

          if (interativo) {
            for (const id of ["bolhas", "numeros"]) {
              map.on("click", id, (e: any) => {
                const f = e.features?.[0];
                if (f) onSelRef.current?.(f.properties.id);
              });
              map.on("mouseenter", id, () => (map.getCanvas().style.cursor = "pointer"));
              map.on("mouseleave", id, () => (map.getCanvas().style.cursor = ""));
            }
          }

          setPronto(true);
        });

        map.on("error", () => setErro(true));
      } catch {
        setErro(true);
      }
    })();

    return () => {
      cancelado = true;
      roRef.current?.disconnect();
      mapRef.current = null;
      map?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaSlug, interativo, controles]);

  // Atualiza dados quando os filtros mudam.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pronto) return;
    map.getSource("regioes")?.setData(toGeoJSON(regioes));
  }, [regioes, pronto]);

  // Liga/desliga camadas.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pronto) return;
    const set = (layer: string, on: boolean) =>
      map.setLayoutProperty(layer, "visibility", on ? "visible" : "none");
    set("bolhas", camadas.apoios);
    set("numeros", camadas.apoios);
    set("insuficiente", camadas.apoios || camadas.regioes);
    set("heat", camadas.crescimento);
    set("nomes", camadas.regioes);
  }, [camadas, pronto]);

  // Reenquadra na área da campanha.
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
