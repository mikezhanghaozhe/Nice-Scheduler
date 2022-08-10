import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Tooltip from "@material-ui/core/Tooltip";
import Image from 'next/image';
import { signIn } from 'next-auth/react';
import logo from "../images/SVG/logo.svg";
import mirrorLeft from "../images/SVG/mirrorLeft.svg";
import mirrorRight from "../images/SVG/mirrorRight.svg";

export default function LogInPage() {
    const [mirrorLeftImg, setLeft] = useState(<></>);
    const [mirrorRightImg, setRight] = useState(<></>);
    const [star, setStar] = useState(<></>);
    const router = useRouter();
    useEffect(()=>{
        setTimeout(()=>{
            setLeft(<div style={{position: "absolute", left: "7.2vw", top: "0.3vh", width: "11.7vw"}}>
            <Image src={mirrorLeft} className="m-0 p-0 appear" priority={true}/>
        </div>)
        }, 1500)

        setTimeout(()=>{
            setRight(<div style={{position: "absolute", left: "26.9vw", top: "1.3vh", width: "11.7vw"}}>
            <Image src={mirrorRight} className="m-0 p-0 appear" priority={true}/>
        </div>)
        }, 3000)

        setTimeout(()=>{
            setStar(
            <div style={{position: "absolute", left: 0, top: 0, width: "100%", height: "89%", overflow: "hidden"}}>
                <div className='star'></div>
                <div className='star'></div>
                <div className='star'></div>
                <div className='star'></div>
                <div className='star'></div>
                <div className='star'></div>
            </div>)
        }, 5000)
    }, [])
  return (
    <div style={{height: "100vh"}}>
        <div style={{position: "absolute", left: 0, top: "50vh", width:"100%"}}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 366.05" style={{position: "absolute", left: 0, top: 0}}>
                <defs></defs>
                <g id="a"/><g id="b"><g id="c"><g id="d"><g id="e">
                    <path className="svg-stroke path" d="M1920,364.55l-1221-.5s41.68-119,42-158c.32-38.55-11.58-55.63-35-80-14.73-15.33-23-10-35-23-10.08-10.92-8-17-8-17,0,0,7-6,12-19,2.09-5.44,4-35-14-47-21.98-14.66-42-7-55,1-18.05,11.11-25,30-25,30l42,84-29,22s-2-15.55-23.23-15.23c-15.77,.23-37.77,6.23-45.77,17.23-15.66,21.53,2,101,2,101,0,0-9,15-9,31s19,10.81,19,10.81v18.19s-25.39,6.53-27,21c-1,9,12.77,22,12.77,22h-153.19s11.43-8,7.43-15-32-21-32-21c0,0,17-16,17-29.28s-14-26.72-14-26.72c0,0,21-96,14-114-3.73-9.6-18.66-20.77-39-18s-39,29-39,29l-22-40,51-75s-14.77-34-30-44c-11.39-7.48-30.77-11-48-3s-24,32-22,46c1.44,10.1,10,22,10,22,0,0,0,10-5,19s-35,26-35,26c0,0-30,24-39,57-8.83,32.36-7,56,4,89s33,98,33,98H0"/>
                    </g></g></g></g>
            </svg>
            {mirrorLeftImg}
            {mirrorRightImg}
        </div>

        {star}
        
       
        <div className='p-5 d-flex flex-column align-items-end appear'>
            <div style={{width: "30vw", marginTop: "10vh", marginRight: "10vw", backgroundColor: "rgba(20, 20, 20, 0.9)", zIndex: 50}} className="p-5 rounded-corners text-white">
                <div className='d-flex justify-content-center align-items-center poppins' style={{width: "100%"}}>
                    <div style={{width: "2.5vw"}} className="px-2">
                        <Image src={logo} className="m-0 p-0" priority={true}/>
                    </div>
                    <h1 className='text-white mb-2 pt-3'>LOGIN</h1>
                </div>
                <p className='color-light-grey mb-4 text-center'>Please login / signup to continue. </p>
                {/* <form className='text-white poppins'>
                    <div>User Email</div>
                    <div className="input-group mb-3">
                        <input type="email" className="form-control" placeholder="Email" required/>
                    </div>

                    <div>Password</div>
                    <div className="input-group mb-3">
                        <input type="text" className="form-control" placeholder="Password" required/>
                    </div>

                    <div className='d-flex justify-content-end'>
                        <button type="submit" className='btn btn-light'> Log In </button>
                    </div>

                    <p className='mt-5' style={{fontSize: "10pt", cursor: "pointer"}} onClick={()=>{router.push("/register")}}> Don't have an account? Click here to register. </p>
                </form>
                <hr style={{borderTop: "1px solid white"}} /> */}
                
                <hr style={{borderTop: "1px solid white"}} />
                <div className='d-flex flex-column align-items-center justify-content-center'>
                    <p className='pt-3'> *We only support <font className="text-bold">"@rice.edu"</font> GMails. </p>
                    <Tooltip title="Login/SignUp with GMail account">
                        <div className='btn btn-outline-light me-2' style={{borderRadius: "100%", paddingLeft: "10px", paddingRight: "10px"}}>
                            <i className="bi bi-google" onClick={()=>signIn('google')} style={{cursor: "pointer"}}></i>
                        </div>
                    </Tooltip>
                    
                </div>
               
                
                

            </div>
        </div>
        
    </div>
  )
}
