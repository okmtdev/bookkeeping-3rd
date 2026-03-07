'use client';

import { useState } from 'react';
import AccountSelector from './AccountSelector';
import { JournalEntry } from '@/types';

interface Props {
  onSubmit: (entries: JournalEntry[]) => void;
  disabled?: boolean;
}

interface EntryRow {
  debitAccount: string;
  debitAmount: string;
  creditAccount: string;
  creditAmount: string;
}

const emptyRow: EntryRow = { debitAccount: '', debitAmount: '', creditAccount: '', creditAmount: '' };

export default function JournalEntryForm({ onSubmit, disabled }: Props) {
  const [rows, setRows] = useState<EntryRow[]>([{ ...emptyRow }]);

  const updateRow = (index: number, field: keyof EntryRow, value: string) => {
    setRows((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addRow = () => setRows((prev) => [...prev, { ...emptyRow }]);

  const removeRow = (index: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    const entries: JournalEntry[] = rows.map((r) => ({
      debitAccount: r.debitAccount,
      debitAmount: parseInt(r.debitAmount) || 0,
      creditAccount: r.creditAccount,
      creditAmount: parseInt(r.creditAmount) || 0,
    }));
    onSubmit(entries);
  };

  const debitTotal = rows.reduce((s, r) => s + (parseInt(r.debitAmount) || 0), 0);
  const creditTotal = rows.reduce((s, r) => s + (parseInt(r.creditAmount) || 0), 0);
  const isBalanced = debitTotal === creditTotal && debitTotal > 0;

  const reset = () => setRows([{ ...emptyRow }]);

  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {rows.map((row, i) => (
          <div key={i} className="border rounded-lg p-3 bg-gray-50 relative">
            {rows.length > 1 && (
              <button
                onClick={() => removeRow(i)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-lg leading-none"
                title="行を削除"
              >
                ×
              </button>
            )}
            {rows.length > 1 && (
              <div className="text-xs text-gray-400 mb-2">仕訳 {i + 1}</div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 借方 */}
              <div>
                <label className="text-xs font-semibold text-blue-700 mb-1 block">借方（デビット）</label>
                <AccountSelector
                  value={row.debitAccount}
                  onChange={(v) => updateRow(i, 'debitAccount', v)}
                  placeholder="借方科目を選択"
                />
                <input
                  type="number"
                  value={row.debitAmount}
                  onChange={(e) => updateRow(i, 'debitAmount', e.target.value)}
                  placeholder="金額"
                  disabled={disabled}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg text-right font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              {/* 貸方 */}
              <div>
                <label className="text-xs font-semibold text-red-700 mb-1 block">貸方（クレジット）</label>
                <AccountSelector
                  value={row.creditAccount}
                  onChange={(v) => updateRow(i, 'creditAccount', v)}
                  placeholder="貸方科目を選択"
                />
                <input
                  type="number"
                  value={row.creditAmount}
                  onChange={(e) => updateRow(i, 'creditAmount', e.target.value)}
                  placeholder="金額"
                  disabled={disabled}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg text-right font-mono text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
            </div>
          </div>
        ))}

        {/* 合計表示 */}
        <div className="flex justify-between items-center px-3 py-2 bg-gray-100 rounded-lg text-sm font-bold">
          <div className="text-blue-700">借方合計: <span className="font-mono">¥{debitTotal.toLocaleString()}</span></div>
          <div className="text-red-700">貸方合計: <span className="font-mono">¥{creditTotal.toLocaleString()}</span></div>
        </div>
      </div>

      {debitTotal > 0 && creditTotal > 0 && !isBalanced && (
        <div className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded">
          借方合計と貸方合計が一致していません（差額: ¥{Math.abs(debitTotal - creditTotal).toLocaleString()}）
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={addRow}
          disabled={disabled}
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
        >
          + 行を追加
        </button>
        <button
          onClick={handleSubmit}
          disabled={disabled || !isBalanced}
          className="px-6 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
        >
          解答する
        </button>
        <button
          onClick={reset}
          disabled={disabled}
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
        >
          リセット
        </button>
      </div>
    </div>
  );
}
