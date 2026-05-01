import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const SnackbarProvider = ToastPrimitives.Provider

const SnackbarViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
))
SnackbarViewport.displayName = ToastPrimitives.Viewport.displayName

const snackbarVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border-neutral-100 bg-neutral-800 text-neutral-50 dark:border-neutral-800 dark:bg-neutral-100 dark:text-neutral-800",
        error:
          "group border-error-600 bg-error-600 text-white dark:border-error-200 dark:bg-error-200 dark:text-error-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Snackbar = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof snackbarVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(snackbarVariants({ variant, className }))}
      {...props}
    />
  )
})
Snackbar.displayName = ToastPrimitives.Root.displayName

const SnackbarAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary-100 focus:outline-none focus:ring-2 focus:ring-primary-400 disabled:pointer-events-none disabled:opacity-50 dark:hover:bg-secondary-700",
      className
    )}
    {...props}
  />
))
SnackbarAction.displayName = ToastPrimitives.Action.displayName

const SnackbarClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-neutral-50/50 opacity-0 transition-opacity hover:text-neutral-50 focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 dark:text-neutral-800/50 dark:hover:text-neutral-800",
      className
    )}
    toast-close=""
    {...props}
  >
    <span className="material-symbols-outlined text-sm">close</span>
  </ToastPrimitives.Close>
))
SnackbarClose.displayName = ToastPrimitives.Close.displayName

const SnackbarTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn("text-sm font-semibold", className)}
    {...props}
  />
))
SnackbarTitle.displayName = ToastPrimitives.Title.displayName

const SnackbarDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
))
SnackbarDescription.displayName = ToastPrimitives.Description.displayName

type SnackbarProps = React.ComponentPropsWithoutRef<typeof Snackbar>

type SnackbarActionElement = React.ReactElement<typeof SnackbarAction>

export {
  type SnackbarProps,
  type SnackbarActionElement,
  SnackbarProvider,
  SnackbarViewport,
  Snackbar,
  SnackbarTitle,
  SnackbarDescription,
  SnackbarClose,
  SnackbarAction,
}
