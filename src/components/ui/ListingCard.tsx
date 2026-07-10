import { Link } from 'react-router-dom';
import type { Listing } from '@/types/api';

const fallback = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267d?auto=format&fit=crop&w=900&q=80';
export function ListingCard({ listing }: { listing: Listing }) {
  const price = listing.intent === 'OFFERING' ? `${Number(listing.rent ?? 0).toLocaleString('de-DE')} €` : `up to ${Number(listing.budgetMax ?? 0).toLocaleString('de-DE')} €`;
  return <Link to={`/listings/${listing.id}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100"><img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={listing.images[0]?.imageUrl || fallback} alt=""/><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold">{listing.accommodationType.replaceAll('_', ' ')}</span></div>
    <div className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="line-clamp-1 font-bold">{listing.title}</h3><span className="whitespace-nowrap font-black text-brand-700">{price}</span></div><p className="mt-1 text-sm text-slate-500">{listing.area ? `${listing.area}, ` : ''}{listing.city}</p><div className="mt-4 flex gap-2 text-xs text-slate-600">{listing.furnished && <span className="rounded-full bg-slate-100 px-2 py-1">Furnished</span>}{listing.registrationAvailable && <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">Anmeldung</span>}</div></div>
  </Link>;
}
