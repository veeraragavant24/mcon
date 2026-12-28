import { useEffect, useState } from 'react'

/**
 * Counts from 0 up to `target` over `duration` ms once `start` is true.
 * Usage: const count = useCounter(28, 2000, isVisible)
 */
export function useCounter(target: number, duration = 2000, start = true): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let frame = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // ease-out cubic: fast at first, slows near the end
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(target * eased))

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration, start])

  return count
}

export default useCounter