"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonShapes, buttonSizes } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

/** Also used by `ToggleGroup`. */
const buttonGroupVariants = cva(
  "flex w-fit gap-(--group-gap) *:focus-visible:relative *:focus-visible:z-10 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      variant: {
        // Smaller buttons are further apart, so their 48px touch targets do not overlap.
        standard:
          "items-center [--group-gap:12px] has-[>[data-size$=lg]]:[--group-gap:8px] has-[>[data-size$=sm]]:[--group-gap:18px] has-[>[data-size$=xl]]:[--group-gap:8px] has-[>[data-size$=xs]]:[--group-gap:18px]",
        // `edge` is the corner next to another button, and `outer` the one at the ends of the
        // group. They are important because the states of a button set `--button-corner` too.
        connected:
          "items-stretch [--button-inner:var(--corner-small)] [--button-outer:28px] [--group-gap:2px] has-[>[data-slot=button-group]]:[--group-gap:8px] *:[--button-edge:var(--button-inner)] *:active:[--button-edge:var(--button-inner-pressed)]! *:aria-pressed:[--button-edge:var(--button-round)] *:[--button-end:var(--button-edge)] *:[--button-start:var(--button-edge)] [&>:is(a,button)]:min-w-12 [&>:nth-child(1_of_[data-slot])]:[--button-start:var(--button-outer)] [&>:nth-last-child(1_of_[data-slot])]:[--button-end:var(--button-outer)] [&>input]:rounded-(--button-corner)",
      },
      orientation: {
        horizontal: "",
        vertical: "flex-col items-stretch",
      },
    },
    compoundVariants: [
      {
        variant: "connected",
        orientation: "horizontal",
        className:
          "*:[--button-corner:var(--button-start)_var(--button-end)_var(--button-end)_var(--button-start)]! rtl:*:[--button-corner:var(--button-end)_var(--button-start)_var(--button-start)_var(--button-end)]! not-has-[>input]:[&>:is(a,button)]:grow",
      },
      {
        variant: "connected",
        orientation: "vertical",
        className:
          "*:[--button-corner:var(--button-start)_var(--button-start)_var(--button-end)_var(--button-end)]!",
      },
    ],
    defaultVariants: {
      variant: "standard",
      orientation: "horizontal",
    },
  }
)

/** How long a quick tap keeps growing the button, so that the reaction can be seen. */
const minimumPress = 100

/**
 * Lets a standard group react to a press: the button grows by 15% and the ones beside it make
 * room. The amount depends on the width of the pressed button, which CSS cannot pass on.
 */
function reactToPress(event: React.PointerEvent<HTMLElement>) {
  const group = event.currentTarget
  const buttons = Array.from(group.children).filter(
    (child): child is HTMLElement => child.matches("a, button")
  )
  const index = buttons.findIndex((button) =>
    button.contains(event.target as Node)
  )
  const pressed = buttons[index]
  const neighbors = buttons.filter((_, i) => Math.abs(i - index) === 1)
  if (
    event.button !== 0 ||
    !pressed ||
    neighbors.length === 0 ||
    // Not in jsdom, where tests of other projects may run this.
    !("animate" in pressed) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return
  }

  const styles = getComputedStyle(group)
  const duration = styles.getPropertyValue("--motion-spatial-fast-duration")
  const timing = {
    id: "button-group-press",
    duration: parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000) || 0,
    easing: styles.getPropertyValue("--motion-spatial-fast-easing") || "ease",
  }
  const cancelAnimation = (button: HTMLElement) =>
    button
      .getAnimations()
      .filter((animation) => animation.id === timing.id)
      .forEach((animation) => animation.cancel())
  const widthOf = (button: HTMLElement) =>
    parseFloat(getComputedStyle(button).width)

  const affected = [pressed, ...neighbors]
  affected.forEach(cancelAnimation)

  // Neighbors only give up their padding. Icon buttons have none, but do have room to spare.
  const growth = Math.min(
    (widthOf(pressed) * 0.15) / neighbors.length,
    ...neighbors.map(
      (button) =>
        parseFloat(getComputedStyle(button).paddingInlineEnd) ||
        widthOf(button) * 0.2
    )
  )
  const widths = affected.map((button) => {
    const rest = widthOf(button)
    const change = button === pressed ? growth * neighbors.length : -growth
    return { button, rest, reacted: rest + change }
  })
  for (const { button, rest, reacted } of widths) {
    button.animate(
      { width: [`${rest}px`, `${reacted}px`] },
      { ...timing, fill: "forwards" }
    )
  }

  const pressedAt = performance.now()
  const listeners = new AbortController()
  const release = () => {
    listeners.abort()
    const wait = minimumPress - (performance.now() - pressedAt)
    window.setTimeout(
      () => {
        for (const { button, rest } of widths) {
          const current = widthOf(button)
          cancelAnimation(button)
          button.animate({ width: [`${current}px`, `${rest}px`] }, timing)
        }
      },
      Math.max(0, wait)
    )
  }
  window.addEventListener("pointerup", release, { signal: listeners.signal })
  window.addEventListener("pointercancel", release, {
    signal: listeners.signal,
  })
}

/**
 * Keeps related buttons together. In a `standard` group, the buttons beside a pressed one make
 * room for it. A `connected` group joins its buttons and is meant for toggles; use a
 * `ToggleGroup` with `spacing={0}` when it holds a value.
 */
function ButtonGroup({
  className,
  variant = "standard",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  const isReactive = variant === "standard" && orientation === "horizontal"

  return (
    <div
      role="group"
      data-slot="button-group"
      data-variant={variant}
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ variant, orientation }), className)}
      {...mergeProps<"div">(
        { onPointerDown: isReactive ? reactToPress : undefined },
        props
      )}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center rounded-(--button-corner) bg-surface-container text-sm font-medium tracking-[0.00714em] text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-(--icon-size)",
          buttonSizes.default,
          buttonShapes.round,
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
  reactToPress,
}
