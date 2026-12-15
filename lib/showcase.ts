// Vitrine — sites conceito criados para negócios locais (prospecção).
// Cada entrada é um projeto vivo e público, com identidade própria.
// Para adicionar um site novo: acrescentar um item no fim da lista.

export interface ShowcaseSite {
  slug: string;
  name: string;
  url: string;
  niche: { pt: string; en: string; es: string };
  city: string;
}

export const showcaseSites: ShowcaseSite[] = [
  {
    slug: "patriarca-barbearia",
    name: "Patriarca Barbearia",
    url: "https://patriarca-barbeari.vercel.app",
    niche: { pt: "Barbearia", en: "Barbershop", es: "Barbería" },
    city: "Estância Velha, RS",
  },
  {
    slug: "ativa-pilates",
    name: "ATIVA Pilates",
    url: "https://ativa-pilates.vercel.app",
    niche: { pt: "Pilates", en: "Pilates", es: "Pilates" },
    city: "São Leopoldo, RS",
  },
  {
    slug: "criando-sorrisos",
    name: "Criando Sorrisos",
    url: "https://criando-sorrisos.vercel.app",
    niche: { pt: "Odontologia", en: "Dentistry", es: "Odontología" },
    city: "Campo Bom, RS",
  },
  {
    slug: "bicharada-e-cia",
    name: "Bicharada e Cia",
    url: "https://bicharada-e-cia.vercel.app",
    niche: { pt: "Veterinária e pet shop", en: "Veterinary & pet shop", es: "Veterinaria y pet shop" },
    city: "Estância Velha, RS",
  },
  {
    slug: "dra-julia-fleck",
    name: "Dra. Júlia Fleck",
    url: "https://dra-julia-fleck.vercel.app",
    niche: { pt: "Harmonização facial", en: "Facial harmonization", es: "Armonización facial" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "espaco-aa-eventos",
    name: "Espaço A&A Eventos",
    url: "https://espaco-aa-eventos.vercel.app",
    niche: { pt: "Espaço de eventos", en: "Event venue", es: "Espacio de eventos" },
    city: "Campo Bom, RS",
  },
  {
    slug: "dra-amanda-borges",
    name: "Dra. Amanda Borges",
    url: "https://draamandaborges.vercel.app",
    niche: { pt: "Harmonização facial", en: "Facial harmonization", es: "Armonización facial" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "deise-roza",
    name: "Deise Roza Salão de Beleza",
    url: "https://deiseroza.vercel.app",
    niche: { pt: "Salão de beleza", en: "Beauty salon", es: "Salón de belleza" },
    city: "Estância Velha, RS",
  },
  {
    slug: "centro-musical-arpejo",
    name: "Centro Musical Arpejo",
    url: "https://centromusicalarpejo-one.vercel.app",
    niche: { pt: "Escola de música", en: "Music school", es: "Escuela de música" },
    city: "Dois Irmãos, RS",
  },
  {
    slug: "dra-mariana-dornelles",
    name: "Dra. Mariana Dornelles",
    url: "https://dramarianadornelles.vercel.app",
    niche: { pt: "Harmonização facial", en: "Facial harmonization", es: "Armonización facial" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "movement-estudio-de-artes",
    name: "Movement Estúdio de Artes",
    url: "https://movement-estudio-de-artes.vercel.app",
    niche: { pt: "Estúdio de dança", en: "Dance studio", es: "Estudio de danza" },
    city: "Campo Bom, RS",
  },
  {
    slug: "onconcept-hair-spa",
    name: "OnConcept Hair & Spa",
    url: "https://onconcept-hair-spa.vercel.app",
    niche: { pt: "Hair & Spa", en: "Hair & Spa", es: "Hair & Spa" },
    city: "Campo Bom, RS",
  },
  {
    slug: "hugentobler-odontologia",
    name: "Hugentobler Odontologia",
    url: "https://hugentobler-odontologia.vercel.app",
    niche: { pt: "Odontologia", en: "Dentistry", es: "Odontología" },
    city: "Estância Velha, RS",
  },
  {
    slug: "construtora-djokathe",
    name: "Construtora Djokathe",
    url: "https://construtora-djokathe.vercel.app",
    niche: { pt: "Construtora", en: "Construction company", es: "Constructora" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "piscinas-do-vale",
    name: "Piscinas do Vale",
    url: "https://piscinas-do-vale-sigma.vercel.app",
    niche: { pt: "Piscinas", en: "Pools", es: "Piscinas" },
    city: "Vale do Sinos, RS",
  },
  {
    slug: "golden-key-pet-house",
    name: "Golden Key Pet House",
    url: "https://golden-key-pet-house.vercel.app",
    niche: { pt: "Creche e hospedagem pet", en: "Pet daycare & boarding", es: "Guardería y hospedaje pet" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "daniel-premium-motos",
    name: "Daniel Premium Motos",
    url: "https://daniel-premium-motos.vercel.app",
    niche: { pt: "Oficina de motos", en: "Motorcycle workshop", es: "Taller de motos" },
    city: "Novo Hamburgo, RS",
  },
  {
    slug: "vigore-marmores",
    name: "Vigore Mármores",
    url: "https://vigore-marmores.vercel.app",
    niche: { pt: "Marmoraria", en: "Stone & marble", es: "Marmolería" },
    city: "Novo Hamburgo, RS",
  },
];
