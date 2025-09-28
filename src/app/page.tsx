'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

function LoadingDots() {
  return (
    <div className="flex justify-center mt-2 space-x-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  )
}

export default function Homepage() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    if (countdown === 0) {
      router.push('/login')
      return
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin opacity-50"
            style={{ animationDelay: '0.3s' }}
          ></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="text-xl font-bold text-blue-600">{countdown}</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Sistem Kasir Modern</h1>
        <p className="text-gray-600">Mengarahkan ke halaman login dalam</p>
        <p className="text-lg font-semibold text-blue-600">{countdown} detik...</p>

        <LoadingDots />
      </div>
    </div>
  )
}
