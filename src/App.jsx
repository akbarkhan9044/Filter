import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import SearchParent from './components/SearchParent'
import Parent from './components/Parent'
import Shop from './components/HOCExample/Shop'
import Protect from './components/HOCSecond/Protect'
import Homecom from './components/Composition/Homecom'
import HomeCall from './components/USECALLBACK/Home'
import UserSortDemo from './components/USEMEMO/UserSortDemo'
import Debounce from './components/Debouncing/Home'
import Throttling from './components/Throttling/Throttling'
import HomeLazy from './components/LazyLoading/Home'
import IsolationParent from './components/Isolalation/Parent'
import Login from './components/Protect/Login'
import Admin from './components/Protect/Admin'
import NormalPage from './components/Protect/Normal'
import ProtectRoute from './components/Protect/Protect'
import Goal from './components/Callback/Goal'
function App() {
  return (
    <>
      <nav className="bg-white shadow-sm px-6 py-3 flex gap-6">
        <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Home</Link>
        <Link to="/search" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Search</Link>
        <Link to="/parent" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Parent</Link>
        <Link to="/shop" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Shop</Link>
        <Link to="/protect" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Protect</Link>
        <Link to="/homecom" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Homecom</Link>
        <Link to="/homecall" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">HomeCall</Link>
        <Link to="/usememo" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">UseMemo</Link>
        <Link to="/debounce" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Debounce</Link>
        <Link to="/throttle" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Throttle</Link>
        <Link to="/homelazy" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">HomeLazy</Link>
        <Link to="/isolation" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Isolation</Link>
        <Link to="/login" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Login</Link>
        <Link to="/admin" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Admin</Link>
        <Link to="/normal" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Normal</Link>
        <Link to="/goal" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Goal</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchParent />} />
        <Route path="/parent" element={<Parent />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/protect" element={<Protect />} />
        <Route path="/homecom" element={<Homecom />} />
        <Route path="/homecall" element={<HomeCall />} />
        <Route path="/usememo" element={<UserSortDemo />} />
        <Route path="/debounce" element={<Debounce />} />
        <Route path="/throttle" element={<Throttling />} />
        <Route path="/homelazy" element={<HomeLazy />} />
        <Route path="/isolation" element={<IsolationParent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <ProtectRoute role="admin" user="user">
                 <Admin />
          </ProtectRoute>
     } />
        <Route path="/normal" 
        element={
        <ProtectRoute role="user" user="user">
           <NormalPage />
        </ProtectRoute>
       } />
        <Route path="/goal" element={<Goal />} />
      </Routes>
    </>
  )
}

export default App
