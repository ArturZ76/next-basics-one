import { Metadata } from "next";
import { resolve } from "path";

export const metadata: Metadata = {
  title: {
    absolute: "Blog" //pomaga wyrwać sie ze schematów
  }
}

export default async function page() {
  await new Promise(resolve => setTimeout(() => {
    resolve("Intentional deley");
  }, 2000))
  return (
    <h2>Welcome to our blog</h2>
  )
}
