// components/Dashboard.tsx
"use client";

import React, { useState, useEffect } from 'react'
import UploadForm from './UploadForm'
import Analytics from './Analytics'
import { Feedback } from '@prisma/client'

export default function Dashboard() {
  const [feedbackData, setFeedbackData] = useState<Feedback[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchFeedbackData()
  }, [])

  const fetchFeedbackData = async () => {
    try {
      const response = await fetch('/api/feedback')
      const data = await response.json()
      setFeedbackData(data)
    } catch (error) {
      console.error('Error fetching feedback:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Customer Feedback Analyzer</h1>
        <p className="text-gray-600">AI-powered insights from customer feedback</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Analytics data={feedbackData} isLoading={isLoading} />
        </div>
        
        <div className="lg:col-span-1">
          <UploadForm onUploadSuccess={fetchFeedbackData} />
        </div>
      </div>
    </div>
  )
}