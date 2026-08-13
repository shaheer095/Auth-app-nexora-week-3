'use client'

import { useState } from 'react'
import { useAuth } from '@clerk/nextjs'
import Link from 'next/link'

interface ApiResponse {
  message?: string
  userId?: string
  timestamp?: string
  note?: string
  error?: string
}

export default function ApiTestPage() {
  const { getToken, isSignedIn } = useAuth()
  const [data, setData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const testApi = async () => {
    if (!isSignedIn) {
      setError('You must be signed in to test the API')
      return
    }

    setLoading(true)
    setError('')
    setData(null)

    try {
      const token = await getToken()

      if (!token) {
        throw new Error('Failed to get authentication token')
      }

      const response = await fetch('/api/user', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || `API error: ${response.status}`)
      }

      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md mb-8 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">API Test</h2>
          <Link href="/dashboard" className="text-blue-600 hover:underline font-medium">
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Test Protected API
          </h1>

          {/* Info Box */}
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8 rounded">
            <p className="text-sm text-gray-700">
              <strong>What happens:</strong> This button calls <code className="bg-gray-200 px-2 py-1 rounded text-xs">/api/user</code> - a protected endpoint that only works for authenticated users. It checks your session token and returns your user ID.
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={testApi}
            disabled={loading}
            className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-semibold mb-6 transition transform hover:scale-105"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⏳</span>
                Testing...
              </span>
            ) : (
              'Call Protected API'
            )}
          </button>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-600 text-red-800 p-6 rounded-lg mb-6">
              <p className="font-semibold mb-2">❌ Error:</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Success Display */}
          {data && (
            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-lg">
              <p className="font-semibold text-green-900 mb-4 text-lg">
                ✓ API Request Successful!
              </p>
              <div className="bg-gray-900 text-green-400 p-6 rounded font-mono text-sm overflow-auto max-h-96 space-y-1">
                <div>{'{}'}</div>
                {Object.entries(data).map(([key, value]) => (
                  <div key={key} className="ml-4">
                    <span className="text-blue-300">"{key}"</span>
                    <span>: </span>
                    {typeof value === 'string' ? (
                      <>
                        <span className="text-yellow-300">"{value}"</span>
                        <span>,</span>
                      </>
                    ) : (
                      <>
                        <span className="text-green-300">{JSON.stringify(value)}</span>
                        <span>,</span>
                      </>
                    )}
                  </div>
                ))}
                <div>{'}'}</div>
              </div>
            </div>
          )}

          {/* Testing Steps */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">How to Test</h2>
            <ol className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">1.</span>
                <span>Make sure you're signed in (you should be on this page)</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">2.</span>
                <span>Click the button above</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">3.</span>
                <span>The app fetches your auth token from Clerk</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">4.</span>
                <span>Sends it to <code className="bg-gray-200 px-2 py-1 rounded text-xs">/api/user</code> endpoint</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-blue-600">5.</span>
                <span>The endpoint verifies your auth and returns your user ID</span>
              </li>
            </ol>
          </div>

          {/* Info */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">What This Proves</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>✓ Your session is valid and authenticated</li>
              <li>✓ The API route checks authentication</li>
              <li>✓ Protected endpoints can access user data</li>
              <li>✓ Secrets stay on the server (token never exposed)</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}