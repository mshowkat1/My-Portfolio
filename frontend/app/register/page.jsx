'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { request } from '../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await request('/auth/register', { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('token', data.token);
      router.push('/setup');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-xl border bg-white p-6 dark:bg-gray-900">
      <h2 className="text-xl font-semibold">Register</h2>
      <input className="w-full rounded border p-2" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="w-full rounded border p-2" placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="w-full rounded border p-2" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button className="w-full rounded bg-blue-600 p-2 text-white">Create account</button>
    </form>
  );
}
