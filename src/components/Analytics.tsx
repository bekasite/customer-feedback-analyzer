// components/Analytics.tsx
"use client"

import { Feedback } from '@prisma/client'
import SentimentChart from './SentimentChart'
import SummaryCards from './SummaryCards'

interface AnalyticsProps {
  data: Feedback[]
  isLoading: boolean
}

export default function Analytics({ data, isLoading }: AnalyticsProps) {
  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Analytics Dashboard</h2>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6">Analytics Dashboard</h2>
      
      <SummaryCards data={data} />
      
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4">Sentiment Distribution</h3>
        <SentimentChart data={data} />
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4">Recent Feedback</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {data.slice(0, 10).map((item) => (
            <div key={item.id} className="border-b pb-4 last:border-b-0">
              <p className="text-gray-800">{item.text}</p>
              <div className="flex justify-between items-center mt-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.sentiment === 'positive' 
                    ? 'bg-green-100 text-green-800' 
                    : item.sentiment === 'negative'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.sentiment}
                </span>
                <span className="text-sm text-gray-500">
                  {item.confidence && `Confidence: ${(item.confidence * 100).toFixed(1)}%`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}