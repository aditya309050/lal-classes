'use client'

import React from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const CLASS_OPTIONS = [
  'ALL',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
]

interface ClassFilterBarProps {
  fieldName: 'classLevel' | 'grade'
  label: string
}

export const ClassFilterBar: React.FC<ClassFilterBarProps> = ({ fieldName, label }) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const paramKey = `where[${fieldName}][equals]`
  const currentClass = searchParams.get(paramKey) || 'ALL'

  const handleSelectClass = (cls: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('page')
    if (cls === 'ALL') {
      params.delete(paramKey)
    } else {
      params.set(paramKey, cls)
    }
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname)
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
        padding: '12px 14px',
        borderRadius: '8px',
        border: '1px solid var(--theme-elevation-150)',
        background: 'var(--theme-elevation-50)',
      }}
    >
      <span
        style={{
          fontSize: '12px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: 'var(--theme-elevation-700)',
          marginRight: '6px',
        }}
      >
        {label}:
      </span>

      {CLASS_OPTIONS.map((cls) => {
        const isActive = currentClass === cls
        return (
          <button
            key={cls}
            type="button"
            onClick={() => handleSelectClass(cls)}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: isActive
                ? '1px solid #b91c1c'
                : '1px solid var(--theme-elevation-200)',
              background: isActive ? '#990000' : 'var(--theme-elevation-0)',
              color: isActive ? '#ffffff' : 'var(--theme-elevation-800)',
              transition: 'all 150ms ease',
            }}
          >
            {cls === 'ALL' ? 'All Classes' : cls}
          </button>
        )
      })}
    </div>
  )
}

export const ResultsClassFilter: React.FC = () => (
  <ClassFilterBar fieldName="classLevel" label="Class-Wise Results" />
)

export const StudentsClassFilter: React.FC = () => (
  <ClassFilterBar fieldName="grade" label="Class-Wise Students" />
)
