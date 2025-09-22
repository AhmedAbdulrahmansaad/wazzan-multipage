import Layout from '@/components/Layout'
import { useLang, dict } from '@/lib/lang'
import Map2D from '@/components/Map2D'
import useAuthGuard from '@/components/useAuthGuard'

export default function Warehouses(){
  useAuthGuard()
  const { lang } = useLang(); const t = dict[lang]
  return (
    <Layout pageKey="warehouses">
      <p className="text-sm mb-3">5 warehouses configured: A, B, C, D, E. Weighbridge fixed. Trucks move only.</p>
      <Map2D t={t} />
    </Layout>
  )
}
