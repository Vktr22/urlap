import './App.css';
import { UrlapProvider } from './contexts/UrlapContext';
import Urlap from './components/Urlap';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo</h1>
      </header>
      <article>
        <UrlapProvider>
          <Urlap/>
        </UrlapProvider>
      </article>
    </div>
  );
}

export default App;
