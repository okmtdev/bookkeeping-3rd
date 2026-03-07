'use client';

import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { AnalyticsData, UserAnswer, AccountCategory } from '@/types';
import { questions } from '@/data/questions';
import { getAccountByName } from '@/data/accounts';

const initialAnalytics: AnalyticsData = {
  questionResults: {},
  recentResults: [],
};

export function useAnalytics() {
  const [analytics, setAnalytics] = useLocalStorage<AnalyticsData>('bk3-analytics-v2', initialAnalytics);

  const recordAnswer = useCallback(
    (answer: UserAnswer) => {
      setAnalytics((prev) => {
        const existing = prev.questionResults[answer.questionId];
        // Once correct, stays correct (best result policy)
        const isCorrect = (existing?.isCorrect) || answer.isCorrect;

        const newQuestionResults = {
          ...prev.questionResults,
          [answer.questionId]: {
            questionId: answer.questionId,
            isCorrect,
            lastAttemptTimestamp: answer.timestamp,
          },
        };

        const newRecent = [answer, ...prev.recentResults].slice(0, 100);

        return {
          questionResults: newQuestionResults,
          recentResults: newRecent,
        };
      });
    },
    [setAnalytics]
  );

  const resetAnalytics = useCallback(() => {
    setAnalytics(initialAnalytics);
  }, [setAnalytics]);

  // Derive all stats from questionResults
  const stats = useMemo(() => {
    const results = Object.values(analytics.questionResults);
    const totalAnswered = results.length;
    const correctCount = results.filter((r) => r.isCorrect).length;

    const categoryStats: Record<string, { total: number; correct: number }> = {};
    const accountCategoryStats: Record<string, { total: number; correct: number }> = {};

    results.forEach((result) => {
      const question = questions.find((q) => q.id === result.questionId);
      if (!question) return;

      const cat = question.category;
      if (!categoryStats[cat]) categoryStats[cat] = { total: 0, correct: 0 };
      categoryStats[cat].total += 1;
      if (result.isCorrect) categoryStats[cat].correct += 1;

      const involvedCategories: AccountCategory[] = [];
      question.answers.forEach((a) => {
        const debitAcc = getAccountByName(a.debitAccount);
        const creditAcc = getAccountByName(a.creditAccount);
        if (debitAcc && !involvedCategories.includes(debitAcc.category)) {
          involvedCategories.push(debitAcc.category);
        }
        if (creditAcc && !involvedCategories.includes(creditAcc.category)) {
          involvedCategories.push(creditAcc.category);
        }
      });
      involvedCategories.forEach((accCat) => {
        if (!accountCategoryStats[accCat]) accountCategoryStats[accCat] = { total: 0, correct: 0 };
        accountCategoryStats[accCat].total += 1;
        if (result.isCorrect) accountCategoryStats[accCat].correct += 1;
      });
    });

    const incorrectQuestionIds = results
      .filter((r) => !r.isCorrect)
      .map((r) => r.questionId);

    return { totalAnswered, correctCount, categoryStats, accountCategoryStats, incorrectQuestionIds };
  }, [analytics.questionResults]);

  return { analytics, stats, recordAnswer, resetAnalytics };
}
