import { useEffect } from 'react';
import './App.css'
import Home from './pages/Home'
import wordCompletionService from './service/word-completion.service';

function App() {
  useEffect(() => {
    wordCompletionService.loadWords();
  }, []);

  return (
    <>
      <Home />
    </>
  )
}

export default App
