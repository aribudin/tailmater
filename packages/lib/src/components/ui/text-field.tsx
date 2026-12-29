"use client"

import * as React from "react"
import { Field } from "@base-ui/react/field"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

import { OctagonXIcon } from "@/components/ui/icon"

interface TextFieldProps extends Omit<Field.Control.Props, "render"> {
  label: string
  variant?: "filled" | "outlined"
  /** Supporting text below the field. */
  description?: React.ReactNode
  /**
   * Error message. Marks the field as invalid, adds an error icon and replaces the supporting
   * text.
   */
  error?: React.ReactNode
  /** Icon at the start of the field. */
  leading?: React.ReactNode
  /** Icon or icon button at the end of the field. */
  trailing?: React.ReactNode
  /** Render a `<textarea>`. */
  multiline?: boolean
  /** Element that replaces the box around the input, so popups can line up with it. */
  container?: useRender.RenderProp
  /** Passed to `Field.Root`, for validation inside a Base UI `Form`. */
  validate?: Field.Root.Props["validate"]
}

/**
 * Text field with a floating label. The label, supporting text and error are linked to the
 * input for assistive technology. `className` applies to the wrapper.
 */
function TextField({
  className,
  label,
  variant = "filled",
  description,
  error,
  leading,
  trailing,
  multiline = false,
  container,
  validate,
  name,
  disabled,
  placeholder = " ",
  ...props
}: TextFieldProps) {
  const isOutlined = variant === "outlined"
  const hasError = Boolean(error)

  const box = useRender({
    render: container,
    props: {
      className: cn(
        // `TextFieldGroup` sets the variables. The outline is drawn by `before`, so it takes no
        // space and still shows up in high contrast mode when it is transparent.
        "relative flex rounded-t-[var(--text-field-top,var(--corner-large))] rounded-b-[var(--text-field-bottom,var(--corner-large))] text-foreground outline-ring transition-[background-color] motion-effects-fast state-layer before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent group-data-disabled/text-field:pointer-events-none",
        // Material shows focus by the cursor and label alone, which is easy to miss.
        "has-[[data-slot=text-field-control]:focus]:outline-2 has-[[data-slot=text-field-control]:focus]:-outline-offset-2 group-data-invalid/text-field:outline-destructive",
        isOutlined
          ? "before:border-border group-data-invalid/text-field:before:border-destructive"
          : "bg-surface-container group-data-invalid/text-field:bg-destructive-container"
      ),
      children: (
        <>
          {leading && (
            <span className="flex h-14 shrink-0 items-center ps-4 text-muted-foreground">
              {leading}
            </span>
          )}
          <div className="flex min-w-0 grow">
            <Field.Control
              data-slot="text-field-control"
              placeholder={placeholder}
              render={multiline ? <textarea rows={3} /> : undefined}
              className={cn(
                // The label only overlaps the placeholder while it is resting, so hide it then.
                "peer w-full min-w-0 bg-transparent px-4 text-base tracking-[0.03125em] caret-primary outline-none placeholder:text-transparent focus:placeholder:text-muted-foreground data-invalid:caret-destructive",
                // Margins keep long text from scrolling behind the label.
                multiline ? "mt-6 mb-2 min-h-6" : "h-14 pt-6 pb-2"
              )}
              {...props}
            />
            <Field.Label
              data-slot="text-field-label"
              className={cn(
                "absolute end-4 top-4 truncate text-base tracking-[0.03125em] text-muted-foreground transition-[top,font-size,line-height] motion-spatial-fast peer-focus:top-2 peer-focus:text-xs peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs data-invalid:text-destructive",
                leading ? "start-14" : "start-4",
                // The row of the label is outside of the `<textarea>`, so let it focus the field.
                multiline ? "cursor-text" : "pointer-events-none"
              )}
            >
              {label}
            </Field.Label>
          </div>
          <span className="hidden h-14 shrink-0 items-center pe-4 text-destructive group-data-invalid/text-field:flex">
            <OctagonXIcon className="size-6" />
          </span>
          {trailing && (
            <span className="flex h-14 shrink-0 items-center pe-4 text-muted-foreground [&>[data-slot=icon-button]:last-child]:-me-2">
              {trailing}
            </span>
          )}
        </>
      ),
    },
    defaultTagName: "div",
  })

  return (
    <Field.Root
      data-slot="text-field"
      name={name}
      disabled={disabled}
      invalid={hasError || undefined}
      validate={validate}
      className={cn(
        "group/text-field w-full data-disabled:opacity-38",
        className
      )}
    >
      {box}
      {description && !hasError && (
        <Field.Description
          data-slot="text-field-description"
          className="mt-0.5 px-4 text-xs text-muted-foreground group-data-invalid/text-field:hidden"
        >
          {description}
        </Field.Description>
      )}
      <Field.Error
        data-slot="text-field-error"
        match={hasError || undefined}
        className="mt-0.5 px-4 text-xs text-destructive"
        // An undefined child would replace the message of a failed validation.
        {...(hasError && { children: error })}
      />
    </Field.Root>
  )
}

/**
 * Connects up to three related `TextField`s or `ComboboxInput`s, such as the parts of an
 * address. Name the group with `aria-label` or `aria-labelledby`.
 */
function TextFieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="text-field-group"
      className={cn(
        // Not `:first-child` and `:last-child`: a `Combobox` can add hidden inputs.
        "flex w-full flex-col gap-0.5 [&>[data-slot=text-field]:not(:first-of-type)]:[--text-field-top:var(--corner-extra-small)] [&>[data-slot=text-field]:not(:last-of-type)]:[--text-field-bottom:var(--corner-extra-small)]",
        className
      )}
      {...props}
    />
  )
}

export { TextField, TextFieldGroup }
export type { TextFieldProps }
