import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Blog" //pomaga wyrwać sie ze schematów
  }
}

export default function page() {
  return (
    <h2>Welcome to our blog</h2>
  )
}
