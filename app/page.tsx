import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Values from '@/components/Values';
import Distributors from '@/components/Distributors';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Values />
        <About />
        <Distributors />
      </main>
      <Footer />
    </>
  );
}
