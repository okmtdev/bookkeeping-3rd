'use client';

import { useAnalytics } from '@/hooks/useAnalytics';
import {
  CATEGORY_LABELS,
  ACCOUNT_CATEGORY_LABELS,
  ACCOUNT_CATEGORY_COLORS,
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
  const { analytics, resetAnalytics } = useAnalytics();

  const overallRate =
    analytics.totalAnswered > 0
      ? Math.round((analytics.correctCount / analytics.totalAnswered) * 100)
      : 0;

  const categoryEntries = (Object.entries(CATEGORY_LABELS) as [QuestionCategory, string][]).map(
    ([key, label]) => {
      const stat = analytics.categoryStats[key] || { total: 0, correct: 0 };
      const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      return { key, label, ...stat, rate };
    }
  );

  const accountCategoryEntries = (
    Object.entries(ACCOUNT_CATEGORY_LABELS) as [AccountCategory, string][]
  ).map(([key, label]) => {
    const stat = analytics.accountCategoryStats[key] || { total: 0, correct: 0 };
    const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    const colors = ACCOUNT_CATEGORY_COLORS[key];
    return { key, label, ...stat, rate, colors };
  });

  // 最近の結果（直近20件）
  const recentResults = analytics.recentResults.slice(0, 20);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-2xl font-bold">学習分析</h1>
        {analytics.totalAnswered > 0 && (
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

      {analytics.totalAnswered === 0 ? (
        <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
          <div className="text-4xl mb-4">📝</div>
          <h2 className="text-lg font-bold text-gray-700 mb-2">まだ学習データがありません</h2>
          <p className="text-gray-500 text-sm">練習ページで問題を解くと、ここに分析結果が表示されます。</p>
        </div>
      ) : (
        <>
          {/* 総合成績 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">総合成績</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">{analytics.totalAnswered}</div>
                <div className="text-xs text-gray-500">回答数</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">{analytics.correctCount}</div>
                <div className="text-xs text-gray-500">正解数</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${overallRate >= 70 ? 'text-green-600' : overallRate >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {overallRate}%
                </div>
                <div className="text-xs text-gray-500">正答率</div>
              </div>
            </div>
          </div>

          {/* 分野別正答率 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">分野別正答率</h2>
            <div className="space-y-4">
              {categoryEntries.map((entry) => (
                <div key={entry.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{entry.label}</span>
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
                    <div key={entry.key} className="flex items-center gap-3 bg-red-50 rounded-lg px-4 py-3">
                      <span className="text-red-500 text-lg">⚠️</span>
                      <div>
                        <div className="font-semibold text-sm text-red-800">{entry.label}</div>
                        <div className="text-xs text-red-600">
                          正答率 {entry.rate}% ({entry.correct}/{entry.total})
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>

          {/* 最近の回答履歴 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="font-bold text-lg mb-4">最近の回答 (直近{recentResults.length}件)</h2>
            <div className="flex flex-wrap gap-1.5">
              {recentResults.map((r, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded flex items-center justify-center text-sm font-bold ${
                    r.isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                  title={`${r.isCorrect ? '正解' : '不正解'} - ${new Date(r.timestamp).toLocaleString('ja-JP')}`}
                >
                  {r.isCorrect ? '○' : '×'}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
