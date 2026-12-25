// 1. Komponent jest oznaczony jako 'async' (asynchroniczny).
// W Next.js (od wersji 13+) komponenty w katalogu 'app' są domyślnie Server Componentami,
// co pozwala nam używać bezpośrednio async/await wewnątrz nich.
export default async function Docs({ 
  params 
}: { 
  // 2. TYPOWANIE (Next.js 15+): 
  // 'params' nie jest już zwykłym obiektem, ale obiektem typu Promise (Obietnicą).
  // 'slug: string[]' oznacza, że używamy tzw. Catch-all Segments (folder [...slug] lub [[...slug]]),
  // który zbiera wszystkie fragmenty ścieżki URL po '/docs/' jako tablicę tekstów.
  params: Promise<{ slug: string[] }> 
}) {
  
  // 3. DLACZEGO UŻYWAMY 'await'?:
  // Od wersji Next.js 15 właściwości takie jak 'params' oraz 'searchParams' są asynchroniczne.
  // Zanim odczytamy z nich dane (czyli tablicę 'slug'), musimy poczekać (await), 
  // aż Next.js rozwiąże tę obietnicę i przekaże nam gotowe parametry z adresu URL.
  const { slug } = await params;

  // 4. LOGIKA ROUTINGU (wyświetlanie widoku zależnie od głębokości URL):
  // Znak zapytania (optional chaining 'slug?.length') chroni przed błędem,
  // gdyby 'slug' był niezdefiniowany (np. przy wejściu na samo '/docs' w przypadku [[...slug]]).

  // Przypadek 1: Adres ma dokładnie 2 segmenty, np. /docs/routing/dynamic-routes
  // slug to ['routing', 'dynamic-routes']
  if (slug?.length === 2) {
    return (
      <h1>
        Viewing docs for feature {slug[0]} and concept {slug[1]}
      </h1>
    );
  } 
  // Przypadek 2: Adres ma dokładnie 1 segment, np. /docs/routing
  // slug to ['routing']
  else if (slug?.length === 1) {
    return <h1>Viewing docs for feature {slug[0]}</h1>;
  }

  // Przypadek 3: Domyślny widok (np. dla samego /docs, jeśli używasz folderu [[...slug]], 
  // lub gdy segmentów jest więcej niż 2, np. /docs/a/b/c).
  return (
    <div>
      <h1>Docs home page</h1>
    </div>
  );
}
