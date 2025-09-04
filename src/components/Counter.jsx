import React from 'react'
import useCounterStore from '../store/counterStore'

function Counter() {
  const { count, increase, decrease, reset } = useCounterStore()

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Counter: {count}</h2>
      <button onClick={increase}>➕ Increase</button>
      <button onClick={decrease}>➖ Decrease</button>
      <button onClick={reset}>🔄 Reset</button>
    </div>
  )
}

export default Counter
