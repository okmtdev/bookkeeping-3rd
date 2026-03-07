'use client';

import { Question, JournalEntry } from '@/types';
import { getAccountByName } from '@/data/accounts';
import { ACCOUNT_CATEGORY_COLORS } from '@/types';
import TAccount from './TAccount';

interface Props {
  question: Question;
  userEntries: JournalEntry[];
  isCorrect: boolean;
}

function AccountBadge({ name }: { name: string }) {
  const account = getAccountByName(name);
  if (!account) return <span className="font-semibold">{name}</span>;
  const colors = ACCOUNT_CATEGORY_COLORS[account.category];
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${colors.bg} ${colors.text}`}>
      {name}
    </span>
  );
}

export default function ResultDisplay({ question, userEntries, isCorrect }: Props) {
  return (
    <div className="space-y-4">
      <div
        className={`p-4 rounded-lg border-2 ${
          isCorrect ? 'bg-green-50 border-green-400' : 'bg-red-50 border-red-400'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{isCorrect ? '⭕' : '❌'}</span>
          <span className={`font-bold text-lg ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? '正解！' : '不正解'}
          </span>
        </div>

        {!isCorrect && (
          <div className="mt-3">
            <div className="text-sm font-semibold text-gray-600 mb-2">あなたの解答:</div>
            <div className="bg-white rounded p-2 mb-3">
              {userEntries.map((e, i) => (
                <div key={i} className="flex items-center gap-2 text-sm py-1">
                  <AccountBadge name={e.debitAccount} />
                  <span className="font-mono">¥{e.debitAmount.toLocaleString()}</span>
                  <span className="text-gray-400">/</span>
                  <AccountBadge name={e.creditAccount} />
                  <span className="font-mono">¥{e.creditAmount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3">
          <div className="text-sm font-semibold text-gray-600 mb-2">正解の仕訳:</div>
          <div className="bg-white rounded p-2">
            {question.answers.map((a, i) => (
              <div key={i} className="flex items-center gap-2 text-sm py-1 flex-wrap">
                {(a.debitAmount > 0 || i === 0) && (
                  <>
                    <AccountBadge name={a.debitAccount} />
                    <span className="font-mono">¥{a.debitAmount.toLocaleString()}</span>
                  </>
                )}
                <span className="text-gray-400">/</span>
                {(a.creditAmount > 0 || i === 0) && (
                  <>
                    <AccountBadge name={a.creditAccount} />
                    <span className="font-mono">¥{a.creditAmount.toLocaleString()}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 解説 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-bold text-blue-800 mb-2">解説</h4>
        <p className="text-sm text-blue-900">{question.explanation}</p>
      </div>

      {/* ポイント */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <h4 className="font-bold text-amber-800 mb-2">ポイント</h4>
        <p className="text-sm text-amber-900">{question.tips}</p>
      </div>

      {/* T字勘定 */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <TAccount entries={question.answers} title="T字勘定（正解の仕訳）" />
      </div>
    </div>
  );
}
