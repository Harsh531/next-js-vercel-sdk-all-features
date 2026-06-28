"use client";

import { tools } from "@/lib/tools";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950">
      <div className="p-4 border-b border-zinc-800">
        <h1 className="text-sm font-bold text-emerald-400">
          AI UTILITIES HUB
        </h1>
      </div>

      <nav className="p-2 space-y-1">
        {tools.map((tool) => {
          const isActive = pathname === tool.route;

          return (
            <Link
              key={tool.id}
              href={tool.route}
              className={`block px-3 py-2 text-sm rounded ${
                isActive
                  ? "bg-emerald-500 text-black"
                  : "text-zinc-300 hover:bg-zinc-900"
              }`}
            >
              {tool.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}