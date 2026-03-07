'use client';

import Link from 'next/link';
import { questions } from '@/data/questions';
import { CATEGORY_LABELS, DIFFICULTY_LABELS, QuestionCategory, Difficulty } from '@/types';

export default function HomePage() {
  const categoryCounts = questions.reduce<Record<string, number>>((acc, q) => {
    acc[q.category] = (acc[q.category] || 0) + 1;
    return acc;
  }, {});

  const difficultyCounts = questions.reduce<Record<string, number>>((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {/* ヒーロー */}
      <section className="text-center py-8 sm:py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">簿記3級 仕訳マスター</h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-6">
          仕訳問題を解いて、勘定科目を理解しよう。<br className="hidden sm:block" />
          T字勘定の可視化で「仕組み」から学べます。
        </p>
        <Link
          href="/practice/"
          className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors text-lg shadow-lg hover:shadow-xl"
        >
          練習を始める
        </Link>
      </section>

      {/* 機能紹介 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <FeatureCard
          icon="🎯"
          title="仕訳問題"
          description="分野別・難易度別に問題を選んで練習。ドロップダウンで勘定科目を簡単選択。"
          href="/practice/"
        />
        <FeatureCard
          icon="📊"
          title="T字勘定の可視化"
          description="仕訳を入力すると、T字勘定がリアルタイムに表示。借方・貸方の理解が深まります。"
          href="/practice/"
        />
        <FeatureCard
          icon="📖"
          title="勘定科目辞書"
          description="「どっちの科目だっけ？」を逆引き検索。5要素の色分けで視覚的に学習。"
          href="/dictionary/"
        />
        <FeatureCard
          icon="📈"
          title="苦手分析"
          description="正答率を分野別・勘定科目別にグラフ化。弱点を可視化して効率的に対策。"
          href="/analytics/"
        />
        <FeatureCard
          icon="💡"
          title="ポイント解説"
          description="なぜこの科目を使うのか、間違いやすいポイントを丁寧に解説。"
          href="/practice/"
        />
        <FeatureCard
          icon="🎨"
          title="5要素の色分け"
          description="資産・負債・純資産・収益・費用を色で区別。視覚的に理解が進みます。"
          href="/dictionary/"
        />
      </section>

      {/* 問題数一覧 */}
      <section className="bg-white rounded-xl p-6 shadow-sm border">
        <h2 className="text-xl font-bold mb-4">収録問題</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">分野別</h3>
            <div className="space-y-2">
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span>{label}</span>
                  <span className="font-mono text-gray-500">{categoryCounts[key] || 0} 問</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">難易度別</h3>
            <div className="space-y-2">
              {Object.entries(DIFFICULTY_LABELS).map(([key, label]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span>{label}</span>
                  <span className="font-mono text-gray-500">{difficultyCounts[key] || 0} 問</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t flex justify-between font-semibold text-sm">
              <span>合計</span>
              <span className="font-mono">{questions.length} 問</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  href,
}: {
  icon: string;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-xl p-5 shadow-sm border hover:shadow-md hover:border-blue-200 transition-all"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
}
