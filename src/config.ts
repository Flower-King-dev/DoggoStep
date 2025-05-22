import { initializeApp } from "firebase/app"
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage"

const firebaseConfig = {
  apiKey: 'AIzaSyDNlRVKfLUKIaf10imKOc9nr274FjRMs78',
  authDomain: 'doggostep.firebaseapp.com',
  projectId: 'doggostep',
  storageBucket: 'doggostep.firebasestorage.app',
  messagingSenderId: '647167921031',
  appId: '1:647167921031:web:c3aa5ef4773724feb3e122'
}

const app = initializeApp(firebaseConfig)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
})
const db = getFirestore(app)

export { app, auth, db }
