import Link from 'next/link'
import { useLang, dict } from '@/lib/lang'

export default function Layout({ children, pageKey }){
  const { lang, setLang, dark, setDark } = useLang()
  const t = dict[lang]
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5B1DA6] via-[#3f1274] to-slate-900 text-white">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur bg-[rgba(17,17,23,0.55)]">
          <div className="flex">
            {/* Sidebar */}
            <aside className="w-[240px] shrink-0 p-4" style={{ backgroundColor: '#5B1DA6' }}>
              <div className="flex items-center gap-2 text-white text-xl font-bold mb-4">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/15">🚚</span>
                Wazzan
              </div>
              <nav className="space-y-2">
                <NavLink href="/dashboard" active={pageKey==='dashboard'}>🏠 {t.dashboard}</NavLink>
                <NavLink href="/operations" active={pageKey==='operations'}>⚙️ {t.operations}</NavLink>
                <NavLink href="/safety" active={pageKey==='safety'}>🛡️ {t.safety}</NavLink>
                <NavLink href="/analytics" active={pageKey==='analytics'}>📊 {t.analytics}</NavLink>
                <NavLink href="/warehouses" active={pageKey==='warehouses'}>🏭 {t.warehouses}</NavLink>
                <NavLink href="/settings" active={pageKey==='settings'}>⚙️ {t.settings}</NavLink>
              </nav>
              <div className="mt-8 flex items-center justify-between gap-2">
                <button onClick={()=>setLang(lang==='ar'?'en':'ar')} className="px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20">{lang==='ar'?'EN':'AR'}</button>
                <button onClick={()=>setDark(!dark)} className="px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20">{dark?'☀️':'🌙'}</button>
              </div>
              <Link href="/login" className="mt-4 block px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20">🔑 Logout</Link>
            </aside>
            {/* Content */}
            <main className="flex-1 p-5 md:p-8 bg-white/70 dark:bg-slate-900/60">
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavLink({ href, children, active }){
  return (
    <Link href={href} className={`w-full block text-left px-4 py-3 rounded-xl hover:bg-white/10 ${active? 'bg-white/15 text-white':'text-white/80'}`}>
      {children}
    </Link>
  )
}
