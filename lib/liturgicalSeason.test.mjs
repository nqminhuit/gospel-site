import test from 'node:test';
import assert from 'node:assert/strict';
import { getLiturgicalSeason } from './liturgicalSeason.js';

test('identifies Advent and Christmas boundaries', () => {
  const cases = [
    ['2026-11-28', null], ['2026-11-29', 'advent'],
    ['2026-12-24', 'advent'], ['2026-12-25', 'christmas'],
    ['2026-12-31', 'christmas'], ['2027-01-01', 'christmas'],
    ['2027-01-10', 'christmas'], ['2027-01-11', null],
    ['2022-11-27', 'advent'], ['2022-12-18', 'advent'],
    ['2022-12-25', 'christmas'],
    ['2023-01-08', 'christmas'], ['2023-01-09', 'christmas'], ['2023-01-10', null],
    ['2024-01-07', 'christmas'], ['2024-01-08', 'christmas'], ['2024-01-09', null],
    ['2026-02-30', null], ['not-a-date', null], [null, null],
  ];
  for (const [date, expected] of cases) {
    assert.equal(getLiturgicalSeason(date), expected, String(date));
  }
});
