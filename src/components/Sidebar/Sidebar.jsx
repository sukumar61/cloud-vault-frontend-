import "./Sidebar.css"
const Sidebar=()=>{
    return(
        <div className="sidebar">
        <h2 className="logo">CloudVault</h2>

  <ul className="menu">
    <li className="active-menu">Dashboard</li>
    <li>My Files</li>
    <li>Recent Files</li>
    <li>Shared Files</li>
    <li>Favorites</li>
    <li>Upload Center</li>
    <li>Trash</li>
    <li>Settings</li>
  </ul>
      </div>

    )
}
export default Sidebar