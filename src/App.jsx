import { Counter } from './Components/Counter';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Redux Toolkit Learning App 🎓</h1>
      <div className="app-layout">
        <div className="app-section">
          <Counter />
        </div>
      </div>
    </div>
  );
}

export default App;
