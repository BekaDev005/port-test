import './App.css'; 
import Header from './components/Header'; 
import Hero from './components/Hero'; 
import About from './components/About'; 
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Events from './components/Events'; 
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer'; 

function App() {
  return (
    <div className="App">
      <Header/> 
      <main>
        <Hero/>
        <About/>
        <Projects/>
        <Gallery/>
        <Events/>
        <Blog/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  );
}

export default App;