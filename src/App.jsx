import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import SearchParent from './components/SearchParent'

function App() {
  return (
    <>
      <nav className="bg-white shadow-sm px-6 py-3 flex gap-6">
        <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Home</Link>
        <Link to="/search" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Search</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchParent />} />
      </Routes>
    </>
  )
}

export default App
