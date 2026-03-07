'use client';

import Link from 'next/link';
import { useAnalytics } from '@/hooks/useAnalytics';
import { questions } from '@/data/questions';
import {
  CATEGORY_LABELS,
  ACCOUNT_CATEGORY_LABELS,
  ACCOUNT_CATEGORY_COLORS,
  DIFFICULTY_LABELS,
  QuestionCategory,
  AccountCategory,
} from '@/types';

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function AnalyticsPage() {
  const { analytics, stats, resetAnalytics } = useAnalytics();

  const { totalAnswered, correctCount, categoryStats, accountCategoryStats, incorrectQuestionIds } = stats;

  const overallRate =
    totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  const categoryEntries = (Object.entries(CATEGORY_LABELS) as [QuestionCategory, string][]).map(
    ([key, label]) => {
      const stat = categoryStats[key] || { total: 0, correct: 0 };
      const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      return { key, label, ...stat, rate };
    }
  );

  const accountCategoryEntries = (
    Object.entries(ACCOUNT_CATEGORY_LABELS) as [AccountCategory, string][]
  ).map(([key, label]) => {
    const stat = accountCategoryStats[key] || { total: 0, correct: 0 };
    const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    const colors = ACCOUNT_CATEGORY_COLORS[key];
    return { key, label, ...stat, rate, colors };
  });

  const recentResults = analytics.recentResults.slice(0, 20);

  const incorrectQuestions = incorrectQuestionIds
    .map((id) => questions.find((q) => q.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-2xl font-bold">学習分析</h1>
        {totalAnswered > 0 && (
          <button
            onClick={() => {
              if (confirm('学習データをすべてリセットしますか？')) {
                resetAnalytics();
              }
            }}
            className="px-3 py-1.5 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            データリセット
          </button>
        )}
      </div>

      {totalAnswered === 0 ? (
        <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
          <div className="text-4xl mb-4">📝</div>
          <h2 className="text-lg font-bold text-gray-700 mb-2">まだ学習データがありません</h2>
          <p className="text-gray-500 text-sm mb-4">練習ページで問題を解くと、ここに分析結果が表示されます。</p>
          <Link
            href="/practice/"
            className="inline-block px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            練習を始める
          </Link>
        </div>
      ) : (
        <>
          {/* 総合成績 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">総合成績</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">{totalAnswered}</div>
                <div className="text-xs text-gray-500">解答済み問題数</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">{correctCount}</div>
                <div className="text-xs text-gray-500">正解数</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${overallRate >= 70 ? 'text-green-600' : overallRate >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {overallRate}%
                </div>
                <div className="text-xs text-gray-500">正答率</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">
              ※ 同じ問題を解き直して正解すると、正解に更新されます
            </p>
          </div>

          {/* 分野別正答率 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">分野別正答率</h2>
            <div className="space-y-4">
              {categoryEntries.map((entry) => (
                <div key={entry.key}>
                  <div className="flex justify-between items-center text-sm mb-1">
                    <Link
                      href={`/practice/?category=${entry.key}`}
                      className="font-medium text-blue-700 hover:underline"
                    >
                      {entry.label}
                    </Link>
                    <span className="text-gray-500">
                      {entry.correct}/{entry.total} ({entry.rate}%)
                    </span>
                  </div>
                  <ProgressBar
                    value={entry.correct}
                    max={entry.total}
                    color={entry.rate >= 70 ? 'bg-green-500' : entry.rate >= 40 ? 'bg-yellow-500' : 'bg-red-500'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 勘定科目5要素別 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">勘定科目5要素別の正答率</h2>
            <div className="space-y-4">
              {accountCategoryEntries.map((entry) => (
                <div key={entry.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">
                      <span className={`inline-block w-3 h-3 rounded-full mr-2 ${entry.colors.bg} border ${entry.colors.border}`} />
                      {entry.label}
                    </span>
                    <span className="text-gray-500">
                      {entry.correct}/{entry.total} ({entry.rate}%)
                    </span>
                  </div>
                  <ProgressBar
                    value={entry.correct}
                    max={entry.total}
                    color={entry.rate >= 70 ? 'bg-green-500' : entry.rate >= 40 ? 'bg-yellow-500' : 'bg-red-500'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 苦手分野 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">苦手分野</h2>
            {(() => {
              const weak = categoryEntries
                .filter((e) => e.total >= 2 && e.rate < 70)
                .sort((a, b) => a.rate - b.rate);
              if (weak.length === 0) {
                return <p className="text-gray-500 text-sm">特に苦手な分野はありません。素晴らしい！</p>;
              }
              return (
                <div className="space-y-2">
                  {weak.map((entry) => (
                    <Link
                      key={entry.key}
                      href={`/practice/?category=${entry.key}`}
                      className="flex items-center gap-3 bg-red-50 rounded-lg px-4 py-3 hover:bg-red-100 transition-colors"
                    >
                      <span className="text-red-500 text-lg">⚠️</span>
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-red-800">{entry.label}</div>
                        <div className="text-xs text-red-600">
                          正答率 {entry.rate}% ({entry.correct}/{entry.total})
                        </div>
                      </div>
                      <span className="text-red-400 text-sm">練習する →</span>
                    </Link>
                  ))}
                </div>
              );
            })()}
          </div>

          {/* 不正解の問題一覧 */}
          {incorrectQuestions.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h2 className="font-bold text-lg mb-4">
                まだ正解していない問題 ({incorrectQuestions.length}問)
              </h2>
              <div className="space-y-2">
                {incorrectQuestions.map((q) => {
                  if (!q) return null;
                  const diffColor =
                    q.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    q.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800';
                  return (
                    <Link
                      key={q.id}
                      href={`/practice/?q=${q.id}`}
                      className="block bg-gray-50 rounded-lg px-4 py-3 hover:bg-blue-50 transition-colors border border-gray-100"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-1.5 py-0.5 rounded text-xs font-bold ${diffColor}`}>
                          {DIFFICULTY_LABELS[q.difficulty]}
                        </span>
                        <span className="text-xs text-gray-500">{CATEGORY_LABELS[q.category]}</span>
                        <span className="ml-auto text-blue-500 text-xs">解き直す →</span>
                      </div>
                      <div className="text-sm text-gray-800">{q.question}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* 最近の回答履歴 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">最近の回答 (直近{recentResults.length}件)</h2>
            <div className="space-y-1.5">
              {recentResults.map((r, i) => {
                const q = questions.find((qq) => qq.id === r.questionId);
                return (
                  <Link
                    key={i}
                    href={`/practice/?q=${r.questionId}`}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      r.isCorrect
                        ? 'bg-green-50 hover:bg-green-100'
                        : 'bg-red-50 hover:bg-red-100'
                    }`}
                  >
                    <span className={`font-bold text-base ${r.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {r.isCorrect ? '○' : '×'}
                    </span>
                    <span className="text-gray-700 truncate flex-1">
                      {q ? q.question : r.questionId}
                    </span>
                    <span className="text-gray-400 text-xs flex-shrink-0">
                      {!r.isCorrect && '解き直す →'}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
