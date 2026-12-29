/**
 * Deterministic synthetic-data scenarios for the AI & Automation Lab demo (/lab/).
 * Uses strictly fictional examples — zero personal financial data, zero external API calls.
 */

export interface LabScenario {
  id: string;
  label: string;
  rawInput: string;
  parsed: {
    amount: string;
    direction: 'Pengeluaran' | 'Perlu konfirmasi';
    category: string;
    check: string;
  };
  requiresHumanReview: boolean;
  telegramReply: string;
}

export const LAB_SCENARIOS: readonly LabScenario[] = [
  {
    id: 'normal',
    label: '01 · Catat langsung',
    rawInput: 'Kopi diskusi tim 45000',
    parsed: {
      amount: 'Rp45.000',
      direction: 'Pengeluaran',
      category: 'Konsumsi',
      check: 'Nominal dan arah transaksi cocok dengan sumber.',
    },
    requiresHumanReview: false,
    telegramReply: 'Tercatat: Pengeluaran Rp45.000 (Konsumsi) — "Kopi diskusi tim".',
  },
  {
    id: 'shorthand',
    label: '02 · Format singkat',
    rawInput: 'Sewa server uji coba 150rb',
    parsed: {
      amount: 'Rp150.000',
      direction: 'Pengeluaran',
      category: 'Infrastruktur',
      check: 'Nominal "150rb" dinormalisasi ke Rp150.000 sebelum dicatat.',
    },
    requiresHumanReview: false,
    telegramReply: 'Tercatat: Pengeluaran Rp150.000 (Infrastruktur) — "Sewa server uji coba".',
  },
  {
    id: 'ambiguous',
    label: '03 · Perlu cek manusia',
    rawInput: 'Transfer 250000 proyek',
    parsed: {
      amount: 'Rp250.000',
      direction: 'Perlu konfirmasi',
      category: 'Belum ditentukan',
      check: 'Arah transaksi (masuk atau keluar) tidak eksplisit. Ditahan untuk konfirmasi.',
    },
    requiresHumanReview: true,
    telegramReply:
      'Perlu konfirmasi: "Transfer 250000 proyek" (Rp250.000). Apakah ini pemasukan atau pengeluaran?',
  },
] as const;

export function getLabScenario(id: string): LabScenario {
  return LAB_SCENARIOS.find((item) => item.id === id) ?? LAB_SCENARIOS[0];
}
