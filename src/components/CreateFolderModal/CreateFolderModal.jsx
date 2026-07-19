import "./CreateFolderModal.css"
import { useState } from "react"
const CreateFolderModal=({ onClose })=>{
    const[Foldername,setFoldername]=useState()
    return(
        <div className="modal-overlay">
      <div className="modal-container">
        <h2>Create New Folder</h2>
        <label>Folder Name</label>
         <input
    type="text"
    placeholder="Enter folder name"
    className="folder-input"
    onChange={(e)=>setFoldername(e.target.value)}
    value={Foldername}
  />
  <p>{Foldername}</p>
<div className="modal-actions">
    <button
        className="cancel-btn"
        onClick={onClose}
    >
        Cancel
    </button>

    <button
        className="create-btn"
    >
        Create
    </button>
</div>
      </div>
    </div>
    )
}
export default CreateFolderModal