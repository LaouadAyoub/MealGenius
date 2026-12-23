import Link from "next/link";
import { buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";

export default function DemoButton() {
  return (
    <Link
      href="/demo"
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-14 w-full gap-2 bg-[#B4F1D4] px-4 py-0 text-base hover:bg-[#A2E8C6]",
      )}
    >
      Try the demo
      <Icons.arrowRight aria-hidden="true" />
    </Link>
  );
}
