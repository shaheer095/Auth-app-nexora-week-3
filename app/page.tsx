import Link from 'next/link'
import { Show } from '@clerk/nextjs'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="text-center">
        <div className="mb-8">
          <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
            Week 3 Assignment
          </div>
        </div>

        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Auth App
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A secure authentication system built with Next.js & Clerk
        </p>

        <Show when="signed-out">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/sign-up"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-lg hover:shadow-xl transition"
            >
              Create Account
            </Link>
            <Link
              href="/sign-in"
              className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 font-semibold shadow-lg hover:shadow-xl transition"
            >
              Sign In
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-blue-200">
            <p className="text-sm text-gray-600 mb-4">Demo Credentials:</p>
            <div className="bg-white rounded-lg p-4 inline-block text-left text-sm text-gray-700">
              <p>Use any email to sign up</p>
              <p>Clerk handles all verification</p>
            </div>
          </div>
        </Show>

        <Show when="signed-in">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-green-100 text-green-800 px-6 py-3 rounded-lg font-semibold">
              ✓ You&apos;re logged in!
            </div>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold shadow-lg hover:shadow-xl transition"
            >
              Go to Dashboard
            </Link>
          </div>
        </Show>
      </div>
    </main>
  )
}