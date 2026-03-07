'use client';

import { useState } from 'react';
import { accounts } from '@/data/accounts';
import { questions } from '@/data/questions';
import {
  AccountCategory,
  ACCOUNT_CATEGORY_LABELS,
  ACCOUNT_CATEGORY_COLORS,
} from '@/types';

export default function DictionaryPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AccountCategory | 'all'>('all');

  const filtered = accounts.filter((a) => {
    if (selectedCategory !== 'all' && a.category !== selectedCategory) return false;
    if (search && !a.name.includes(search) && !a.description.includes(search)) return false;
    return true;
  });

  const grouped = (Object.keys(ACCOUNT_CATEGORY_LABELS) as AccountCategory[])
    .map((cat) => ({
      category: cat,
      accounts: filtered.filter((a) => a.category === cat),
    }))
    .filter((g) => g.accounts.length > 0);

  // 逆引き: 勘定科目名で問題を検索
  const getRelatedQuestions = (accountName: string) => {
    return questions.filter(
      (q) =>
        q.answers.some((a) => a.debitAccount === accountName || a.creditAccount === accountName)
    );
  };

  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">勘定科目辞書</h1>
      <p className="text-gray-600 text-sm">
        勘定科目を検索できます。科目をタップすると関連する仕訳例が表示されます。
      </p>

      {/* 検索・フィルタ */}
      <div className="bg-white rounded-xl p-4 shadow-sm border space-y-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="勘定科目名・説明で検索..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            すべて ({accounts.length})
          </button>
          {(Object.entries(ACCOUNT_CATEGORY_LABELS) as [AccountCategory, string][]).map(
            ([key, label]) => {
              const colors = ACCOUNT_CATEGORY_COLORS[key];
              const count = accounts.filter((a) => a.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === key
                      ? `${colors.bg} ${colors.text} ring-2 ring-offset-1`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {label} ({count})
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* 勘定科目一覧 */}
      {grouped.map((group) => {
        const colors = ACCOUNT_CATEGORY_COLORS[group.category];
        return (
          <div key={group.category} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className={`px-4 py-2 font-bold text-sm ${colors.bg} ${colors.text}`}>
              {ACCOUNT_CATEGORY_LABELS[group.category]}
              <span className="ml-2 opacity-70">
                ({group.category === 'asset' || group.category === 'expense' ? '借方増加' : '貸方増加'})
              </span>
            </div>
            <div className="divide-y divide-gray-100">
              {group.accounts.map((account) => {
                const isExpanded = expandedAccount === account.name;
                const related = isExpanded ? getRelatedQuestions(account.name) : [];
                return (
                  <div key={account.name}>
                    <button
                      onClick={() => setExpandedAccount(isExpanded ? null : account.name)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                    >
                      <span
                        className={`inline-block w-3 h-3 rounded-full flex-shrink-0 ${colors.bg} border-2 ${colors.border}`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">{account.name}</div>
                        <div className="text-xs text-gray-500 truncate">{account.description}</div>
                      </div>
                      <span className="text-gray-400 text-xs flex-shrink-0">
                        {isExpanded ? '▲' : '▼'}
                      </span>
                    </button>
                    {isExpanded && (
                      <div className="px-4 pb-3 bg-gray-50">
                        <div className="text-xs font-semibold text-gray-600 mb-2">
                          関連する仕訳例 ({related.length}件)
                        </div>
                        {related.length > 0 ? (
                          <div className="space-y-2">
                            {related.slice(0, 5).map((q) => (
                              <div
                                key={q.id}
                                className="bg-white rounded p-3 text-xs border"
                              >
                                <div className="font-medium mb-1">{q.question}</div>
                                <div className="text-gray-500">
                                  {q.answers
                                    .filter((a) => a.debitAmount > 0 || a.creditAmount > 0)
                                    .map((a, i) => (
                                      <span key={i}>
                                        {a.debitAmount > 0 && `${a.debitAccount} `}
                                        {a.creditAmount > 0 && `/ ${a.creditAccount}`}
                                        {i < q.answers.filter((aa) => aa.debitAmount > 0 || aa.creditAmount > 0).length - 1 && '、'}
                                      </span>
                                    ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-xs text-gray-400">関連する仕訳例はまだありません</div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div className="bg-white rounded-xl p-8 shadow-sm border text-center text-gray-500">
          該当する勘定科目がありません
        </div>
      )}
    </div>
  );
}
