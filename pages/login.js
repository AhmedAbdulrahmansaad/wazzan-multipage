import { useRouter } from 'next/router'
import { useState } from 'react'
import { dict, useLang } from '@/lib/lang'

export default function Login(){
  const { lang } = useLang()
  const t = dict[lang]
  const router = useRouter()
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    if (['admin','worker','engineer','cola'].includes(user.toLowerCase()) && pass==='1234') {
      localStorage.setItem('wazzan_auth','1')
      router.push('/dashboard')
    } else setError(t.badCreds)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#5B1DA6] via-[#3f1274] to-[#0b0b10] text-white p-6">
      <div className="max-w-md w-full bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10">
        <h1 className="text-2xl font-extrabold mb-2">{t.loginTitle}</h1>
        <form onSubmit={submit}>
          <label className="block mb-1">{t.username}</label>
          <input className="w-full mb-3 px-3 py-2 rounded text-black" value={user} onChange={(e)=>setUser(e.target.value)} placeholder="admin / worker / engineer / cola"/>
          <label className="block mb-1">{t.password}</label>
          <input type="password" className="w-full mb-2 px-3 py-2 rounded text-black" value={pass} onChange={(e)=>setPass(e.target.value)} placeholder="1234"/>
          {error && <p className="text-red-400 mb-2">{error}</p>}
          <button className="w-full bg-[#6D28D9] hover:bg-[#5b21b6] py-2 rounded-lg">{t.login}</button>
        </form>
      </div>
    </div>
  )
}
