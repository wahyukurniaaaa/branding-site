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
      check:
        'Skema valid, tidak ada duplikat dalam rentang waktu. Siap dikonfirmasi sebelum tulis ke SQLite.',
    },
    requiresHumanReview: false,
    telegramReply:
      'Draf siap konfirmasi: Pengeluaran Rp45.000 (Konsumsi) untuk "Kopi diskusi tim". Ketuk Setujui untuk simpan ke SQLite.',
  },
  {
    id: 'shorthand',
    label: '02 · Foto struk / format singkat',
    rawInput: '[Foto struk] Sewa server uji coba 150rb',
    parsed: {
      amount: 'Rp150.000',
      direction: 'Pengeluaran',
      category: 'Infrastruktur',
      check: 'Nominal "150rb" dinormalisasi ke Rp150.000 dan lolos cek duplikasi lintas kanal.',
    },
    requiresHumanReview: false,
    telegramReply:
      'Draf siap konfirmasi: Pengeluaran Rp150.000 (Infrastruktur) untuk "Sewa server uji coba". Ketuk Setujui untuk simpan ke SQLite dan sinkron ke Sheets.',
  },
  {
    id: 'ambiguous',
    label: '03 · Perlu cek manusia',
    rawInput: '[Email bank] Transfer 250000 proyek',
    parsed: {
      amount: 'Rp250.000',
      direction: 'Perlu konfirmasi',
      category: 'Belum ditentukan',
      check:
        'Arah transaksi (masuk atau keluar) tidak eksplisit. Penyimpanan otomatis ditahan sampai dipilih.',
    },
    requiresHumanReview: true,
    telegramReply:
      'Ditahan untuk pemeriksaan: "Transfer 250000 proyek" (Rp250.000). Pilih apakah ini pemasukan atau pengeluaran sebelum dicatat.',
  },
] as const;

export function getLabScenario(id: string): LabScenario {
  return LAB_SCENARIOS.find((item) => item.id === id) ?? LAB_SCENARIOS[0];
}
