"use client";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PFLogoIcon from "@/public/printforge-icon.png";
import PFLogo from "@/public/printforge-logo.png";

export default function Navbar() {
  const pathname = usePathname();
  console.log(pathname);

  return (
    <header className="w-full bg-white">
      <nav className="flex justify-between px-6 py-4">
        <Link href="/">
          <div className="relative cursor-pointer">
            {/* Desktop Logo */}
            <Image
              src={PFLogo}
              alt="PrintForge Logo"
              className="w-[200px] h-auto hidden md:block"
              priority
            />
            {/* Mobile Logo */}
            <Image
              src={PFLogoIcon}
              alt="PrintForge Logo"
              className="w-[40px] h-auto block md:hidden"
              priority
            />
          </div>
        </Link>
        <ul className="flex items-center gap-2.5">
          <NavLink href="/3d-models" isActive={pathname.startsWith("/3d-models") }>3D Models</NavLink>
          <NavLink href="/about" isActive={pathname === "/about"}>About</NavLink>
        </ul>
      </nav>
    </header>
  );
}
