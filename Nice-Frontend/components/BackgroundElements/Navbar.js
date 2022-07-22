import React from 'react';
import logo from "../images/SVG/logo.svg";
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Navbar() {
    const router = useRouter();
    return (
        <div style={{position: "absolute", top: 0, left: "80vw", zIndex: 100}}>
            <nav className="navbar navbar-expand-sm bg-transparent p-3">
                <ul className="navbar-nav pe-3 poppins">
                    <li className="nav-item mx-2" style={{width: 20, cursor:"pointer"}} onClick={()=>{router.push("/gallery")}}>
                        <Image src={logo} className="m-0 p-0" priority={true}/>
                    </li>
                    <li className="nav-item">
                        <button className='btn btn-light mx-2 py-1 px-3' onClick={()=>{router.push("/login")}}>Log In</button>
                    </li>
                    <li className="nav-item">
                        <button className='btn btn-outline-light py-1 px-3' onClick={()=>{router.push("/register")}}>Sign Up</button>
                    </li>
                </ul>
            </nav>
        </div>
  )
}
