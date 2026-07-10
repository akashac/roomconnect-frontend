import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ListingCard } from '@/components/ui/ListingCard';
import { apiClient } from '@/lib/api/client';
import type { Listing } from '@/types/api';

interface Favorite { id: string; listing: Listing }
export function FavoritesPage() { const qc = useQueryClient(); const { data = [] } = useQuery({ queryKey: ['favorites'], queryFn: async () => (await apiClient.get<Favorite[]>('/favorites')).data }); const remove = useMutation({ mutationFn: (id: string) => apiClient.delete(`/favorites/${id}`), onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites'] }) }); return <div className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-4xl font-black">Saved homes</h1><p className="mt-2 text-slate-500">Keep your shortlist close.</p><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.map(({ listing }) => <div key={listing.id} className="relative"><ListingCard listing={listing}/><button onClick={() => remove.mutate(listing.id)} className="absolute right-3 top-3 z-10 rounded-full bg-white px-3 py-2 text-sm shadow">Remove</button></div>)}</div>{data.length === 0 && <p className="mt-12 rounded-2xl bg-white p-12 text-center text-slate-500">You have not saved any listings yet.</p>}</div>; }
