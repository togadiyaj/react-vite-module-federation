import { useState } from 'react'

type CounterProps = {
  initialCount?: number
}

function Counter({ initialCount = 0 }: CounterProps) {
  const [count, setCount] = useState(initialCount)

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
        padding: '1.25rem',
        border: '1px solid rgba(182, 156, 255, 0.24)',
        borderRadius: '16px',
        background: 'rgba(182, 156, 255, 0.06)',
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            color: '#9899aa',
            fontSize: '0.8rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          Remote state
        </p>
        <p style={{ margin: '0.25rem 0 0', fontSize: '1.75rem', fontWeight: 700 }}>
          {count}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        style={{
          padding: '0.75rem 1rem',
          border: 0,
          borderRadius: '10px',
          color: '#171321',
          background: '#b69cff',
          cursor: 'pointer',
          fontWeight: 700,
        }}
      >
        Increment
      </button>
    </div>
  )
}

export default Counter
