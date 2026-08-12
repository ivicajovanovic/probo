import { Artists } from './Artists';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { Technique } from './Technique';
import { Timeline } from './Timeline';

export function LandingPage() {
  return (
    <div id="top" className="min-h-screen bg-cream font-sans text-ink">
      <a
        href="#beginnings"
        className="absolute left-4 top-0 z-[60] -translate-y-full bg-accent-red px-4 py-2 text-[0.75rem] font-bold uppercase tracking-[2px] text-white focus:translate-y-4 focus-visible:translate-y-4"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Technique />
        <Artists />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
