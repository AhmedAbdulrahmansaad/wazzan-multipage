import { useRouter } from 'next/router'
import { useEffect } from 'react'

export default function useAuthGuard(){
  const router = useRouter()
  useEffect(()=>{
    if (typeof window === 'undefined') return
    const ok = localStorage.getItem('wazzan_auth')==='1'
    if (!ok) router.replace('/login')
  }, [router])
}
