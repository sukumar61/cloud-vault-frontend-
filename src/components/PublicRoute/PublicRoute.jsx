import Cookies from "js-cookie"
import { Navigate } from "react-router-dom"

const PublicRoute=(props)=>{
    const jwt_token=Cookies.get("jwt_token")
    if(jwt_token!==undefined){
        return < Navigate to="/" />
    }
    return props.children

}
export default PublicRoute