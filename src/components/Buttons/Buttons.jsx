import "./Buttons.css"
import { FiArrowUpRight } from "react-icons/fi"
const Buttons=(props)=>{
    const{text,showArrow,functionCalled}=props
    return(
        <button className="button-properties" onClick={functionCalled}>{text}
         {showArrow && (
            <span className="arrow-icon">
               <FiArrowUpRight />
            </span>
         )}
        </button>
    )
}
export default Buttons