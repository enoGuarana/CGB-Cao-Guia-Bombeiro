import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreAssessment, scoreBand, dueState, latestAssessment, emptyData, normalizeData } from '../web/core.mjs';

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
