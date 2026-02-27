"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabsNav() {
  const pathname = usePathname();

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: "8px 12px",
    borderRadius: 10,
    textDecoration: "none",
    border: active ? "1px solid #111" : "1px solid transparent",
    background: active ? "#111" : "transparent",
    color: active ? "#fff" : "#111",
  });

  return (
    <div style={{ display: "flex", gap: 10, padding: 12, borderBottom: "1px solid #e5e7eb" }}>
      <Link href="/vector_visual" style={tabStyle(pathname === "/vector_visual")}>
        Vector Visual
      </Link>

      <Link href="/watershed" style={tabStyle(pathname === "/watershed")}>
        Watershed
      </Link>
    </div>
  );
}