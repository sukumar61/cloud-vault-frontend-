import "./Dashboard.css"
import Sidebar from "../../components/Sidebar/Sidebar"
import DashboardNavbar from "../../components/DashboardNavbar/DashboardNavbar"
import CreateFolderModal from "../../components/CreateFolderModal/CreateFolderModal"
import { useState } from "react"
const Dashboard=()=>{
    const [showmodal,setShowmodal]=useState(false)
    return (
    <div className="dashboard-container">
        <Sidebar />
      <div className="main-content">
        < DashboardNavbar />

        <div className="dashboard-content">
  <h1>My Drive</h1>
  <p>Manage your folders and files</p>
  <button className="new-folder-btn" onClick={()=>setShowmodal(true)}>
    + New Folder
</button>
{
  showmodal&& <CreateFolderModal  onClose={() => setShowmodal(false)} />
}
</div>

      </div>
    </div>
  )
}
export default Dashboard