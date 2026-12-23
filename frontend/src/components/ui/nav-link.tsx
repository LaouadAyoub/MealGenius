"use client";
import { cn } from "lib/utils";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type NavLinkProps = LinkProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> &
  React.RefAttributes<HTMLAnchorElement>;

const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ children, className, ...props }, ref) => {
    const pathname = usePathname();

    return (
      <Link
        {...props}
        ref={ref}
        className={cn(className)}
        data-active={props.href === pathname ? "true" : "false"}
      >
        {children}
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

export default NavLink;
