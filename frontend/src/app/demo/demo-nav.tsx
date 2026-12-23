"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";

const links = [
  { href: "/demo", label: "Dashboard", Icon: Icons.home },
  { href: "/demo/grocery-list", label: "Grocery List", Icon: Icons.groceryList },
  { href: "/demo/meals", label: "Meals", Icon: Icons.meals },
];

export default function DemoNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Demo navigation" className="absolute inset-x-4 bottom-4 mx-auto grid max-w-[688px] grid-cols-3 overflow-hidden rounded-full border-2 border-black bg-white shadow-[0_4px_4px_#0005]">
      {links.map(({ href, label, Icon }) => {
        const current = pathname === href;
        const inSection = current || (href === "/demo" ? pathname.startsWith("/demo/guides/") : pathname.startsWith(href + "/"));

        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "relative flex min-w-0 flex-col items-center justify-center gap-1 px-1 pb-4 pt-3 text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 sm:text-sm",
              inSection && "after:absolute after:bottom-0 after:h-1.5 after:w-12 after:rounded-t-full after:bg-[#FCBC08]",
            )}
          >
            <Icon className="size-6 shrink-0" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
