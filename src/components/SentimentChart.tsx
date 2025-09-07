// components/SentimentChart.tsx
"use client"

import { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { Feedback } from '@prisma/client'

Chart.register(...registerables)

interface SentimentChartProps {
  data: Feedback[]
}

export default function SentimentChart({ data }: SentimentChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (chartRef.current && data.length > 0) {
      const ctx = chartRef.current.getContext('2d')
      if (!ctx) return

      // Destroy previous chart instance if it exists
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }

      // Count sentiments
      const sentimentCounts = {
        positive: data.filter(item => item.sentiment === 'positive').length,
        negative: data.filter(item => item.sentiment === 'negative').length,
        neutral: data.filter(item => item.sentiment === 'neutral').length,
      }

      // Create new chart
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Positive', 'Negative', 'Neutral'],
          datasets: [
            {
              data: [sentimentCounts.positive, sentimentCounts.negative, sentimentCounts.neutral],
              backgroundColor: [
                'rgba(75, 192, 192, 0.6)',
                'rgba(255, 99, 132, 0.6)',
                'rgba(255, 205, 86, 0.6)',
              ],
              borderColor: [
                'rgb(75, 192, 192)',
                'rgb(255, 99, 132)',
                'rgb(255, 205, 86)',
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom',
            },
          },
        },
      })
    }

    // Cleanup function to destroy chart when component unmounts
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [data])

  return <canvas ref={chartRef} />
}