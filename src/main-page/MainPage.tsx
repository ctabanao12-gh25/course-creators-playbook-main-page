import { useEffect, useLayoutEffect } from 'react';
import './campaign.css';
import { startPage } from './behavior';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { Bridge } from './sections/Bridge';
import { HowItWorks } from './sections/HowItWorks';
import { WhatsInside } from './sections/WhatsInside';
import { Instructor } from './sections/Instructor';
import { Faq } from './sections/Faq';
import { Closing } from './sections/Closing';
import { Footer } from './sections/Footer';

const useStart = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Finished design. The words are approved copy and the look lives in campaign.css.
export default function MainPage() {
  useStart(() => startPage(), []);
  return (
    <div className="cc-main">
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <Bridge />
        <HowItWorks />
        <WhatsInside />
        <Instructor />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <p className="toast" role="status" data-toast="" />
    </div>
  );
}
