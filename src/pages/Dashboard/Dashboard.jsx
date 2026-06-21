import "./Dashboard.css"
import Sidebar from "../../components/Sidebar/Sidebar"
import DashboardNavbar from "../../components/DashboardNavbar/DashboardNavbar"
const Dashboard=()=>{
    return (
    <div className="dashboard-container">
        <Sidebar />
      <div className="main-content">
        < DashboardNavbar />

        <div className="dashboard-content">
          Content
        </div>
      </div>
    </div>
  )
}
export default Dashboard