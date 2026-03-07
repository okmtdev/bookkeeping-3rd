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
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-2 px-1 text-blue-700 w-[35%]">借方（デビット）</th>
              <th className="text-right py-2 px-1 text-blue-700 w-[15%]">金額</th>
              <th className="text-left py-2 px-1 text-red-700 w-[35%]">貸方（クレジット）</th>
              <th className="text-right py-2 px-1 text-red-700 w-[15%]">金額</th>
              <th className="w-8"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-gray-200">
                <td className="py-2 px-1">
                  <AccountSelector
                    value={row.debitAccount}
                    onChange={(v) => updateRow(i, 'debitAccount', v)}
                    placeholder="借方科目"
                  />
                </td>
                <td className="py-2 px-1">
                  <input
                    type="number"
                    value={row.debitAmount}
                    onChange={(e) => updateRow(i, 'debitAmount', e.target.value)}
                    placeholder="0"
                    disabled={disabled}
                    className="w-full px-2 py-2 border border-gray-300 rounded text-right font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </td>
                <td className="py-2 px-1">
                  <AccountSelector
                    value={row.creditAccount}
                    onChange={(v) => updateRow(i, 'creditAccount', v)}
                    placeholder="貸方科目"
                  />
                </td>
                <td className="py-2 px-1">
                  <input
                    type="number"
                    value={row.creditAmount}
                    onChange={(e) => updateRow(i, 'creditAmount', e.target.value)}
                    placeholder="0"
                    disabled={disabled}
                    className="w-full px-2 py-2 border border-gray-300 rounded text-right font-mono text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </td>
                <td className="py-2 px-1">
                  {rows.length > 1 && (
                    <button
                      onClick={() => removeRow(i)}
                      className="text-gray-400 hover:text-red-500 text-lg"
                      title="行を削除"
                    >
                      ×
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-300 font-bold">
              <td className="py-2 px-1 text-right" colSpan={1}>合計</td>
              <td className="py-2 px-1 text-right font-mono">¥{debitTotal.toLocaleString()}</td>
              <td className="py-2 px-1 text-right">合計</td>
              <td className="py-2 px-1 text-right font-mono">¥{creditTotal.toLocaleString()}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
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
