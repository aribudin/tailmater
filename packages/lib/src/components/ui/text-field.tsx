"use client"

import * as React from "react"
import { Field } from "@base-ui/react/field"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

interface TextFieldProps extends Omit<Field.Control.Props, "render"> {
  label: string
  variant?: "filled" | "outlined"
  /** Supporting text below the field. */
  description?: React.ReactNode
  /** Error message. Marks the field as invalid and replaces the supporting text. */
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
        "relative flex text-foreground",
        !isOutlined &&
          "rounded-t-(--corner-extra-small) bg-surface-container-highest"
      ),
      children: (
        <>
          {leading && (
            <span className="flex h-14 shrink-0 items-center ps-3 text-muted-foreground">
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
                leading && "ps-3",
                multiline ? "min-h-14" : "h-14",
                isOutlined ? multiline && "my-px py-4" : "pt-6 pb-2"
              )}
              {...props}
            />
            <Field.Label
              data-slot="text-field-label"
              className={cn(
                "pointer-events-none absolute top-4 text-base tracking-[0.03125em] text-muted-foreground transition-all duration-150 peer-focus:text-xs peer-focus:text-primary peer-not-placeholder-shown:text-xs data-invalid:text-destructive peer-focus:data-invalid:text-destructive",
                leading ? "start-12" : "start-4",
                isOutlined
                  ? "peer-focus:-top-2 peer-not-placeholder-shown:-top-2"
                  : "peer-focus:top-2 peer-not-placeholder-shown:top-2"
              )}
            >
              {label}
            </Field.Label>
            {isOutlined ? (
              /*
               * Draws the outline. The invisible legend opens a gap for the floating label, so
               * the field works on any background.
               */
              <fieldset
                aria-hidden
                className="pointer-events-none absolute inset-0 -top-2 min-w-0 rounded-(--corner-extra-small) border border-input px-2 group-data-invalid/text-field:border-destructive peer-hover:border-foreground peer-focus:border-2 peer-focus:border-primary group-data-invalid/text-field:peer-focus:border-destructive peer-focus:[&>legend]:max-w-full peer-not-placeholder-shown:[&>legend]:max-w-full"
              >
                <legend
                  className={cn(
                    "invisible h-4 max-w-0 overflow-hidden text-xs tracking-[0.03125em] whitespace-nowrap transition-[max-width] duration-100",
                    leading && "ms-8"
                  )}
                >
                  <span className="px-1">{label}</span>
                </legend>
              </fieldset>
            ) : (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-input group-data-invalid/text-field:bg-destructive peer-hover:bg-foreground peer-focus:h-0.5 peer-focus:bg-primary group-data-invalid/text-field:peer-focus:bg-destructive"
              />
            )}
          </div>
          {trailing && (
            <span className="flex h-14 shrink-0 items-center pe-3 text-muted-foreground">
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
          className="mt-1 px-4 text-xs text-muted-foreground"
        >
          {description}
        </Field.Description>
      )}
      <Field.Error
        data-slot="text-field-error"
        match={hasError || undefined}
        className="mt-1 px-4 text-xs text-destructive"
      >
        {error}
      </Field.Error>
    </Field.Root>
  )
}

export { TextField }
export type { TextFieldProps }
