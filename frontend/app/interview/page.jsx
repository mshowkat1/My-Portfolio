'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { request } from '../../lib/api';

export default function InterviewPage() {
  const router = useRouter();
  const [state, setState] = useState({ loading: true, interviewId: '', question: null, currentIndex: 0, total: 1 });
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const start = async () => {
      try {
        const data = await request('/interview/start', { method: 'POST' });
        setState({ loading: false, interviewId: data.interviewId, question: data.currentQuestion, currentIndex: 0, total: data.totalQuestions });
      } catch (err) {
        setError(err.message);
        setState((prev) => ({ ...prev, loading: false }));
      }
    };

    start();
  }, []);

  const progress = useMemo(() => Math.round((state.currentIndex / state.total) * 100), [state.currentIndex, state.total]);

  const submit = async () => {
    if (!answer.trim()) return;

    try {
      const data = await request('/interview/answer', {
        method: 'POST',
        body: JSON.stringify({
          interviewId: state.interviewId,
          questionId: state.question._id,
          answerText: answer
        })
      });

      if (data.completed) {
        router.push(`/report/${data.reportId}`);
        return;
      }

      setState((prev) => ({ ...prev, question: data.nextQuestion, currentIndex: data.currentIndex, total: data.totalQuestions }));
      setAnswer('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (state.loading) return <p>Starting interview...</p>;

  return (
    <div className="space-y-4 rounded-xl border bg-white p-6 dark:bg-gray-900">
      <div className="h-2 w-full rounded bg-gray-200 dark:bg-gray-700">
        <div className="h-2 rounded bg-blue-600" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm">Question {state.currentIndex + 1} / {state.total}</p>
      <h2 className="text-lg font-semibold">{state.question?.text}</h2>
      <textarea className="min-h-40 w-full rounded border p-3" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer..." />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button onClick={submit} className="rounded bg-blue-600 px-4 py-2 text-white">Submit Answer</button>
    </div>
  );
}
