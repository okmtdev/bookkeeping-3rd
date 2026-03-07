'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { AnalyticsData, UserAnswer, AccountCategory, QuestionCategory } from '@/types';
import { questions } from '@/data/questions';
import { getAccountByName } from '@/data/accounts';

const initialAnalytics: AnalyticsData = {
  totalAnswered: 0,
  correctCount: 0,
  categoryStats: {
    merchandise: { total: 0, correct: 0 },
    'fixed-assets': { total: 0, correct: 0 },
    closing: { total: 0, correct: 0 },
    'cash-and-deposits': { total: 0, correct: 0 },
    'receivables-payables': { total: 0, correct: 0 },
    taxes: { total: 0, correct: 0 },
    capital: { total: 0, correct: 0 },
  },
  accountCategoryStats: {
    asset: { total: 0, correct: 0 },
    liability: { total: 0, correct: 0 },
    equity: { total: 0, correct: 0 },
    revenue: { total: 0, correct: 0 },
    expense: { total: 0, correct: 0 },
  },
  recentResults: [],
};

export function useAnalytics() {
  const [analytics, setAnalytics] = useLocalStorage<AnalyticsData>('bk3-analytics', initialAnalytics);

  const recordAnswer = useCallback(
    (answer: UserAnswer) => {
      const question = questions.find((q) => q.id === answer.questionId);
      if (!question) return;

      setAnalytics((prev) => {
        const newCategoryStats = { ...prev.categoryStats };
        const cat = question.category;
        newCategoryStats[cat] = {
          total: (newCategoryStats[cat]?.total || 0) + 1,
          correct: (newCategoryStats[cat]?.correct || 0) + (answer.isCorrect ? 1 : 0),
        };

        const newAccountCategoryStats = { ...prev.accountCategoryStats };
        const involvedCategories = new Set<AccountCategory>();
        question.answers.forEach((a) => {
          const debitAcc = getAccountByName(a.debitAccount);
          const creditAcc = getAccountByName(a.creditAccount);
          if (debitAcc) involvedCategories.add(debitAcc.category);
          if (creditAcc) involvedCategories.add(creditAcc.category);
        });
        involvedCategories.forEach((accCat) => {
          newAccountCategoryStats[accCat] = {
            total: (newAccountCategoryStats[accCat]?.total || 0) + 1,
            correct: (newAccountCategoryStats[accCat]?.correct || 0) + (answer.isCorrect ? 1 : 0),
          };
        });

        const newRecent = [answer, ...prev.recentResults].slice(0, 100);

        return {
          totalAnswered: prev.totalAnswered + 1,
          correctCount: prev.correctCount + (answer.isCorrect ? 1 : 0),
          categoryStats: newCategoryStats,
          accountCategoryStats: newAccountCategoryStats,
          recentResults: newRecent,
        };
      });
    },
    [setAnalytics]
  );

  const resetAnalytics = useCallback(() => {
    setAnalytics(initialAnalytics);
  }, [setAnalytics]);

  return { analytics, recordAnswer, resetAnalytics };
}
