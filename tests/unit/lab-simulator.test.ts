import { describe, expect, test } from 'bun:test';
import { LAB_SCENARIOS, getLabScenario } from '../../src/lib/lab-simulator';

describe('AI & Automation Lab synthetic simulator', () => {
  test('provides three synthetic scenarios including a human-review edge case', () => {
    expect(LAB_SCENARIOS.length).toBe(3);
    expect(LAB_SCENARIOS.some((s) => s.requiresHumanReview)).toBe(true);
    expect(LAB_SCENARIOS.some((s) => !s.requiresHumanReview)).toBe(true);
  });

  test('resolves known scenarios by id and falls back to initial scenario for unknown ids', () => {
    expect(getLabScenario('shorthand').parsed.amount).toBe('Rp150.000');
    expect(getLabScenario('ambiguous').requiresHumanReview).toBe(true);
    expect(getLabScenario('unknown-id').id).toBe(LAB_SCENARIOS[0].id);
  });
});
