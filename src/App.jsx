import React from 'react';
import AuroraBackground from './components/AuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

/**
 * Mục đích: Component chính của ứng dụng CV Profile với Aurora Background
 * Đầu vào: Không có
 * Đầu ra: JSX Element chứa toàn bộ layout
 * Luồng sử dụng: Entry point được render bởi main.jsx
 */
function App() {
  return (
    <AuroraBackground>
      <div className="text-slate-50 selection:bg-blue-500/30">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </AuroraBackground>
  );
}

export default App;
