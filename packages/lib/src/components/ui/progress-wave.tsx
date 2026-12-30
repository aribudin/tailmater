"use client"

import * as React from "react"

/**
 * The wavy line of `Progress` and `CircularProgress`. It turns into a flat line and back, so both
 * paths need the same commands. Give it a `pathLength` too: then it does not matter for the dashes
 * that a wavy line is longer than a flat one.
 */
function ProgressWave({
  wavy,
  flatPath,
  wavyPath,
  ...props
}: Omit<React.ComponentProps<"path">, "d" | "children"> & {
  wavy: boolean
  flatPath: string
  wavyPath: string
}) {
  const path = wavy ? wavyPath : flatPath
  const previousPath = React.useRef(path)
  const animationRef = React.useRef<SVGAnimateElement>(null)

  React.useLayoutEffect(() => {
    const animation = animationRef.current
    const from = previousPath.current
    previousPath.current = path
    if (
      from === path ||
      // Not in jsdom, where tests of other projects may run this.
      !animation?.beginElement ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }
    animation.setAttribute("values", `${from};${path}`)
    animation.beginElement()
  }, [path])

  return (
    <path d={path} {...props}>
      {/* CSS cannot morph paths in every browser. */}
      <animate
        ref={animationRef}
        attributeName="d"
        begin="indefinite"
        dur="0.5s"
        calcMode="spline"
        keyTimes="0;1"
        keySplines="0.2 0 0 1"
      />
    </path>
  )
}

export { ProgressWave }
