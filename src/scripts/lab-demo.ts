/**
 * Progressive interactive switcher for the synthetic n8n -> Telegram Lab demo.
 * Default scenario is pre-rendered in static HTML so the demo remains readable with JS disabled.
 */

import { getLabScenario } from '@lib/lab-simulator';

export function initLabDemos(): void {
  document.querySelectorAll<HTMLElement>('[data-lab-demo]').forEach((root) => {
    if (root.dataset.labBound === 'true') return;
    root.dataset.labBound = 'true';

    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-scenario-id]')];
    const inputEl = root.querySelector<HTMLElement>('[data-lab-input]');
    const amountEl = root.querySelector<HTMLElement>('[data-lab-amount]');
    const directionEl = root.querySelector<HTMLElement>('[data-lab-direction]');
    const categoryEl = root.querySelector<HTMLElement>('[data-lab-category]');
    const checkEl = root.querySelector<HTMLElement>('[data-lab-check]');
    const replyEl = root.querySelector<HTMLElement>('[data-lab-reply]');
    const statusBox = root.querySelector<HTMLElement>('[data-lab-result]');
    const liveEl = root.querySelector<HTMLElement>('[data-lab-live]');

    function select(id: string): void {
      const scenario = getLabScenario(id);
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.scenarioId === scenario.id));
      });

      if (inputEl) inputEl.textContent = scenario.rawInput;
      if (amountEl) amountEl.textContent = scenario.parsed.amount;
      if (directionEl) directionEl.textContent = scenario.parsed.direction;
      if (categoryEl) categoryEl.textContent = scenario.parsed.category;
      if (checkEl) checkEl.textContent = scenario.parsed.check;
      if (replyEl) replyEl.textContent = scenario.telegramReply;
      if (statusBox) {
        statusBox.dataset.review = String(scenario.requiresHumanReview);
      }
      if (liveEl) {
        liveEl.textContent = `Simulasi diperbarui: ${scenario.label}. ${scenario.telegramReply}`;
      }
    }

    buttons.forEach((btn) => {
      btn.disabled = false;
      btn.addEventListener('click', () => {
        if (btn.dataset.scenarioId) select(btn.dataset.scenarioId);
      });
    });
  });
}
