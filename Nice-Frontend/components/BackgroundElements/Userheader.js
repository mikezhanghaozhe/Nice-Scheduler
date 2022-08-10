import React,{useState, useEffect} from 'react';
import ReactTooltip from 'react-tooltip';

export default function Userheader(props) {
    const [isMounted,setIsMounted] = useState(false); 
    const [firstChar, setFirstChar] = useState("?");
    const tooltipId = String(Math.random())

    useEffect(()=>{
      if (props.userName){
        setIsMounted(true);
        setFirstChar(props.userName.charAt().toUpperCase())
      }
    }, [props.userName])

  return (
    <div data-tut="userHeader">
        <div className='user-header'
                onClick={()=>{window.location="/auth/userdashboard"}}
                data-effect = "solid"
                data-tip = {props.userName}
                data-for = {tooltipId}
                data-delay-show={50}
                data-background-color = "rgba(0, 0, 0, 0.5)"
                data-arrow-color = "transparent"
                data-offset=" {'left': 30}"
                data-place= "bottom">
                {firstChar}
            </div>
            {isMounted && <ReactTooltip id={tooltipId}/>}
    </div>
  )
}
