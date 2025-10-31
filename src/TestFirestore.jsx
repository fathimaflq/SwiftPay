import React from 'react'
import { db } from './firebase'
import { collection, addDoc } from 'firebase/firestore'

export default function TestFirestore() {
  async function handleAdd() {
    try {
      const docRef = await addDoc(collection(db, 'users'), {
        name: 'Debug User',
        email: 'debug@swiftpay.com',
        balance: 42,
        createdAt: new Date()
      })
      alert('Added user ID: ' + docRef.id)
      // eslint-disable-next-line no-console
      console.log('User added with ID:', docRef.id)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Firestore error:', err)
      alert('Error: ' + err.message)
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <button onClick={handleAdd} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
        Add Test User
      </button>
    </div>
  )
}


