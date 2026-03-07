import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: '簿記3級 仕訳マスター',
  description: '簿記3級の仕訳問題を練習できるウェブアプリケーション。勘定科目の選択入力、T字勘定の可視化、苦手分析チャートなど充実の機能。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Navigation />
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
