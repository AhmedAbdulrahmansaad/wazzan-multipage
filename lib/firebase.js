import { initializeApp } from 'firebase/app'
import { getDatabase, ref, onValue } from 'firebase/database'
import config from './firebaseConfig'

let app, db;
export function initFirebase(){
  if (!config || !config.apiKey) return null
  if (!app) {
    app = initializeApp(config)
    db = getDatabase(app)
  }
  return db
}

export function subscribeWeight(path='sensor/weight', onData=()=>{}, onError=()=>{}){
  const database = initFirebase()
  if (!database) return () => {}
  const r = ref(database, path)
  const unsub = onValue(r, snap => {
    const v = Number(snap.val() ?? 0)
    onData(v)
  }, err => onError(err))
  return () => unsub()
}
