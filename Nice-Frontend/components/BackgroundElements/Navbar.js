import React, {useEffect, useState} from 'react';
import { useSession, getSession, signOut, signIn } from "next-auth/react"
import Image from 'next/image';
import { useRouter } from 'next/router';
import logo from "../images/SVG/logo.svg";
import Userheader from './Userheader';

export default function Navbar(props) {
    const router = useRouter();
    const { data: session, status } = useSession()
    const [userName, setUserName] = useState();
    const [pos, setPos] = useState("83%")
    const showHeader = (router.pathname === '/auth/coolstart' && status === "authenticated") ? false : true;

    useEffect(()=>{      
        if(status === "authenticated"){
            getSession()
            .then(({user})=>{
                setUserName(user.name);
            })

            setPos("73%")
        } else{
            setPos("83%")
        }
    },[status])

    return (
        showHeader && <div style={{position: "absolute", top: 0, left: `${pos}`, zIndex: 100}}>
            <nav className="navbar navbar-expand-sm bg-transparent p-3">
                <ul className="navbar-nav poppins">
                    <li className="nav-item mx-2" style={{width: 20, cursor:"pointer"}} onClick={()=>{window.location="/"}}>
                        <Image src={logo} className="m-0 p-0" priority={true}/>
                    </li>
                    {
                        status === "authenticated"
                        ?
                        <>
                            <li className="nav-item">
                                <button className='btn btn-outline-light mx-2 py-1 px-3' 
                                onClick={()=>{router.push("/degreetable");}}>Degree Planning</button>
                            </li>
                            <li className="nav-item">
                                <button className='btn btn-light mx-2 py-1 px-3' onClick={signOut}>Sign out</button>
                            </li>
                            <li className="nav-item ps-1">
                                <Userheader userName={userName} router={router}/>
                                {/* <button className='btn btn-outline-light py-1 px-3' onClick={()=>{router.push("/User Dashboard")}}>{userName}</button> */}
                            </li>
                        </>
                        :
                        <>
                            <li className="nav-item ps-1">
                                <button className='btn btn-outline-light py-1 px-3' onClick={signIn}>Login / Sign Up</button>
                            </li>
                        </>
                    }
                </ul>
            </nav>
        </div>
  )
}
