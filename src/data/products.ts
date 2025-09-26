export type Product = {
  id: string;
  name: string;
  category: 'pet' | 'piscina' | 'jardim' | 'veterinario';
  subcategory: string;
  price: number;
  unit: string;
  description?: string;
  brand?: string;
  available: boolean;
};

export const products: Product[] = [
  // Pet - Rações
  {
    id: 'racao-golden-adulto-15kg',
    name: 'Ração Golden Fórmula Cães Adultos',
    category: 'pet',
    subcategory: 'Rações para Cães',
    price: 89.90,
    unit: '15kg',
    description: 'Ração super premium para cães adultos de todas as raças',
    brand: 'Golden',
    available: true
  },
  {
    id: 'racao-royal-canin-gatos-10kg',
    name: 'Royal Canin Indoor Adult',
    category: 'pet',
    subcategory: 'Rações para Gatos',
    price: 145.50,
    unit: '10kg',
    description: 'Ração para gatos adultos que vivem em ambientes internos',
    brand: 'Royal Canin',
    available: true
  },
  {
    id: 'racao-special-dog-20kg',
    name: 'Special Dog Premium Adultos',
    category: 'pet',
    subcategory: 'Rações para Cães',
    price: 65.90,
    unit: '20kg',
    description: 'Ração premium para cães adultos',
    brand: 'Special Dog',
    available: true
  },

  // Pet - Higiene
  {
    id: 'shampoo-sanol-neutralizador',
    name: 'Shampoo Sanol Neutralizador de Odores',
    category: 'pet',
    subcategory: 'Higiene e Beleza',
    price: 18.90,
    unit: '500ml',
    description: 'Remove odores desagradáveis dos pelos',
    brand: 'Sanol',
    available: true
  },
  {
    id: 'condicionador-pelos-longos',
    name: 'Condicionador para Pelos Longos',
    category: 'pet',
    subcategory: 'Higiene e Beleza',
    price: 22.50,
    unit: '500ml',
    brand: 'Pet Society',
    available: true
  },

  // Pet - Acessórios
  {
    id: 'coleira-nylon-m',
    name: 'Coleira de Nylon Ajustável',
    category: 'pet',
    subcategory: 'Coleiras e Guias',
    price: 15.90,
    unit: 'Tamanho M',
    description: 'Coleira resistente e confortável',
    available: true
  },
  {
    id: 'cama-ortopedica-g',
    name: 'Cama Ortopédica para Cães',
    category: 'pet',
    subcategory: 'Camas e Casinhas',
    price: 89.90,
    unit: 'Grande',
    description: 'Cama com espuma ortopédica para maior conforto',
    available: true
  },

  // Piscina
  {
    id: 'cloro-granulado-10kg',
    name: 'Cloro Granulado HTH',
    category: 'piscina',
    subcategory: 'Produtos Químicos',
    price: 45.90,
    unit: '10kg',
    description: 'Cloro para desinfecção da água',
    brand: 'HTH',
    available: true
  },
  {
    id: 'algicida-quartzo-1l',
    name: 'Algicida Quartzo',
    category: 'piscina',
    subcategory: 'Produtos Químicos',
    price: 28.90,
    unit: '1L',
    description: 'Previne e elimina algas da piscina',
    brand: 'Quartzo',
    available: true
  },
  {
    id: 'teste-ph-cloro',
    name: 'Kit Teste pH e Cloro',
    category: 'piscina',
    subcategory: 'Testes e Análises',
    price: 35.00,
    unit: 'Kit',
    description: 'Kit completo para análise da água',
    available: true
  },

  // Jardim
  {
    id: 'substrato-carolina-40l',
    name: 'Substrato Carolina Soil',
    category: 'jardim',
    subcategory: 'Substratos',
    price: 18.90,
    unit: '40L',
    description: 'Substrato premium para plantas',
    brand: 'Carolina Soil',
    available: true
  },
  {
    id: 'adubo-forth-jardim-2kg',
    name: 'Adubo Forth Jardim',
    category: 'jardim',
    subcategory: 'Adubos',
    price: 24.90,
    unit: '2kg',
    description: 'Adubo NPK para jardins residenciais',
    brand: 'Forth',
    available: true
  },
  {
    id: 'regador-plastico-5l',
    name: 'Regador Plástico',
    category: 'jardim',
    subcategory: 'Ferramentas',
    price: 12.90,
    unit: '5L',
    description: 'Regador resistente com bico removível',
    available: true
  },

  // Veterinário
  {
    id: 'consulta-veterinaria',
    name: 'Consulta Veterinária',
    category: 'veterinario',
    subcategory: 'Consultas',
    price: 80.00,
    unit: 'consulta',
    description: 'Consulta completa com veterinário especializado',
    available: true
  },
  {
    id: 'vacina-v10-caes',
    name: 'Vacina V10 para Cães',
    category: 'veterinario',
    subcategory: 'Vacinas',
    price: 45.00,
    unit: 'dose',
    description: 'Vacina múltipla para proteção completa',
    available: true
  },
  {
    id: 'vacina-triplice-gatos',
    name: 'Vacina Tríplice Felina',
    category: 'veterinario',
    subcategory: 'Vacinas',
    price: 42.00,
    unit: 'dose',
    description: 'Proteção contra rinotraqueíte, calicivírus e panleucopenia',
    available: true
  },
  {
    id: 'vermifugo-caes-20ml',
    name: 'Vermífugo Drontal Plus',
    category: 'veterinario',
    subcategory: 'Medicamentos',
    price: 35.90,
    unit: '20ml',
    description: 'Vermífugo de amplo espectro',
    brand: 'Drontal',
    available: true
  },
  {
    id: 'antipulgas-bravecto',
    name: 'Antipulgas Bravecto',
    category: 'veterinario',
    subcategory: 'Medicamentos',
    price: 89.90,
    unit: 'comprimido',
    description: 'Proteção por 3 meses contra pulgas e carrapatos',
    brand: 'Bravecto',
    available: true
  }
];

export const categories = [
  { id: 'pet', name: 'Pet', icon: '🐕' },
  { id: 'piscina', name: 'Piscina', icon: '🏊‍♂️' },
  { id: 'jardim', name: 'Jardim', icon: '🌱' },
  { id: 'veterinario', name: 'Veterinário', icon: '🩺' }
];

export function getProductsByCategory(category: string) {
  return products.filter(p => p.category === category);
}

export function getProductById(id: string) {
  return products.find(p => p.id === id);
}