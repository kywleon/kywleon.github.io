import Contact from './components/Contact';
import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Stack from './components/Stack';
import Story from './components/Story';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Stack />
        <Projects />
        <Journey />
      </main>
      <Contact />
    </>
  );
}
