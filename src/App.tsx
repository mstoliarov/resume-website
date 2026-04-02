import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="container">
      <Hero />
      <Experience />
      <Skills />
      <ChatWidget />
    </div>
  );
}

export default App;