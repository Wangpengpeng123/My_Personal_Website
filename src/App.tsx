/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { Academic } from "./components/Academic";
import { Interests } from "./components/Interests";
import { Essays } from "./components/Essays";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CapybaraLulu } from "./components/CapybaraLulu";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-meadow-200 selection:text-meadow-950 font-sans overflow-x-hidden relative">
      <div className="forest-atmosphere" />
      <CapybaraLulu />
      <Navbar />
      <Hero />
      <Education />
      <Academic />
      <Interests />
      <Essays />
      <Contact />
      <Footer />
    </div>
  );
}

