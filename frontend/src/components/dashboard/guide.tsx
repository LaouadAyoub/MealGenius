"use client";
import Link from "next/link";
import { Icons } from "../ui/icons";

interface GuideProps {
  title: string;
  description: string;
  icon: "goals" | "hydration" | "target" | "micronutrients" | "gutHealth";
  href: string;
}

function Guide({ title, description, icon, href }: GuideProps) {
  const Icon = Icons[icon];

  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-4 rounded-xl border border-[#1D283B] bg-[#FAF4F1] p-5 text-[#1D283B]"
    >
      <div className="flex gap-4">
        <Icon />
        <div>
          <span className="font-bold">{title}</span>
          <p className="text-sm font-light">{description}</p>
        </div>
      </div>
      <div>
        <Icons.arrowUpRight />
      </div>
    </Link>
  );
}

export default Guide;
