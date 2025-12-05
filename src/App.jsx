import { Routes, Route, useLocation } from 'react-router-dom'
import SearchBar from './components/SearchBar'
import Login from './components/Login'
import Home from './components/Home'
import Menu from './components/Menu'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Handbag from './components/Handbag'
import Men from './collections/Men'
import Filter from './collections/Filter'
import InLayers from './collections/InLayers'

const App = () => {

  const location = useLocation();

  const hideFooter = location.pathname === '/men' || location.pathname === '/login' || location.pathname === '/men/filter'  || location.pathname ==='/men/men-in-layers'

  return (

    <div>
      
      <Navbar />

      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/searchbar' element={<SearchBar />} />
          <Route path='/login' element={<Login />} />
          <Route path='/handbag' element={<Handbag />} />
          <Route path='/men' element={<Men />} />
          <Route path='/men/men-in-layers' element={<InLayers />} />
          <Route path='/men/filter' element={<Filter />} />
      </Routes>

      {!hideFooter && <Footer />}
           
    </div>
  )
}

export default App
