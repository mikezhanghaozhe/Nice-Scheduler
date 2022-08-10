import React, {useState, useEffect} from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import ReactTooltip from 'react-tooltip';
import Link from 'next/link';

export default function GalleryBall(props) {
    const router = useRouter();
    const [reflect, setReflect] = useState("");
    const [isMounted,setIsMounted] = useState(false); 
    const links={"architecture": "https://arch.rice.edu/", "business": "https://business.rice.edu/", "engineering": "https://engineering.rice.edu/",
        "humanities": "https://humanities.rice.edu/", "music": "https://music.rice.edu/", "natural sciences": "https://naturalsciences.rice.edu/",
        "social sciences": "https://socialsciences.rice.edu/"}

    useEffect(() => {
        setIsMounted(true);
    },[]);

    return (
        <div style={{position: "absolute", top: props.top, left: props.left, width:"100%", zIndex: props.zIndex}}>
            <Link href={links[props.department]} passHref>
                <div className = {"ball-search"}  style={{width: props.width}}
                    onMouseOver={()=>{setReflect("rotate-left-right-reflect");}}
                    onMouseLeave={()=>{setReflect("")}}
                    // onClick={()=>{router.push("/gallery/" + props.department)}}
                    data-tip = {"School of " + props.department}
                    data-for = {"my-tip"}
                    data-delay-show={100}
                    data-background-color = "rgba(0, 0, 0, 0.1)"
                    data-arrow-color = "transparent"
                    data-place= "left">
                    <Image src={props.ball} className="m-0 p-0 appear-down" priority={true}/>
                </div>
            </Link>
            {isMounted && <ReactTooltip id={"my-tip"}/>}
            
            <div className = {reflect} style={{position: "absolute", top:props.reflectTop, width: props.width}}>
                <Image src={props.ballReflect} className="m-0 p-0 appear-up" priority={true}/>
            </div>
        </div>
    )
}
