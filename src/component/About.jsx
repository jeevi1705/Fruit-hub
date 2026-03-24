
import { Link } from "react-router-dom"
import Header from "./Header"
import Page from "./Page"
import Footer from "./Footer"
const About = () => {
  return (
    <>
    <Header/>
    <Page/>
    <hr></hr>
    <div id="about-us">
    <div id="abo">
        <h1>FRESH2DAY</h1>
        <p id="che"><b>CHENNAI'S BEST FOOD AND GROCERY STORE</b> </p>
    </div>
    <div id="abimg">
    <img src="aboutus.jpeg"height="100%"width="100%"></img>
    </div>
    <div id="co">
    <div id="2day">
        <h5><b>How a Family Vision Birthed The Rice of Fresh2day</b></h5>
    </div>
    <div id="abcon">
    <p>In 2021, as the Covid pandemic began to retreat,karthik Annamalai returned to Chennai, inspired by his studies in Finance and Entrepreneurship in the US and Uk. A pivotal conversation eith his father,Annamalai T-a respected figure in Tamil Nadu's food and grocery retail sector-sparked a shared vision for a modern supermarket chain focused on fresh produce and exceptional customer experience.</p>
    <p><b>Annamalai T,COO and Director of kovai pazhamudir Nilayam(KPN),</b>had been integral to its growth from a single pushcart to over 80 stores across Tamil Nadu.Meanwhile,Karthik's interest in retail deepened during his time abroad,where he become captivated by the vibrant store environments. Upon his return,he identified a gap in the local market,realizing that chennai's grocery stores lacked the quality and service found in international supermarkets.</p>
    <p>This synergy led to a joint decision to launch a new retail venture, emphasizing fresh fruits, vegetables, and essential food products. Karthik's brother, Thiagaraja Annamalai, had already begun his own journey in the sector, establishing a B2B business supplying produce to local stores, inspired by innovative companies like Ninjacart and WayCool.</p>
    <p>With a rich family legacy in business and a commitment to quality and innovation, the Annamalai family is poised to transform Chennai's grocery landscape, creating a groundbreaking retail experience rooted in their passion for fresh produce.</p>
    <p><b>Within a year, Fresh2day expanded to three locations,</b> and the venture gained further momentum with the addition of Karthik's brother, Thiagaraja. Fast forward three years, and Fresh2day now operates 24 stores across Chennai, encompassing around 50,000 sq. ft. of retail space</p>
    <p><b>Fresh2day</b>aspires to set the standard as a leading omnichannel food retailer in India, delivering the freshest produce tailored to evolving consumer needs. "We advocate for healthy lifestyles and authentic local flavors while empowering our dedicated employees with cutting-edge technology to enhance their skills," he adds.</p>
    
    </div>
    </div>
    </div>
    <div id="fo">
    <Footer/>
    </div>
    </>
  )
}

export default About
