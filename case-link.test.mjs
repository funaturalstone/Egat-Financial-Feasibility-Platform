import test from 'node:test';
import assert from 'node:assert/strict';
import { isCaseKey, caseWorkspace } from './case-link.js';
import { validWorkspace, activeProject, productIds } from './projects.js';
import { computeScenario } from './domain/model.js';
import { EXCEL } from './domain/khunTon.js';

test('a missing, empty or guessed key does not open the case', async () => {
  for (const key of [null, '', 'khun-ton', 'khunton', '1', 'true']) assert.equal(await isCaseKey(key), false);
});

test('the case workspace holds only Khun Ton and shows the Excel results', () => {
  const s = caseWorkspace();
  assert.ok(validWorkspace(s));
  assert.equal(s.projects.length, 3);
  assert.equal(s.selected, 'solar');
  for (const id of productIds) {
    const p = activeProject(s, id), r = computeScenario(p.scenario);
    assert.equal(p.scenario.sample, 'khun-ton');
    assert.ok(Math.abs(r.irr - EXCEL[id].irr) < 1e-9, `${id} IRR ${r.irr}`);
    assert.ok(Math.abs(r.npv - EXCEL[id].npv) < 1, `${id} NPV ${r.npv}`);
  }
});

test('each visit starts from a fresh copy', () => {
  const a = caseWorkspace();
  a.projects[0].scenario.initial_investment = 1;
  assert.notEqual(caseWorkspace().projects[0].scenario.initial_investment, 1);
});
