import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, password, confirmPassword, role, agreeToTerms } = await request.json()

    // Validation
    const errors: Record<string, string> = {}

    if (!firstName?.trim()) {
      errors.firstName = "First name is required"
    }

    if (!lastName?.trim()) {
      errors.lastName = "Last name is required"
    }

    if (!email?.trim()) {
      errors.email = "Email is required"
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        errors.email = "Please enter a valid email address"
      }
    }

    if (!password) {
      errors.password = "Password is required"
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters long"
    }

    if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match"
    }

    if (!role) {
      errors.role = "Please select a role"
    }

    if (!agreeToTerms) {
      errors.agreeToTerms = "You must agree to the terms and conditions"
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 })
    }

    // Check if user already exists (simulate database check)
    // In a real app, you would check your database here
    const existingUser = false // Replace with actual database check

    if (existingUser) {
      return NextResponse.json({ success: false, error: "An account with this email already exists" }, { status: 409 })
    }

    // Create user (simulate user creation)
    const user = {
      id: Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      role: role,
      avatar: null,
      createdAt: new Date().toISOString(),
      emailVerified: false,
    }

    // In a real app, you would:
    // 1. Hash the password
    // 2. Save user to database
    // 3. Send verification email
    // 4. Generate JWT tokens
    // 5. Set up user profile

    const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
      token: sessionToken,
      message: "Account created successfully",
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
    console.error("Signup error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
