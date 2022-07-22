import React, {useState} from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import ReactTooltip from 'react-tooltip';

export default function GalleryBall(props) {
    const router = useRouter();
    const [reflect, setReflect] = useState("");

    return (
        <div style={{position: "absolute", top: props.top, left: props.left, width:"100vw", zIndex: props.zIndex}}>
            
            <div className = {"ball-search"}  style={{width: props.width}}
                onMouseOver={()=>{setReflect("rotate-left-right-reflect");}}
                onMouseLeave={()=>{setReflect("")}}
                onClick={()=>{router.push("/gallery/" + props.department)}}
                data-tip = {"School of " + props.department}
                data-delay-show={100}
                data-background-color = "rgba(0, 0, 0, 0.1)"
                data-arrow-color = "transparent"
                data-place= "left">
                <Image src={props.ball} className="m-0 p-0 appear-down" priority={true}/>
            </div>
            {/* <ReactTooltip /> */}
            <div className = {reflect} style={{position: "absolute", top:props.reflectTop, width: props.width}}>
                <Image src={props.ballReflect} className="m-0 p-0 appear-up" priority={true}/>
            </div>
        </div>
    )
}
