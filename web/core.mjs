export const dimensions = [
  { key: 'focus', label: 'Foco', weight: 25 },
  { key: 'distractions', label: 'Resposta a distrações', weight: 20 },
  { key: 'recovery', label: 'Recuperação', weight: 20 },
  { key: 'commands', label: 'Comandos', weight: 20 },
  { key: 'welfare', label: 'Bem-estar', weight: 15 },
];

export const stages = ['Filhote', 'Socialização', 'Treinamento', 'Avaliação final', 'Concluído'];
export const statuses = ['Ativo', 'Em observação', 'Pausado', 'Concluído'];
export const STORAGE_KEY = 'caninevision:records:v1';

export function scoreAssessment(ratings) {
  if (!ratings || dimensions.some(({ key }) => !Number.isInteger(Number(ratings[key])) || Number(ratings[key]) < 1 || Number(ratings[key]) > 5)) {
    throw new Error('Informe uma nota de 1 a 5 para cada critério.');
  }
  return Math.round(dimensions.reduce((total, { key, weight }) => total + ((Number(ratings[key]) - 1) / 4) * weight, 0));
}

export function scoreBand(score) {
  if (score == null) return { label: 'Sem avaliação', tone: 'neutral' };
  if (score >= 75) return { label: 'Evolução consistente', tone: 'good' };
  if (score >= 50) return { label: 'Acompanhar de perto', tone: 'watch' };
  return { label: 'Rever plano', tone: 'risk' };
}

export function latestAssessment(assessments, dogId) {
  return assessments.filter(item => item.dogId === dogId).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))[0] ?? null;
}

export function dueState(dueDate, today = new Date().toISOString().slice(0, 10)) {
  if (!dueDate) return 'none';
  const diff = Math.round((Date.parse(`${dueDate}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000);
  if (diff < 0) return 'overdue';
  if (diff <= 14) return 'soon';
  return 'later';
}

export function emptyData() {
  return { version: 1, dogs: [], assessments: [], training: [], health: [], goals: [] };
}

export function normalizeData(input) {
  if (!input || typeof input !== 'object' || input.version !== 1) throw new Error('Arquivo de dados incompatível.');
  const data = emptyData();
  const validDate = value => !value || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T12:00:00Z`)));
  for (const key of ['dogs', 'assessments', 'training', 'health', 'goals']) {
    if (!Array.isArray(input[key]) || input[key].length > 5000) throw new Error(`Lista ${key} inválida.`);
    data[key] = input[key].filter(row => row && typeof row === 'object' && typeof row.id === 'string');
    if (data[key].length !== input[key].length || new Set(data[key].map(row => row.id)).size !== data[key].length) throw new Error(`Identificadores inválidos em ${key}.`);
  }
  if (data.dogs.some(dog => !dog.name || typeof dog.name !== 'string')) throw new Error('Há cães sem nome no arquivo.');
  if (data.dogs.some(dog => !validDate(dog.birthDate) || !validDate(dog.startDate) || (dog.photo && (typeof dog.photo !== 'string' || !dog.photo.startsWith('data:image/jpeg;base64,'))))) throw new Error('Perfil de cão inválido.');
  const dogIds = new Set(data.dogs.map(dog => dog.id));
  if (['assessments', 'training', 'health', 'goals'].some(key => data[key].some(row => !dogIds.has(row.dogId)))) {
    throw new Error('O arquivo contém registros sem cão correspondente.');
  }
  if (data.assessments.some(row => !validDate(row.date) || dimensions.some(d => !Number.isInteger(Number(row.ratings?.[d.key])) || Number(row.ratings[d.key]) < 1 || Number(row.ratings[d.key]) > 5))) throw new Error('Avaliação inválida.');
  if (data.training.some(row => !validDate(row.date) || !validDate(row.nextDate) || !Number.isFinite(Number(row.minutes)) || Number(row.minutes) < 1 || Number(row.minutes) > 600)) throw new Error('Treinamento inválido.');
  if (data.health.some(row => !validDate(row.date) || !validDate(row.dueDate))) throw new Error('Registro de saúde inválido.');
  if (data.goals.some(row => !validDate(row.targetDate))) throw new Error('Meta inválida.');
  return data;
}

export function demoData() {
  const today = new Date();
  const ago = days => new Date(today.getTime() - days * 86400000).toISOString().slice(0, 10);
  const ahead = days => new Date(today.getTime() + days * 86400000).toISOString().slice(0, 10);
  return {
    version: 1,
    dogs: [
      { id: 'demo-luna', name: 'Luna', breed: 'Labrador', birthDate: ago(520), startDate: ago(180), trainer: 'Equipe exemplo', stage: 'Treinamento', status: 'Ativo', notes: 'Perfil fictício para explorar o painel.' },
      { id: 'demo-bento', name: 'Bento', breed: 'Golden retriever', birthDate: ago(370), startDate: ago(105), trainer: 'Equipe exemplo', stage: 'Socialização', status: 'Em observação', notes: 'Perfil fictício para explorar o painel.' },
      { id: 'demo-nina', name: 'Nina', breed: 'Labrador', birthDate: ago(690), startDate: ago(260), trainer: 'Equipe exemplo', stage: 'Avaliação final', status: 'Ativo', notes: 'Perfil fictício para explorar o painel.' },
    ],
    assessments: [
      { id: 'a1', dogId: 'demo-luna', date: ago(4), evaluator: 'Instrutor exemplo', ratings: { focus: 4, distractions: 4, recovery: 5, commands: 4, welfare: 5 }, note: 'Recuperou o foco após estímulos leves.', createdAt: ago(4) },
      { id: 'a2', dogId: 'demo-luna', date: ago(42), evaluator: 'Instrutor exemplo', ratings: { focus: 3, distractions: 3, recovery: 4, commands: 3, welfare: 5 }, note: 'Linha de base fictícia.', createdAt: ago(42) },
      { id: 'a3', dogId: 'demo-bento', date: ago(3), evaluator: 'Instrutor exemplo', ratings: { focus: 3, distractions: 2, recovery: 3, commands: 3, welfare: 4 }, note: 'Planejar exposição gradual a ambientes movimentados.', createdAt: ago(3) },
      { id: 'a4', dogId: 'demo-nina', date: ago(9), evaluator: 'Instrutor exemplo', ratings: { focus: 5, distractions: 4, recovery: 4, commands: 5, welfare: 5 }, note: 'Revisão final de rotina.', createdAt: ago(9) },
    ],
    training: [
      { id: 't1', dogId: 'demo-luna', date: ago(2), module: 'Obediência', minutes: 35, result: 'Concluído', notes: 'Executou comandos com distração moderada.', nextDate: ahead(5) },
      { id: 't2', dogId: 'demo-bento', date: ago(6), module: 'Socialização', minutes: 25, result: 'Repetir', notes: 'Exposição gradual recomendada.', nextDate: ahead(2) },
      { id: 't3', dogId: 'demo-nina', date: ago(8), module: 'Trajeto', minutes: 45, result: 'Concluído', notes: 'Percurso simulado.', nextDate: ahead(8) },
    ],
    health: [
      { id: 'h1', dogId: 'demo-luna', date: ago(90), type: 'Vacinação', provider: 'Clínica exemplo', notes: 'Registro demonstrativo.', dueDate: ahead(10) },
      { id: 'h2', dogId: 'demo-bento', date: ago(20), type: 'Consulta', provider: 'Clínica exemplo', notes: 'Registro demonstrativo.', dueDate: ahead(40) },
    ],
    goals: [
      { id: 'g1', dogId: 'demo-bento', title: 'Manter foco em ambiente urbano', targetDate: ahead(28), done: false },
      { id: 'g2', dogId: 'demo-luna', title: 'Responder ao comando de parada', targetDate: ahead(14), done: true },
    ],
  };
}
