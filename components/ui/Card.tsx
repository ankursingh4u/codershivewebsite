"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "glass" | "gradient";
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", hover = true, children, ...props }, ref) => {
    const variants = {
      default: "bg-[#111827] border border-[#374151]",
      glass: "glass",
      gradient: "gradient-primary",
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-xl p-6",
          variants[variant],
          hover && "transition-all duration-300 hover:border-[#7C3AED]/50",
          className
        )}
        whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

export default Card;
