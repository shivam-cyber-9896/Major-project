import React from 'react';
import Navbar from './landing/Navbar';
import Hero from './landing/Hero';
import Features from './landing/Features';
import ChatPreview from './landing/ChatPreview';
import HowItWorks from './landing/HowItWorks';
import About from './landing/About';
import Testimonials from './landing/Testimonials';
import MobileApp from './landing/MobileApp';
import FAQ from './landing/FAQ';
import CTA from './landing/CTA';
import Footer from './landing/Footer';

const StreamChatLanding: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <ChatPreview />
      <HowItWorks />
      <About />
      <Testimonials />
      <MobileApp />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
};

export default StreamChatLanding;
