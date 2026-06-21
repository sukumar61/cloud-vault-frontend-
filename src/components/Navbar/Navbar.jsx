import { useState } from 'react'
import { BsCloud } from 'react-icons/bs'
import Buttons from '../Buttons/Buttons'
import "./Navbar.css"

const Navbar=(props)=>{
    const{functionCalled}=props
    const [activeLink,setActiveLink]=useState("Home")
    const options=["Home","About","Pricing"]
    const optionsComponent=(val)=>{
        const isActive=activeLink===val?"active-link":""
        return(
        <li className={`options-list ${isActive}`} onClick={()=>setActiveLink(val)} key={val} >{val}</li>
        )
    }

    return(

        <nav className='navbar'>
            <div className='cloud-vault-icon'>
                <div className="cloud-icon-home">
              < BsCloud />
                </div>
                <h1 className='application-name'>CloudVault</h1>
            </div>
            <div className="nav-right-section">
                    <ul className='nav-links'>
                {
                    options.map(val=>optionsComponent(val))
                }
            </ul>
            <Buttons text={"Start free trail"} functionCalled={functionCalled}/>
            </div>
        </nav>
    )
}
export default Navbar