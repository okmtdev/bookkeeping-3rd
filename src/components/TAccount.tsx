'use client';

import { JournalEntry } from '@/types';
import { getAccountByName } from '@/data/accounts';
import { ACCOUNT_CATEGORY_COLORS, ACCOUNT_CATEGORY_LABELS } from '@/types';

interface Props {
  entries: JournalEntry[];
  title?: string;
}

interface TAccountItem {
  accountName: string;
  debitTotal: number;
  creditTotal: number;
}

export default function TAccount({ entries, title }: Props) {
  const accountMap = new Map<string, TAccountItem>();

  entries.forEach((entry) => {
    if (entry.debitAccount && entry.debitAmount > 0) {
      const existing = accountMap.get(entry.debitAccount) || {
        accountName: entry.debitAccount,
        debitTotal: 0,
        creditTotal: 0,
      };
      existing.debitTotal += entry.debitAmount;
      accountMap.set(entry.debitAccount, existing);
    }
    if (entry.creditAccount && entry.creditAmount > 0) {
      const existing = accountMap.get(entry.creditAccount) || {
        accountName: entry.creditAccount,
        debitTotal: 0,
        creditTotal: 0,
      };
      existing.creditTotal += entry.creditAmount;
      accountMap.set(entry.creditAccount, existing);
    }
  });

  const items = Array.from(accountMap.values());

  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      {title && <h3 className="font-bold text-sm text-gray-600">{title}</h3>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => {
          const account = getAccountByName(item.accountName);
          const colors = account ? ACCOUNT_CATEGORY_COLORS[account.category] : null;
          const catLabel = account ? ACCOUNT_CATEGORY_LABELS[account.category] : '';

          return (
            <div key={item.accountName} className="border rounded-lg overflow-hidden shadow-sm">
              <div className={`px-3 py-2 font-bold text-center text-sm ${colors ? `${colors.bg} ${colors.text}` : 'bg-gray-100'}`}>
                {item.accountName}
                <span className="ml-2 text-xs opacity-70">({catLabel})</span>
              </div>
              <div className="flex divide-x">
                <div className="flex-1 p-2 text-center">
                  <div className="text-xs text-gray-500 mb-1">借方（左）</div>
                  <div className="font-mono text-sm font-semibold">
                    {item.debitTotal > 0 ? `¥${item.debitTotal.toLocaleString()}` : '-'}
                  </div>
                </div>
                <div className="flex-1 p-2 text-center">
                  <div className="text-xs text-gray-500 mb-1">貸方（右）</div>
                  <div className="font-mono text-sm font-semibold">
                    {item.creditTotal > 0 ? `¥${item.creditTotal.toLocaleString()}` : '-'}
                  </div>
                </div>
              </div>
              {account && (
                <div className="px-2 py-1 text-xs text-gray-500 bg-gray-50 text-center">
                  {account.category === 'asset' || account.category === 'expense'
                    ? '← 増加は借方（左）'
                    : '増加は貸方（右）→'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
