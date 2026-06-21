import { Container, Card,  Row, Col,Form, Button} from "react-bootstrap"
import { useState } from "react"
import {useNavigate} from "react-router-dom"
import axiosClient from "../../utilites/axiosClient.jsx"
import Cookies from "js-cookie"
import "./login.css"

const Login=()=>{
    
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()
    console.log(email,password)
    
    const createJwtCookie=(jwt_token)=>{

        Cookies.set("jwt_token",jwt_token,{expires:10})
        navigate("/dashboard")
    }

    const submitingDetails=async(event)=>{
        event.preventDefault()
        const url="/login-user"
        const body={
            email:email,
            password:password
        }
        try{
        const response=await axiosClient.post(url,body)
        if(response.status===200){
            createJwtCookie(response.data.token)
        }
        }
        catch(err){
            console.log(err.response.data)
        }
       
    }

    return <>
        <Container fluid className="login-wrapper">
            <Row className="w-100 justify-content-center">
                <Col xs={11} sm={8} md={5} >
                    <div className="shuffle-btns">
                        <button className="toggle-btn selected-btn">Login</button>
                        <button className="toggle-btn" onClick={()=>navigate("/register")}> Register</button>
                 </div>

                     <Card className="login-card">
                         <Card.Body>
                            <h2 className="fw-bold mb-1 login-title">☁ CloudVault</h2>
                            <p className="text-muted mb-4 login-subtitle text-center">Sign in to access your files and folders.</p>
                            <Form onSubmit={submitingDetails}>
                                <Form.Group className="mb-3 text-start w-100">
                                    <Form.Label>Email Address</Form.Label>
                                     <Form.Control
                                        type="email"
                                        placeholder="You@gmail.com"
                                        value={email}
                                        onChange={(e)=>setEmail(e.target.value)}
                                     />
                                </Form.Group>
                                <Form.Group className="mb-3 w-100 text-start">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter Your Password"
                                        value={password}
                                        onChange={(e)=>{setPassword(e.target.value)}}
                                    />
                                </Form.Group>
                                <Button className="w-100 py-2 mt-2 login-btn " type="submit" >Login</Button>
                            </Form>
                            <div className="moreOptions"> 
                            </div>
                            <p className="text-center mt-3 text-muted" style={{ fontSize: '14px' }}>
                                No account?{' '}
                                <span style={{ color: '#6c63ff', cursor: 'pointer', fontWeight: '600' }}>
                                    Register here
                                </span>
                            </p>
                        </Card.Body>
                     </Card>
                </Col>
            </Row>
    </Container>
    </>
}
export default Login