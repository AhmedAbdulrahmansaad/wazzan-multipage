import Layout from '@/components/Layout'
import Map2D from '@/components/Map2D'
import Map3D from '@/components/Map3D'
import Kpi from '@/components/Kpi'
import { dict, useLang } from '@/lib/lang'
import { useEffect, useState } from 'react'
import useAuthGuard from '@/components/useAuthGuard'

export default function Dashboard(){
  useAuthGuard()
  const { lang } = useLang()
  const t = dict[lang]
  const [mins, setMins] = useState(12)
  const [sar, setSar] = useState(6400)
  const [co2, setCo2] = useState(23.5)
  const [view3d, setView3d] = useState(false)

  useEffect(()=>{
    const id = setInterval(()=>{ setMins(m=>m+1); setSar(s=>s+120); setCo2(c=>+(c+0.3).toFixed(1)) },4000)
    return ()=>clearInterval(id)
  },[])

  return (
    <Layout pageKey="dashboard">
      <div className="rounded-2xl bg-white/10 border border-white/10 p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold">🕒 {t.timeSaved}: {mins} min | 💰 {sar} SAR | 🌍 {co2} kg CO₂</div>
          <button onClick={()=>setView3d(v=>!v)} className="px-3 py-2 rounded bg-white/20">{view3d ? t.view2d : t.view3d}</button>
        </div>
        {view3d ? <Map3D/> : <Map2D t={t}/>}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <Kpi label={t.timeSaved} value={mins} suffix="min" icon="⏱️" />
        <Kpi label={t.costs} value={sar} suffix="SAR" icon="💰" />
        <Kpi label={t.co2} value={co2} suffix="kg" icon="🌍" />
      </div>

      <div className="mt-6">
        <button className="px-4 py-2 bg-red-600 rounded-lg">🚨 {t.emergency}</button>
      </div>
    </Layout>
  )
}
