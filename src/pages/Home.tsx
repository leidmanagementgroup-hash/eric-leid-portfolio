import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lazy, Suspense, useEffect } from 'react';
import Hero from '@/sections/Hero';

// Everything below the hero loads in its own chunks, after the first paint.
const Manifesto = lazy(() => import('@/sections/Manifesto'));
const Work = lazy(() => import('@/sections/Work'));
const WebCollection = lazy(() => import('@/sections/WebCollection'));
const ProjectIndex = lazy(() => import('@/sections/ProjectIndex'));
const AiLab = lazy(() => import('@/sections/AiLab'));
const Skills = lazy(() => import('@/sections/Skills'));
const Stack = lazy(() => import('@/sections/Stack'));
const Journey = lazy(() => import('@/sections/Journey'));
const Contact = lazy(() => import('@/sections/Contact'));

export default function Home() {
  useEffect(() => {
    document.title = 'Eric Leid — AI, automazione e progetti digitali';
  }, []);

  return (
    <>
      <Hero />
      {/* Reserve space while chunks load so the scroll position stays stable. */}
      <Suspense fallback={<div className="min-h-[200svh]" aria-hidden="true" />}>
        <Manifesto />
        <Work />
        <WebCollection />
        <ProjectIndex />
        <AiLab />
        <Skills />
        <Stack />
        <Journey />
        <Contact />
        <RefreshScrollTriggers />
      </Suspense>
    </>
  );
}

/**
 * Lazy sections change the page height after the hero's scroll triggers were
 * measured; recompute every trigger once they (and the web font) are in place.
 */
function RefreshScrollTriggers() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const frame = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);
    const timer = window.setTimeout(refresh, 1200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);
  return null;
}
