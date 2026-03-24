
import Page from "./component/Page"
import Loginacc from "./component/Loginacc"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Home from "./component/Home"
import About from "./component/About"



const App = () => {
  return (
  <>
  <Router>
   <Routes>
    <Route path="Login"element={<Loginacc/>}/>
     <Route path="/" element={<Home/>}/>
     <Route path="About"element={<About/>}/>
    </Routes>
</Router>
  </>
  )
}

export default App