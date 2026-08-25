/**
 * DATASET HISTÓRICO 2023 — Conselho Tutelar de São Luís/MA
 *
 * Fonte: Resolução nº 115/CMDCA/2023, Diário Oficial de São Luís,
 * Edição nº 494/XLIII, 25/10/2023 (resultado final do Processo de Escolha,
 * mandato 2024-2027).
 *
 * ATENÇÃO: números históricos não devem ser alterados sem validação da fonte.
 * Este módulo é o SEED de referência. Quando o backend for habilitado, estes
 * dados passam a viver nas tabelas `historical_datasets`, `area_universe` e
 * `area_benchmarks`, e o frontend deve ler do banco — nunca de constantes.
 */

export const DATASET_2023 = {
  id: "cmdca-sao-luis-2023",
  election_year: 2023,
  municipality: "São Luís/MA",
  source_document:
    "Resolução nº 115/CMDCA/2023 — Diário Oficial de São Luís, Edição nº 494/XLIII, 25/10/2023",
  source_url: null,
  status: "VERIFICADO" as const,
  version: "v1",
} as const;

export type Situacao = "TITULAR" | "SUPLENTE" | "NAO_ELEITO" | "INIDONEO";

export interface AreaUniverse {
  slug: string;
  area: string;
  votos_validos: number;
  brancos: number;
  nulos: number;
}

export interface AreaBenchmark {
  area_slug: string;
  posicao: number | null;
  numero_urna: number;
  nome_candidato: string;
  votos: number;
  situacao: Situacao;
}

export const AREA_UNIVERSE: AreaUniverse[] = [
  { slug: "itaqui-bacanga", area: "Itaqui-Bacanga", votos_validos: 10318, brancos: 14, nulos: 119 },
  { slug: "centro-alemanha", area: "Centro-Alemanha", votos_validos: 7362, brancos: 6, nulos: 81 },
  { slug: "cidade-operaria-cidade-olimpica", area: "Cidade Operária-Cidade Olímpica", votos_validos: 8221, brancos: 5, nulos: 93 },
  { slug: "zona-rural", area: "Zona Rural", votos_validos: 4823, brancos: 1, nulos: 67 },
  { slug: "vila-luizao-turu", area: "Vila Luizão-Turu", votos_validos: 4810, brancos: 1, nulos: 59 },
  { slug: "anil-bequimao", area: "Anil-Bequimão", votos_validos: 5639, brancos: 5, nulos: 94 },
  { slug: "cohab-cohatrac", area: "Cohab-Cohatrac", votos_validos: 4197, brancos: 3, nulos: 50 },
  { slug: "sao-cristovao-sao-raimundo", area: "São Cristóvão-São Raimundo", votos_validos: 5318, brancos: 10, nulos: 80 },
  { slug: "coroadinho-joao-paulo", area: "Coroadinho-João Paulo", votos_validos: 6464, brancos: 7, nulos: 92 },
  { slug: "sao-francisco-cohama", area: "São Francisco-Cohama", votos_validos: 4048, brancos: 4, nulos: 54 },
];

export const AREA_BENCHMARKS: AreaBenchmark[] = [
  { area_slug: "itaqui-bacanga", posicao: 1, numero_urna: 223, nome_candidato: "Brenda dos Santos Penha", votos: 1041, situacao: "TITULAR" },
  { area_slug: "itaqui-bacanga", posicao: 2, numero_urna: 380, nome_candidato: "Thaylson Almeida Tavares", votos: 1009, situacao: "TITULAR" },
  { area_slug: "itaqui-bacanga", posicao: 3, numero_urna: 236, nome_candidato: "Dallyon Serra Estrela", votos: 985, situacao: "TITULAR" },
  { area_slug: "itaqui-bacanga", posicao: 4, numero_urna: 238, nome_candidato: "Danielle Vanuce Nunes Bucele", votos: 744, situacao: "TITULAR" },
  { area_slug: "itaqui-bacanga", posicao: 5, numero_urna: 265, nome_candidato: "Francinete Santos Martins", votos: 672, situacao: "TITULAR" },
  { area_slug: "itaqui-bacanga", posicao: 6, numero_urna: 311, nome_candidato: "Kerlyson Pablo Siqueira dos Santos", votos: 638, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 7, numero_urna: 294, nome_candidato: "Joelson Mineiro Reis Ferreira", votos: 635, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 8, numero_urna: 327, nome_candidato: "Luís Fernando da Costa dos Santos", votos: 625, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 9, numero_urna: 324, nome_candidato: "Lucilene Santos Pereira", votos: 571, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 10, numero_urna: 326, nome_candidato: "Luís Fernando Alves Cunha", votos: 558, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 11, numero_urna: 291, nome_candidato: "João Santos Gonçalves", votos: 521, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 12, numero_urna: 373, nome_candidato: "Samila Vieira De Matos Ferreira", votos: 426, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 13, numero_urna: 340, nome_candidato: "Maycon Wallace Serra Costa", votos: 395, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 14, numero_urna: 383, nome_candidato: "Valéria Dos Anjos Reis", votos: 207, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 15, numero_urna: 307, nome_candidato: "Joyce Leticia Anchieta Silva", votos: 201, situacao: "SUPLENTE" },
  { area_slug: "itaqui-bacanga", posicao: 16, numero_urna: 271, nome_candidato: "Gladys Alves Martins", votos: 199, situacao: "NAO_ELEITO" },
  { area_slug: "itaqui-bacanga", posicao: 17, numero_urna: 229, nome_candidato: "Carlos José Silva Lima", votos: 118, situacao: "NAO_ELEITO" },
  { area_slug: "itaqui-bacanga", posicao: 18, numero_urna: 298, nome_candidato: "José Antônio Aires Filho", votos: 134, situacao: "NAO_ELEITO" },
  { area_slug: "itaqui-bacanga", posicao: 19, numero_urna: 272, nome_candidato: "Gleiciane Alves Salazar", votos: 112, situacao: "NAO_ELEITO" },
  { area_slug: "centro-alemanha", posicao: 1, numero_urna: 237, nome_candidato: "Daniel Ferreira Nascimento", votos: 1262, situacao: "TITULAR" },
  { area_slug: "centro-alemanha", posicao: 2, numero_urna: 375, nome_candidato: "Sandra Cristina Santos Silva", votos: 885, situacao: "TITULAR" },
  { area_slug: "centro-alemanha", posicao: 3, numero_urna: 325, nome_candidato: "Luis Carlos Gomes Farias", votos: 800, situacao: "TITULAR" },
  { area_slug: "centro-alemanha", posicao: 4, numero_urna: 365, nome_candidato: "Rosangela de Fátima Cutrim Sousa", votos: 726, situacao: "TITULAR" },
  { area_slug: "centro-alemanha", posicao: 5, numero_urna: 241, nome_candidato: "Edilson Ribeiro Frazão", votos: 644, situacao: "TITULAR" },
  { area_slug: "centro-alemanha", posicao: 6, numero_urna: 231, nome_candidato: "Christyanna Leticia Pereira Abreu", votos: 579, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 7, numero_urna: 205, nome_candidato: "Alexandar Charlas Ribeiro Costa Sá", votos: 541, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 8, numero_urna: 200, nome_candidato: "Adilson de Jesus Moreira Conceição", votos: 520, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 9, numero_urna: 376, nome_candidato: "Sergio D'eça Gomes", votos: 462, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 10, numero_urna: 277, nome_candidato: "Hudson Silva de Carvalho", votos: 334, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 11, numero_urna: 283, nome_candidato: "Jamilson Chaves", votos: 331, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 12, numero_urna: 377, nome_candidato: "Simone Rose de Sousa Araújo", votos: 321, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 13, numero_urna: 254, nome_candidato: "Fabiana Chapui de Lima Martins", votos: 190, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 14, numero_urna: 202, nome_candidato: "Alan Jones Garcez da Silva", votos: 187, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 15, numero_urna: 275, nome_candidato: "Heloisa dos Santos Barros", votos: 134, situacao: "SUPLENTE" },
  { area_slug: "centro-alemanha", posicao: 16, numero_urna: 219, nome_candidato: "Armando Teixeira Branco Filho", votos: 105, situacao: "NAO_ELEITO" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 1, numero_urna: 312, nome_candidato: "Keyla Cristina Pavão Alves", votos: 1061, situacao: "TITULAR" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 2, numero_urna: 208, nome_candidato: "Ana Carolina Meireles de Sá", votos: 948, situacao: "TITULAR" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 3, numero_urna: 328, nome_candidato: "Luis Fernando Pinheiro dos Anjos", votos: 794, situacao: "TITULAR" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 4, numero_urna: 333, nome_candidato: "Maria Clara Bata Farias", votos: 687, situacao: "TITULAR" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 5, numero_urna: 348, nome_candidato: "Odeth Samally Bastos Souza", votos: 647, situacao: "TITULAR" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 6, numero_urna: 289, nome_candidato: "João Claudio do Nascimento Marques", votos: 562, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 7, numero_urna: 285, nome_candidato: "Jhou Helrison Mendes Oliveira", votos: 523, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 8, numero_urna: 203, nome_candidato: "Alessandra Teixeira Feitosa Martins", votos: 508, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 9, numero_urna: 390, nome_candidato: "Wilton Martins dos Santos", votos: 490, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 10, numero_urna: 322, nome_candidato: "Lucia Regina de Andrade Aragão", votos: 343, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 11, numero_urna: 240, nome_candidato: "Domingos de Jesus Pinheiro", votos: 274, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 12, numero_urna: 274, nome_candidato: "Gracy Kelle Moraes Vale de Oliveira", votos: 199, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 13, numero_urna: 319, nome_candidato: "Luana de Jesus Amorim e Amorim", votos: 160, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 14, numero_urna: 234, nome_candidato: "Cleison Oliveira Aguiar", votos: 154, situacao: "SUPLENTE" },
  { area_slug: "cidade-operaria-cidade-olimpica", posicao: 15, numero_urna: 335, nome_candidato: "Maria das Graças Nascimento Souza", votos: 98, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 1, numero_urna: 364, nome_candidato: "Rosana Mesquita", votos: 706, situacao: "TITULAR" },
  { area_slug: "zona-rural", posicao: 2, numero_urna: 239, nome_candidato: "Derlane Almeida Alves", votos: 464, situacao: "TITULAR" },
  { area_slug: "zona-rural", posicao: 3, numero_urna: 296, nome_candidato: "Joidinaldo dos Prazeres Ferreira", votos: 462, situacao: "TITULAR" },
  { area_slug: "zona-rural", posicao: 4, numero_urna: 201, nome_candidato: "Ailson Rodrigues Ferreira", votos: 434, situacao: "TITULAR" },
  { area_slug: "zona-rural", posicao: 5, numero_urna: 368, nome_candidato: "Rose Souza Melo", votos: 378, situacao: "TITULAR" },
  { area_slug: "zona-rural", posicao: 6, numero_urna: 257, nome_candidato: "Fabio Costa Sousa", votos: 371, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 7, numero_urna: 243, nome_candidato: "Edson da Luz Ribeiro", votos: 351, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 8, numero_urna: 268, nome_candidato: "Gecimar Barroso Alves", votos: 348, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 9, numero_urna: 367, nome_candidato: "Rosangela Gomes do Nascimento Rodrigues", votos: 306, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 10, numero_urna: 264, nome_candidato: "Francinete Mendes Silva de Lima", votos: 279, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 11, numero_urna: 343, nome_candidato: "Mirilene Vieira Silva", votos: 266, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 12, numero_urna: 371, nome_candidato: "Rosilene Ferreira Gatinho", votos: 223, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 13, numero_urna: 255, nome_candidato: "Fabianna Marques Bastos Neves", votos: 209, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 14, numero_urna: 385, nome_candidato: "Valmor Belfort Marinho Filho", votos: 15, situacao: "SUPLENTE" },
  { area_slug: "zona-rural", posicao: 15, numero_urna: 258, nome_candidato: "Fabio de Sousa Oliveira", votos: 11, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 1, numero_urna: 248, nome_candidato: "Elizabete Pinheiro Almeida Pantoja", votos: 838, situacao: "TITULAR" },
  { area_slug: "vila-luizao-turu", posicao: 2, numero_urna: 222, nome_candidato: "Brenda da Silva Pereira", votos: 674, situacao: "TITULAR" },
  { area_slug: "vila-luizao-turu", posicao: 3, numero_urna: 278, nome_candidato: "Iranelma Souza Diniz", votos: 470, situacao: "TITULAR" },
  { area_slug: "vila-luizao-turu", posicao: 4, numero_urna: 316, nome_candidato: "Lindalva Sousa Damasceno Leonardo", votos: 438, situacao: "TITULAR" },
  { area_slug: "vila-luizao-turu", posicao: 5, numero_urna: 372, nome_candidato: "Ruan Marcelo Mendes Costa", votos: 423, situacao: "TITULAR" },
  { area_slug: "vila-luizao-turu", posicao: 6, numero_urna: 313, nome_candidato: "Leosvaldo Cardoso Pires", votos: 378, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 7, numero_urna: 342, nome_candidato: "Millerson Cesar Sarmento Silva", votos: 342, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 8, numero_urna: 358, nome_candidato: "Regina Célia Silva Rodrigues", votos: 310, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 9, numero_urna: 384, nome_candidato: "Valéria Ferreira de Matos Silva", votos: 291, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 10, numero_urna: 220, nome_candidato: "Arnor Durans Araújo", votos: 276, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 11, numero_urna: 306, nome_candidato: "Josinaldo de Sousa Lima", votos: 211, situacao: "SUPLENTE" },
  { area_slug: "vila-luizao-turu", posicao: 12, numero_urna: 215, nome_candidato: "Andressa Lemos Chagas", votos: 152, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 1, numero_urna: 276, nome_candidato: "Hilsangela Santos Damascena", votos: 663, situacao: "TITULAR" },
  { area_slug: "anil-bequimao", posicao: 2, numero_urna: 374, nome_candidato: "Samuel Lopes Soares", votos: 578, situacao: "TITULAR" },
  { area_slug: "anil-bequimao", posicao: 3, numero_urna: 209, nome_candidato: "Ana Karla Nogueira dos Santos", votos: 517, situacao: "TITULAR" },
  { area_slug: "anil-bequimao", posicao: 4, numero_urna: 314, nome_candidato: "Letícia da Silva Almeida", votos: 480, situacao: "TITULAR" },
  { area_slug: "anil-bequimao", posicao: 5, numero_urna: 346, nome_candidato: "Nélio Filipe da Silva Lobato", votos: 419, situacao: "TITULAR" },
  { area_slug: "anil-bequimao", posicao: 6, numero_urna: 292, nome_candidato: "João Vitor Maciel Ferreira", votos: 388, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 7, numero_urna: 309, nome_candidato: "Keliane Silva Dos Santos", votos: 355, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 8, numero_urna: 297, nome_candidato: "José Alves Ferreira Neto", votos: 341, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 9, numero_urna: 216, nome_candidato: "Antônio De Jesus Silva dos Santos", votos: 327, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 10, numero_urna: 227, nome_candidato: "Carlos André Furtado dos Santos", votos: 321, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 11, numero_urna: 315, nome_candidato: "Lilian Miranda de Souza", votos: 283, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 12, numero_urna: 391, nome_candidato: "Zeni Pereira Pinheiro", votos: 266, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 13, numero_urna: 228, nome_candidato: "Carlos Cassio Carneiro Silva", votos: 249, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 14, numero_urna: 260, nome_candidato: "Fernanda Cassia Oliveira Sousa Machado", votos: 243, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 15, numero_urna: 344, nome_candidato: "Nathaniel de Jesus Pinto Oliveira Paiva", votos: 240, situacao: "SUPLENTE" },
  { area_slug: "anil-bequimao", posicao: 16, numero_urna: 284, nome_candidato: "Jessica Rodrigues Pereira", votos: 162, situacao: "NAO_ELEITO" },
  { area_slug: "anil-bequimao", posicao: 17, numero_urna: 317, nome_candidato: "Lindauri Ribeiro de Sousa Lopes", votos: 146, situacao: "NAO_ELEITO" },
  { area_slug: "cohab-cohatrac", posicao: 1, numero_urna: 321, nome_candidato: "Lucas Xavier Carnib dos Santos", votos: 792, situacao: "TITULAR" },
  { area_slug: "cohab-cohatrac", posicao: 2, numero_urna: 218, nome_candidato: "Arleysson Rodrigo da Silva Santos", votos: 526, situacao: "TITULAR" },
  { area_slug: "cohab-cohatrac", posicao: 3, numero_urna: 355, nome_candidato: "Ramires Costa Conceição de Medeiros", votos: 481, situacao: "TITULAR" },
  { area_slug: "cohab-cohatrac", posicao: 4, numero_urna: 233, nome_candidato: "Cleidiana Miranda De Araújo Gama", votos: 476, situacao: "TITULAR" },
  { area_slug: "cohab-cohatrac", posicao: 5, numero_urna: 261, nome_candidato: "Fernanda Ribeiro Sousa", votos: 380, situacao: "TITULAR" },
  { area_slug: "cohab-cohatrac", posicao: 6, numero_urna: 336, nome_candidato: "Maria do Socorro Moreira Mendes", votos: 318, situacao: "SUPLENTE" },
  { area_slug: "cohab-cohatrac", posicao: 7, numero_urna: 361, nome_candidato: "Richardson Cesar Figueiredo", votos: 292, situacao: "SUPLENTE" },
  { area_slug: "cohab-cohatrac", posicao: 8, numero_urna: 370, nome_candidato: "Rosemary Maria De Oliveira", votos: 287, situacao: "SUPLENTE" },
  { area_slug: "cohab-cohatrac", posicao: 9, numero_urna: 286, nome_candidato: "Jilsomar Melo Silva", votos: 281, situacao: "SUPLENTE" },
  { area_slug: "cohab-cohatrac", posicao: 10, numero_urna: 249, nome_candidato: "Emanuelle Tavares Silva da Costa", votos: 220, situacao: "SUPLENTE" },
  { area_slug: "cohab-cohatrac", posicao: 11, numero_urna: 244, nome_candidato: "Elanne Cristhian Silva Moreira", votos: 144, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 1, numero_urna: 226, nome_candidato: "Camila da Silva Gama", votos: 698, situacao: "TITULAR" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 2, numero_urna: 303, nome_candidato: "José Ribamar Bastos Mendes Filho", votos: 633, situacao: "TITULAR" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 3, numero_urna: 230, nome_candidato: "Carlos Magno de Ribamar Ericeira", votos: 552, situacao: "TITULAR" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 4, numero_urna: 351, nome_candidato: "Pedro Henrique Moraes Queiroz", votos: 551, situacao: "TITULAR" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 5, numero_urna: 253, nome_candidato: "Eula Paula dos Santos Correia", votos: 532, situacao: "TITULAR" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 6, numero_urna: 245, nome_candidato: "Eliane Serejo da Silva Araújo", votos: 478, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 7, numero_urna: 301, nome_candidato: "José de Ribamar Figueiredo Barros", votos: 358, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 8, numero_urna: 334, nome_candidato: "Maria da Conceição Cleite da Silva Ferreira", votos: 310, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 9, numero_urna: 287, nome_candidato: "Joanderson Mendes Fonseca", votos: 257, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 10, numero_urna: 213, nome_candidato: "Anailma da Conceição Desterro Lima", votos: 253, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 11, numero_urna: 353, nome_candidato: "Raimundo Augusto Frazão", votos: 234, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 12, numero_urna: 354, nome_candidato: "Raimundo Enésio da Costa Machado", votos: 172, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 13, numero_urna: 211, nome_candidato: "Ana Lúcia Torres dos Santos Wolff", votos: 170, situacao: "SUPLENTE" },
  { area_slug: "sao-cristovao-sao-raimundo", posicao: 14, numero_urna: 337, nome_candidato: "Maria Izabel Alves de Sousa", votos: 119, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 1, numero_urna: 263, nome_candidato: "Francidalva Coelho Costa", votos: 862, situacao: "TITULAR" },
  { area_slug: "coroadinho-joao-paulo", posicao: 2, numero_urna: 266, nome_candidato: "Francis Hime Costa Oliveira", votos: 763, situacao: "TITULAR" },
  { area_slug: "coroadinho-joao-paulo", posicao: 3, numero_urna: 360, nome_candidato: "Regina Nunes Lima", votos: 684, situacao: "TITULAR" },
  { area_slug: "coroadinho-joao-paulo", posicao: 4, numero_urna: 204, nome_candidato: "Alex Almeida Viegas", votos: 555, situacao: "TITULAR" },
  { area_slug: "coroadinho-joao-paulo", posicao: 5, numero_urna: 389, nome_candidato: "Wellington dos Santos Cantanhede", votos: 454, situacao: "TITULAR" },
  { area_slug: "coroadinho-joao-paulo", posicao: 6, numero_urna: 210, nome_candidato: "Ana Lúcia dos Inocentes Martins", votos: 395, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 7, numero_urna: 288, nome_candidato: "João Batista Mendes", votos: 360, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 8, numero_urna: 338, nome_candidato: "Maria José Meireles", votos: 357, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 9, numero_urna: 290, nome_candidato: "João Damasceno Assenção Sousa", votos: 341, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 10, numero_urna: 347, nome_candidato: "Nilton Carlos Pereira", votos: 337, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 11, numero_urna: 378, nome_candidato: "Sirlene Almeida Barros", votos: 324, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 12, numero_urna: 224, nome_candidato: "Bruna de Neuza Marques Gonçalves", votos: 297, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 13, numero_urna: 363, nome_candidato: "Rodrigo Santana Silva", votos: 269, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 14, numero_urna: 247, nome_candidato: "Elisvaldo Freitas Leal", votos: 223, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 15, numero_urna: 304, nome_candidato: "Jose Ribamar Sousa Soeiro", votos: 113, situacao: "SUPLENTE" },
  { area_slug: "coroadinho-joao-paulo", posicao: 16, numero_urna: 331, nome_candidato: "Márcia Cristina Azevedo Silva", votos: 108, situacao: "NAO_ELEITO" },
  { area_slug: "coroadinho-joao-paulo", posicao: 17, numero_urna: 388, nome_candidato: "Welligton De Jesus Da Silva", votos: 21, situacao: "NAO_ELEITO" },
  { area_slug: "sao-francisco-cohama", posicao: 1, numero_urna: 341, nome_candidato: "Michelle Viegas Chaves Ferreira", votos: 415, situacao: "TITULAR" },
  { area_slug: "sao-francisco-cohama", posicao: 2, numero_urna: 308, nome_candidato: "Jucileia Pereira", votos: 401, situacao: "TITULAR" },
  { area_slug: "sao-francisco-cohama", posicao: 3, numero_urna: 259, nome_candidato: "Fabio Henrique Silva Ferreira Filho", votos: 354, situacao: "TITULAR" },
  { area_slug: "sao-francisco-cohama", posicao: 4, numero_urna: 323, nome_candidato: "Lucilene Ferreira Ribeiro", votos: 326, situacao: "TITULAR" },
  { area_slug: "sao-francisco-cohama", posicao: 5, numero_urna: 318, nome_candidato: "Lourdemila Pizon Cardoso Melo", votos: 324, situacao: "TITULAR" },
  { area_slug: "sao-francisco-cohama", posicao: 6, numero_urna: 359, nome_candidato: "Regina Martins de Brito Cantanhede", votos: 303, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 7, numero_urna: 256, nome_candidato: "Fabiano Lima de Souza", votos: 292, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 8, numero_urna: 235, nome_candidato: "Cleudilene Irene Garcia Araujo", votos: 260, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 9, numero_urna: 332, nome_candidato: "Marcio Roberto Bastos Ribeiro", votos: 254, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 10, numero_urna: 214, nome_candidato: "Andrea Martins Mendes", votos: 253, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 11, numero_urna: 207, nome_candidato: "Ana Beatriz Ferreira dos Santos", votos: 240, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 12, numero_urna: 270, nome_candidato: "Gisele Santos Pinheiro", votos: 203, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 13, numero_urna: 225, nome_candidato: "Bruna Sousa Carvalho Costa", votos: 184, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 14, numero_urna: 242, nome_candidato: "Edmilson Castro Pereira", votos: 169, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: 15, numero_urna: 356, nome_candidato: "Raquel Silveira Santos", votos: 68, situacao: "SUPLENTE" },
  { area_slug: "sao-francisco-cohama", posicao: null, numero_urna: 221, nome_candidato: "Artur Lima Serra", votos: 419, situacao: "INIDONEO" },
];

export interface AreaReferenceLines {
  slug: string;
  area: string;
  /** Votos do 5º colocado em 2023. */
  linha_de_corte: number;
  /** Votos do último suplente classificado em 2023. */
  linha_de_suplencia: number;
  /** Votos do 1º colocado em 2023. */
  teto_de_referencia: number;
  /** Votos válidos da área em 2023 — teto absoluto de qualquer projeção. */
  universo_eleitoral: number;
  candidatos_2023: number;
}

/** Deriva as linhas de referência do dataset. Nunca digitar esses números à mão. */
export function referenceLines(areaSlug: string): AreaReferenceLines | null {
  const universe = AREA_UNIVERSE.find((a) => a.slug === areaSlug);
  if (!universe) return null;

  const classificados = AREA_BENCHMARKS.filter(
    (b) => b.area_slug === areaSlug && b.posicao !== null,
  ).sort((a, b) => (a.posicao as number) - (b.posicao as number));

  const quinto = classificados.find((b) => b.posicao === 5);
  const suplentes = classificados.filter((b) => b.situacao === "SUPLENTE");
  const ultimoSuplente = suplentes[suplentes.length - 1];
  const primeiro = classificados[0];
  if (!quinto || !ultimoSuplente || !primeiro) return null;

  return {
    slug: universe.slug,
    area: universe.area,
    linha_de_corte: quinto.votos,
    linha_de_suplencia: ultimoSuplente.votos,
    teto_de_referencia: primeiro.votos,
    universo_eleitoral: universe.votos_validos,
    candidatos_2023: AREA_BENCHMARKS.filter((b) => b.area_slug === areaSlug).length,
  };
}

export const ALL_REFERENCE_LINES: AreaReferenceLines[] = AREA_UNIVERSE.map(
  (a) => referenceLines(a.slug),
).filter((r): r is AreaReferenceLines => r !== null);

/**
 * Caso documentado em 2023: candidato que teria sido 1º colocado em
 * São Francisco-Cohama foi declarado inidôneo pela Comissão Especial Eleitoral.
 * Usado como aviso educativo — nunca como julgamento sobre a pessoa.
 */
export const CASO_INIDONEO_2023 = {
  area_slug: "sao-francisco-cohama",
  votos: 419,
  aviso:
    "Em 2023 houve um caso de candidato desclassificado após a apuração. Verifique seus requisitos e certidões antes de investir tempo em campanha.",
} as const;

/**
 * Verificação de integridade do seed.
 *
 * A soma dos votos individuais publicados divergiu dos "votos válidos" por área
 * em algumas áreas do documento oficial. Nenhum número foi ajustado: mantemos
 * exatamente o que consta na fonte e expomos a divergência para validação pelo
 * administrador da plataforma em /admin/benchmarks.
 */
export interface IntegrityCheck {
  slug: string;
  area: string;
  votos_validos_publicados: number;
  soma_votos_candidatos: number;
  divergencia: number;
}

export const INTEGRITY_CHECKS: IntegrityCheck[] = AREA_UNIVERSE.map((a) => {
  const soma = AREA_BENCHMARKS.filter((b) => b.area_slug === a.slug).reduce(
    (acc, b) => acc + b.votos,
    0,
  );
  return {
    slug: a.slug,
    area: a.area,
    votos_validos_publicados: a.votos_validos,
    soma_votos_candidatos: soma,
    divergencia: a.votos_validos - soma,
  };
});
