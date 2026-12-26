import Link from "next/link";

//import {use} from "react"//można zastosować w przypadku "use client" zamiast async i await

export default async function News({ params, searchParams }: { params: Promise<{ articleId: string }>; searchParams: Promise<{ lang?: "en" | "pl" }> }) {

    const {articleId} = await params;
    const {lang = "en"} = await searchParams;

    return (
        <div>
            <h2>News article {articleId}</h2>
            <p>Reading in {lang}</p>

            <div>
                <Link href={`/articles/${articleId}?lang=en`}>English</Link>
                <br />
                <Link href={`/articles/${articleId}?lang=pl`}>Polish</Link>
            </div>
        </div>
    )
}
