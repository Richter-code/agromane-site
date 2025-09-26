export type Store = {
  slug: string;
  name: string;
  address: string;
  neighborhood: string;
  city: string;
  uf: string;
  cep?: string;
  phone?: string;
  whatsapp?: string;
  mapsUrl: string;
  hasVet?: boolean;
  hours?: string[];
};

export const stores: Store[] = [
  {
    slug: "centro",
    name: "Agropecuária do Mané — Centro",
    address: "Rua São José, 1121",
    neighborhood: "Centro",
    city: "Piracicaba",
    uf: "SP",
    cep: "13419-250",
    phone: "(19) 3437-7777",
    whatsapp: "(19) 99778-0777",
    mapsUrl: "https://maps.google.com/?q=Rua%20S%C3%A3o%20Jos%C3%A9%2C%201121%20Piracicaba%20SP",
    hasVet: false,
    hours: ["Seg–Sáb 08:00–18:00 (a confirmar)"]
  },
  {
    slug: "vila-independencia",
    name: "Agropecuária do Mané — Vila Independência",
    address: "Av. Prof. Alberto Vollet Sachs, 3223",
    neighborhood: "Vila Independência",
    city: "Piracicaba",
    uf: "SP",
    cep: "13418-385",
    phone: "(19) 3422-6666",
    whatsapp: "(19) 99422-6666",
    mapsUrl: "https://maps.google.com/?q=Av.%20Prof.%20Alberto%20Vollet%20Sachs%2C%203223%20Piracicaba%20SP",
    hasVet: true,
    hours: ["Segunda a Sexta: 08:00–17:00", "Sábado: 08:00–12:00"]
  },
  {
    slug: "nova-piracicaba",
    name: "Agropecuária do Mané — Nova Piracicaba",
    address: "Av. Pres. Kennedy, 356",
    neighborhood: "Nova Piracicaba",
    city: "Piracicaba",
    uf: "SP",
    whatsapp: "(19) 99555-0100",
    mapsUrl: "https://maps.google.com/?q=Av.%20Pres.%20Kennedy%2C%20356%20Piracicaba%20SP",
    hours: ["Seg–Sáb 08:00–18:00"]
  },
  {
    slug: "dois-corregos",
    name: "Agropecuária do Mané — Dois Córregos",
    address: "Av. Dois Córregos, 209",
    neighborhood: "Piracicamirim",
    city: "Piracicaba",
    uf: "SP",
    whatsapp: "(19) 99555-0200",
    mapsUrl: "https://maps.google.com/?q=Av.%20Dois%20C%C3%B3rregos%2C%20209%20Piracicaba%20SP",
    hours: ["Seg–Sáb 08:00–18:00"]
  },
  {
    slug: "santa-terezinha",
    name: "Agropecuária do Mané — Santa Terezinha",
    address: "R. Virgílio da Silva Fagundes, 675",
    neighborhood: "Santa Terezinha",
    city: "Piracicaba",
    uf: "SP",
    whatsapp: "(19) 99555-0300",
    mapsUrl: "https://maps.google.com/?q=R.%20Virg%C3%ADlio%20da%20Silva%20Fagundes%2C%20675%20Piracicaba%20SP",
    hours: ["Seg–Sáb 08:00–18:00"]
  },
  {
    slug: "reserva-santa-rosa",
    name: "Agropecuária do Mané — Reserva / Santa Rosa",
    address: "Av. Santa Rosa (Reserva) — nº a confirmar",
    neighborhood: "Santa Rosa",
    city: "Piracicaba",
    uf: "SP",
    whatsapp: "(19) 99555-0400",
    mapsUrl: "https://maps.google.com/?q=Santa%20Rosa%20Piracicaba%20SP",
    hours: ["Seg–Sáb 08:00–18:00"]
  },
  {
    slug: "unidade-7",
    name: "Agropecuária do Mané — Unidade 7",
    address: "Endereço a confirmar",
    neighborhood: "—",
    city: "Piracicaba",
    uf: "SP",
    whatsapp: "(19) 99555-0500",
    mapsUrl: "https://maps.google.com/?q=Piracicaba%20SP",
    hours: ["Seg–Sáb 08:00–18:00"]
  }
];