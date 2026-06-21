import "./DashboardNavbar.css";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { MdAccountCircle } from "react-icons/md";
const DashboardNavbar=()=>{
    return(
        <div className="dashboard-navbar">
        <div className="search-container">
    <input
      type="search"
      placeholder="Search files, folders..."
    />
  </div>


      <div className="topbar-right" >
         <button className="icon-btn">
    <FaBell size={20} />
  </button>

  <button className="icon-btn">
    <IoSettingsSharp size={20} />
  </button>

  <button className="icon-btn">
    <MdAccountCircle size={20} />
  </button>
      </div>
    </div>

    )
    
}
export default DashboardNavbar