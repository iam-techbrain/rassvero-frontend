import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openItem: string | null;
  toggleItem: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
}

function Accordion({ defaultValue, className, children, ...props }: AccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(defaultValue ?? null);
  const toggleItem = React.useCallback((value: string) => {
    setOpenItem((prev) => (prev === value ? null : value));
  }, []);

  return (
    <AccordionContext.Provider value={{ openItem, toggleItem }}>
      <div className={cn("divide-y divide-[rgba(17,19,23,0.1)]", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

const AccordionItemContext = React.createContext<string>("");

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div className={cn("py-1", className)} {...props}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(AccordionContext);
  const value = React.useContext(AccordionItemContext);
  const isOpen = ctx?.openItem === value;

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={() => ctx?.toggleItem(value)}
      className={cn(
        "flex w-full items-center justify-between py-3.5 text-left text-xs sm:text-sm font-semibold text-[#111317] transition-colors hover:text-[#2B303A]",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 text-[#555B68] transition-transform duration-200",
          isOpen && "rotate-180 text-[#111317]"
        )}
      />
    </button>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(AccordionContext);
  const value = React.useContext(AccordionItemContext);
  const isOpen = ctx?.openItem === value;

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "pb-4 pt-0.5 text-xs sm:text-sm text-[#555B68] leading-relaxed animate-in fade-in-0 duration-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
