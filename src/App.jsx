import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'  
import Card from './components/Card'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import Help from './pages/Help'
import Index from './pages/index'

import {
  BrowserRouter as Router,
  Route,
  Link,
  Routes,
} from 'react-router-dom'
 
function App() { 

  const [navItem,setNavItem] = useState("");
      // let T = ["index", "about", "contact", "blog", "help"];
      const changePlace= (el)=>{
        setNavItem(el); 
      }

  return (
    <Router>
    <div className="App">
      {/* <Navbar></Navbar> */}
      <nav className="relative bg-gray-800">
  <div className="mx-auto  px-2 sm:px-6 lg:px-8">
    <div className="relative flex h-16 items-center justify-between">
      <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
        <button type="button" command="--toggle" commandfor="mobile-menu" className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
          <span className="absolute -inset-0.5"></span>
          <span className="sr-only">Open main menu</span>
         
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
        <div className="flex shrink-0 items-center">
          <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" className="h-8 w-auto" />
        </div>
        <div className="hidden sm:ml-6 sm:block">
          <div className="flex space-x-4">
            {/* {T.map((el,i)=><Link  key={i} to={`/${el}`} className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" onClick={() => changePlace(el)}>{el}</Link>)} */}
            <Link to ="/Index" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" >index</Link>
            <Link to ="/About" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" >About</Link>
            <Link to ="/Contact" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" >Contact</Link>
            <Link to ="/Blog" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" >Blog</Link>
            <Link to ="/Help" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white" >Help</Link>
            </div>
        </div>
      </div>
      
    </div>
  </div>
 
</nav>{
  
}
            <Routes>
              <Route exact path="/" element={<Home />} />
              <Route path ="/Index" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route exact path="/blog" element={<Blog />} />
              <Route exact path="/help" element={<Help />} />
            </Routes>
  
{/* {navItem === "index"&& <div className = 'grid grid-cols-4 gap-4 my-4 mx-4'>
        <Card></Card>
      <Card></Card>
      </div>}
{navItem === "about"&& <div>
  About
</div>}
{navItem === "contact"&& <div>
  Contact             
</div>}
{navItem === "blog"&& <div>
  Blog
</div>}
{navItem === "help"&& <div>
  Help
</div>}            */}

      <Footer></Footer>
    </div>
    </Router>
  )
}

export default App
