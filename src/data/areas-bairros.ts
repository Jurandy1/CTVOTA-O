/**
 * ÁREAS DE ABRANGÊNCIA DOS 10 CONSELHOS TUTELARES DE SÃO LUÍS/MA
 *
 * Fonte oficial: Anexo II da Lei Municipal nº 5.961/2015, republicado na
 * ERRATA AO EDITAL Nº 01/CMDCA/2023 (Diário Oficial do Município de São Luís).
 *
 * Padronização aplicada na transcrição: VL. → Vila, CONJ. → Conjunto,
 * RESID./RES. → Residencial, COND. → Condomínio, HAB. → Habitacional,
 * PALNALTO → Planalto, COHEB → Cohab.
 *
 * ATENÇÃO: esta é a fonte da verdade da relação bairro → Conselho Tutelar.
 * Não incluir, remover ou renomear bairros sem confirmação no documento oficial.
 * Quando o backend for habilitado, este módulo vira seed das tabelas
 * `areas` e `bairros` (bairro N:1 área), preservando `subregiao`.
 *
 * Os slugs de área são os mesmos usados em `historico-2023.ts`, o que permite
 * cruzar a área do candidato com as referências eleitorais de 2023.
 */

export const FONTE_AREAS = {
  fonte:
    "Lei Municipal nº 5.961/2015 — Anexo II (republicado na ERRATA ao Edital nº 01/CMDCA/2023)",
  municipio: "São Luís",
  uf: "MA",
} as const;

export interface Bairro {
  /** Chave normalizada (uppercase, sem acento) para deduplicação e busca. */
  chave: string;
  /** Nome para exibição, com capitalização e acentos oficiais. */
  nome: string;
  /** Área eleitoral (Conselho Tutelar) — relação N:1. */
  area_slug: string;
  /** Subagrupamento oficial, hoje só existente em Coroadinho/João Paulo. */
  subregiao: string | null;
}

export interface AreaConselho {
  slug: string;
  area: string;
  nome_oficial: string;
}

/** Normaliza um nome de bairro para chave comparável. */
export function chaveBairro(nome: string): string {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .toUpperCase();
}

export const AREAS_CONSELHOS: AreaConselho[] = [
  { slug: "centro-alemanha", area: "Centro/Alemanha", nome_oficial: "Conselho Tutelar da área Centro/Alemanha" },
  { slug: "cidade-operaria-cidade-olimpica", area: "Cidade Operária/Cidade Olímpica", nome_oficial: "Conselho Tutelar da área Cidade Operária/Cidade Olímpica" },
  { slug: "coroadinho-joao-paulo", area: "Coroadinho/João Paulo", nome_oficial: "Conselho Tutelar da área Coroadinho/João Paulo" },
  { slug: "itaqui-bacanga", area: "Itaqui-Bacanga", nome_oficial: "Conselho Tutelar da área Itaqui-Bacanga" },
  { slug: "vila-luizao-turu", area: "Vila Luizão/Turu", nome_oficial: "Conselho Tutelar da área Vila Luizão/Turu" },
  { slug: "sao-cristovao-sao-raimundo", area: "São Cristóvão/São Raimundo", nome_oficial: "Conselho Tutelar da área São Cristóvão/São Raimundo" },
  { slug: "zona-rural", area: "Zona Rural", nome_oficial: "Conselho Tutelar da Zona Rural" },
  { slug: "anil-bequimao", area: "Anil/Bequimão", nome_oficial: "Conselho Tutelar da área Anil/Bequimão" },
  { slug: "cohab-cohatrac", area: "Cohab/Cohatrac", nome_oficial: "Conselho Tutelar da área Cohab/Cohatrac" },
  { slug: "sao-francisco-cohama", area: "São Francisco/Cohama", nome_oficial: "Conselho Tutelar da área São Francisco/Cohama" },
];

/** Listagem crua: área → (subregião →) bairros, exatamente como no anexo. */
const BAIRROS_POR_AREA: Record<string, Record<string, string[]>> = {
  "centro-alemanha": {
    "": [
      "Diamante", "Apicum", "Camboa", "Desterro", "Centro", "Largo Santiago",
      "Vila Gracinha", "Codozinho", "Caminho da Boiada", "Vila Passos", "Coréia",
      "Madre Deus", "Lira", "Belira", "Goiabal", "Macaúba", "Japonês",
      "Retiro Natal", "Monte Castelo", "Alemanha", "Ivar Saldanha",
      "Bairro de Fátima", "Areinha", "Bom Milagre", "Fé em Deus", "Apeadouro",
      "Liberdade", "Floresta", "Brasília", "Parque Amazonas",
    ],
  },
  "cidade-operaria-cidade-olimpica": {
    "": [
      "Santa Efigênia", "Recanto dos Pássaros", "Vila Zeni",
      "Vila Alberto Franco", "Recanto dos Signos", "Orquídeas", "Jardim Lisboa",
      "Residencial São Paulo", "Cidade Olímpica", "Conjunto Geniparana",
      "Vila Geniparana", "Vila Janaína", "Vila Riod", "Santa Clara",
      "Jardim América do Norte", "Vila América", "Jardim América do Sul",
      "Residencial Alcântara", "Cidade Operária", "Apaco", "Habitar Nice Lobão",
      "Jardim das Village dos Mestres", "Nova Metrópole",
    ],
  },
  "coroadinho-joao-paulo": {
    "Bom Jesus": [
      "Chácara Santo Antonio", "Flor do Cintra", "Piranhenga", "Sítio do Físico",
      "Pindorama", "Primavera", "Vila dos Frades", "Vila dos Nobres",
      "Sítio Pica-Pau-Amarelo", "Vila Nazaré", "Conjunto Dom Sebastião",
      "Parque Timbira", "Atêncio Queiroga", "Alto do Parque Timbira",
      "Parque dos Nobres",
    ],
    Coroadinho: [
      "Santa Luzia", "Vila Sebastião", "Sítio da Conceição", "Vila Verde",
      "Alto do São Francisco", "Vila Natal", "São Silvestre", "São João",
    ],
    Coroado: ["Redenção", "Parque Nice Lobão", "Vila Antártica", "Filipinho"],
    "Rio da Prata": [
      "Alegre", "Batatã", "Ferventa", "Garanjal", "Mamão", "Mangalho Pedreiras",
    ],
    Sacavém: [
      "Salina do Sacavém", "Cohab", "Cohab do Sacavém", "Túnel do Sacavém",
      "Outeiro da Cruz", "Km 07", "Sítio Leal",
    ],
    "João Paulo": ["Barés", "Jordoa"],
  },
  "itaqui-bacanga": {
    "": [
      "Vila Bacanga", "Vila Dom Luís", "Vila Cerâmica", "Vila Real",
      "Conjunto EIT", "Sá Viana", "Vila Jambeiro", "São Benedito", "Paraíso",
      "Resende", "América do Norte", "Vila Zagueiro/Piancó", "Riacho Doce",
      "Ilha da Paz", "Argola e Tambor", "Gapara", "Residencial Primavera",
      "Vila São João da Boa Vista", "Anjo da Guarda", "Vila Isabel",
      "Alto da Vitória", "Fumacê", "Gancharia", "Vila Nova", "São Mateus",
      "Bomfim", "Mauro Fecury I", "Mauro Fecury II", "Vila Verde",
      "São Raimundo", "Vila Ariri", "Vila São Luís", "Residencial Taguatur",
      "Alto da Esperança", "Tamancão", "Residencial Ana Jansen",
      "Vila Embratel", "Itaqui",
    ],
  },
  "vila-luizao-turu": {
    "": [
      "Turú", "Olho Dágua", "Parque Vitória", "Canudos",
      "Residencial Terra Livre", "IPEM Turu", "Matões Turu", "Vila Luizão",
      "Santa Rosa", "Vila Alonso Costa", "Condomínio Hilton Rodrigues",
      "Sol e Mar", "Jardim América I", "Jardim América II", "Divinéia",
      "Recanto do Olho Dágua", "Vila Litorânea", "Habitacional Turu",
      "Planalto Turu I", "Planalto Turu II", "Planalto Turu III",
      "Parque Atlântico", "Residencial Fonte das Pedras", "Solar dos Lusitanos",
      "Residencial Alto da Paz", "Brisa do Mar", "Jardim Libanês",
      "Residencial Fonte do Bispo", "Chácara Brasil", "Residencial Primavera I",
      "Residencial Primavera II", "Bom Jardim", "Recanto Fialho",
      "Vicente Fialho", "Jardim Eldorado",
    ],
  },
  "sao-cristovao-sao-raimundo": {
    "": [
      "Cohapam", "IPEM São Cristóvão", "Jardim São Cristóvão I",
      "Jardim São Cristóvão II", "Ilha Bela", "Baixão", "Conjunto Juçara",
      "Residencial Araras", "Residencial 2000", "Jardim São Raimundo",
      "João de Deus", "Parque Universitário", "Conjunto São Paulo",
      "Vila Conceição", "João Paulo II", "Residencial Girassol", "São Bernardo",
      "Residencial Solar das Hortências", "Parque Sabiá", "Vila Brasil",
      "Residencial Safira", "São Raimundo", "Vila Cascavel", "Airton Senna",
      "Vila Real", "Recanto Canaã", "Vila Valian", "Vila Itamar",
      "Parque das Mangueiras", "São Cristóvão", "Conjunto Alameda dos Sonhos",
      "Cruzeiro de Santa Bárbara", "Santa Bárbara", "Vila Vitória",
      "Vila São Domingos", "Cajupe", "São Raimundo do Motor", "Tajaçoaba",
      "Nova Betel", "Vila Magril", "Jardim São Cristóvão IV",
    ],
  },
  "zona-rural": {
    "": [
      "Coquilho", "Mato Grosso", "Caracueira", "Tajipuru", "Andiroba",
      "Cajupari", "Vila Conceição", "Estiva", "Coqueiro", "Inhaúma", "Juçara",
      "Ilha Pequena", "Vila Samara", "Pedrinhas", "Vila Maranhão",
      "Sítio São Benedito", "Coliê", "Jacú", "Cajueiro", "Rio dos Cachorros",
      "Porto Grande", "Vila Tiradentes", "Maracanã", "Vila Nova República",
      "Quebra Pote", "Itapera", "Tibiri", "Arraial", "Tibirizinho",
      "Vila Progresso", "Alegria do Maracanã", "Vila Sarney", "Vila Industrial",
      "Taim", "Limoeiro",
    ],
  },
  "anil-bequimao": {
    "": [
      "Vila Palmeira", "Piquizeiro", "Vila Sial", "Jardim São Paulo",
      "Radional", "Alto da Paz", "Conjunto Santos Dumont",
      "Recanto Santos Dumont", "Santa Cruz", "Anil", "Conjunto Jaguarema",
      "Vila Conceição", "Barreto", "Pão de Açúcar", "Vila Jaguarema",
      "Maranhão Novo", "Vila Divinéia", "Matança", "Vila Lobão", "Bequimão",
      "Vera Cruz", "Alto do Pinho", "Bom Clima", "Vila Padre Xavier",
      "Cruzeiro do Anil", "Salina do Anil", "Conjunto Nova Canaã", "Recanto",
      "Aurora", "Santo Antonio", "Alameda dos Sonhos", "IPEM Angelim",
      "Angelim Velho", "Pirapora", "Vila Parque Sielândia", "Novo Angelim",
      "Rancho Dom Luís", "Angelim", "IPASE", "Vila Cristalina", "Vila Militar",
    ],
  },
  "cohab-cohatrac": {
    "": [
      "Cohatrac", "Itapiracó", "Residencial Turquesa", "Cohab", "Cohatrac I",
      "Cohatrac II", "Cohatrac III", "Cohatrac IV", "Planalto Anil I",
      "Planalto Anil II", "Planalto Anil III", "Planalto Anil IV", "Forquilhão",
      "Cohab I", "Cohab II", "Cohab III", "Vila Esmeralda", "Planalto Aurora I",
      "Planalto Aurora II", "Planalto Aurora III", "Planalto Aurora IV",
      "Conjunto Cohab", "Parque Irapoã", "Residencial Primavera",
      "Jardim das Margaridas", "Icaraí", "Novo Cohatrac",
      "Residencial das Flores", "Forquilha", "Vila Isabel Cafeteira",
      "Nova Aurora",
    ],
  },
  "sao-francisco-cohama": {
    "": [
      "Cohama", "Vila Menino Jesus de Praga", "Altos do Calhau", "Vinhais",
      "Planalto dos Vinhais", "Conjunto Tropical", "Recanto do Vinhais",
      "Vila Tereza", "Vila Vinhais", "Cohafuma", "Residencial La Ravardière",
      "Cohajap", "Coelho Neto", "Vila Conceição", "Vila Santo Antonio",
      "Parque Chalon", "Barramar", "Quinta do Calhau", "Caolho",
      "Parque Atenas", "Cohaserma", "Parque Topázio", "Recanto dos Nobres",
      "Planalto Vinhais I", "Jardim Primavera II", "Jardim Bela Vista",
      "Vila Marinha", "Jardim São Domingos I", "Manoel Beckman",
      "Vila Cruzado", "Vila União", "Cohajoli", "Residencial São Domingos II",
      "Cantinho do Céu", "Vila 07 de Setembro", "Vivenda da Cohama", "Calhau",
      "Alto do Paraíso", "Residencial Esperança", "Conjunto São Marcos",
      "Santa Lusia", "Residencial Primavera", "Ponta da Areia",
      "Lagoa da Jansen", "São Francisco", "Ponta do Farol", "Renascença II",
      "Residencial Ana Jansen", "Buriti", "Renascença I", "Conjunto Basa",
      "Ilhinha", "Sítio Campinas", "Vila Maruim",
    ],
  },
};

/** Lista achatada de bairros com área e subregião — relação N:1 bairro → CT. */
export const BAIRROS: Bairro[] = Object.entries(BAIRROS_POR_AREA).flatMap(
  ([area_slug, grupos]) =>
    Object.entries(grupos).flatMap(([subregiao, nomes]) =>
      nomes.map((nome) => ({
        chave: chaveBairro(nome),
        nome,
        area_slug,
        subregiao: subregiao || null,
      })),
    ),
);

/** Bairros de uma área, em ordem alfabética de exibição. */
export function bairrosDaArea(areaSlug: string): Bairro[] {
  return BAIRROS.filter((b) => b.area_slug === areaSlug).sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR"),
  );
}

/** Quantidade de bairros por área. */
export function totalBairrosPorArea(): Record<string, number> {
  return BAIRROS.reduce<Record<string, number>>((acc, b) => {
    acc[b.area_slug] = (acc[b.area_slug] ?? 0) + 1;
    return acc;
  }, {});
}

/**
 * Encontra as áreas às quais um bairro pertence.
 *
 * Alguns nomes se repetem no anexo oficial (ex.: "Vila Conceição",
 * "Residencial Primavera", "Cohab", "Vila Real", "Vila Verde"). Nesses casos
 * retornamos TODAS as ocorrências — nunca escolher uma por conta própria; a
 * área precisa vir da campanha ou de confirmação humana.
 */
export function acharBairro(nome: string): Bairro[] {
  const chave = chaveBairro(nome);
  return BAIRROS.filter((b) => b.chave === chave);
}

/** Nomes de bairro que aparecem em mais de uma área (ambiguidade oficial). */
export const BAIRROS_AMBIGUOS: string[] = Array.from(
  BAIRROS.reduce((mapa, b) => {
    const set = mapa.get(b.chave) ?? new Set<string>();
    set.add(b.area_slug);
    mapa.set(b.chave, set);
    return mapa;
  }, new Map<string, Set<string>>()),
)
  .filter(([, areas]) => areas.size > 1)
  .map(([chave]) => BAIRROS.find((b) => b.chave === chave)!.nome)
  .sort((a, b) => a.localeCompare(b, "pt-BR"));

/** Subregiões oficiais de uma área (hoje só Coroadinho/João Paulo tem). */
export function subregioesDaArea(areaSlug: string): string[] {
  return Array.from(
    new Set(
      BAIRROS.filter((b) => b.area_slug === areaSlug && b.subregiao).map(
        (b) => b.subregiao!,
      ),
    ),
  );
}

export function areaPorSlug(slug: string): AreaConselho | undefined {
  return AREAS_CONSELHOS.find((a) => a.slug === slug);
}
