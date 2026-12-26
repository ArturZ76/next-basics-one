import Link from "next/link"
export default function page() {
  const premiumId = 777;
  return (
    <div>
      <h1>Product list: </h1>
      <h2><Link href="/products/1" className="underline cursor-pointer hover:text-amber-200">Product 1</Link></h2>
      <h2><Link href="/products/2" className="underline cursor-pointer hover:text-amber-200">Product 2</Link></h2>
      <h2><Link href="/products/3" className="underline cursor-pointer hover:text-amber-200" replace>Product 3</Link></h2> 
      <h2><Link href={`/products/${premiumId}`} className="underline cursor-pointer hover:text-amber-200">Product Premium</Link></h2>
    </div>
  )
}


//replace dla product 3 każe wracać przez back do / - replace zastępuje historię 