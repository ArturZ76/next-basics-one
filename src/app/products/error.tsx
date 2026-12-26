"use client"
import { useRouter } from "next/navigation";
import { startTransition } from "react";
//must be client component not server

//dotyczy wszystkich zagnieżdżonych elementów
//może tworzyć customowe UI dla konkretnych plików
//izoluje błędy nie przerywając działania aplikacji i dostępu do innych jej części!!!
export default function ErrorBoundry({ error, reset }: { error: Error; reset: () => void; }) {

    const router = useRouter();
    const reload = () => {
        startTransition(() => {
            router.refresh();
            reset();
        })
    }
    return (
        <div>
            <p> {error.message}</p>
            <button className="btn" onClick={reload}>Try again</button>
        </div>
    )
}
