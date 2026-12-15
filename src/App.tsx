import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Tasks from './pages/Tasks';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Tasks />
      </main>
      <Footer />
    </>
  );
}

export default App;
