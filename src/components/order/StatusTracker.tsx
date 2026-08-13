import React from 'react'
import { CheckCircle2, Clock, Utensils, PackageCheck, Check, AlertCircle } from 'lucide-react'
import type { OrderStatus } from '../../types/order'

type StatusTrackerProps = {
  status: OrderStatus
}

const STEPS = [
  {
    key: 'PENDING',
    label: 'Order Received',
    description: 'Order placed, awaiting kitchen acceptance',
    icon: Clock,
  },
  {
    key: 'ACCEPTED',
    label: 'Accepted',
    description: 'Kitchen confirmed your order',
    icon: Check,
  },
  {
    key: 'PREPARING',
    label: 'Preparing',
    description: 'Chef is frying fresh chicken & preparing items',
    icon: Utensils,
  },
  {
    key: 'READY',
    label: 'Ready',
    description: 'Hot & packed for pickup or delivery dispatch',
    icon: PackageCheck,
  },
  {
    key: 'COMPLETED',
    label: 'Completed',
    description: 'Delivered / picked up cleanly',
    icon: CheckCircle2,
  },
]

export const StatusTracker: React.FC<StatusTrackerProps> = ({ status }) => {
  const normalizedStatus = status.toUpperCase()

  if (normalizedStatus === 'CANCELLED') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800">
        <AlertCircle className="h-6 w-6 text-red-600 shrink-0" />
        <div>
          <h4 className="font-extrabold uppercase text-sm">Order Cancelled</h4>
          <p className="text-xs text-red-600">This order has been cancelled by the restaurant or customer.</p>
        </div>
      </div>
    )
  }

  const statusIndexes: Record<string, number> = {
    RECEIVED: 0,
    PENDING: 0,
    ACCEPTED: 1,
    PREPARING: 2,
    READY: 3,
    COMPLETED: 4,
  }

  const currentIndex = statusIndexes[normalizedStatus] ?? 0

  return (
    <div className="w-full py-4">
      {/* Desktop / Tablet Timeline Horizontal */}
      <div className="hidden sm:flex items-center justify-between relative">
        <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-gray-200 z-0" />
        
        <div
          className="absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-[var(--color-red)] transition-all duration-500 z-0"
          style={{ width: `${(currentIndex / (STEPS.length - 1)) * 90}%` }}
        />

        {STEPS.map((step, idx) => {
          const Icon = step.icon
          const isDone = idx < currentIndex
          const isCurrent = idx === currentIndex

          return (
            <div key={step.key} className="relative z-10 flex flex-col items-center text-center max-w-[110px]">
              <div
                className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-all duration-300 ${
                  isDone
                    ? 'border-[var(--color-red)] bg-[var(--color-red)] text-white'
                    : isCurrent
                    ? 'border-[var(--color-red)] bg-white text-[var(--color-red)] ring-4 ring-red-100 scale-110 shadow-md'
                    : 'border-gray-300 bg-white text-gray-400'
                }`}
              >
                {isDone ? <Check className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
              </div>
              <span className={`mt-3 text-[11px] font-black uppercase ${
                isCurrent ? 'text-[var(--color-red)]' : isDone ? 'text-black' : 'text-gray-400'
              }`}>
                {step.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Mobile Vertical Timeline */}
      <div className="sm:hidden space-y-3">
        {STEPS.map((step, idx) => {
          const Icon = step.icon
          const isDone = idx < currentIndex
          const isCurrent = idx === currentIndex

          return (
            <div
              key={step.key}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                isCurrent
                  ? 'border-[var(--color-red)] bg-red-50/50 text-[var(--color-near-black)] shadow-sm ring-1 ring-red-200'
                  : isDone
                  ? 'border-gray-200 bg-white text-black'
                  : 'border-dashed border-gray-200 bg-gray-50/50 text-gray-400'
              }`}
            >
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border ${
                  isDone
                    ? 'border-[var(--color-red)] bg-[var(--color-red)] text-white'
                    : isCurrent
                    ? 'border-[var(--color-red)] bg-white text-[var(--color-red)]'
                    : 'border-gray-300 bg-white text-gray-400'
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>
              <div>
                <h4 className={`text-xs font-extrabold uppercase ${isCurrent ? 'text-[var(--color-red)]' : ''}`}>
                  {step.label}
                </h4>
                <p className="text-[11px] text-black/60 mt-0.5">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
