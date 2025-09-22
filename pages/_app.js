import '@/styles/globals.css'
import { useEffect } from 'react'
import { LangProvider, useLang } from '@/lib/lang'

function DirController() {
  const { lang, dark } = useLang()
  useEffect(()=>{
    if (typeof document !== 'undefined') {
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.classList.toggle('dark', dark)
    }
  }, [lang, dark])
  return null
}

export default function App({ Component, pageProps }) {
  return (
    <LangProvider>
      <DirController />
      <Component {...pageProps} />
    </LangProvider>
  )
}
