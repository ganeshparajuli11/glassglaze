import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const [isEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer:fine)').matches,
  )

  useEffect(() => {
    if (!isEnabled || !cursorRef.current || !dotRef.current) return undefined

    const cursor = cursorRef.current
    const dot = dotRef.current
    const state = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const smooth = { x: state.x, y: state.y }
    let rafId = 0

    const animate = () => {
      smooth.x += (state.x - smooth.x) * 0.16
      smooth.y += (state.y - smooth.y) * 0.16

      cursor.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%)`
      dot.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%)`

      rafId = window.requestAnimationFrame(animate)
    }

    const setInteractiveState = (target) => {
      const isInteractive = Boolean(
        target?.closest?.('a,button,input,textarea,select,label,[role="button"]'),
      )

      if (isInteractive) {
        cursor.style.width = '58px'
        cursor.style.height = '58px'
        cursor.style.opacity = '0.9'
      } else {
        cursor.style.width = '34px'
        cursor.style.height = '34px'
        cursor.style.opacity = '0.75'
      }
    }

    const onMove = (event) => {
      state.x = event.clientX
      state.y = event.clientY
      setInteractiveState(event.target)
      cursor.style.opacity = cursor.style.opacity || '0.75'
      dot.style.opacity = '1'
    }

    const onLeaveViewport = () => {
      cursor.style.opacity = '0'
      dot.style.opacity = '0'
    }

    const onEnterViewport = () => {
      cursor.style.opacity = '0.75'
      dot.style.opacity = '1'
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', onLeaveViewport)
    document.addEventListener('mouseenter', onEnterViewport)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeaveViewport)
      document.removeEventListener('mouseenter', onEnterViewport)
    }
  }, [isEnabled])

  if (!isEnabled) return null

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[80] h-[34px] w-[34px] rounded-full border border-white/80 mix-blend-difference transition-[width,height,opacity] duration-200"
        ref={cursorRef}
      />
      <div
        className="pointer-events-none fixed left-0 top-0 z-[81] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference transition-opacity duration-200"
        ref={dotRef}
      />
    </>
  )
}
