// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]/route'
import { analyzeSentiment } from '@/lib/ai'
import {prisma} from '@/lib/prisma'

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Process the file and extract feedback text
    const feedbackItems = await processFile(file)
    
    // Analyze sentiment for each feedback item
    for (const item of feedbackItems) {
      const analysis = await analyzeSentiment(item.text)
      
      // Save to database
      await prisma.feedback.create({
        data: {
          text: item.text,
          sentiment: analysis.sentiment,
          confidence: analysis.confidence,
          userId: session.user.id,
        },
      })
    }

    return NextResponse.json({ message: 'File processed successfully' })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function processFile(file: File): Promise<{ text: string }[]> {
  // This is a placeholder - in a real application, you would parse CSV/Excel files
  // and extract the feedback text from the appropriate columns
  
  // For demo purposes, we'll return some mock data
  return [
    { text: "I love this product! It's amazing." },
    { text: "The service was terrible and slow." },
    { text: "It's okay, nothing special." },
    { text: "Absolutely fantastic experience!" },
    { text: "Would not recommend to anyone." },
  ]
}