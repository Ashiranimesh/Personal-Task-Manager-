import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TaskCard from './components/TaskCard';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <TaskCard
          title="Finish React coursework"
          description="Complete all CRUD features and tests."
          priority="high"
          dueDate="2027-01-07"
        />
        <TaskCard
           title="Buy groceries"
             description="Rice, vegetables, milk and eggs."
            priority="low"
             dueDate="2026-12-18"
         />
      </main>
      <Footer />
    </>
  );
}

export default App;