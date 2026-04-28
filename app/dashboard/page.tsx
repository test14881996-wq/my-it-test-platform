
"use client"
import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [results, setResults] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/')
        return
      }
      setUser(user)

      // Достаем результаты именно этого юзера
      const { data } = await supabase
        .from('test_results')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      
      setResults(data || [])
    }
    loadData()
  }, [router])

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center font-sans">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-[2.5rem] shadow-2xl">
        <h1 className="text-2xl font-bold mb-1">Личный кабинет</h1>
        <p className="text-blue-400 text-sm mb-8">{user?.email}</p>

        <button 
          onClick={() => router.push('/test')}
          className="w-full bg-blue-600 py-4 rounded-2xl font-bold mb-10 hover:bg-blue-500 transition active:scale-95"
        >
          🎯 Пройти тест заново
        </button>

        <h2 className="text-lg font-bold mb-4">Мои достижения:</h2>
        
        {results.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-500 text-sm">Результатов пока нет</p>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((res, i) => (
              <div key={i} className="flex justify-between items-center bg-zinc-800/50 border border-zinc-800 p-5 rounded-2xl">
                <div>
                  <p className="font-bold text-sm">{res.test_name}</p>
                  <p className="text-[10px] text-zinc-500">{new Date(res.created_at).toLocaleDateString()}</p>
                </div>
                <span className="text-2xl font-black text-green-400">{res.score}%</span>
              </div>
            ))}
          </div>
        )}

        <button 
          onClick={() => supabase.auth.signOut().then(() => router.push('/'))}
          className="w-full mt-12 text-zinc-600 text-xs hover:text-white transition"
        >
          Выйти из системы
        </button>
      </div>
    </div>
  )
}