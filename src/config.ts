import { initializeApp, getApps, getApp } from "firebase/app"
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage"
import { getStorage } from "firebase/storage"
import Constants from 'expo-constants'

// Prefer process.env (build-time), but fall back to Expo manifest extras (runtime) so
// local dev with expo start + manifest extras works when process.env isn't populated.
const manifestExtra: Record<string, any> = (Constants.expoConfig && (Constants.expoConfig as any).extra) || (Constants.manifest && (Constants.manifest as any).extra) || {}

const getEnv = (key: string): string | undefined => {
  // process.env may be present in EAS and some bundlers; use it first
  // otherwise use manifest extras (set via app.json/app.config.js or EAS)
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return (process && (process.env as any) && (process.env as any)[key]) || manifestExtra[key]
}

const firebaseConfig = {
  apiKey: getEnv('EXPO_PUBLIC_FB_API_KEY'),
  authDomain: getEnv('EXPO_PUBLIC_FB_AUTH_DOMAIN'),
  projectId: getEnv('EXPO_PUBLIC_FB_PROJECT_ID'),
  storageBucket: getEnv('EXPO_PUBLIC_FB_STORAGE_BUCKET'),
  messagingSenderId: getEnv('EXPO_PUBLIC_FB_MESSAGING_SENDER_ID'),
  appId: getEnv('EXPO_PUBLIC_FB_APP_ID')
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
})
const db = getFirestore(app)
const storage = getStorage(app)

export { app, auth, db, storage }
