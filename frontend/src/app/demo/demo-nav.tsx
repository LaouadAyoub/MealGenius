"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";

const links = [
  { href: "/demo", label: "Dashboard", Icon: Icons.home },
  { href: "/demo/meals", label: "Meals", Icon: Icons.meals },
  { href: "/demo/grocery-list", label: "Groceries", Icon: Icons.groceryList },
];

export default function DemoNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Demo navigation" className="grid grid-cols-3 gap-2">
      {links.map(({ href, label, Icon }) => {
        const current = pathname === href;
        const inSection = current || (href !== "/demo" && pathname.startsWith(href + "/"));

        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "flex min-w-0 items-center justify-center gap-1 rounded-xl border border-black px-1 py-2 text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-2 sm:text-sm",
              inSection ? "bg-[#FECC56] shadow-[0_3px_0_black]" : "bg-white",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
