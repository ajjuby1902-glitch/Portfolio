/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AboutSection from './components/AboutSection';
import BlueprintSection from './components/BlueprintSection';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080C14] text-[#F4F7FC]">
      <Navbar />
      <main id="top" className="w-[min(1160px,92%)] mx-auto">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <BlueprintSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

