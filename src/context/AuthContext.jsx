import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase/config.js'
import { AuthContext } from './authContext.js'

const AUTH_STORAGE_KEY = 'wilson-auth-user'
const DEMO_USER = {
  uid: 'demo-user',
  email: 'usuario@demo.com',
  displayName: 'Usuario Demo',
}
const DEMO_PASSWORD = '123456'

function normalizeUser(firebaseUser) {
  if (!firebaseUser) {
    return null
  }

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName || '',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (isFirebaseConfigured) {
      return null
    }

    const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY)
    return storedUser ? JSON.parse(storedUser) : null
  })
  const [isAuthLoading, setIsAuthLoading] = useState(isFirebaseConfigured)

  // Con Firebase configurado, escuchamos el estado de sesión en tiempo real.
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return undefined
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(normalizeUser(firebaseUser))
      setIsAuthLoading(false)
    })

    return unsubscribe
  }, [])

  const login = useCallback(async ({ email, password }) => {
    if (!isFirebaseConfigured || !auth) {
      if (email !== DEMO_USER.email || password !== DEMO_PASSWORD) {
        throw new Error('Usá usuario@demo.com y contraseña 123456')
      }

      setUser(DEMO_USER)
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(DEMO_USER))

      return DEMO_USER
    }

    const credential = await signInWithEmailAndPassword(auth, email, password)
    const authUser = normalizeUser(credential.user)
    setUser(authUser)

    return authUser
  }, [])

  const register = useCallback(async ({ email, password, name }) => {
    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres')
    }

    if (!isFirebaseConfigured || !auth) {
      const localUser = {
        uid: `local-${Date.now()}`,
        email,
        displayName: name,
      }

      setUser(localUser)
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(localUser))

      return localUser
    }

    const credential = await createUserWithEmailAndPassword(auth, email, password)

    if (name) {
      await updateProfile(credential.user, { displayName: name })
    }

    const authUser = {
      uid: credential.user.uid,
      email: credential.user.email,
      displayName: name || credential.user.displayName || '',
    }
    setUser(authUser)

    return authUser
  }, [])

  const logout = useCallback(async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth)
    }

    setUser(null)
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAuthLoading,
      isFirebaseConfigured,
      login,
      register,
      logout,
    }),
    [isAuthLoading, login, logout, register, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
