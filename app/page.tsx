import { Contact } from '@/components/Contact';
import { HeroScene } from '@/components/HeroScene';
import { Nav } from '@/components/Nav';
import { Skills } from '@/components/Skills';
import { Timeline } from '@/components/Timeline';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroScene />
        <Timeline />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
