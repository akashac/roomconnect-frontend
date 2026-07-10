import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { apiClient } from '@/lib/api/client';

interface Form { email: string; password: string }
export function LoginPage() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<Form>(); const [error, setError] = useState(''); const { setSession } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const submit = async (values: Form) => { try { setError(''); const { data } = await apiClient.post<{ accessToken: string }>('/auth/login', values); await setSession(data.accessToken); navigate((location.state as { from?: string } | null)?.from ?? '/listings'); } catch { setError('Invalid email or password.'); } };
  return <AuthShell title="Welcome back" subtitle="Log in to continue your housing search."><form className="space-y-4" onSubmit={handleSubmit(submit)}><Field label="Email" type="email" registration={register('email', { required: true })}/><Field label="Password" type="password" registration={register('password', { required: true })}/>{error && <p className="text-sm text-red-600">{error}</p>}<button disabled={isSubmitting} className="w-full rounded-xl bg-brand-600 py-3 font-bold text-white">{isSubmitting ? 'Logging in…' : 'Log in'}</button><p className="text-center text-sm text-slate-500">New here? <Link className="font-bold text-brand-700" to="/register">Create an account</Link></p></form></AuthShell>;
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) { return <div className="mx-auto grid min-h-[calc(100vh-74px)] max-w-6xl items-center px-4 py-12 lg:grid-cols-2"><div className="hidden pr-16 lg:block"><p className="text-sm font-bold uppercase tracking-widest text-brand-600">RoomConnect Germany</p><h2 className="mt-4 text-5xl font-black leading-tight">A better way to find your place.</h2><p className="mt-5 text-lg text-slate-600">Trusted listings, useful filters, and direct conversations—all in one place.</p></div><div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10"><h1 className="text-3xl font-black">{title}</h1><p className="mb-8 mt-2 text-slate-500">{subtitle}</p>{children}</div></div>; }

export function Field({ label, type = 'text', registration }: { label: string; type?: string; registration: object }) { return <label className="block text-sm font-semibold">{label}<input type={type} {...registration} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-50"/></label>; }
