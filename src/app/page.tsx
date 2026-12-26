import Link from "next/link"

export default function page() {
  return (
    <div>
      <h1>Welcome Home</h1>
      <h3>Useful links</h3>
      <Link href="/blog" className="underline cursor-pointer hover:text-amber-200">Blog</Link>
      <br />
      <Link href="/products" className="underline cursor-pointer hover:text-amber-200">Products</Link>

      <br />
      <Link href="/articles/news-123?lang=en">Read in English</Link>
      <Link href="/articles/news-15?lang=pl">Przeczytaj po polsku</Link>

    </div>
  )
}
