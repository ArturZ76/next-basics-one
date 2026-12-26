"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Register", href: "/register" },
    { name: "Login", href: "/login" },
    { name: "Forgot Password", href: "/forgot-password" },

];

export default function AuthLauyout({ children }: { children: React.ReactNode }) {

    const pathName = usePathname();
    return (
        <div>
            {navLinks.map((link) => {
                const isActive = pathName === link.href || (pathName.startsWith(link.href) && link.href !== "/");
                return (
                    <Link href={link.href} key={link.name} className={isActive ? "activeLink" : "navLink"}>
                        {link.name}
                    </Link>
                )
            })}
            {children}
        </div>
    )
}