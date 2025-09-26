export type VetService = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: 'consulta' | 'vacina' | 'procedimento' | 'emergencia';
  available: boolean;
};

export const vetServices: VetService[] = [
  {
    id: 'consulta-geral',
    name: 'Consulta Veterinária Geral',
    description: 'Exame clínico completo, orientações sobre alimentação, cuidados preventivos e diagnósticos iniciais.',
    price: 80.00,
    duration: '30-45 min',
    category: 'consulta',
    available: true
  },
  {
    id: 'consulta-retorno',
    name: 'Consulta de Retorno',
    description: 'Acompanhamento de casos já atendidos, reavaliação de tratamentos em andamento.',
    price: 50.00,
    duration: '20-30 min',
    category: 'consulta',
    available: true
  },
  {
    id: 'vacina-v10',
    name: 'Vacina V10 (Cães)',
    description: 'Proteção contra 10 doenças: cinomose, hepatite, parvovirose, parainfluenza, adenovírus, coronavírus e leptospirose (4 sorovares).',
    price: 45.00,
    duration: '15 min',
    category: 'vacina',
    available: true
  },
  {
    id: 'vacina-triplice-felina',
    name: 'Vacina Tríplice Felina',
    description: 'Proteção contra rinotraqueíte viral, calicivírus e panleucopenia felina.',
    price: 42.00,
    duration: '15 min',
    category: 'vacina',
    available: true
  },
  {
    id: 'vacina-antirabica',
    name: 'Vacina Antirrábica',
    description: 'Imunização contra raiva, obrigatória por lei para cães e gatos.',
    price: 25.00,
    duration: '10 min',
    category: 'vacina',
    available: true
  },
  {
    id: 'vermifugacao',
    name: 'Vermifugação',
    description: 'Aplicação de vermífugo de amplo espectro, com orientações sobre dosagem e repetição.',
    price: 35.00,
    duration: '15 min',
    category: 'procedimento',
    available: true
  },
  {
    id: 'aplicacao-antipulgas',
    name: 'Aplicação de Antipulgas/Carrapatos',
    description: 'Aplicação de medicamento para controle de pulgas e carrapatos, orientações preventivas.',
    price: 40.00,
    duration: '15 min',
    category: 'procedimento',
    available: true
  },
  {
    id: 'corte-unha',
    name: 'Corte de Unha',
    description: 'Corte seguro das unhas com equipamento adequado, orientações para manutenção caseira.',
    price: 20.00,
    duration: '10 min',
    category: 'procedimento',
    available: true
  },
  {
    id: 'limpeza-ouvido',
    name: 'Limpeza de Ouvido',
    description: 'Higienização completa dos ouvidos, remoção de cerume e orientações preventivas.',
    price: 25.00,
    duration: '15 min',
    category: 'procedimento',
    available: true
  },
  {
    id: 'atendimento-emergencia',
    name: 'Atendimento de Emergência',
    description: 'Primeiro atendimento para casos urgentes durante horário comercial.',
    price: 120.00,
    duration: '60 min',
    category: 'emergencia',
    available: true
  }
];

export const vetSchedule = {
  days: 'Segunda a Sexta',
  hours: '08:00 às 17:00',
  saturday: 'Sábado: 08:00 às 12:00',
  notes: [
    'Atendimento apenas com agendamento prévio',
    'Emergências durante horário comercial',
    'Traga carteira de vacinação se houver',
    'Para cirurgias, consulte disponibilidade'
  ]
};

export function getServicesByCategory(category: string) {
  return vetServices.filter(s => s.category === category);
}