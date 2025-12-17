'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useSearchParams } from 'next/navigation'

export default function VerifyPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  useEffect(() => {
    const emailParam = searchParams.get('email')
    if (emailParam) setEmail(emailParam)
  }, [searchParams])

  // For email magic links, Supabase handles verification via redirect.
  // Here we just show a confirmation message and a link back to login.

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Check your email</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {email ? `We sent a sign-in link to ${email}. Check your inbox.` : 'We sent a sign-in link to your email. Check your inbox.'}
          </p>
        </div>

        {message && (
          <div className="p-3 bg-red-50 text-red-800 rounded">{message}</div>
        )}

        <button
          type="button"
          onClick={() => router.push('/login')}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Back to sign in
        </button>
      </div>
    </div>
  )
}