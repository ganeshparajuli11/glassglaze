import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useGsapFadeIn() {
  const elementRef = useRef(null)

  useEffect(() => {
    if (!elementRef.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        elementRef.current,
        { autoAlpha: 0, y: 32 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      )
    })

    return () => context.revert()
  }, [])

  return elementRef
}
