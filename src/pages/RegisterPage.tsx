import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { apiClient } from '@/lib/api/client';
import { AuthShell, Field } from './LoginPage';

interface Form { firstName: string; lastName: string; email: string; password: string; city: string; country: string; userType: string }
export function RegisterPage() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<Form>({ defaultValues: { country: 'Germany', userType: 'STUDENT' } }); const [error, setError] = useState(''); const { setSession } = useAuth(); const navigate = useNavigate();
  const submit = async (values: Form) => { try { const { data } = await apiClient.post<{ accessToken: string }>('/auth/register', values); await setSession(data.accessToken); navigate('/listings'); } catch { setError('Could not create your account. The email may already be used.'); } };
  return <AuthShell title="Join RoomConnect" subtitle="Create your free account in under a minute."><form className="space-y-4" onSubmit={handleSubmit(submit)}><div className="grid grid-cols-2 gap-3"><Field label="First name" registration={register('firstName', { required: true })}/><Field label="Last name" registration={register('lastName', { required: true })}/></div><Field label="Email" type="email" registration={register('email', { required: true })}/><Field label="Password (8+ characters)" type="password" registration={register('password', { required: true, minLength: 8 })}/><div className="grid grid-cols-2 gap-3"><Field label="Current city" registration={register('city')}/><Field label="Country" registration={register('country', { required: true })}/></div><label className="block text-sm font-semibold">I am a<select {...register('userType')} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"><option value="STUDENT">Student</option><option value="WORKING_PROFESSIONAL">Working professional</option><option value="ROOM_PROVIDER">Room provider</option><option value="LANDLORD">Landlord</option></select></label>{error && <p className="text-sm text-red-600">{error}</p>}<button disabled={isSubmitting} className="w-full rounded-xl bg-brand-600 py-3 font-bold text-white">Create account</button><p className="text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-brand-700" to="/login">Log in</Link></p></form></AuthShell>;
}
