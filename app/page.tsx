"use client"
import { useState } from 'react'
import { supabase } from './supabase'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSignUp = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage('Ошибка: ' + error.message)
    else setMessage('Успех! Проверь почту.')
    setLoading(false)
  }

  const handleSignIn = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setMessage('Ошибка: ' + error.message)
    } else {
      router.push('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-zinc-900 p-10 rounded-[2rem] border border-zinc-800 w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">Вход</h1>
        <input 
          type="email" placeholder="Email" 
          className="w-full p-4 mb-3 rounded-xl bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" placeholder="Пароль" 
          className="w-full p-4 mb-6 rounded-xl bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button onClick={handleSignIn} className="w-full bg-white text-black font-bold py-4 rounded-xl mb-3">Войти</button>
        <button onClick={handleSignUp} className="w-full bg-zinc-800 text-white font-bold py-4 rounded-xl">Регистрация</button>
        {message && <p className="mt-4 text-center text-zinc-400">{message}</p>}
      </div>
    </div>
  )
}