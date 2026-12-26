import Link from "next/link"
export default function Header() {
    return (
        <header className="bg-blue-400 p-1 w-full text-center py-3">
            <p>Header - place for future nav</p>
            <br />
            <Link href="/" className="bg-white text-blue-600 px-2 py-1 rounded" >Go Back Home</Link>
        </header>
    )
}
