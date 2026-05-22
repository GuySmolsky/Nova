"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

export const CountUp = ({ end, suffix = "", decimals = 0 }: { end: number; suffix?: string; decimals?: number }) => {
  const [hasStarted, setHasStarted] = useState(false);
  const springValue = useSpring(0, {
    bounce: 0,
    duration: 2000,
  });

  useEffect(() => {
    setHasStarted(true);
    springValue.set(end);
  }, [end, springValue]);

  const displayValue = useTransform(springValue, (current) => {
    return current.toFixed(decimals) + suffix;
  });

  if (!hasStarted) return <span>0{suffix}</span>;

  return <motion.span>{displayValue}</motion.span>;
};
