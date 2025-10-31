import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

export const registerUser = async (name, email, password) => {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  const user = credential.user
  try { await updateProfile(user, { displayName: name }) } catch {}

  await setDoc(doc(db, 'users', user.uid), {
    name,
    email,
    balance: 0,
    createdAt: serverTimestamp()
  })
  return user
}

export const loginUser = async (email, password) => {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return credential.user
}

export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider()
  const credential = await signInWithPopup(auth, provider)
  const user = credential.user
  
  // Check if user doc exists, if not create it
  const userDoc = await getDoc(doc(db, 'users', user.uid))
  if (!userDoc.exists()) {
    await setDoc(doc(db, 'users', user.uid), {
      name: user.displayName || user.email?.split('@')[0] || 'User',
      email: user.email,
      balance: 0,
      createdAt: serverTimestamp()
    })
  }
  
  return user
}

export const logoutUser = async () => {
  await signOut(auth)
}


