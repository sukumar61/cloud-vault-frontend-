import Navbar from "../../components/Navbar/Navbar"
import Hero from "../../components/Hero/Hero"
import {useNavigate} from "react-router-dom"
import Cookies from "js-cookie"
const Home=()=>{
    const navigater=useNavigate()
        const functionCalled=()=>{
        navigater("/login")
    }
    return(
        <>
        <Navbar functionCalled={functionCalled}/>
        <Hero />
        </>

    )
}
export default Home