/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ThemeProvider } from "./components/theme-provider";

const Home = lazy(() => import("./pages/Home"));
const Contact = lazy(() => import("./pages/Contact"));
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const About = lazy(() => import("./pages/About"));

const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const Placeholder = ({ title }: { title: string }) => (
  <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
    <h1 className="text-4xl font-bold text-primary mb-4">{title}</h1>
    <div className="mt-16 h-64 bg-neutral-100 rounded-2xl flex items-center justify-center border border-neutral-200">
      <p className="text-neutral-500 font-medium">Content coming soon</p>
    </div>
  </div>
);

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="agency-theme">
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
}
