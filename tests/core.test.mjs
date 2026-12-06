import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreAssessment, scoreBand, dueState, latestAssessment, emptyData, normalizeData, feedStock, alertsFor, socialQuestions } from '../web/core.mjs';

test('weighted rubric maps all ones to zero and all fives to 100', () => {
  assert.equal(scoreAssessment({focus:1,distractions:1,recovery:1,commands:1,welfare:1}),0);
  assert.equal(scoreAssessment({focus:5,distractions:5,recovery:5,commands:5,welfare:5}),100);
  assert.equal(scoreAssessment({focus:5,distractions:1,recovery:1,commands:1,welfare:1}),25);
  assert.throws(() => scoreAssessment({focus:6,distractions:3,recovery:3,commands:3,welfare:3}));
  assert.equal(scoreBand(75).tone,'good');
});

test('latest assessment and due dates use the stored dates', () => {
  const rows=[{dogId:'a',date:'2026-01-01',createdAt:'a'},{dogId:'a',date:'2026-02-01',createdAt:'b'},{dogId:'b',date:'2026-03-01',createdAt:'c'}];
  assert.equal(latestAssessment(rows,'a').date,'2026-02-01');
  assert.equal(dueState('2026-02-01','2026-02-02'),'overdue');
  assert.equal(dueState('2026-02-10','2026-02-02'),'soon');
  assert.equal(dueState('2026-03-01','2026-02-02'),'later');
});

test('backup rejects orphan records and invalid ratings', () => {
  const data=emptyData();
  data.dogs.push({id:'dog-1',name:'Test'});
  data.assessments.push({id:'a1',dogId:'dog-1',date:'2026-01-01',ratings:{focus:4,distractions:4,recovery:4,commands:4,welfare:4}});
  assert.equal(normalizeData(data).dogs.length,1);
  assert.throws(() => normalizeData({...data,assessments:[{...data.assessments[0],dogId:'missing'}]}));
  assert.throws(() => normalizeData({...data,assessments:[{...data.assessments[0],ratings:{focus:9}}]}));
});

test('version 1 backups migrate without dropping dog records', () => {
  const legacy = {version:1,dogs:[{id:'dog-1',name:'Atlas'}],assessments:[],training:[],health:[],goals:[]};
  const migrated = normalizeData(legacy);
  assert.equal(migrated.version,2);
  assert.equal(migrated.dogs[0].name,'Atlas');
  assert.deepEqual(migrated.feedTypes,[]);
});

test('feed balances and alerts reflect movements, care and family withdrawals', () => {
  const data=emptyData();
  data.dogs.push({id:'dog-1',name:'Atlas'});
  data.families.push({id:'family-1',name:'Example Family',nextWithdrawalDate:'2026-02-06'});
  data.feedTypes.push({id:'feed-1',brand:'Example',name:'Adult',bagWeightKg:15,minBags:3,active:true});
  data.feedMovements.push({id:'m1',typeId:'feed-1',kind:'restock',bags:8,date:'2026-02-01'}, {id:'m2',typeId:'feed-1',kind:'withdraw',bags:6,date:'2026-02-02',familyId:'family-1'});
  data.health.push({id:'h1',dogId:'dog-1',date:'2026-01-01',dueDate:'2026-02-01',type:'Vacina'});
  assert.equal(feedStock(data,'feed-1'),2);
  assert.deepEqual(new Set(alertsFor(data,'2026-02-02').map(a=>a.category)),new Set(['Saúde','Ração','Retiradas']));
  assert.equal(normalizeData(data).feedMovements.length,2);
  data.feedMovements[1].bags=9;
  assert.throws(()=>normalizeData(data),/estoque negativo/);
});

test('socialization questionnaire covers home and walks', () => {
  assert.ok(socialQuestions.filter(q=>q.section==='Casa').length>=10);
  assert.ok(socialQuestions.filter(q=>q.section==='Passeios').length>=10);
  assert.equal(new Set(socialQuestions.map(q=>q.key)).size,socialQuestions.length);
});
