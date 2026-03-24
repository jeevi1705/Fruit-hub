import { Link } from "react-router-dom"

const Header = () => {

  return (
    <div id="he">
    <div id="marqu">
    <marquee>
        <b>Right from Fresh Fruits & Vegetables,Rice & Dals, Spices & Seasonings to Packaged products,Beverages - We have it all !</b>
  </marquee>
    </div>
    <div id="headss">
      <img src="logo2.jpeg"height="200px"/>
      <a href=""><i class="fa-solid fa-location-dot"></i>choose your location</a>
      <div id="se">
        <i class="fa-solid fa-magnifying-glass"></i><input type="text"placeholder="What are you looking for today?"></input>
        <button id="ser"><b>search</b></button>
      </div>
      <div id="l">
   <a href=""> <i class="fa-solid fa-circle-user"></i><Link to="/Login"><b>Logout</b> </Link></a>

        <a id="shop" href=""><i class="fa-solid fa-bag-shopping"></i></a>
      </div>
      </div>
      
    
    </div>
  )
}

export default Header