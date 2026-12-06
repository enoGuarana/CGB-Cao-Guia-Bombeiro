export const dimensions = [
  { key: 'focus', label: 'Foco', weight: 25 },
  { key: 'distractions', label: 'Resposta a distrações', weight: 20 },
  { key: 'recovery', label: 'Recuperação', weight: 20 },
  { key: 'commands', label: 'Comandos', weight: 20 },
  { key: 'welfare', label: 'Bem-estar', weight: 15 },
];

export const stages = ['Filhote', 'Socialização', 'Treinamento', 'Avaliação final', 'Concluído'];
export const statuses = ['Ativo', 'Em observação', 'Pausado', 'Concluído'];
export const socialQuestions = [
  { key: 'sleep', section: 'Casa', label: 'Onde o filhote dorme?', type: 'text' },
  { key: 'alone', section: 'Casa', label: 'Como reage quando fica sozinho?', options: ['Calmo', 'Late', 'Rói objetos', 'Cava', 'Outro'] },
  { key: 'cleanDay', section: 'Casa', label: 'Mantém-se limpo durante o dia?', options: ['Sim', 'Normalmente', 'Não'] },
  { key: 'cleanNight', section: 'Casa', label: 'Mantém-se limpo durante a noite?', options: ['Sim', 'Normalmente', 'Não'] },
  { key: 'visitors', section: 'Casa', label: 'Reação a visitantes', options: ['Amigável', 'Cauteloso', 'Agitado', 'Evita'] },
  { key: 'pets', section: 'Casa', label: 'Reação a outros animais em casa', options: ['Amigável', 'Cauteloso', 'Ignora', 'Evita'] },
  { key: 'food', section: 'Casa', label: 'Comportamento perto de comida e objetos', options: ['Calmo', 'Tenta roubar', 'Rosna', 'Outro'] },
  { key: 'foodSteal', section: 'Casa', label: 'Tenta pegar comida sem permissão?', options: ['Sim', 'Não'] },
  { key: 'foodStealDetails', section: 'Casa', label: 'Contexto da tentativa de pegar comida', type: 'text', optional: true },
  { key: 'foodGuarding', section: 'Casa', label: 'Protege tigela, comida ou brinquedos?', options: ['Sim', 'Não'] },
  { key: 'foodGuardDetails', section: 'Casa', label: 'Contexto da proteção de recursos', type: 'text', optional: true },
  { key: 'recall', section: 'Casa', label: 'Resposta ao chamado', options: ['Imediata', 'Lenta', 'Inconsistente'] },
  { key: 'grooming', section: 'Casa', label: 'Reação à escovação e manejo', options: ['Calmo', 'Agitado', 'Resistente', 'Outro'] },
  { key: 'triggers', section: 'Casa', label: 'Estímulos que causaram reação negativa', type: 'text' },
  { key: 'bathroom', section: 'Casa', label: 'Onde costuma fazer necessidades?', options: ['Grama', 'Concreto', 'Outro'] },
  { key: 'lead', section: 'Passeios', label: 'Caminha com a guia', options: ['Bem', 'Lentamente', 'Puxa', 'Resiste'] },
  { key: 'bandana', section: 'Passeios', label: 'Reação ao equipamento de identificação', options: ['Confiante', 'Hesitante', 'Incomodado'] },
  { key: 'adults', section: 'Passeios', label: 'Reação a adultos', options: ['Amigável', 'Ignora', 'Cauteloso', 'Reativo'] },
  { key: 'children', section: 'Passeios', label: 'Reação a crianças', options: ['Amigável', 'Ignora', 'Cauteloso', 'Reativo'] },
  { key: 'noise', section: 'Passeios', label: 'Reação a ruídos repentinos', type: 'text' },
  { key: 'otherDogs', section: 'Passeios', label: 'Reação a outros cães', options: ['Amigável', 'Ignora', 'Cauteloso', 'Persegue', 'Reativo'] },
  { key: 'otherAnimals', section: 'Passeios', label: 'Reação a outros animais', options: ['Amigável', 'Ignora', 'Cauteloso', 'Persegue', 'Reativo'] },
  { key: 'newPlaces', section: 'Passeios', label: 'Ambientes novos', options: ['Confiante', 'Hesitante', 'Preocupado'] },
  { key: 'stores', section: 'Passeios', label: 'Entrada em lojas', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'escalators', section: 'Passeios', label: 'Escadas rolantes', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'elevators', section: 'Passeios', label: 'Elevadores', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'openStairs', section: 'Passeios', label: 'Escadas abertas', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'closedStairs', section: 'Passeios', label: 'Escadas fechadas', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'grates', section: 'Passeios', label: 'Grades e tampas no piso', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'stairs', section: 'Passeios', label: 'Escadas, elevadores e escadas rolantes', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'lightTraffic', section: 'Passeios', label: 'Tráfego leve', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'heavyTraffic', section: 'Passeios', label: 'Tráfego intenso', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'traffic', section: 'Passeios', label: 'Tráfego e ruas movimentadas', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'novelObjects', section: 'Passeios', label: 'Objetos novos ou incomuns', options: ['Confiante', 'Hesitante', 'Preocupado', 'Não observado'] },
  { key: 'vehicle', section: 'Passeios', label: 'Comportamento em veículos', type: 'text' },
  { key: 'carLocation', section: 'Passeios', label: 'Onde fica dentro do veículo?', type: 'text' },
  { key: 'bathroomWalk', section: 'Passeios', label: 'Necessidades durante o passeio', options: ['Regularmente', 'Às vezes', 'Nunca'] },
  { key: 'scareRecovery', section: 'Passeios', label: 'Recuperação após um susto', options: ['Não ocorreu', 'Imediata', 'Até 15 minutos', 'Mais de 15 minutos'] },
  { key: 'scareCause', section: 'Passeios', label: 'O que causou o susto?', type: 'text', optional: true },
  { key: 'walkingSide', section: 'Passeios', label: 'Lado preferido na caminhada', options: ['Esquerda', 'Direita', 'Ambos'] },
  { key: 'chasing', section: 'Passeios', label: 'Tenta perseguir animais ou objetos?', options: ['Não', 'Às vezes', 'Frequentemente'] },
  { key: 'chasingTargets', section: 'Passeios', label: 'O que tenta perseguir?', type: 'text', optional: true },
  { key: 'walkComments', section: 'Passeios', label: 'Comentários adicionais sobre o passeio', type: 'text', optional: true },
];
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
  return {
    version: 2, dogs: [], assessments: [], training: [], health: [], goals: [],
    families: [], familyLinks: [], litters: [], feedTypes: [], feedMovements: [],
    socialReports: [], weights: [], heatCycles: [], attachments: [],
    trainingBlocks: [], trainingSessions: [], team: [], profile: { name: '', role: 'Instrutor' },
  };
}

export function normalizeData(input) {
  if (!input || typeof input !== 'object' || ![1, 2].includes(input.version)) throw new Error('Arquivo de dados incompatível.');
  const data = emptyData();
  const validDate = value => !value || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T12:00:00Z`)));
  const baseKeys = ['dogs', 'assessments', 'training', 'health', 'goals'];
  const extraKeys = ['families', 'familyLinks', 'litters', 'feedTypes', 'feedMovements', 'socialReports', 'weights', 'heatCycles', 'attachments', 'trainingBlocks', 'trainingSessions', 'team'];
  for (const key of [...baseKeys, ...extraKeys]) {
    const source = input[key] ?? (extraKeys.includes(key) ? [] : null);
    if (!Array.isArray(source) || source.length > 5000) throw new Error(`Lista ${key} inválida.`);
    data[key] = source.filter(row => row && typeof row === 'object' && typeof row.id === 'string');
    if (data[key].length !== source.length || new Set(data[key].map(row => row.id)).size !== data[key].length) throw new Error(`Identificadores inválidos em ${key}.`);
  }
  if (input.profile && typeof input.profile === 'object') data.profile = { name: String(input.profile.name || '').slice(0, 80), role: String(input.profile.role || 'Instrutor').slice(0, 40) };
  if (data.dogs.some(dog => !dog.name || typeof dog.name !== 'string')) throw new Error('Há cães sem nome no arquivo.');
  if (data.dogs.some(dog => !validDate(dog.birthDate) || !validDate(dog.startDate) || (dog.photo && (typeof dog.photo !== 'string' || !dog.photo.startsWith('data:image/jpeg;base64,'))))) throw new Error('Perfil de cão inválido.');
  const dogIds = new Set(data.dogs.map(dog => dog.id));
  if (['assessments', 'training', 'health', 'goals', 'familyLinks', 'socialReports', 'weights', 'heatCycles', 'attachments', 'trainingSessions'].some(key => data[key].some(row => !dogIds.has(row.dogId)))) {
    throw new Error('O arquivo contém registros sem cão correspondente.');
  }
  if (data.assessments.some(row => !validDate(row.date) || dimensions.some(d => !Number.isInteger(Number(row.ratings?.[d.key])) || Number(row.ratings[d.key]) < 1 || Number(row.ratings[d.key]) > 5))) throw new Error('Avaliação inválida.');
  if (data.training.some(row => !validDate(row.date) || !validDate(row.nextDate) || !Number.isFinite(Number(row.minutes)) || Number(row.minutes) < 1 || Number(row.minutes) > 600)) throw new Error('Treinamento inválido.');
  if (data.health.some(row => !validDate(row.date) || !validDate(row.dueDate))) throw new Error('Registro de saúde inválido.');
  if (data.goals.some(row => !validDate(row.targetDate))) throw new Error('Meta inválida.');
  if (data.families.some(row => !row.name || typeof row.name !== 'string')) throw new Error('Família inválida.');
  if (data.families.some(row => !validDate(row.nextWithdrawalDate))) throw new Error('Data de retirada inválida.');
  const familyIds = new Set(data.families.map(row => row.id));
  if (data.familyLinks.some(row => !familyIds.has(row.familyId) || !validDate(row.startDate) || !validDate(row.endDate))) throw new Error('Vínculo familiar inválido.');
  if (data.litters.some(row => !row.letter || !validDate(row.birthDate) || !validDate(row.matingDate) || !validDate(row.fertilizationDate))) throw new Error('Ninhada inválida.');
  const litterIds = new Set(data.litters.map(row => row.id));
  if (data.dogs.some(row => (row.litterId && !litterIds.has(row.litterId)) || (row.familyId && !familyIds.has(row.familyId)))) throw new Error('Cão vinculado a família ou ninhada inexistente.');
  if (data.feedTypes.some(row => !row.name || !Number.isFinite(Number(row.bagWeightKg)) || Number(row.bagWeightKg) <= 0)) throw new Error('Tipo de ração inválido.');
  const feedIds = new Set(data.feedTypes.map(row => row.id));
  if (data.feedMovements.some(row => !feedIds.has(row.typeId) || !['restock', 'consume', 'withdraw'].includes(row.kind) || !validDate(row.date) || !Number.isInteger(Number(row.bags)) || Number(row.bags) <= 0 || (row.familyId && !familyIds.has(row.familyId)) || (row.kind === 'withdraw' && !row.familyId))) throw new Error('Movimentação de ração inválida.');
  if (data.feedTypes.some(row => feedStock(data, row.id) < 0)) throw new Error('O arquivo produziria estoque negativo.');
  if (data.socialReports.some(row => !/^\d{4}-\d{2}$/.test(row.month || '') || !['draft', 'complete'].includes(row.status))) throw new Error('Relatório de socialização inválido.');
  if (data.weights.some(row => !validDate(row.date) || !Number.isFinite(Number(row.kg)) || Number(row.kg) <= 0)) throw new Error('Pesagem inválida.');
  if (data.heatCycles.some(row => !validDate(row.startDate) || !validDate(row.endDate))) throw new Error('Registro de cio inválido.');
  if (data.attachments.some(row => !['photo', 'document'].includes(row.kind) || typeof row.data !== 'string' || !/^data:(image\/(jpeg|png|webp)|application\/pdf);base64,/.test(row.data))) throw new Error('Anexo inválido.');
  if (data.trainingBlocks.some(row => !row.name || !Array.isArray(row.exercises))) throw new Error('Bloco de treino inválido.');
  const blockIds = new Set(data.trainingBlocks.map(row => row.id));
  if (data.trainingSessions.some(row => !blockIds.has(row.blockId) || !validDate(row.date) || !row.scores || typeof row.scores !== 'object' || Object.values(row.scores).some(score => !Number.isFinite(Number(score)) || Number(score) < 0 || Number(score) > 100))) throw new Error('Sessão de bloco inválida.');
  if (data.team.some(row => !row.name || typeof row.name !== 'string')) throw new Error('Pessoa da equipe inválida.');
  return data;
}

export function feedStock(data, typeId) {
  return data.feedMovements.filter(row => row.typeId === typeId).reduce((sum, row) => sum + (row.kind === 'restock' ? 1 : -1) * Number(row.bags), 0);
}

export function alertsFor(data, today = new Date().toISOString().slice(0, 10)) {
  const items = [];
  const name = id => data.dogs.find(d => d.id === id)?.name || 'Cão';
  for (const row of data.health) {
    const state = dueState(row.dueDate, today);
    if (state === 'overdue' || state === 'soon') items.push({ id: `health-${row.id}`, category: 'Saúde', severity: state === 'overdue' ? 'critical' : 'warning', title: `${row.type}: ${name(row.dogId)}`, detail: row.dueDate });
  }
  for (const type of data.feedTypes) {
    if (type.active === false) continue;
    const bags = feedStock(data, type.id), minimum = Number(type.minBags || 0);
    if (bags <= minimum) items.push({ id: `feed-${type.id}`, category: 'Ração', severity: bags <= 0 ? 'critical' : 'warning', title: `${type.brand || ''} ${type.name}`.trim(), detail: `${bags} saco(s) disponíveis; mínimo ${minimum}` });
  }
  for (const family of data.families) {
    const state = dueState(family.nextWithdrawalDate, today);
    if (state === 'overdue' || state === 'soon') items.push({ id: `withdrawal-${family.id}`, category: 'Retiradas', severity: state === 'overdue' ? 'warning' : 'info', title: `Retirada: ${family.name}`, detail: family.nextWithdrawalDate });
  }
  for (const dog of data.dogs) {
    if (!dog.birthDate) continue;
    const next = `${today.slice(0, 4)}-${dog.birthDate.slice(5)}`;
    const days = Math.round((Date.parse(`${next}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000);
    if (days >= 0 && days <= 14) items.push({ id: `birthday-${dog.id}`, category: 'Aniversários', severity: 'info', title: `Aniversário: ${dog.name}`, detail: next });
  }
  return items.sort((a, b) => ({ critical: 0, warning: 1, info: 2 })[a.severity] - ({ critical: 0, warning: 1, info: 2 })[b.severity]);
}

export function demoData() {
  const today = new Date();
  const ago = days => new Date(today.getTime() - days * 86400000).toISOString().slice(0, 10);
  const ahead = days => new Date(today.getTime() + days * 86400000).toISOString().slice(0, 10);
  return {
    version: 2,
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
    families: [{ id: 'demo-family', name: 'Família Exemplo', contact: 'Contato fictício', email: '', address: 'Endereço não informado', status: 'Ativa', hasChildren: false, otherPets: '', nextWithdrawalDate: ahead(6), notes: 'Dados fictícios.' }],
    familyLinks: [{ id: 'demo-link', dogId: 'demo-bento', familyId: 'demo-family', startDate: ago(70), endDate: '' }],
    litters: [{ id: 'demo-litter', letter: 'A', birthDate: ago(370), sireId: '', damId: '', notes: 'Ninhada fictícia.' }],
    feedTypes: [{ id: 'demo-feed', brand: 'Marca exemplo', name: 'Adulto', bagWeightKg: 15, minBags: 3, active: true }],
    feedMovements: [{ id: 'demo-restock', typeId: 'demo-feed', kind: 'restock', bags: 8, date: ago(25), familyId: '', notes: '' }, { id: 'demo-withdraw', typeId: 'demo-feed', kind: 'withdraw', bags: 6, date: ago(5), familyId: 'demo-family', notes: '' }],
    socialReports: [{ id: 'demo-social', dogId: 'demo-bento', month: ago(10).slice(0, 7), status: 'complete', answers: { environment: 4, people: 4, sounds: 3, recovery: 3 }, notes: 'Relatório fictício.' }],
    weights: [{ id: 'demo-weight', dogId: 'demo-luna', date: ago(7), kg: 25.2 }],
    heatCycles: [], attachments: [],
    trainingBlocks: [{ id: 'demo-block', name: 'Obediência básica', context: 'Cão-guia', active: true, order: 1, exercises: [{ id: 'demo-exercise', name: 'Parada sob comando' }] }],
    trainingSessions: [{ id: 'demo-block-session', dogId: 'demo-luna', blockId: 'demo-block', date: ago(2), trainer: 'Instrutor exemplo', scores: { 'demo-exercise': 82 }, notes: 'Sessão fictícia.' }],
    team: [{ id: 'demo-team', name: 'Instrutor Exemplo', email: '', role: 'Instrutor', status: 'Ativo' }],
    profile: { name: 'Exploração', role: 'Instrutor' },
  };
}
