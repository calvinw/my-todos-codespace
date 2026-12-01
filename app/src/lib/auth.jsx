import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// Signing in and out with real Supabase accounts.
//
// useUser() tells the pages who is signed in:
//   undefined  still checking
//   null       nobody signed in
//   { ... }    the signed-in person (their email is in user.email)

const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turn Supabase's technical error into a sentence the student can act on.
export function authErrorMessage(error) {
  const text = error?.message ?? ''

  if (/invalid login credentials/i.test(text)) {
    return "That email and password don't match. Check them and try again."
  }
  if (/email not confirmed/i.test(text)) {
    return 'This account still needs its email confirmed. Check your inbox for the confirmation email, then sign in.'
  }
  if (/already registered|already been registered/i.test(text)) {
    return 'There is already an account with this email. Try signing in instead.'
  }
  if (/password should be at least|password is too short/i.test(text)) {
    return 'That password is too short. Use at least 6 characters.'
  }
  if (/rate limit|too many requests/i.test(text)) {
    return 'Too many emails have been sent just now. Wait a minute, then try again.'
  }
  if (/unable to validate email|invalid email/i.test(text)) {
    return "That email address doesn't look right. Check it and try again."
  }
  return 'Something went wrong. Please try again.'
}
