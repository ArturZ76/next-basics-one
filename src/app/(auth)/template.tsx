"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
    { name: "Register", href: "/register" },
    { name: "Login", href: "/login" },
    { name: "Forgot Password", href: "/forgot-password" },

];

export default function AuthLauyout({ children }: { children: React.ReactNode }) {
    const [input, setInput] = useState<string>();
    const pathName = usePathname();
    return (
        <div>
            <div>
                <input value={input} onChange={e => setInput(e.target.value)} className="border"/>
            </div>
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