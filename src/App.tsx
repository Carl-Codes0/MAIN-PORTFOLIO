import { Component, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SmoothScroll, useScroll } from './lib/scroll';
import { PageTransition } from './lib/transition';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Cursor } from './components/ui';
import { profile } from './data/profile';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import NotFound from './pages/NotFound';

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="shell grid min-h-screen place-content-center gap-4">
        <h1 className="display text-5xl">Something broke.</h1>
        <p>Reload the page, or email <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </main>
    );
  }
}

function SkipLink() {
  const { scrollTo } = useScroll();
  return (
    <a href="#main" onClick={(e) => { e.preventDefault(); scrollTo('main', true); }} className="label fixed left-4 top-4 z-[95] -translate-y-24 bg-lime px-4 py-3 text-ink focus:translate-y-0">
      Skip to content
    </a>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <SmoothScroll>
          <PageTransition>
            <SkipLink />
            <Nav />
            <div id="page">
              <main id="main" tabIndex={-1}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/work/:slug" element={<CaseStudy />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </PageTransition>
        </SmoothScroll>
      </BrowserRouter>
      <div aria-hidden="true" className="grain" />
      <Cursor />
    </ErrorBoundary>
  );
}
