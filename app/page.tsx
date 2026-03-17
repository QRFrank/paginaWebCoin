import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import GrabaTuNombre from '@/components/GrabaTuNombre';
import Catalogo from '@/components/Catalogo';
import Proceso from '@/components/Proceso';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--obsidiana)]">
      <Navbar />
      <Hero />
      <GrabaTuNombre />
      <Catalogo />
      <Proceso />
      <Footer />
    </main>
  );
}
