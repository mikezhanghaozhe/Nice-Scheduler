import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import homeBalls2 from '../images/SVG/homeBalls2.png';
import presetBg from "../images/SVG/presetBg.png";
import { spacing } from '@mui/system';

export default function PresetPage() {
    const router = useRouter();
    const [txtAppear, setTxtAppear] = useState(<h3 style={{position: "relative", visibility: "hidden"}} > Plan your time at Rice.</h3>);
    const [bgTransparent, setBgTransparent] = useState("")
    const [bgBallImg, setBallImg] = useState(<Image src={homeBalls2} priority={true} style={{visibility: "hidden"}}/>)
    const [ballScale, setBallScale] = useState("")
    const [form, setForm] = useState(<></>)
    const [hoverExplore, setExplore] = useState("hidden");

    const formInput = 
    <form onSubmit = {onFormSubmit} className = "p-5 appear-up">
        <div className="d-flex mb-3">
            <div className="my-3"> My Planned Major(s) </div>
            <div className="input-group mb-3">
                <input type="text" className="form-control m-3 mb-0 rounded"/>
            </div>
            <button type="button" className="rounded-corners bg-mid-purple text-white px-3 mt-3 mb-4">Add</button>
        </div>
        <div className="d-flex mb-3">
            <div className="my-3"> My Planned Minor(s) </div>
            <div className="input-group mb-3">
                <input type="text" className="form-control m-3 mb-0 rounded bg-light"/>
            </div>
            <button type="button" className="rounded-corners bg-mid-purple text-white px-3 mt-3 mb-4">Add</button>
        </div>
        <div className="d-flex mb-3">
            <div className="my-3">I plan to graduate in </div>
            <input type="number" className="m-3 rounded text-center"/>
            <div className="my-3">years. </div>
        </div>
        <div className='d-flex justify-content-end'>
            <button type = "submit" className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Start My Planning</button>
        </div>
    </form>
    
    function onFormSubmit(e){
        e.preventDefault();
        router.push('/degreetable')
    }

    function onExplore(e){
        e.preventDefault();
        router.push("/gallery")
    }

    useEffect(()=>{
        const txt = <h3 className="appear-down" style={{position: "relative"}}>Plan your time at Rice.</h3>
        const ballImg = <Image src={homeBalls2} priority={true} className={"appear-down"}/>
        setTimeout(()=>{
            setBgTransparent("bg-transparent")
        }, 1400)
        setTimeout(()=>{
            setBallImg(ballImg)
        }, 400)
        setTimeout(()=>{
            setTxtAppear(txt)
        }, 900)
        setTimeout(()=>{
            setForm(formInput)
        }, 1500)

    }, [])

    return (
        <div className="text-white box-expand-vertical bg-black p-0" style={{width: "100vw"}}>
            <div style={{position: "absolute", left: "0px", top: "0px", width: "100%"}}>
                <Image src={presetBg} priority={true}/>
            </div>
            <div style={{position: "absolute", left: "0px", top: "0px"}}>
                <div className={'box-black move-right ' + bgTransparent}></div>
            </div>
            <div className="row position-relative box-expand-horizontal">
                <div className="text-center box-expand-vertical col-12 col-sm-7 d-flex flex-column justify-content-center align-items-center p-5 mt-4">
                    {txtAppear}
                    <div className={'px-5 pt-3 overflow-show ' + ballScale} 
                        onMouseEnter={()=>{setBallScale("scale-up"); setExplore("visible")}} 
                        onMouseLeave={()=>{setBallScale("scale-origin"); setExplore("hidden")}}
                        onClick={(e)=>{onExplore(e)}}
                        style={{cursor: "pointer"}}>
                        {bgBallImg}
                    </div>
                    <div className='move-text-spotlight' style={{visibility: hoverExplore}}> <font style={{letterSpacing: "-4px", fontWeight: "bold", paddingRight: "5px"}}> {"<<"}</font> Go Explore </div>
                </div>
                <div className="col-12 col-sm-5 d-flex align-items-end pb-3">
                    {form}
                </div>
            </div>

            
        </div>
    );
}