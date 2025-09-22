import { createContext, useContext, useEffect, useState } from 'react'

export const dict = {
  ar: {
    brand: "وزّان – Wazzan",
    subtitle: "منصة ذكية لشركة Coca-Cola لإدارة التحميل والتفريغ بكفاءة وأمان",
    loginTitle: "تسجيل الدخول",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    login: "دخول",
    badCreds: "بيانات الدخول غير صحيحة",
    dashboard: "اللوحة الرئيسية",
    operations: "العمليات",
    safety: "الأمان",
    analytics: "التحليلات",
    warehouses: "المستودعات",
    settings: "الإعدادات",
    warehouses_singular: "المستودع",
    weighbridge: "الميزان",
    emergency: "إيقاف الطوارئ",
    timeSaved: "الوقت الموفّر",
    costs: "التكاليف الموفّرة",
    co2: "انبعاثات CO₂",
    logout: "تسجيل خروج",
    view3d: "عرض ثلاثي الأبعاد",
    view2d: "عرض ثنائي الأبعاد",
    tryNow: "جرّب الآن",
    startNow: "ابدأ الآن",
  },
  en: {
    brand: "Wazzan – Smart Logistics",
    subtitle: "An AI & IoT platform for Coca-Cola to optimize loading/unloading safely",
    loginTitle: "Login",
    username: "Username",
    password: "Password",
    login: "Sign In",
    badCreds: "Invalid credentials",
    dashboard: "Dashboard",
    operations: "Operations",
    safety: "Safety",
    analytics: "Analytics",
    warehouses: "Warehouses",
    settings: "Settings",
    warehouses_singular: "Warehouse",
    weighbridge: "Weighbridge",
    emergency: "AI Emergency Stop",
    timeSaved: "Time Saved",
    costs: "Costs Saved",
    co2: "CO₂ Reduced",
    logout: "Logout",
    view3d: "3D View",
    view2d: "2D View",
    tryNow: "Try now",
    startNow: "Start now",
  },
}

const LangContext = createContext({ lang:'ar', setLang:()=>{}, dark:true, setDark:()=>{} })

export function LangProvider({ children }){
  const [lang, setLang] = useState('ar')
  const [dark, setDark] = useState(true)
  useEffect(()=>{
    const l = localStorage.getItem('lang'); if (l) setLang(l)
    const d = localStorage.getItem('dark'); if (d) setDark(d==='1')
  },[])
  useEffect(()=>{ localStorage.setItem('lang', lang) },[lang])
  useEffect(()=>{ localStorage.setItem('dark', dark?'1':'0') },[dark])
  return <LangContext.Provider value={{lang,setLang,dark,setDark}}>{children}</LangContext.Provider>
}
export const useLang = ()=>useContext(LangContext)
