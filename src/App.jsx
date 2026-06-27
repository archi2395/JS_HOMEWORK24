import './App.css';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ResultCard from './components/ResultCard';

function App() {
  return (
    <div className="container mt-4">
      <Header />
      <SearchForm />
      <ResultCard />
    </div>
  );
}

export default App;