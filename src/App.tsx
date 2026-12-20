import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AchievementRibbon } from './components/AchievementRibbon';
import { About } from './components/About';
import { Numbers } from './components/Numbers';
import { Story } from './components/Story';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { HowIWork } from './components/HowIWork';
import { Skills } from './components/Skills';
import { Community } from './components/Community';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ink text-cream">
        <Navbar />
        <main>
          <Hero />
          <AchievementRibbon />
          <About />
          <Numbers />
          <Story />
          <Achievements />
          <Projects />
          <HowIWork />
          <Skills />
          <Community />
          <Journey />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </MotionConfig>
  );
}
