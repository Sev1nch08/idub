import './App.css'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Kassa from './companents/Kassa'
import Analitika from './companents/Analitika'
import CreateProduct from './companents/CreateProduct'
import Ombor from './companents/Ombor'
function App() {
  return (
    <>
    <BrowserRouter>
    <header>
      <NavLink to='/' > Kassa </NavLink> 
      <NavLink to='/analitika'> Analitika </NavLink> 
      <NavLink to='/createProduct'> + Yangi Tovarlar </NavLink> 
      <NavLink to='/ombor'> Ombor </NavLink> 
     </header>
     <Routes>
      <Route path='/' element={<Kassa/>}/>
      <Route path='/analitika' element={<Analitika/>}/>
      <Route path='/createProduct' element={<CreateProduct/>}/>
      <Route path='/ombor' element={< Ombor/>}/>
     </Routes>
    </BrowserRouter>
    </>
  )
}
export default App