import { Link } from "react-router-dom"
import Header from "./Header"
const Page = () => {
  return (
    <>
    <hr></hr>
    <div id="down">
      <ul id="ho">
        <li><a href=""><Link to="/"><b>Home</b></Link></a></li>
      </ul>
  <div id="drop" class="dropdown">
  <div  id="cat"data-bs-toggle="dropdown" aria-expanded="false">
    <b>Shop by category <i class="fa-solid fa-caret-down"></i></b>
  </div>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">Fresh fruits</a></li>
    <li><a class="dropdown-item" href="#">Fresh vegetables</a></li>
    <li><a class="dropdown-item" href="#">Exotic fruits & veg </a></li>
    <li><a class="dropdown-item" href="#">Bread,Dairy & Egg</a></li>
    <li><a class="dropdown-item" href="#">Atta & flour</a></li>
    <li><a class="dropdown-item" href="#">Masala & spices</a></li>
    <li><a class="dropdown-item" href="#">Oil & Ghee</a></li>
    <li><a class="dropdown-item" href="#">Rice & Dals</a></li>
  </ul>
</div>
<ul id="ab">
  <li><a href=""><Link to="/About"><b>About us</b></Link></a></li>
</ul>
</div>

    </>
  )
}

export default Page