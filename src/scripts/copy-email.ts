/**
 * Progressive copy-to-clipboard micro-interaction with aria-live status announcement.
 * Hidden when JS is disabled so standard mailto: link works seamlessly on its own.
 */

export function initCopyEmailButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
    if (btn.dataset.copyBound === 'true') return;
    btn.dataset.copyBound = 'true';

    if (!navigator.clipboard?.writeText) return;
    btn.hidden = false;

    const email = btn.dataset.copyEmail ?? '';
    const lang = btn.dataset.copyLang === 'en' ? 'en' : 'id';
    const defaultLabel = lang === 'en' ? 'Copy email' : 'Salin email';
    const copiedLabel = lang === 'en' ? 'Copied' : 'Disalin';
    const liveEl = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');

    let timer = 0;

    btn.addEventListener('click', async () => {
      window.clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = copiedLabel;
        btn.dataset.copied = 'true';
        if (liveEl) {
          liveEl.textContent =
            lang === 'en' ? `Email address ${email} copied.` : `Alamat email ${email} disalin.`;
        }
      } catch {
        if (liveEl) {
          liveEl.textContent =
            lang === 'en'
              ? `Could not copy automatically. Please select ${email}.`
              : `Tidak bisa menyalin otomatis. Silakan pilih ${email}.`;
        }
      }

      timer = window.setTimeout(() => {
        btn.textContent = defaultLabel;
        delete btn.dataset.copied;
      }, 2200);
    });
  });
}
