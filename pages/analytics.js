import Layout from '@/components/Layout'
import { useLang, dict } from '@/lib/lang'
import useAuthGuard from '@/components/useAuthGuard'

export default function Analytics(){
  useAuthGuard()
  const { lang } = useLang(); const t = dict[lang]
  return (
    <Layout pageKey="analytics">
      <p className="text-sm opacity-80">Charts (Recharts) ready: savings trends, CO₂, fuel.</p>
    </Layout>
  )
}
