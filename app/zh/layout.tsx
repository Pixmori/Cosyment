"use client";
import { useEffect, type ReactNode } from "react";
export default function ChineseLayout({ children }: { children: ReactNode }) {
  useEffect(() => { document.documentElement.lang = "zh-CN"; return () => { document.documentElement.lang = "en"; }; }, []);
  return <div lang="zh-CN">{children}</div>;
}
