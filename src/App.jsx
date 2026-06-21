
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./pages/Login/Login"
import Register from "./pages/Register/Register"
import Dashboard from "./pages/Dashboard/Dashboard"
import Home from "./pages/Home/Home"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"
import PublicRoute from "./components/PublicRoute/PublicRoute"
function App(){
  return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={ <PublicRoute><Home /></PublicRoute>} />
        <Route path="/dashboard" element={ <Dashboard />} />
        <Route path="/login" element={<PublicRoute> <Login/> </PublicRoute>} />
        <Route path="/register" element={<PublicRoute> <Register/></PublicRoute>} />
         <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  
  </BrowserRouter>
  )
}
export default App