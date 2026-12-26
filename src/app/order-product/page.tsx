"use client"
import { useRouter } from "next/navigation"

export default function OrderProduct() {

    const router = useRouter(); //tylko z use client!!!

    const handleClick=()=>{
        console.log('Placing your order');
        // router.push('/');
        router.replace("/"); //aby zamienić zamiast przenosić. Usuwa historię, więc nie da się użyć back(trzeba użyć router.back - żeby wrócić do poprzedniej strony )
    }

  return (
    <div>
        <h1>Order Product</h1>
        <button className="btn" onClick={handleClick}>Place order</button>
    </div>
  )
}
