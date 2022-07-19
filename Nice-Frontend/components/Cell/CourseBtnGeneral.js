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

    const [schedule, setSchedule] = useState(false);

    useEffect(()=>{
        switch(btnType){
            case "major":
                setTxtColor("#F4AFFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                break;
            case "special":
                setTxtColor("#99DBFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("blue");
                setOpac(100);
                setDisable(false);
                break;
            case "selected":
                setTxtColor("black");
                setBtnColors(btnColorsSelected);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                break;
            case "non-selected":
                setTxtColor("black");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(10);
                setDisable(true);
                break;
            case "disabled":
                setTxtColor("black");
                setBtnColors(["#666666"]);
                setBorderColor("grey");
                setOpac(100);
                setDisable(true);
                break;

            case "schedule":
                setTxtColor("black");
                setBtnColors(btnColorsSelected);
                setBorderColor("none");
                setOpac(100);
                setDisable(false);
                setSchedule(true);
                break;

            default:
                setTxtColor("#F4AFFF");
                setBtnColors(btnColorsMajRequire);
                setBorderColor("purple");
                setOpac(100);
                setDisable(false);
                break;
        }
    })
    
    
    return (
        <button type="button" 
                className={"mb-2 btn rounded-corners glowing-border-" + borderColor + " px-3 fs-6"} 
                style={{backgroundColor:`${btnColors[color]}`, 
                color: `${txtColor}`, 
                opacity: `${opac}`, width: "7em"}} 
                disabled = {disable}>
            <div className={schedule? "text-bold": ""}> {name} </div>
            {time ? <div className="text-dark" style={{fontSize: "10pt"}}>{time} </div> : <></>}
        </button>
    )
}
