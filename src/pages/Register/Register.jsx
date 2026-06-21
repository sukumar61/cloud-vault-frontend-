import { Container,Card,Col,Row,Button,Form} from "react-bootstrap"
import { useState,useEffect } from "react"
import {useNavigate} from "react-router-dom"
import { BsCloud } from 'react-icons/bs'
import { BsStars,BsPerson } from "react-icons/bs";
import { ImSphere } from "react-icons/im";
import { CgMail } from "react-icons/cg";
import { MdLockOutline } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import axios from "axios";
import axiosClient from "../../utilites/axiosClient.jsx"


import "./register.css"

const Register=()=>{
    const plans = [
  { name: 'Free', size: '1 GB' },
  { name: 'Basic', size: '10 GB' },
  { name: 'Pro', size: '100GB' },
]
    const[state,setState]=useState({
        userName:"",
        fullName:"",
        email:"",
        password:"",
        plan:"Free"
    })
    const changeState=(e)=>{
        setState({...state,[e.target.name]:e.target.value})
        const{userName,email,fullName,password,plan}=state
    }
    const submitingRegistration=async(event)=>{
        event.preventDefault()
        const{email,fullName,password}=state
        try{
            const details={
                email:email,
                name:fullName,
                password:password
            }
        const url="/register"
        const response=await axiosClient.post(url,details)
        console.log(response)

        }
        catch(err){
            console.log(err.response.data)
        }
    }
    const navigate=useNavigate()
     console.log(state.plan)

    return (
        <>
        <Container fluid className="register-wrapper">
            <Row className="w-100 justify-content-center">
                 <Col xs={11} sm={8} md={5}  >
                 <div className="shuffle-btns">
                        <button className="toggle-btn" onClick={()=>navigate("/login")}>Login</button>
                        <button className="toggle-btn selected-btn"> Register</button>
                 </div>
                    <Card className="register-card">
                        <Card.Body>
                            <div className="logo-row">
                                <div className="cloud-icon">
                                    < BsCloud />
                                </div>
                                <span className="logo-text">CloudVault</span>
                            </div>
                            <div className="heading-div">
                                <h1 className="main-heading">Create Your Account</h1>
                                <div className="star-icon">
                                    < BsStars />
                                </div>
                            </div>
                            <p className="text-muted login-subtitle mt-2 ">Sign in to access your files and folders.</p>
                            <Form onSubmit={submitingRegistration}>
                                <Row>
                                    <Col xs={12} md={6}>
                                        <Form.Group>
                                            <Form.Label >Full Name</Form.Label>
                                            <div className="input-icon-wrap">
                                                < BsPerson className="input-icon"/>
                                                <Form.Control
                                                type="name"
                                                name="fullName"
                                                value={state.fullName}
                                                placeholder="Sukumar"
                                                className="input-with-icon"
                                                onChange={changeState}
                                            />
                                            </div>
                                        </Form.Group>
                                    </Col>
                                    <Col xs={12} md={6}>
                                        <Form.Group>
                                            <Form.Label>User Name</Form.Label>
                                            <div className="input-icon-wrap">
                                                <ImSphere  className="input-icon"/>
                                                <Form.Control 
                                                    type="name"
                                                    name="userName"
                                                    value={state.name}
                                                    placeholder="sukumar_k"
                                                    className="input-with-icon"
                                                    onChange={changeState}
                                                />
                                            </div>
                                        </Form.Group>
                                    </Col>
                                    <Form.Group>
                                        <Form.Label>Email Address</Form.Label>
                                        <div className="input-icon-wrap">
                                            < CgMail className="input-icon"/>
                                            <Form.Control 
                                                type="email"
                                                name="email"
                                                value={state.email}
                                                placeholder="you@example.com"
                                                className="input-with-icon"
                                                 onChange={changeState}
                                            />
                                        </div>
                                    </Form.Group>
                                     <Form.Group>
                                        <Form.Label>Password</Form.Label>
                                        <div className="input-icon-wrap">
                                            < MdLockOutline  className="input-icon"/>
                                            <Form.Control 
                                                type="password"
                                                name="password"
                                                value={state.password}
                                                placeholder="Create a Strong Password"
                                                className="input-with-icon"
                                                 onChange={changeState}
                                            />
                                        </div>
                                    </Form.Group>
                             
                                        <Form.Group>
                                            <Form.Label>
                                                Choose Your Plan
                                            </Form.Label>
                                            <div className="plans">
                                                {
                                                    plans.map(val =>{
                                                        return(
                                                           <div className={`plan-box ${state.plan===val.name?"selectedPlan":"normalPlan"}`} onClick={()=>setState({...state,plan:val.name})}>
                                                                <p className="plan-name">{val.name}</p>
                                                                <p>{val.size}</p>
                                                            </div>
                                                        )
                                                    })
                                                }

                                            </div>
                                        </Form.Group>
                                    <Button className="login-btn" type="submit">Create Account <FaArrowRight /> </Button>
                                </Row>
                            </Form>
                        </Card.Body>

                    </Card>
                 </Col>

            </Row>
        </Container>
        
        </>
    )
}
export default Register