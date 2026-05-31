// i love boeing but airbus is better, theyre cute
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  const kaboom = twMerge(clsx(inputs))
  return kaboom
}
