import Layout from '@/components/Layout'
import { useLang, dict } from '@/lib/lang'
import useAuthGuard from '@/components/useAuthGuard'

export default function Settings(){
  useAuthGuard()
  const { lang } = useLang(); const t = dict[lang]
  return (
    <Layout pageKey="settings">
      <div className="space-y-3 text-sm">
        <p>Configure thresholds, alerting, and (optional) Firebase connection. To enable Firebase live data, create <code>lib/firebaseConfig.js</code> from <code>lib/firebaseConfig.sample.js</code> then wire in pages as needed.</p>
      </div>
    </Layout>
  )
}
