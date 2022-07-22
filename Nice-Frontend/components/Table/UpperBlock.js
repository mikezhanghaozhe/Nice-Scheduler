import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import InfoBlock from './InfoBlock';
import DegreeSearchBar from './DegreeSearchBar';

export default function UpperBlock(props) {
    const [fold, setFold] = useState(false);
    const [scrollPos, setScrollPos] = useState(0);
    const [pos, setPos] = useState(0);
    const [opacity, setOpacity] = useState(100);
    const[visible, setVisible] = useState("visible");

    const [height, setHeight] = useState(0);
    const ref = useRef(null);

    const change = props.change;
    const setChange = props.setChange;

    const topPos = {
        top: pos,
        opacity: opacity,
    }
    const scrollThreshold = 0;
    const delta = 100;

    useEffect(()=>{
        window.addEventListener("scroll", onScroll);
        setHeight(ref.current.clientHeight);
    })

    useEffect(()=>{
        if (props.zoom){
            setVisible("hidden");
        } else{
            setVisible("visible");
        }

    }, [props.zoom])

    function onScroll(e){
        e.preventDefault();
        setScrollPos(window.pageYOffset);
        const scrollDelta = Math.abs(scrollPos - scrollThreshold)
        if (scrollDelta <= delta && fold === false){
            return;
        } else if (scrollDelta < delta && fold === true){
            setFold(false);
            setPos(0);
            setOpacity(100);
            setChange(false);
        } else if (scrollDelta > delta && fold === false){
            setFold(true);
            setPos(-height);
            setChange(true);
            setOpacity(0);
        } else if (scrollDelta > delta && fold === true){
            return;
        }
    }

    return (
        <>
 
            <div className="sticky-top">
                {
                    change || props.zoom ?
                    <div className='box-expand-horizontal appear-down sticky-top d-flex'>
                        <DegreeSearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass} isFold = {true}/>
                        <InfoBlock uppCredit={40} totalHours={120} progress={42} isFold = {true}/>
                    </div>
                    :
                    <></>
                }
            </div>
      
            <div ref={ref} style={{ visibility: visible}}>
                <div className={'d-flex upper-block' } style={topPos}>
                        <DegreeSearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass} isFold = {false}/>
                        <InfoBlock uppCredit={40} totalHours={120} progress={42} isFold = {false}/>
                </div>
            </div>
        </>
    )
}