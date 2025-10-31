import { addDoc, collection, serverTimestamp, query, where, orderBy, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

export async function createTransaction({ userId, direction, counterparty, amount, currency, note, phone }) {
  return await addDoc(collection(db, 'transactions'), {
    userId,
    direction, // 'sent' | 'received'
    counterparty,
    amount,
    currency,
    note: note || '',
    phone: phone || '',
    status: 'completed',
    timestamp: serverTimestamp()
  })
}

export function subscribeUserTransactions(userId, callback) {
  const q = query(
    collection(db, 'transactions'),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc')
  )
  return onSnapshot(q, callback)
}


