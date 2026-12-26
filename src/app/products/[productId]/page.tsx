// 1. Importujemy wbudowany typ 'Metadata' z Next.js.
// Zapewnia on podpowiadanie składni i sprawdza, 
// czy zwracamy poprawne pola dla  title, description, openGraph itd.
import { Metadata } from "next";

// 2. Definiujemy typ dla propsów przekazywanych do komponentu i funkcji.
// W Next.js (od wersji 15+) obiekt 'params' jest Promise (obietnicą), 
// ponieważ dynamiczne segmenty URL są rozwiązywane asynchronicznie!!!!
// Nazwa 'productId' musi dokładnie odpowiadać nazwie folderu w nawiasach kwadratowych: [productId].
type Props = {
    params: Promise<{ productId: string }>
}

// 3. Funkcja 'generateMetadata' jest zarezerwowaną nazwą w Next.js App Router (wielkość liter ma znaczenie!).
// Framework automatycznie wywołuje ją po stronie serwera przed wyrenderowaniem strony, 
// aby dynamicznie wygenerować tagi <title> i <meta> w sekcji <head>.
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    // Ponieważ 'params' to Promise, musimy użyć 'await', aby odczytać wartość 'productId' z adresu URL.
    const id = (await params).productId;
    //można fetch z API, a jak nie ma API:
    const title =  await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(`New wand ${id}`)
        }, 100)
    })
    // Zwracamy obiekt zgodny z typem Metadata. 
    // Next.js automatycznie zamieni to na <title>Product 123</title>.
    return {
        title: `Product ${title}`
    }
}

// 4. Główny komponent strony. Jest to Server Component (komponent serwerowy), 
// dlatego może być oznaczony jako 'async' i bezpośrednio używać 'await'.
export default async function ProductsDetails({ params }: Props) {
    // Ponownie rozpakowujemy 'params' za pomocą 'await', aby uzyskać dostęp do ID produktu.
    // Uwaga: Next.js optymalizuje ten proces – jeśli pobierasz te same dane w generateMetadata 
    // i w komponencie (np. przez fetch), framework automatycznie je zduplikuje/keszuje.
    const productId = (await params).productId;

    // 5. Zwracamy strukturę JSX, która zostanie wyrenderowana w przeglądarce jako HTML.
    return (
        <div>
            <h2>Details about product: {productId}</h2>
        </div>
    )
}