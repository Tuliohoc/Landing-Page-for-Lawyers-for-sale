import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemsSection } from './components/ProblemsSection';
import { AreasOfPracticeSection } from './components/AreasOfPracticeSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemsSection />
        <AreasOfPracticeSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CTASection />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
}
