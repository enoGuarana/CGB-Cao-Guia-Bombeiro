import { dimensions, stages, statuses, STORAGE_KEY, scoreAssessment, scoreBand, latestAssessment, dueState, emptyData, normalizeData, demoData } from './core.mjs';

const navItems = [
  ['overview', 'Visão geral', '◫'], ['dogs', 'Cães', '♧'], ['assessments', 'Avaliações', '◈'],
  ['training', 'Treinamentos', '◷'], ['health', 'Saúde e cuidados', '♡'], ['reports', 'Relatórios', '▥'],
];
const main = document.querySelector('#main');
const dialog = document.querySelector('#editor');
const content = document.querySelector('#editor-content');
let demo = localStorage.getItem('caninevision:demo') !== 'off';
let localData;
try { localData = normalizeData(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')); }
catch { localData = emptyData(); }
let reportFilter = { dogId: '', from: '', to: '' };
let dogFilter = { query: '', stage: '', status: '' };

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const today = () => new Date().toISOString().slice(0, 10);
const dateText = value => value ? new Date(`${value}T12:00:00`).toLocaleDateString('pt-BR') : '—';
const activeData = () => demo ? demoData() : localData;
const dogName = (data, id) => data.dogs.find(d => d.id === id)?.name || 'Cão removido';
const average = values => values.length ? Math.round(values.reduce((a,b) => a+b, 0) / values.length) : null;
const blank = (title, detail, button = '') => `<div class="empty"><span style="font-size:28px">◇</span><strong>${title}</strong><span>${detail}</span>${button}</div>`;
const badge = (label, tone='neutral') => `<span class="badge ${tone}">${esc(label)}</span>`;
const avatar = dog => `<div class="avatar ${dog.photo ? '' : ''}">${dog.photo ? `<img src="${esc(dog.photo)}" alt="Foto de ${esc(dog.name)}">` : esc(dog.name.slice(0,1).toUpperCase())}</div>`;
const shell = (eyebrow, title, description, action = '') => `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
const editButton = (label, kind, id = '') => `<button class="button primary" data-action="edit" data-kind="${kind}" data-id="${esc(id)}">${label}</button>`;
const notice = () => demo ? `<div class="notice"><strong>Ambiente de demonstração.</strong> Todos os nomes e resultados abaixo são fictícios. Para registrar cães reais neste navegador, clique em “Usar meus registros”.</div>` : `<div class="notice info"><strong>Dados locais neste navegador.</strong> Faça backup em Relatórios. Não há contas, sincronização ou acesso compartilhado.</div>`;
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(localData)); }
  catch { toast('Não foi possível salvar. Exporte um backup e libere espaço no navegador.'); throw new Error('Local storage unavailable'); }
}
function toast(message) {
  const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 3500);
}
function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'overview';
  const [page, id] = hash.split('/');
  return { page: navItems.some(item => item[0] === page) ? page : 'overview', id };
}
function render() {
  const { page, id } = route(), data = activeData();
  document.querySelector('#navigation').innerHTML = navItems.map(([key,label,icon]) => `<a class="nav-link ${page === key ? 'active':''}" href="#${key}" ${page === key ? 'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`).join('');
  document.querySelector('#page-name').textContent = navItems.find(item => item[0] === page)[1];
  const pill = document.querySelector('#workspace-pill'); pill.textContent = demo ? 'DADOS DE EXEMPLO':'MEUS REGISTROS'; pill.classList.toggle('real', !demo);
  document.querySelector('#workspace-toggle').textContent = demo ? 'Usar meus registros':'Explorar exemplo';
  main.innerHTML = ({ overview: viewOverview, dogs: () => viewDogs(id), assessments: viewAssessments, training: viewTraining, health: viewHealth, reports: viewReports })[page](data);
  document.querySelector('#sidebar').classList.remove('open');
  document.querySelector('#menu-button').setAttribute('aria-expanded','false');
}
function viewOverview(data) {
  const assessed = data.dogs.map(d => latestAssessment(data.assessments,d.id)).filter(Boolean);
  const due = data.health.filter(h => ['soon','overdue'].includes(dueState(h.dueDate)));
  const upcoming = data.training.filter(t => t.nextDate && t.nextDate >= today()).sort((a,b) => a.nextDate.localeCompare(b.nextDate));
  const recent = [...data.assessments].sort((a,b) => b.date.localeCompare(a.date)).slice(0,4);
  return `${shell('PAINEL OPERACIONAL','Cada evolução conta.','Acompanhe desenvolvimento, rotina e pontos de atenção em um só lugar.',editButton('＋ Novo cão','dog'))}
    <section class="hero"><div class="hero-copy"><span class="mini-label">CANINEVISION · ACOMPANHAMENTO</span><h2>Da primeira socialização ao próximo desafio.</h2><p>Registre observações reais, veja a trajetória de cada cão e prepare a próxima sessão com contexto.</p><a class="button" href="#dogs">Explorar cães</a></div><div class="hero-image"><img src="./assets/canine-team.webp" alt="Pessoa com um filhote em frente a uma unidade de treinamento"></div></section>
    ${notice()}
    <section class="grid metrics-grid" aria-label="Indicadores"><div class="metric"><span class="metric-icon">♧</span><span class="label">Cães cadastrados</span><strong>${data.dogs.length}</strong><small>${data.dogs.filter(d=>d.status==='Ativo').length} em atividade</small></div><div class="metric"><span class="metric-icon">◈</span><span class="label">Média dos escores</span><strong>${average(assessed.map(a=>scoreAssessment(a.ratings))) ?? '—'}${assessed.length ? '<span style="font-size:16px">/100</span>':''}</strong><small>${assessed.length} com avaliação registrada</small></div><div class="metric"><span class="metric-icon">◷</span><span class="label">Sessões registradas</span><strong>${data.training.length}</strong><small>${data.training.reduce((n,t)=>n+Number(t.minutes||0),0)} minutos de treino</small></div><div class="metric"><span class="metric-icon">♡</span><span class="label">Cuidados pendentes</span><strong>${due.length}</strong><small>Vencidos ou nos próximos 14 dias</small></div></section>
    <div class="grid content-grid"><div><section class="panel"><div class="panel-heading"><h2>Evolução recente</h2><a href="#assessments">Ver avaliações</a></div>${recent.length ? `<div class="list">${recent.map(a => { const s=scoreAssessment(a.ratings); return `<div class="list-item row">${avatar(data.dogs.find(d=>d.id===a.dogId)||{name:'?'})}<div class="item-main"><strong>${esc(dogName(data,a.dogId))}</strong><span>Avaliação em ${dateText(a.date)} · ${esc(a.evaluator || 'Instrutor')}</span></div>${badge(`${s}/100`,scoreBand(s).tone)}</div>`; }).join('')}</div>`:blank('Nenhuma avaliação','Adicione um cão e registre a primeira observação.')}</section><section class="panel"><div class="panel-heading"><h2>Próximos treinamentos</h2><a href="#training">Ver treinamentos</a></div>${upcoming.length ? upcoming.slice(0,4).map(t=>`<div class="list-item row-between"><div><strong>${esc(dogName(data,t.dogId))} · ${esc(t.module)}</strong><div class="muted" style="font-size:11px;margin-top:4px">${dateText(t.nextDate)}</div></div>${badge(t.result)}</div>`).join(''):blank('Agenda livre','Defina a próxima data ao registrar um treino.')}</section></div><div><section class="panel"><div class="panel-heading"><h2>Saúde em atenção</h2><a href="#health">Ver cuidados</a></div>${due.length ? due.sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,5).map(h=>`<div class="list-item row-between"><div><strong>${esc(dogName(data,h.dogId))}</strong><div class="muted" style="font-size:11px;margin-top:4px">${esc(h.type)} · ${dateText(h.dueDate)}</div></div>${badge(dueState(h.dueDate)==='overdue'?'Vencido':'Em breve',dueState(h.dueDate)==='overdue'?'risk':'watch')}</div>`).join(''):blank('Tudo em dia','Nenhum cuidado vencido ou próximo.')}</section><section class="panel"><div class="panel-heading"><h2>Como ler o escore</h2></div><p class="muted" style="font-size:12px;line-height:1.6;margin:0">Cinco critérios recebem notas de 1 a 5. A soma ponderada gera um indicador de 0 a 100 para acompanhar tendência. Não é previsão de sucesso nem decisão de aptidão.</p><a class="text-link" href="#assessments" style="display:block;margin-top:14px">Conhecer os critérios</a></section></div></div>`;
}
function viewDogs(id) {
  const data=activeData();
  if (id) return viewDogDetail(data,id);
  const q=dogFilter.query.toLocaleLowerCase('pt-BR');
  const dogs=data.dogs.filter(d=>(!q||`${d.name} ${d.breed} ${d.trainer}`.toLocaleLowerCase('pt-BR').includes(q))&&(!dogFilter.stage||d.stage===dogFilter.stage)&&(!dogFilter.status||d.status===dogFilter.status));
  return `${shell('PERFIS','Cães em acompanhamento','Histórico e próximos passos de cada jornada.',editButton('＋ Cadastrar cão','dog'))}${notice()}<div class="toolbar"><input class="search" id="dog-search" type="search" placeholder="Buscar por nome, raça ou instrutor" aria-label="Buscar cães" value="${esc(dogFilter.query)}"><div class="toolbar-filters"><select class="field" id="stage-filter" aria-label="Filtrar por etapa"><option value="">Todas as etapas</option>${stages.map(s=>`<option ${dogFilter.stage===s?'selected':''}>${s}</option>`).join('')}</select><select class="field" id="status-filter" aria-label="Filtrar por status"><option value="">Todos os status</option>${statuses.map(s=>`<option ${dogFilter.status===s?'selected':''}>${s}</option>`).join('')}</select></div></div><div class="dog-grid">${dogs.map(d=>{const a=latestAssessment(data.assessments,d.id),score=a?scoreAssessment(a.ratings):null,band=scoreBand(score);return `<article class="dog-card"><div class="card-top">${avatar(d)}<div><h3>${esc(d.name)}</h3><p>${esc(d.breed||'Raça não informada')}</p></div></div><div style="margin-top:15px">${badge(d.status,d.status==='Ativo'?'good':'neutral')}</div><div class="card-facts"><div><span>Etapa atual</span><strong>${esc(d.stage)}</strong></div><div><span>Instrutor</span><strong>${esc(d.trainer||'—')}</strong></div></div><div class="score-line"><div><span class="muted" style="font-size:11px">Último escore</span><div class="score-large">${score??'—'}${score!=null?'<small style="font-size:13px">/100</small>':''}</div></div>${badge(band.label,band.tone)}</div><div class="progress"><span style="width:${score??0}%"></span></div><a class="button outline" style="width:100%;margin-top:17px" href="#dogs/${encodeURIComponent(d.id)}">Ver perfil</a></article>`}).join('')}</div>${dogs.length?'':blank('Nenhum cão encontrado',data.dogs.length?'Tente outro filtro.':'Cadastre o primeiro cão para iniciar o acompanhamento.',data.dogs.length?'':editButton('＋ Cadastrar cão','dog'))}`;
}
function scoreTrend(assessments) {
  if (!assessments.length) return '';
  const points = [...assessments].sort((a,b) => a.date.localeCompare(b.date)).slice(-6);
  const latest = points.at(-1);
  return `<section class="panel"><div class="panel-heading"><h2>Evolução do escore</h2>${badge(`${scoreAssessment(latest.ratings)}/100`,scoreBand(scoreAssessment(latest.ratings)).tone)}</div><div class="bar-chart" role="img" aria-label="Escores por avaliação: ${points.map(a=>`${dateText(a.date)} ${scoreAssessment(a.ratings)} de 100`).join(', ')}">${points.map(a=>`<div class="bar-col"><b>${scoreAssessment(a.ratings)}</b><div class="bar" style="height:${Math.max(4,scoreAssessment(a.ratings))}px"></div><span>${dateText(a.date).slice(0,5)}</span></div>`).join('')}</div><p class="muted" style="font-size:11px;margin:28px 0 0">Compare apenas sessões com critérios e contexto semelhantes.</p></section>`;
}
function viewDogDetail(data,id) {
  const dog=data.dogs.find(d=>d.id===id);
  if (!dog) return shell('PERFIS','Cão não encontrado','Volte para a lista de cães.')+'<a class="button outline" href="#dogs">Voltar</a>';
  const assessments=data.assessments.filter(a=>a.dogId===id).sort((a,b)=>b.date.localeCompare(a.date));
  const sessions=data.training.filter(t=>t.dogId===id).sort((a,b)=>b.date.localeCompare(a.date));
  const health=data.health.filter(h=>h.dogId===id).sort((a,b)=>b.date.localeCompare(a.date));
  const goals=data.goals.filter(g=>g.dogId===id);
  const latest=assessments[0],score=latest?scoreAssessment(latest.ratings):null;
  return `${shell('PERFIS / '+esc(dog.name),esc(dog.name),`${esc(dog.breed||'Raça não informada')} · ${esc(dog.stage)} · ${esc(dog.status)}`,`<a class="button outline" href="#dogs">Voltar aos cães</a>`)}${notice()}<div class="grid dog-detail"><div><section class="panel"><div class="row-between"><div class="dog-summary"><div class="avatar large">${dog.photo?`<img src="${esc(dog.photo)}" alt="Foto de ${esc(dog.name)}">`:esc(dog.name.slice(0,1))}</div><div><h2 style="margin:0">${esc(dog.name)}</h2><span class="muted" style="font-size:12px">${esc(dog.breed||'Raça não informada')}</span></div></div>${!demo?`<button class="button small outline" data-action="edit" data-kind="dog" data-id="${esc(id)}">Editar</button>`:''}</div><div class="detail-facts"><div class="fact"><span>Nascimento</span><strong>${dateText(dog.birthDate)}</strong></div><div class="fact"><span>Entrada</span><strong>${dateText(dog.startDate)}</strong></div><div class="fact"><span>Instrutor</span><strong>${esc(dog.trainer||'—')}</strong></div><div class="fact"><span>Etapa</span><strong>${esc(dog.stage)}</strong></div><div class="fact"><span>Status</span><strong>${esc(dog.status)}</strong></div><div class="fact"><span>Escore atual</span><strong>${score??'—'}${score!=null?'/100':''}</strong></div></div>${dog.notes?`<p class="muted" style="font-size:12px;line-height:1.5;margin-top:21px">${esc(dog.notes)}</p>`:''}</section>${scoreTrend(assessments)}<section class="panel"><div class="panel-heading"><h2>Avaliações</h2>${editButton('＋ Avaliar','assessment',id)}</div>${assessments.length?assessments.map(a=>recordCard('assessment',a,data)).join(''):blank('Sem avaliações','Registre a primeira observação comportamental.')}</section><section class="panel"><div class="panel-heading"><h2>Treinamentos</h2>${editButton('＋ Sessão','training',id)}</div>${sessions.length?sessions.map(t=>recordCard('training',t,data)).join(''):blank('Sem sessões','Registre um treino e a próxima data.')}</section></div><div><section class="panel"><div class="panel-heading"><h2>Metas</h2>${editButton('＋ Meta','goal',id)}</div>${goals.length?goals.map(g=>recordCard('goal',g,data)).join(''):blank('Sem metas','Defina um objetivo observável.')}</section><section class="panel"><div class="panel-heading"><h2>Saúde e cuidados</h2>${editButton('＋ Registro','health',id)}</div>${health.length?health.map(h=>recordCard('health',h,data)).join(''):blank('Sem registros','Inclua consultas, vacinas e retornos.')}</section>${!demo?`<button class="button danger" data-action="delete" data-kind="dog" data-id="${esc(id)}">Excluir cão e histórico</button>`:''}</div></div>`;
}
function recordCard(kind,row,data) {
  const id=esc(row.id),actions=demo?'':`<div class="actions"><button class="button small outline" data-action="edit" data-kind="${kind}" data-id="${id}">Editar</button><button class="button small danger" data-action="delete" data-kind="${kind}" data-id="${id}">Excluir</button></div>`;
  if(kind==='assessment') {const s=scoreAssessment(row.ratings);return `<article class="record-card"><div class="row-between"><div><h3>${esc(dogName(data,row.dogId))} · Avaliação</h3><p>${dateText(row.date)} · ${esc(row.evaluator||'Instrutor não informado')}</p></div>${badge(`${s}/100`,scoreBand(s).tone)}</div><p style="margin-top:9px">${esc(row.note||'Sem observações.')}</p>${actions}</article>`;}
  if(kind==='training') return `<article class="record-card"><div class="row-between"><div><h3>${esc(dogName(data,row.dogId))} · ${esc(row.module)}</h3><p>${dateText(row.date)} · ${Number(row.minutes)} min · Próxima: ${dateText(row.nextDate)}</p></div>${badge(row.result,row.result==='Concluído'?'good':'watch')}</div><p style="margin-top:9px">${esc(row.notes||'Sem observações.')}</p>${actions}</article>`;
  if(kind==='health') {const due=dueState(row.dueDate);return `<article class="record-card"><div class="row-between"><div><h3>${esc(dogName(data,row.dogId))} · ${esc(row.type)}</h3><p>${dateText(row.date)} · Retorno: ${dateText(row.dueDate)}</p></div>${due==='overdue'?badge('Vencido','risk'):due==='soon'?badge('Em breve','watch'):''}</div><p style="margin-top:9px">${esc(row.provider||'Profissional não informado')}${row.notes?' · '+esc(row.notes):''}</p>${actions}</article>`;}
  return `<article class="record-card"><div class="row-between"><div><h3>${esc(row.title)}</h3><p>${esc(dogName(data,row.dogId))} · Prazo: ${dateText(row.targetDate)}</p></div>${badge(row.done?'Concluída':'Em andamento',row.done?'good':'watch')}</div>${actions}</article>`;
}
function viewAssessments(data) {
  const rows=[...data.assessments].sort((a,b)=>b.date.localeCompare(a.date));
  return `${shell('COMPORTAMENTO','Avaliações','Registre critérios observáveis e compare a evolução.',editButton('＋ Nova avaliação','assessment'))}${notice()}<div class="notice info"><strong>Indicador manual, não diagnóstico.</strong> Notas de 1 a 5: foco (25%), resposta a distrações (20%), recuperação (20%), comandos (20%) e bem-estar (15%). O escore é a soma normalizada para 0–100. O instrutor interpreta os dados.</div><div class="grid content-grid"><div><section class="panel"><div class="panel-heading"><h2>Histórico de avaliações</h2><span class="muted" style="font-size:12px">${rows.length} registros</span></div>${rows.length?rows.map(r=>recordCard('assessment',r,data)).join(''):blank('Nenhuma avaliação','Comece com uma observação estruturada.')}</section></div><div><section class="panel"><div class="panel-heading"><h2>O que observar</h2></div>${dimensions.map(d=>`<div class="list-item row-between"><span style="font-size:12px">${esc(d.label)}</span><strong style="font-size:12px;color:#9d1730">${d.weight}%</strong></div>`).join('')}<p class="muted" style="font-size:11px;line-height:1.6">Use a mesma rubrica em sessões comparáveis. O resultado não deve ser usado isoladamente para admitir ou desligar um cão.</p></section></div></div>`;
}
function viewTraining(data) {const rows=[...data.training].sort((a,b)=>b.date.localeCompare(a.date));return `${shell('ROTINA','Treinamentos','Sessões, resultados e próximos encontros.',editButton('＋ Registrar sessão','training'))}${notice()}<section class="panel"><div class="panel-heading"><h2>Histórico de sessões</h2><span class="muted" style="font-size:12px">${rows.length} sessões · ${rows.reduce((n,r)=>n+Number(r.minutes||0),0)} minutos</span></div>${rows.length?rows.map(r=>recordCard('training',r,data)).join(''):blank('Nenhum treino registrado','Cadastre um cão e a primeira sessão.')}</section>`;}
function viewHealth(data) {const rows=[...data.health].sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999'));return `${shell('CUIDADOS','Saúde e cuidados','Um histórico simples de consultas, vacinas e retornos.',editButton('＋ Novo cuidado','health'))}${notice()}<div class="notice info">Este painel guarda datas e observações. Ele não oferece aconselhamento veterinário nem substitui o prontuário clínico.</div><section class="panel"><div class="panel-heading"><h2>Registros e retornos</h2><span class="muted" style="font-size:12px">${rows.length} registros</span></div>${rows.length?rows.map(r=>recordCard('health',r,data)).join(''):blank('Nenhum cuidado registrado','Inclua um atendimento e, se houver, a data de retorno.')}</section>`;}
function viewReports(data) {
  const byDog = row => !reportFilter.dogId || row.dogId === reportFilter.dogId;
  const byDate = row => (!reportFilter.from || (row.date||'') >= reportFilter.from) && (!reportFilter.to || (row.date||'') <= reportFilter.to);
  const assessments=data.assessments.filter(r=>byDog(r)&&byDate(r)), training=data.training.filter(r=>byDog(r)&&byDate(r)), health=data.health.filter(r=>byDog(r)&&byDate(r));
  const dogs=reportFilter.dogId?data.dogs.filter(d=>d.id===reportFilter.dogId):data.dogs;
  const scores=assessments.map(a=>scoreAssessment(a.ratings));
  return `${shell('DADOS E EVIDÊNCIAS','Relatórios','Filtre registros, imprima um resumo ou faça backup dos seus dados.')}${notice()}<section class="panel"><div class="panel-heading"><h2>Filtros</h2></div><div class="toolbar-filters"><select class="field" id="report-dog" aria-label="Filtrar relatório por cão"><option value="">Todos os cães</option>${data.dogs.map(d=>`<option value="${esc(d.id)}" ${reportFilter.dogId===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}</select><label class="form-field">De<input class="field" id="report-from" type="date" value="${esc(reportFilter.from)}"></label><label class="form-field">Até<input class="field" id="report-to" type="date" value="${esc(reportFilter.to)}"></label></div></section><div class="grid metrics-grid"><div class="metric"><span class="label">Cães no recorte</span><strong>${dogs.length}</strong></div><div class="metric"><span class="label">Avaliações</span><strong>${assessments.length}</strong><small>Média: ${average(scores)??'—'}/100</small></div><div class="metric"><span class="label">Treinamentos</span><strong>${training.length}</strong><small>${training.reduce((n,r)=>n+Number(r.minutes||0),0)} minutos</small></div><div class="metric"><span class="label">Cuidados</span><strong>${health.length}</strong></div></div><section class="panel"><div class="panel-heading"><h2>Resumo das avaliações</h2></div>${assessments.length?`<div class="table-wrap"><table class="data-table"><thead><tr><th>Data</th><th>Cão</th><th>Avaliador</th><th>Escore</th><th>Observação</th></tr></thead><tbody>${assessments.map(a=>`<tr><td>${dateText(a.date)}</td><td>${esc(dogName(data,a.dogId))}</td><td>${esc(a.evaluator)}</td><td><strong>${scoreAssessment(a.ratings)}/100</strong></td><td>${esc(a.note)}</td></tr>`).join('')}</tbody></table></div>`:blank('Sem avaliações no período','Ajuste os filtros ou registre uma avaliação.')}</section><section class="panel"><div class="panel-heading"><h2>Exportação e backup</h2></div><p class="muted" style="font-size:12px;line-height:1.6">O CSV usa os filtros acima. O backup JSON inclui todos os registros do seu espaço local para restaurá-los neste navegador ou em outro dispositivo.</p><div class="report-actions"><button class="button outline" data-action="csv">Exportar CSV</button><button class="button outline" data-action="backup">Backup JSON</button><button class="button outline" data-action="print">Imprimir resumo</button>${!demo?'<button class="button subtle" data-action="import">Restaurar JSON</button>':''}</div><input type="file" id="import-file" accept="application/json,.json" hidden></section>`;
}
function selectDogs(data, selected='') {return `<option value="">Selecione um cão</option>${data.dogs.map(d=>`<option value="${esc(d.id)}" ${selected===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}`;}
function field(label,name,type='text',value='',extra='') {return `<label class="form-field">${label}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;}
function select(label,name,options,value='',extra='') {return `<label class="form-field">${label}<select name="${name}" ${extra}>${options.map(option=>`<option value="${esc(option)}" ${option===value?'selected':''}>${esc(option)}</option>`).join('')}</select></label>`;}
function editorForm(kind,row={},dogId='') {
  const data=activeData(), chosen=row.dogId||dogId||'';
  const dogSelect=`<label class="form-field">Cão<select name="dogId" required>${selectDogs(data,chosen)}</select></label>`;
  if(kind==='dog')return `<div class="form-grid">${field('Nome *','name','text',row.name,'required maxlength="80"')}${field('Raça','breed','text',row.breed,'maxlength="80"')}${field('Nascimento','birthDate','date',row.birthDate)}${field('Entrada no programa','startDate','date',row.startDate||today())}${field('Instrutor responsável','trainer','text',row.trainer,'maxlength="80"')}${select('Etapa','stage',stages,row.stage||stages[0])}${select('Status','status',statuses,row.status||statuses[0])}<label class="form-field">Foto do cão <small>Opcional; comprimida e salva neste navegador.</small><input name="photo" type="file" accept="image/png,image/jpeg,image/webp"></label><label class="form-field full">Observações<textarea name="notes" maxlength="500">${esc(row.notes)}</textarea></label></div>`;
  if(kind==='assessment')return `<div class="form-grid">${dogSelect}${field('Data *','date','date',row.date||today(),'required max="'+today()+'"')}${field('Avaliador','evaluator','text',row.evaluator,'maxlength="80"')}${dimensions.map(d=>select(`${d.label} · ${d.weight}%` ,d.key,['1','2','3','4','5'],String(row.ratings?.[d.key]||3))).join('')}<label class="form-field full">Observação comportamental<textarea name="note" maxlength="500">${esc(row.note)}</textarea></label></div><p class="muted" style="font-size:12px">1 = precisa de acompanhamento; 5 = comportamento observado de forma consistente. As notas dependem do avaliador.</p>`;
  if(kind==='training')return `<div class="form-grid">${dogSelect}${field('Data *','date','date',row.date||today(),'required max="'+today()+'"')}${select('Módulo','module',['Socialização','Obediência','Trajeto','Atenção','Mobilidade','Outro'],row.module||'Socialização')}${field('Duração (min) *','minutes','number',row.minutes||30,'required min="1" max="600"')}${select('Resultado','result',['Concluído','Em progresso','Repetir'],row.result||'Em progresso')}${field('Próxima sessão','nextDate','date',row.nextDate)}<label class="form-field full">Observações<textarea name="notes" maxlength="500">${esc(row.notes)}</textarea></label></div>`;
  if(kind==='health')return `<div class="form-grid">${dogSelect}${field('Data *','date','date',row.date||today(),'required max="'+today()+'"')}${select('Tipo','type',['Consulta','Vacinação','Exame','Medicação','Outro'],row.type||'Consulta')}${field('Profissional / clínica','provider','text',row.provider,'maxlength="100"')}${field('Próximo retorno','dueDate','date',row.dueDate)}<label class="form-field full">Observações<textarea name="notes" maxlength="500">${esc(row.notes)}</textarea></label></div>`;
  return `<div class="form-grid">${dogSelect}${field('Meta observável *','title','text',row.title,'required maxlength="120"')}${field('Prazo','targetDate','date',row.targetDate)}<label class="form-field">Situação<select name="done"><option value="false" ${!row.done?'selected':''}>Em andamento</option><option value="true" ${row.done?'selected':''}>Concluída</option></select></label></div>`;
}
function openEditor(kind,id='') {
  if(demo){toast('Troque para “Meus registros” antes de editar.');return;}
  const collection={dog:'dogs',assessment:'assessments',training:'training',health:'health',goal:'goals'}[kind];
  if(!collection)return;
  const row=localData[collection].find(item=>item.id===id)||{};
  const dogId=kind!=='dog'&&route().page==='dogs'?route().id:'';
  if(kind!=='dog'&&!localData.dogs.length){toast('Cadastre um cão antes deste registro.');return;}
  const names={dog:'cão',assessment:'avaliação',training:'sessão',health:'cuidado',goal:'meta'};
  content.innerHTML=`<div class="dialog-heading"><div><p class="eyebrow">CANINEVISION</p><h2 id="editor-title">${row.id?'Editar':'Novo'} ${names[kind]}</h2></div><button class="icon-button" type="button" data-action="close" aria-label="Fechar">×</button></div><form id="record-form" data-kind="${kind}" data-id="${esc(row.id||'')}">${editorForm(kind,row,dogId)}<div class="form-actions"><button class="button subtle" type="button" data-action="close">Cancelar</button><button class="button primary" type="submit">Salvar registro</button></div></form>`;
  dialog.showModal();
}
async function compressPhoto(file) {
  if(!file || !file.size)return '';
  if(file.size>5_000_000 || !['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Escolha uma imagem JPG, PNG ou WebP de até 5 MB.');
  const image=await createImageBitmap(file); const scale=Math.min(1,600/Math.max(image.width,image.height));
  const canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);image.close();
  return canvas.toDataURL('image/jpeg',.75);
}
async function submitRecord(form) {
  if(demo)return;
  const kind=form.dataset.kind, id=form.dataset.id||crypto.randomUUID(), fd=new FormData(form), get=key=>String(fd.get(key)||'').trim();
  const collection={dog:'dogs',assessment:'assessments',training:'training',health:'health',goal:'goals'}[kind];
  const previous=localData[collection].find(item=>item.id===id)||{};
  let row={...previous,id};
  if(kind==='dog') {
    row={...row,name:get('name'),breed:get('breed'),birthDate:get('birthDate'),startDate:get('startDate'),trainer:get('trainer'),stage:get('stage'),status:get('status'),notes:get('notes')};
    if(!row.name)throw new Error('Informe o nome do cão.');
    const file=fd.get('photo');if(file?.size)row.photo=await compressPhoto(file);
  } else {
    row.dogId=get('dogId');if(!localData.dogs.some(d=>d.id===row.dogId))throw new Error('Selecione um cão válido.');
    if(kind==='assessment') {row.date=get('date');row.evaluator=get('evaluator');row.note=get('note');row.ratings=Object.fromEntries(dimensions.map(d=>[d.key,Number(get(d.key))]));scoreAssessment(row.ratings);row.createdAt=previous.createdAt||new Date().toISOString();}
    if(kind==='training') row={...row,date:get('date'),module:get('module'),minutes:Number(get('minutes')),result:get('result'),nextDate:get('nextDate'),notes:get('notes')};
    if(kind==='health') row={...row,date:get('date'),type:get('type'),provider:get('provider'),dueDate:get('dueDate'),notes:get('notes')};
    if(kind==='goal') row={...row,title:get('title'),targetDate:get('targetDate'),done:get('done')==='true'};
  }
  if(row.date&&row.date>today())throw new Error('A data do registro não pode estar no futuro.');
  if(kind==='training'&&(!Number.isFinite(row.minutes)||row.minutes<1||row.minutes>600))throw new Error('Duração deve estar entre 1 e 600 minutos.');
  const index=localData[collection].findIndex(item=>item.id===id);
  if(index>=0)localData[collection][index]=row;else localData[collection].push(row);
  save();dialog.close();render();toast('Registro salvo neste navegador.');
}
function download(name,content,type) {const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvValue(value) {const s=String(value??'');const protectedValue=/^[=+@-]/.test(s)?`'${s}`:s;return `"${protectedValue.replaceAll('"','""')}"`;}
function exportCSV() {
  const data=activeData(), keep=row=>(!reportFilter.dogId||row.dogId===reportFilter.dogId)&&(!reportFilter.from||row.date>=reportFilter.from)&&(!reportFilter.to||row.date<=reportFilter.to);
  const header=['tipo','data','cao','descricao','resultado','escore','observacoes'];
  const rows=[...data.assessments.filter(keep).map(a=>['avaliacao',a.date,dogName(data,a.dogId),a.evaluator,'',scoreAssessment(a.ratings),a.note]),...data.training.filter(keep).map(t=>['treinamento',t.date,dogName(data,t.dogId),t.module,t.result,'',t.notes]),...data.health.filter(keep).map(h=>['saude',h.date,dogName(data,h.dogId),h.type,h.dueDate,'',h.notes])].sort((a,b)=>a[1].localeCompare(b[1]));
  download('caninevision-report.csv','\uFEFF'+[header,...rows].map(row=>row.map(csvValue).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
function deleteRecord(kind,id) {
  if(demo)return;
  const key={dog:'dogs',assessment:'assessments',training:'training',health:'health',goal:'goals'}[kind];if(!key)return;
  const item=localData[key].find(row=>row.id===id);if(!item)return;
  const label=kind==='dog'?`${item.name} e todo o histórico`:'este registro';
  if(!confirm(`Excluir ${label}? Esta ação não pode ser desfeita.`))return;
  localData[key]=localData[key].filter(row=>row.id!==id);
  if(kind==='dog')for(const child of ['assessments','training','health','goals'])localData[child]=localData[child].filter(row=>row.dogId!==id);
  save();if(kind==='dog')location.hash='#dogs';render();toast('Registro excluído.');
}

document.querySelector('#workspace-toggle').addEventListener('click',()=>{demo=!demo;localStorage.setItem('caninevision:demo',demo?'on':'off');location.hash='#overview';render();toast(demo?'Exibindo dados fictícios.':'Exibindo seus registros locais.');});
document.querySelector('#menu-button').addEventListener('click',()=>{const sidebar=document.querySelector('#sidebar');const open=sidebar.classList.toggle('open');document.querySelector('#menu-button').setAttribute('aria-expanded',String(open));});
document.addEventListener('click',event=>{const button=event.target.closest('[data-action]');if(!button)return;const {action,kind,id}=button.dataset;
  if(action==='edit')openEditor(kind,id);
  if(action==='close')dialog.close();
  if(action==='delete')deleteRecord(kind,id);
  if(action==='csv')exportCSV();
  if(action==='backup')download('caninevision-backup.json',JSON.stringify(activeData(),null,2),'application/json');
  if(action==='import')document.querySelector('#import-file')?.click();
  if(action==='print')window.print();
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.addEventListener('submit',async event=>{if(event.target.id!=='record-form')return;event.preventDefault();const button=event.submitter;button.disabled=true;try{await submitRecord(event.target);}catch(error){toast(error.message||'Erro ao salvar.');}finally{button.disabled=false;}});
document.addEventListener('input',event=>{if(event.target.id==='dog-search'){dogFilter.query=event.target.value;const pos=event.target.selectionStart;render();const input=document.querySelector('#dog-search');input.focus();input.setSelectionRange(pos,pos);}});
document.addEventListener('change',async event=>{
  if(event.target.id==='stage-filter'){dogFilter.stage=event.target.value;render();}
  if(event.target.id==='status-filter'){dogFilter.status=event.target.value;render();}
  if(event.target.id==='report-dog'){reportFilter.dogId=event.target.value;render();}
  if(event.target.id==='report-from'){reportFilter.from=event.target.value;render();}
  if(event.target.id==='report-to'){reportFilter.to=event.target.value;render();}
  if(event.target.id==='import-file'){
    const file=event.target.files?.[0];if(!file)return;
    try {if(file.size>5_000_000)throw new Error('O arquivo deve ter até 5 MB.');const incoming=normalizeData(JSON.parse(await file.text()));if(!confirm('Restaurar backup? Seus registros locais atuais serão substituídos.'))return;localData=incoming;save();render();toast('Backup restaurado.');}
    catch(error){toast(error.message||'Não foi possível importar o arquivo.');}
  }
});
window.addEventListener('hashchange',render);
render();
