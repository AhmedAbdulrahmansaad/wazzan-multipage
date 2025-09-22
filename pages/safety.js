import Layout from '@/components/Layout'
import { useLang, dict } from '@/lib/lang'
import useAuthGuard from '@/components/useAuthGuard'

export default function Safety(){
  useAuthGuard()
  const { lang } = useLang(); const t = dict[lang]
  return (
    <Layout pageKey="safety">
      <div className="space-y-4">
        <div className="rounded-2xl bg-white/70 dark:bg-white/10 border border-white/10 p-4">
          <h3 className="font-bold mb-2">Live Camera (placeholder)</h3>
          <video controls muted className="w-full rounded-lg bg-black/50" poster="">
            <source src="" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <p className="text-sm opacity-80 mt-2">ارفع رابط بث WebRTC/RTSP محوّل إلى HLS هنا.</p>
        </div>
        <div className="rounded-2xl bg-white/70 dark:bg-white/10 border border-white/10 p-4">
          <h3 className="font-bold mb-2">Smart Alerts</h3>
          <ul className="list-disc ps-5 space-y-1 text-sm">
            <li>Camera 2: Pallet alignment <b>good</b> ✅</li>
            <li>Dock 1: Truck waiting in queue ⏱</li>
            <li>Forklift A3: fast cornering ⚠️</li>
          </ul>
        </div>
      </div>
    </Layout>
  )
}
