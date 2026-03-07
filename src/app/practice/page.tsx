'use client';

import { Suspense, useState, useMemo, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { questions } from '@/data/questions';
import { Question, JournalEntry, QuestionCategory, Difficulty, CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/types';
import JournalEntryForm from '@/components/JournalEntryForm';
import ResultDisplay from '@/components/ResultDisplay';
import TAccount from '@/components/TAccount';
import { useAnalytics } from '@/hooks/useAnalytics';

function checkAnswer(question: Question, userEntries: JournalEntry[]): boolean {
  const correctDebits: Record<string, number> = {};
  const correctCredits: Record<string, number> = {};
  question.answers.forEach((a) => {
    if (a.debitAccount && a.debitAmount > 0) {
      correctDebits[a.debitAccount] = (correctDebits[a.debitAccount] || 0) + a.debitAmount;
    }
    if (a.creditAccount && a.creditAmount > 0) {
      correctCredits[a.creditAccount] = (correctCredits[a.creditAccount] || 0) + a.creditAmount;
    }
  });

  const userDebitEntries: Record<string, number> = {};
  const userCreditEntries: Record<string, number> = {};
  userEntries.forEach((e) => {
    if (e.debitAccount && e.debitAmount > 0) {
      userDebitEntries[e.debitAccount] = (userDebitEntries[e.debitAccount] || 0) + e.debitAmount;
    }
    if (e.creditAccount && e.creditAmount > 0) {
      userCreditEntries[e.creditAccount] = (userCreditEntries[e.creditAccount] || 0) + e.creditAmount;
    }
  });

  const correctDebitKeys = Object.keys(correctDebits);
  const correctCreditKeys = Object.keys(correctCredits);
  if (correctDebitKeys.length !== Object.keys(userDebitEntries).length) return false;
  if (correctCreditKeys.length !== Object.keys(userCreditEntries).length) return false;
  for (const account of correctDebitKeys) {
    if (userDebitEntries[account] !== correctDebits[account]) return false;
  }
  for (const account of correctCreditKeys) {
    if (userCreditEntries[account] !== correctCredits[account]) return false;
  }
  return true;
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const questionIdParam = searchParams.get('q');
  const categoryParam = searchParams.get('category') as QuestionCategory | null;

  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [lastResult, setLastResult] = useState<{ entries: JournalEntry[]; isCorrect: boolean } | null>(null);
  const [userEntries, setUserEntries] = useState<JournalEntry[]>([]);
  const [targetQuestionId, setTargetQuestionId] = useState<string | null>(null);

  const { recordAnswer } = useAnalytics();

  // Handle URL params on mount
  useEffect(() => {
    if (questionIdParam) {
      setTargetQuestionId(questionIdParam);
      const q = questions.find((qq) => qq.id === questionIdParam);
      if (q) {
        setSelectedCategory(q.category);
        setSelectedDifficulty('all');
      }
    } else if (categoryParam && Object.keys(CATEGORY_LABELS).includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [questionIdParam, categoryParam]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedCategory !== 'all' && q.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedCategory, selectedDifficulty]);

  // When targetQuestionId is set and filtered questions are computed, jump to it
  useEffect(() => {
    if (targetQuestionId && filteredQuestions.length > 0) {
      const idx = filteredQuestions.findIndex((q) => q.id === targetQuestionId);
      if (idx >= 0) {
        setCurrentIndex(idx);
      }
      setTargetQuestionId(null);
    }
  }, [targetQuestionId, filteredQuestions]);

  const currentQuestion = filteredQuestions[currentIndex] || null;

  const handleSubmit = useCallback(
    (entries: JournalEntry[]) => {
      if (!currentQuestion) return;
      const correct = checkAnswer(currentQuestion, entries);
      setUserEntries(entries);
      setLastResult({ entries, isCorrect: correct });
      setShowResult(true);
      recordAnswer({
        questionId: currentQuestion.id,
        userEntries: entries,
        isCorrect: correct,
        timestamp: Date.now(),
      });
    },
    [currentQuestion, recordAnswer]
  );

  const handleNext = () => {
    setShowResult(false);
    setLastResult(null);
    setUserEntries([]);
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleCategoryChange = (cat: QuestionCategory | 'all') => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    setShowResult(false);
    setLastResult(null);
    setUserEntries([]);
  };

  const handleDifficultyChange = (diff: Difficulty | 'all') => {
    setSelectedDifficulty(diff);
    setCurrentIndex(0);
    setShowResult(false);
    setLastResult(null);
    setUserEntries([]);
  };

  const difficultyColor = (d: Difficulty) => {
    switch (d) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">仕訳練習</h1>

      {/* フィルタ */}
      <div className="bg-white rounded-xl p-4 shadow-sm border space-y-3">
        <div>
          <label className="text-sm font-semibold text-gray-600 block mb-2">分野</label>
          <div className="flex flex-wrap gap-2">
            <FilterButton
              active={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
            >
              すべて
            </FilterButton>
            {(Object.entries(CATEGORY_LABELS) as [QuestionCategory, string][]).map(([key, label]) => (
              <FilterButton
                key={key}
                active={selectedCategory === key}
                onClick={() => handleCategoryChange(key)}
              >
                {label}
              </FilterButton>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600 block mb-2">難易度</label>
          <div className="flex flex-wrap gap-2">
            <FilterButton
              active={selectedDifficulty === 'all'}
              onClick={() => handleDifficultyChange('all')}
            >
              すべて
            </FilterButton>
            {(Object.entries(DIFFICULTY_LABELS) as [Difficulty, string][]).map(([key, label]) => (
              <FilterButton
                key={key}
                active={selectedDifficulty === key}
                onClick={() => handleDifficultyChange(key)}
              >
                {label}
              </FilterButton>
            ))}
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {filteredQuestions.length} 問中 {currentIndex + 1} 問目
        </div>
      </div>

      {/* 問題 */}
      {currentQuestion ? (
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2 py-0.5 rounded text-xs font-bold ${difficultyColor(currentQuestion.difficulty)}`}>
              {DIFFICULTY_LABELS[currentQuestion.difficulty]}
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-gray-100 text-gray-700">
              {CATEGORY_LABELS[currentQuestion.category]}
            </span>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 text-base sm:text-lg font-medium leading-relaxed">
            {currentQuestion.question}
          </div>

          {/* 解答フォーム */}
          {!showResult && <JournalEntryForm onSubmit={handleSubmit} />}

          {/* ユーザ入力中のT字勘定プレビュー */}
          {!showResult && userEntries.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <TAccount entries={userEntries} title="入力中のT字勘定" />
            </div>
          )}

          {/* 結果表示 */}
          {showResult && lastResult && (
            <>
              <ResultDisplay
                question={currentQuestion}
                userEntries={lastResult.entries}
                isCorrect={lastResult.isCorrect}
              />
              <button
                onClick={handleNext}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors text-lg"
              >
                次の問題へ
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-8 shadow-sm border text-center text-gray-500">
          該当する問題がありません。フィルタ条件を変更してください。
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="text-center py-8 text-gray-500">読み込み中...</div>}>
      <PracticeContent />
    </Suspense>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );
}
