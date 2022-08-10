import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import InfoBlock from './InfoBlock';
import DegreeSearchBar from './DegreeSearchBar';
import DegreeTablePurpleBall from '../../BackgroundElements/DegreeTablePurpleBall';

export default function UpperBlock(props) {

    const[visible, setVisible] = useState("visible");
    const [height, setHeight] = useState("fit-content");

    const change = props.change;

    const topPos = {
        top: 0,
        opacity: props.opacity,
        height: height,
    }

    useEffect(()=>{
        if (props.zoom){
            setVisible("hidden");
            setHeight(0)
        } else{
            setVisible("visible");
            setHeight("fit-content")
        }

    }, [props.zoom])

    return (
        <>
 
            <div style={{position: "sticky", top: 0, zIndex: 2000}}>
                {
                    change || props.zoom ?
                    <div>
                        <div className='box-expand-horizontal appear-down d-flex bg-black'>
                            <DegreeSearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass} isFold = {true}/>
                            <InfoBlock uppCredit={props.uppCredit} totalHours={props.totalHours} progress={props.progress} isFold = {true}/>
                        </div>
                        <div className='gradient-border-down' style={{height: "10px", width: "100%"}}></div>
                    </div>
                    
                    :
                    <></>
                }
            </div>
      
            <div style={{ visibility: visible}}>
                <div className={'d-flex upper-block' } style={topPos}>
                    <DegreeTablePurpleBall/>
                    <DegreeSearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass} isFold = {false}/>
                    <InfoBlock uppCredit={props.uppCredit} totalHours={props.totalHours} progress={props.progress} isFold = {false}/>
                </div>
            </div>
        </>
    )
}