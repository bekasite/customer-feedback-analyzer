// components/SummaryCards.tsx
import { Feedback } from '@prisma/client'

interface SummaryCardsProps {
  data: Feedback[]
}

export default function SummaryCards({ data }: SummaryCardsProps) {
  const totalFeedback = data.length
  const positiveFeedback = data.filter(item => item.sentiment === 'positive').length
  const negativeFeedback = data.filter(item => item.sentiment === 'negative').length
  const neutralFeedback = data.filter(item => item.sentiment === 'neutral').length
  
  const positivePercentage = totalFeedback > 0 ? (positiveFeedback / totalFeedback * 100).toFixed(1) : '0'
  const negativePercentage = totalFeedback > 0 ? (negativeFeedback / totalFeedback * 100).toFixed(1) : '0'

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
        <h3 className="text-sm font-medium text-blue-800">Total Feedback</h3>
        <p className="text-2xl font-bold text-blue-600">{totalFeedback}</p>
      </div>
      
      <div className="bg-green-50 p-4 rounded-lg border border-green-100">
        <h3 className="text-sm font-medium text-green-800">Positive</h3>
        <p className="text-2xl font-bold text-green-600">
          {positiveFeedback} <span className="text-sm">({positivePercentage}%)</span>
        </p>
      </div>
      
      <div className="bg-red-50 p-4 rounded-lg border border-red-100">
        <h3 className="text-sm font-medium text-red-800">Negative</h3>
        <p className="text-2xl font-bold text-red-600">
          {negativeFeedback} <span className="text-sm">({negativePercentage}%)</span>
        </p>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
        <h3 className="text-sm font-medium text-yellow-800">Neutral</h3>
        <p className="text-2xl font-bold text-yellow-600">{neutralFeedback}</p>
      </div>
    </div>
  )
}