"use client";

import { MotionConfig } from "framer-motion";

// reducedMotion="user": visitors with "reduce motion" switched on get fades only, no movement.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
