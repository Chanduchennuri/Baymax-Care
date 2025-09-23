import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

function getUserIdFromRequest(req: NextRequest): number | null {
  const token = req.cookies.get('auth_token')?.value
  if (!token) return null
  const secret = process.env.JWT_SECRET
  if (!secret) return null
  try {
    const decoded = jwt.verify(token, secret) as { sub: number }
    return decoded.sub
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request)
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { passwordHash, ...rest } = user as any
  return NextResponse.json(rest)
}

export async function PUT(request: NextRequest) {
  const userId = getUserIdFromRequest(request)
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { name, avatarUrl, bio, twitterUrl, linkedinUrl, githubUrl } = body

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { name, avatarUrl, bio, twitterUrl, linkedinUrl, githubUrl }
  })

  const { passwordHash, ...rest } = updated as any
  return NextResponse.json(rest)
}


