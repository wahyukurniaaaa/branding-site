/**
 * Deterministic synthetic-data scenarios for the AI & Automation Lab demo (/lab/).
 * Uses strictly fictional examples: zero personal financial data, zero external API calls.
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
    label: '01 · Teks Telegram',
    rawInput: 'Kopi diskusi tim 45000',
    parsed: {
      amount: 'Rp45.000',
      direction: 'Pengeluaran',
      category: 'Konsumsi',
      check: 'Format sesuai. Duplikat tidak ditemukan. Draf menunggu konfirmasi.',
    },
    requiresHumanReview: false,
    telegramReply:
      'Pengeluaran Rp45.000 untuk kopi diskusi tim (Konsumsi). Ketuk Setujui untuk mencatatnya.',
  },
  {
    id: 'shorthand',
    label: '02 · Foto struk',
    rawInput: '[Foto struk] Sewa server uji coba 150rb',
    parsed: {
      amount: 'Rp150.000',
      direction: 'Pengeluaran',
      category: 'Infrastruktur',
      check: '“150rb” dibaca sebagai Rp150.000. Duplikat tidak ditemukan di sumber lain.',
    },
    requiresHumanReview: false,
    telegramReply:
      'Pengeluaran Rp150.000 untuk sewa server uji coba (Infrastruktur). Ketuk Setujui untuk mencatatnya dan menyinkronkan catatan ke Google Sheets.',
  },
  {
    id: 'ambiguous',
    label: '03 · Jenis transaksi belum jelas',
    rawInput: '[Email bank] Transfer 250000 proyek',
    parsed: {
      amount: 'Rp250.000',
      direction: 'Perlu konfirmasi',
      category: 'Belum ditentukan',
      check:
        'Pesan bank belum menjelaskan apakah dana masuk atau keluar. Draf menunggu pilihan Anda.',
    },
    requiresHumanReview: true,
    telegramReply:
      'Transfer proyek sebesar Rp250.000. Pilih pemasukan atau pengeluaran untuk melanjutkan.',
  },
] as const;

export function getLabScenario(id: string): LabScenario {
  return LAB_SCENARIOS.find((item) => item.id === id) ?? LAB_SCENARIOS[0];
}
