import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/Homepage.tsx';
import { ArticlePage } from './pages/ArticlePage.tsx';

function App() {
  return (
      <Router>
          <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/articles/:id" element={<ArticlePage />} />
          </Routes>
      </Router>
  )
}

export default App
