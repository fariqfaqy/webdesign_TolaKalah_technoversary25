import { forwardRef, useEffect, useRef } from 'react'

function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => {
      if (!ref) return
      if (typeof ref === 'function') {
        ref(node)
      } else {
        ref.current = node
      }
    })
  }
}

function Reveal(
  {
  as = 'div',
  children,
  className = '',
  delay = 0,
  duration = 700,
  once = false,
  style,
  variant = 'fade-up',
  threshold = 0.2,
  ...rest
  },
  forwardedRef,
) {
  const internalRef = useRef(null)
  const isVisible = useRef(false)
  const TagName = as

  useEffect(() => {
    const node = internalRef.current
    if (!node) return
    node.classList.add('is-visible')
  }, [])

  useEffect(() => {
    const node = internalRef.current
    if (!node) return
    if (isVisible.current) {
      node.classList.add('is-visible')
    }
  }, [])

  const mergedStyle = {
    ...style,
    '--reveal-duration': `${duration}ms`,
    transitionDelay: `${delay}ms`,
    fontFamily: 'Inter, Arial, Helvetica, sans-serif',
  }

  return (
    <TagName
      ref={mergeRefs(internalRef, forwardedRef)}
      className={className}
      data-animate="reveal"
      data-variant={variant}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </TagName>
  )
}

export default forwardRef(Reveal)
