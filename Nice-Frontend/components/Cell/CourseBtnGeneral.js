import React from 'react';
import {useState, useEffect} from "react";

export default function CourseBtnGeneral({btnType, color=0, name, time = null}) {
    const btnColorsMajRequire = ["#3D17C0", "#600FB9", "#8F00B8", "#B100B7", "#AF00A2", "#B70087", "#C62073"];
    const btnColorsSelected = ["#2680EB", "#8758F8", "#B040F6", "#CD32F2", "#EB26EC", "#EC21C6", "#F1339C"];
    
    const [txtColor, setTxtColor] = useState("#F4AFFF");
    const [btnColors, setBtnColors] = useState(btnColorsMajRequire);
    const [borderColor, setBorderColor] = useState("purple");
    const [opac, setOpac] = useState(100);
    const [disable, setDisable] = useState(false);
    const [fontSize, setFontSize] = useState("10pt");
    const [btnSize, setBtnSize] = useState("6.4em");

    const [schedule, setSchedule] = useState(false);
   

    useEffect(()=>{
        switch(btnType){
            case "major":
                setTxtColor("#F4AFFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                setSchedule(false);
                break;
            case "special":
                setTxtColor("#99DBFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("blue");
                setOpac(100);
                setDisable(false);
                setSchedule(false);
                break;
            case "selected":
                setTxtColor("black");
                setBtnColors(btnColorsSelected);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                setSchedule(false);
                break;
            case "non-selected":
                setTxtColor("black");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(10);
                setDisable(true);
                setSchedule(false);
                break;
            case "disabled":
                setTxtColor("black");
                setBtnColors(["#666666"]);
                setBorderColor("grey");
                setOpac(100);
                setDisable(true);
                setSchedule(false);
                break;

            case "schedule":
                setTxtColor("black");
                setBtnColors(btnColorsSelected);
                setBorderColor("none");
                setOpac(100);
                setDisable(false);
                setSchedule(true);
                break;

            case "chart":
                setTxtColor("#F4AFFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                setSchedule(false);
                break;

            default:
                setTxtColor("#F4AFFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                setSchedule(false);
                break;
        }
    })
    
    
    return (
        <button type="button" 
                className={"btn rounded-corners glowing-border-" + borderColor + " px-2 fs-6"} 
                style={{backgroundColor:`${btnColors[color]}`, 
                color: `${txtColor}`, 
                opacity: `${opac}`, 
                width: `${btnSize}`,
            }} 
                disabled = {disable}>
            <div className={schedule? "text-bold": ""} style={{fontSize: `${fontSize}`}}> {name} </div>
            {time ? <div className="text-dark" style={{fontSize: "9pt"}}>{time} </div> : <></>}
        </button>
    )
}
