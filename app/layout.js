import { Outfit } from 'next/font/google'
import "./css/globals.css";
import Header from './components/Header';
import FooterSection from './components/Footer';
import LoaderEffect from './components/LoaderEffect';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" href="/images/favicon.png" sizes="any" />
      <body
        className={`${outfit.className} antialiased`}
      >
        <LoaderEffect>
          <Header />
          {children}
          <FooterSection />
        </LoaderEffect>
      </body>
    </html>
  );
}
