import Buttons from "../Buttons/Buttons"
import "./Hero.css"
const Hero=()=>{
    return(
        <div className="Home-hero-content">
        <p> 5.0 ⭐ on Chrome and Safari Extensions</p>
        <h1 className="hero-heading">Seamless File Sharing & 
            <br/>
            Collaboration for Designers.</h1>
        <p>Transform how you manage digital products with your team! </p>
        <Buttons text={"Start Free Trial"} showArrow/>
        </div>
    )
}
export default Hero