import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[84px] w-full rounded-xl border border-[rgba(17,19,23,0.16)] bg-white px-3.5 py-2.5 text-sm text-[#111317] transition-colors placeholder:text-[#8E95A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111317] focus-visible:border-[#111317] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
