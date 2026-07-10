import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ListingCard } from '@/components/ui/ListingCard';
import { apiClient } from '@/lib/api/client';
import type { Listing } from '@/types/api';

export function HomePage() {
  const { data = [] } = useQuery({ queryKey: ['listings', 'home'], queryFn: async () => (await apiClient.get<Listing[]>('/listings')).data });
  return <><section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-white sm:py-32"><div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_75%_20%,#0ea5e9,transparent_35%)]"/><div className="relative mx-auto max-w-6xl"><p className="mb-5 font-bold text-sky-300">Housing, without the group-chat chaos</p><h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">Your next home in Germany starts here.</h1><p className="mt-7 max-w-2xl text-lg text-slate-300">Search rooms, WGs, apartments, and subleases from one trusted community.</p><form action="/listings" className="mt-10 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row"><input name="city" placeholder="Where do you want to live?" className="flex-1 rounded-xl px-5 py-4 text-slate-950 outline-none"/><button className="rounded-xl bg-brand-600 px-7 py-4 font-bold">Search homes</button></form></div></section><section className="mx-auto max-w-6xl px-4 py-16"><div className="mb-8 flex items-end justify-between"><div><p className="font-bold text-brand-600">Fresh on RoomConnect</p><h2 className="mt-1 text-3xl font-black">Latest listings</h2></div><Link className="font-bold text-brand-700" to="/listings">View all →</Link></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.slice(0, 6).map((listing) => <ListingCard key={listing.id} listing={listing}/>)}</div>{data.length === 0 && <div className="rounded-2xl bg-white p-10 text-center text-slate-500">No listings yet. Be the first to post one.</div>}</section></>;
}
