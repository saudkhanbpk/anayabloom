import { Routes, Route, useLocation } from 'react-router-dom'
import SearchBar from './components/SearchBar'
import Login from './components/Login'
import Home from './components/Home'
import Menu from './components/Menu'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Handbag from './components/Handbag'
import NewIn from './collections/Men/NewIn'
import Filter from './collections/Filter'
import InLayers from './collections/Men/InLayers'
import GoingOut from './collections/Men/GoingOut'
import OtrLab from './collections/Men/OtrLab'
import Essentials from './collections/Men/Essentials'
import Artisanal from './collections/Men/Artisanal'
import OtrLab2 from './collections/Men/OtrLab2'

const App = () => {

  const location = useLocation();

  const hideFooter = location.pathname === '/men' || location.pathname === '/login' 
    || location.pathname === '/men/filter'  || location.pathname ==='/men/men-in-layers' 
    || location.pathname ==='/men/men-going-out' || location.pathname ==='/men/men-otr-lab'
    || location.pathname ==='/men/men-essentials' || location.pathname ==='/men/men-artisanal'
    || location.pathname ==='/men/men-otr-lab2';


  return (
    <div>

      <Navbar />

      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/searchbar' element={<SearchBar />} />
          <Route path='/login' element={<Login />} />
          <Route path='/handbag' element={<Handbag />} />
          <Route path='/men' element={<NewIn />} />
          <Route path='/men/men-in-layers' element={<InLayers />} />
          <Route path='/men/men-going-out' element={<GoingOut />} />
          <Route path='/men/men-otr-lab' element={<OtrLab />} />
          <Route path='/men/men-essentials' element={<Essentials />} />
          <Route path='/men/men-artisanal' element={<Artisanal />} />
          <Route path='/men/men-otr-lab2' element={<OtrLab2 />} />
          <Route path='/men/filter' element={<Filter />} />
      </Routes>

      {!hideFooter && <Footer />}
           
    </div>
  )
}

export default App
