import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { provider, code } = await request.json()

    if (!provider || !["google", "github"].includes(provider.toLowerCase())) {
      return NextResponse.json({ success: false, error: "Invalid provider" }, { status: 400 })
    }

    // Simulate social authentication
    // In a real app, you would:
    // 1. Exchange code for access token with the provider
    // 2. Fetch user info from provider API
    // 3. Create or update user in your database
    // 4. Generate session token

    const mockUser = {
      id: Date.now(),
      email: `user@${provider.toLowerCase()}.com`,
      name: `${provider} User`,
      role: "Student",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
      provider: provider.toLowerCase(),
      createdAt: new Date().toISOString(),
    }

    const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const response = NextResponse.json({
      success: true,
      user: mockUser,
      token: sessionToken,
      message: `${provider} login successful`,
    })

    // Set session cookie
    response.cookies.set("session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60, // 1 day
    })

    return response
  } catch (error) {
    console.error("Social auth error:", error)
    return NextResponse.json({ success: false, error: "Social authentication failed" }, { status: 500 })
  }
}
