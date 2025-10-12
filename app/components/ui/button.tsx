import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "./utils";

type Variant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type Size = "default" | "sm" | "lg" | "icon";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: Variant;
  size?: Size;
};

function variantClasses(variant: Variant = "default") {
  switch (variant) {
    case "destructive":
      return "bg-red-600 text-white shadow hover:bg-red-700";
    case "outline":
      return "border-2 border-slate-300 bg-transparent text-slate-700 hover:border-blue-600 hover:text-blue-600";
    case "secondary":
      return "bg-gray-100 text-gray-900 hover:bg-gray-200";
    case "ghost":
      return "hover:bg-gray-100";
    case "link":
      return "text-blue-600 underline-offset-4 hover:underline bg-transparent";
    case "default":
    default:
      return "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow hover:from-blue-700 hover:to-purple-700";
  }
}

function sizeClasses(size: Size = "default") {
  switch (size) {
    case "sm":
      return "h-8 rounded-full px-3 text-xs";
    case "lg":
      return "h-11 rounded-full px-8 text-base";
    case "icon":
      return "h-10 w-10 p-0 rounded-full";
    case "default":
    default:
      return "h-10 px-5 py-2.5 rounded-full";
  }
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, asChild, variant = "default", size = "default", ...props },
  ref
) {
  // asChild support minimal
  if (asChild) {
    return <button ref={ref} className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 disabled:opacity-50 disabled:pointer-events-none", variantClasses(variant), sizeClasses(size), className)} {...props} />;
  }
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 disabled:opacity-50 disabled:pointer-events-none",
        variantClasses(variant),
        sizeClasses(size),
        className
      )}
      {...props}
    />
  );
});
