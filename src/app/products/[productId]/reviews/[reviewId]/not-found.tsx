"use client"
import { usePathname } from "next/navigation"

export default function NotFound() {
    const pathname = usePathname();
    return (
        <div className="flex flex-col justify-center items-center h-screen bg-amber-200">
            <h2 className="text-3xl">404 - Review not found</h2>
            <p>{pathname}...sorry</p>
        </div>
    )
}
