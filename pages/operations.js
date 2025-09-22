import Layout from '@/components/Layout'
import { useLang, dict } from '@/lib/lang'
import useAuthGuard from '@/components/useAuthGuard'

export default function Operations(){
  useAuthGuard()
  const { lang } = useLang(); const t = dict[lang]
  return (
    <Layout pageKey="operations">
      <ul className="list-disc ps-6 space-y-2 text-sm">
        <li>Truck scheduling with precise ETA.</li>
        <li>Fastest forklift route suggestions.</li>
        <li>ERP/WMS integration hooks (REST/Webhooks/MQTT).</li>
      </ul>
    </Layout>
  )
}
