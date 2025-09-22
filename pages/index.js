import Link from 'next/link'
import { useLang, dict } from '@/lib/lang'
import Map2D from '@/components/Map2D'
import Kpi from '@/components/Kpi'
import { useEffect, useState } from 'react'

export default function Home(){
  const { lang } = useLang()
  const t = dict[lang]
  const [mins, setMins] = useState(12)
  const [sar, setSar] = useState(6400)
  const [co2, setCo2] = useState(23.5)
  useEffect(()=>{
    const id = setInterval(()=>{ setMins(m=>m+1); setSar(s=>s+120); setCo2(c=>+(c+0.3).toFixed(1)) },4000)
    return ()=>clearInterval(id)
  },[])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#5B1DA6] via-[#3f1274] to-[#0b0b10] text-white p-6">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="text-3xl md:text-5xl font-extrabold leading-snug">{t.brand}</div>
          <p className="mt-4 opacity-90">{t.subtitle}</p>
          <div className="mt-6 flex gap-3 flex-wrap">
            <Link href="/dashboard" className="px-5 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5b21b6] font-semibold shadow-lg">{t.startNow}</Link>
            <Link href="/login" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 font-semibold">{t.tryNow}</Link>
          </div>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
          <Map2D t={t} />
          <div className="mt-3 grid grid-cols-3 gap-3">
            <Kpi label={t.timeSaved} value={mins} suffix="min" icon="⏱️" />
            <Kpi label={t.costs} value={sar} suffix="SAR" icon="💰" />
            <Kpi label={t.co2} value={co2} suffix="kg" icon="🌍" />
          </div>
        </div>
      </div>
    </div>
  )
}
