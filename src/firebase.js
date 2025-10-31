import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyA6dBosTS8XVUwdAAXsQDG-1WRE1M-WvQs',
  authDomain: 'swiftpay-2ffcb.firebaseapp.com',
  projectId: 'swiftpay-2ffcb',
  storageBucket: 'swiftpay-2ffcb.firebasestorage.app',
  messagingSenderId: '51775069503',
  appId: '1:51775069503:web:4fdf88e7b5c7fa368ac78a'
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app


