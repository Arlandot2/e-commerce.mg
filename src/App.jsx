

import About from './About.jsx';
import './App.css'
import Home from './Home.jsx';
import Navbar from './Navbar.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  

  return (
    <Router>
      <div className="app">   
          <Navbar/>
          <div className="body">
            <Routes>
              <Route except path='/' element={<Home/>}/>
              <Route  path='/about' element={<About/>}/>
              <Route path="*" element={<h1>404</h1>} />
            </Routes> 
          
          </div>
      </div>
   </Router>
  
  );
}

export default App
