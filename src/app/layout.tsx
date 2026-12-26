import "./global.css";
import { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ErrorWrapper } from "./error-wrapper";

export const metadata: Metadata = {
  title:
  {
    default: "Default Meta Title", //dla wszystkich stron bez title
    template: "%s | Template", //dodaje extra do title z meta o ile nie jest określony jako absolutea
  },
  description: "This is example description"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}  className="flex flex-col min-h-screen w-full">
        <Header />
        <main className="flex-1 flex flex-col justify-center items-center w-full">
          <ErrorWrapper>
            {children}
          </ErrorWrapper>
        </main>
        <Footer />
      </body>
    </html>
  );
}