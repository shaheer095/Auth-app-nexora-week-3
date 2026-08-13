import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const { userId } = await auth()

    // ✓ PROTECTION: This checks if the user is authenticated
    // If no userId, Clerk will throw an auth error
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized - Please sign in first' },
        { status: 401 }
      )
    }

    // ✓ SUCCESS: User is authenticated, return their data
    return NextResponse.json({
      message: '✓ You successfully called a protected API endpoint!',
      userId: userId,
      timestamp: new Date().toISOString(),
      note: 'Only authenticated users can access this endpoint. Your session was verified by Clerk middleware.',
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Optional: Handle POST requests as well
export async function POST() {
  const { userId } = await auth()

  if (!userId) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  return NextResponse.json({
    message: '✓ POST request received',
    userId: userId,
  })
}