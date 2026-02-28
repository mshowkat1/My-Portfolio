'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { request } from '../../lib/api';

const specializations = ['Frontend', 'Backend', 'Marketing', 'HR', 'Accountant'];
const levels = ['Fresh', '1-3 years', '3+ years'];
const companyTypes = ['Startup', 'Corporate', 'Remote'];

export default function SetupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ specialization: 'Frontend', experienceLevel: 'Fresh', companyType: 'Startup', country: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await request('/user/setup', { method: 'PUT', body: JSON.stringify(form) });
      router.push('/interview');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl space-y-4 rounded-xl border bg-white p-6 dark:bg-gray-900">
      <h2 className="text-xl font-semibold">Profile Setup</h2>
      <select className="w-full rounded border p-2" onChange={(e) => setForm({ ...form, specialization: e.target.value })}>{specializations.map((v) => <option key={v}>{v}</option>)}</select>
      <select className="w-full rounded border p-2" onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}>{levels.map((v) => <option key={v}>{v}</option>)}</select>
      <select className="w-full rounded border p-2" onChange={(e) => setForm({ ...form, companyType: e.target.value })}>{companyTypes.map((v) => <option key={v}>{v}</option>)}</select>
      <input className="w-full rounded border p-2" placeholder="Country" onChange={(e) => setForm({ ...form, country: e.target.value })} />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button className="w-full rounded bg-blue-600 p-2 text-white">Save and Start</button>
    </form>
  );
}
