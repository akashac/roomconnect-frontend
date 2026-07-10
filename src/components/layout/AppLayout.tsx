import { Link, NavLink, Outlet } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { apiClient } from '@/lib/api/client';
import { getMessageSocket } from '@/lib/socket';

export function AppLayout() {
  const { isAuthenticated, user, logout } = useAuth();
  const queryClient = useQueryClient();
  const { data: unread = { count: 0 } } = useQuery({ queryKey: ['unread-count'], queryFn: async () => (await apiClient.get<{ count: number }>('/conversations/unread-count')).data, enabled: isAuthenticated, refetchInterval: 30000 });
  useEffect(() => { if (!isAuthenticated) return; const socket = getMessageSocket(); const refresh = () => { queryClient.invalidateQueries({ queryKey: ['unread-count'] }); queryClient.invalidateQueries({ queryKey: ['conversations'] }); }; socket.on('new_message', refresh); return () => { socket.off('new_message', refresh); }; }, [isAuthenticated, queryClient]);
  return <div className="min-h-screen">
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link className="text-xl font-black tracking-tight text-brand-700" to="/">RoomConnect<span className="text-amber-500">.</span></Link>
        <div className="hidden items-center gap-2 text-sm font-semibold md:flex">
          <NavLink className={navClass} to="/listings"><SearchIcon/>Find a home</NavLink>
          {isAuthenticated && <><NavLink className={navClass} to="/favorites"><HeartIcon/>Saved</NavLink><NavLink aria-label="Messages" title="Messages" className={({ isActive }) => `relative rounded-full p-2.5 ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-100'}`} to="/messages"><MessageIcon/>{unread.count > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-500 px-1.5 py-0.5 text-center text-[10px] text-white">{unread.count > 99 ? '99+' : unread.count}</span>}</NavLink><NavLink className={navClass} to="/profile"><span className="grid h-6 w-6 place-items-center rounded-full bg-slate-900 text-[10px] text-white">{user?.firstName?.charAt(0).toUpperCase() ?? <UserIcon/>}</span>{user?.firstName ?? 'Profile'}</NavLink></>}
          {isAuthenticated ? <button className="rounded-full px-3 py-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900" onClick={logout}>Log out</button> : <><Link className="rounded-full px-3 py-2 hover:bg-slate-100" to="/login">Log in</Link><Link className="rounded-full bg-slate-950 px-4 py-2 text-white shadow-sm hover:bg-slate-800" to="/register">Join free</Link></>}
        </div>
        <Link className="flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md" to={isAuthenticated ? '/listings/new' : '/login'}><PlusIcon/>Post a listing</Link>
      </nav>
    </header>
    <main className="pb-20 md:pb-0"><Outlet /></main>
    <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-slate-200 bg-white/95 px-2 pb-[max(.65rem,env(safe-area-inset-bottom))] pt-2 text-[11px] font-semibold shadow-[0_-4px_20px_rgba(15,23,42,.06)] backdrop-blur md:hidden">
      <MobileNav to="/listings" label="Explore"><SearchIcon/></MobileNav><MobileNav to="/favorites" label="Saved"><HeartIcon/></MobileNav><MobileNav to="/messages" label="Messages" badge={unread.count}><MessageIcon/></MobileNav><MobileNav to={isAuthenticated ? '/profile' : '/login'} label="Profile"><UserIcon/></MobileNav>
    </nav>
  </div>;
}

function MessageIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>; }
function HeartIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>; }
function UserIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>; }
function SearchIcon() { return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>; }
function PlusIcon() { return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>; }
const navClass = ({ isActive }: { isActive: boolean }) => `flex items-center gap-1.5 rounded-full px-3 py-2 ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-100'}`;
function MobileNav({ to, label, badge, children }: { to: string; label: string; badge?: number; children: React.ReactNode }) { return <NavLink to={to} className={({ isActive }) => `relative flex min-w-14 flex-col items-center gap-1 rounded-xl px-3 py-1 ${isActive ? 'text-brand-700' : 'text-slate-500'}`}>{children}<span>{label}</span>{Boolean(badge) && <span className="absolute right-1 top-0 rounded-full bg-red-500 px-1.5 text-[10px] text-white">{badge! > 99 ? '99+' : badge}</span>}</NavLink>; }
