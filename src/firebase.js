
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyCRff-FoeT1O18wGV_RQCqtAvWuvreaiXQ",
  authDomain: "fastx-courier-518e6.firebaseapp.com",
  projectId: "fastx-courier-518e6",
  storageBucket: "fastx-courier-518e6.firebasestorage.app",
  messagingSenderId: "319984391792",
  appId: "1:319984391792:web:814c4cf8a0c6b595c986b5",
  measurementId: "G-10D03QV18H"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app
