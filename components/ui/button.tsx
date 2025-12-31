import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/25",
                destructive:
                    "bg-red-500 text-white hover:bg-red-600",
                outline:
                    "border border-brand-200 bg-white hover:bg-brand-50 hover:text-brand-900 text-brand-700",
                secondary:
                    "bg-secondary-100 text-secondary-900 hover:bg-secondary-200",
                ghost: "hover:bg-brand-50 hover:text-brand-900 text-neutral-600",
                link: "text-brand-600 underline-offset-4 hover:underline",
                accent: "bg-accent-500 text-white hover:bg-accent-600 shadow-lg shadow-accent-500/25",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-12 rounded-lg px-8 text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends HTMLMotionProps<"button">,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        return (
            <motion.button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
