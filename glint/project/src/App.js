import {BrowserRouter, Routes,Route} from "react-router-dom"
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Works from "./pages/Works";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Pagenotfound from "./pages/Pagenotfound";
function App() {
  return (
    <div>
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/Services" element={<Services/>}/>
          <Route path="/Works" element={<Works/>}/>
          <Route path="/Clients" element={<Clients/>}/>
          <Route path="/Contact" element={<Contact/>}/>
          <Route path="/*" element={<Pagenotfound/>}/>
        </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
