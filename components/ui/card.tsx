import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface CardProps extends HTMLMotionProps<"div"> {
    hoverEffect?: boolean
    glass?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, hoverEffect = true, glass = false, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm",
                    glass && "glass-panel",
                    hoverEffect && "hover:shadow-xl hover:shadow-neutral-200/50 hover:border-brand-200 transition-all duration-300",
                    className
                )}
                whileHover={hoverEffect ? { y: -4 } : undefined}
                {...props}
            />
        )
    }
)
Card.displayName = "Card"

export { Card }
