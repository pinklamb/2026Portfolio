import { Contact } from '@/components/Contact';
import { HeroScene } from '@/components/HeroScene';
import { Journey } from '@/components/Journey';
import { Nav } from '@/components/Nav';
import { Skills } from '@/components/Skills';
import { Timeline } from '@/components/Timeline';
import { VersionFlash } from '@/components/VersionFlash';

export default function Home() {
  return (
    <>
      <Nav />
      <VersionFlash />
      <main>
        <HeroScene />
        <Timeline />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
