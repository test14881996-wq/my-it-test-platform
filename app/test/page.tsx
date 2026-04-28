"use client"
import { useState } from 'react'
import { supabase } from '../supabase'
import { useRouter } from 'next/navigation'

const questions = [
  { q: "1 + 1?", a: ["2", "3", "4"], c: 0 },
  { q: "2 + 2?", a: ["3", "4", "5"], c: 1 }
]

export default function Test() {
  const [step, setStep] = useState(0)
  const [ok, setOk] = useState(0)
  const [done, setDone] = useState(false)
  const router = useRouter()

  const click = async (i: number) => {
    let currentOk = ok
    if (i === questions[step].c) currentOk++
    
    if (step < questions.length - 1) {
      setOk(currentOk)
      setStep(step + 1)
    } else {
      const score = Math.round((currentOk / questions.length) * 100)
      const { data } = await supabase.auth.getUser()
      if (data?.user) {
        await supabase.from('test_results').insert([
          { user_id: data.user.id, score: score, test_name: "Простой тест" }
        ])
      }
      setDone(true)
    }
  }

  if (done) return (
    <div className="bg-black min-h-screen text-white p-10 flex flex-col items-center justify-center">
      <h1 className="text-4xl mb-5">Тест завершен!</h1>
      <button onClick={() => router.push('/dashboard')} className="bg-blue-600 p-4 rounded-xl">В кабинет</button>
    </div>
  )

  return (
    <div className="bg-black min-h-screen text-white p-10 flex flex-col items-center justify-center">
      <div className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800 w-full max-w-md">
        <h2 className="text-2xl mb-8 font-bold">{questions[step].q}</h2>
        <div className="flex flex-col gap-4">
          {questions[step].a.map((ans, i) => (
            <button key={i} onClick={() => click(i)} className="bg-zinc-800 p-5 rounded-2xl hover:bg-zinc-700 text-left">
              {ans}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}