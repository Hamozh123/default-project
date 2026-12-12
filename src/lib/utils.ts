import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * يدمج أصناف Tailwind ويحل التعارضات لصالح آخر صنف.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
