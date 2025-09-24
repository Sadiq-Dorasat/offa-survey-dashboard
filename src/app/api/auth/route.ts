import { NextRequest, NextResponse } from 'next/server'

// In production, this should be stored in environment variables
const DASHBOARD_PASSWORD = 'offa2025'

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()
    
    if (password === DASHBOARD_PASSWORD) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json({ success: false }, { status: 401 })
    }
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }
}
