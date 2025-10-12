"use client";
import { Toaster as Sonner } from "sonner";
import { useEffect, useState } from "react";

export function Toaster() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <Sonner position="top-right" />;
}
