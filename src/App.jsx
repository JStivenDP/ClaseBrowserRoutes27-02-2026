import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'
import Dashboard from './Dashboard'
import Mesagge from './Messagge'
import Navbar from './Navbar'
function App() {

  return (
    <div>
      <BrowserRouter>
      <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/homecito' element={<Home></Home>}></Route>
          <Route path='/dash/:id' element={<Dashboard></Dashboard>}></Route>
          <Route path='/msj/:name' element={<Mesagge></Mesagge>}></Route>
        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App
