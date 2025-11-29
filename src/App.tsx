import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Games from './components/Games';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-raptor-black">
      <Navigation />
      <main>
        <Hero />
        <Games />
        <Gallery />
        <Projects />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
