'use client';

import { useState, useRef, useEffect } from 'react';
import { accounts } from '@/data/accounts';
import { Account, ACCOUNT_CATEGORY_LABELS, ACCOUNT_CATEGORY_COLORS } from '@/types';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function AccountSelector({ value, onChange, placeholder = '勘定科目を選択' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = accounts.filter(
    (a) =>
      a.name.includes(search) ||
      a.description.includes(search) ||
      ACCOUNT_CATEGORY_LABELS[a.category].includes(search)
  );

  const grouped = filtered.reduce<Record<string, Account[]>>((acc, account) => {
    const cat = account.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(account);
    return acc;
  }, {});

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedAccount = accounts.find((a) => a.name === value);
  const colors = selectedAccount ? ACCOUNT_CATEGORY_COLORS[selectedAccount.category] : null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
        className={`w-full px-3 py-2 text-left border-2 rounded-lg transition-colors text-sm md:text-base ${
          colors
            ? `${colors.bg} ${colors.text} ${colors.border}`
            : 'border-gray-300 bg-white text-gray-500 hover:border-gray-400'
        }`}
      >
        {value || placeholder}
        <span className="float-right">▼</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-xl max-h-72 overflow-auto">
          <div className="sticky top-0 bg-white p-2 border-b">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="検索..."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          {Object.entries(grouped).map(([category, accs]) => {
            const catColors = ACCOUNT_CATEGORY_COLORS[category as Account['category']];
            return (
              <div key={category}>
                <div className={`px-3 py-1 text-xs font-bold ${catColors.bg} ${catColors.text} sticky top-[52px]`}>
                  {ACCOUNT_CATEGORY_LABELS[category as Account['category']]}
                </div>
                {accs.map((account) => (
                  <button
                    key={account.name}
                    type="button"
                    onClick={() => {
                      onChange(account.name);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors flex items-center gap-2 ${
                      value === account.name ? 'bg-blue-50 font-semibold' : ''
                    }`}
                  >
                    <span className={`inline-block w-2 h-2 rounded-full ${catColors.bg} border ${catColors.border}`} />
                    <span>{account.name}</span>
                    <span className="text-gray-400 text-xs ml-auto">{account.description}</span>
                  </button>
                ))}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-4 py-3 text-gray-400 text-sm text-center">該当する勘定科目がありません</div>
          )}
        </div>
      )}
    </div>
  );
}
