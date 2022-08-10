import React, { useState, useRef, useMemo } from 'react';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import { styled } from '@mui/material/styles';
import CellTooltipTitle from './CellTooltipTitle';
import { useAppContext } from '../../context/AppContext';

export default function CellTooltip(props){
  const evalRef = useRef(null);
  const [instructorYS, memoInstructorYS] = useState({})
  
  const HtmlTooltip = styled(({ className, ...props }) => (
    <Tooltip leaveDelay = {1000} onClose={()=>memoInstructorYS(evalRef.current.getInstructorYS())} {...props} classes={{ popper: className }} />
  ))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "rgba(145, 145, 145, 0.7)",
      color: "#000000",
      maxWidth: 800,
      fontFamily: 'Open Sans',
      fontSize: theme.typography.pxToRem(12),
      borderRadius: '10px',
      padding: 0,
      overflow: "hidden",
      backdropFilter: "blur(9px)"
    }
  }));
  const context = useAppContext();

  const evalheader = (() => {
    return context.evalheader_data.filter(({cField, cNum})=>cField===props.cField && cNum === props.cNum);
  })();

  const catalogInfo = useMemo(()=>{
    return context.catalog_data.filter(({Field, Num}) => props.cField === Field && props.cNum === Num)[0];
  })

  const ysToInstrDic = useMemo(()=>{
    let ysToInstrDic = {};

    for (let {year, semester, instructor} of evalheader) {
        if(! (`${year} ${semester}` in ysToInstrDic)){
            ysToInstrDic[`${year} ${semester}`] = new Set();
        }

        ysToInstrDic[`${year} ${semester}`].add(instructor);
    }

    return ysToInstrDic;
},[])

const instrToYsDic = useMemo(()=>{
  let instrToYsDic = {};

  for (let {year, semester, instructor} of evalheader) {
      if(! (instructor in instrToYsDic)){
          instrToYsDic[instructor] = new Set();
      }

      instrToYsDic[instructor].add(`${year} ${semester}`);
  }

  return instrToYsDic;
},[])

  return (
    <HtmlTooltip 
      title={
        <div>
            <CellTooltipTitle ref={evalRef} 
                              instructorYS={instructorYS} 
                              catalogInfo={catalogInfo} 
                              ysToInstrDic={ysToInstrDic}
                              instrToYsDic = {instrToYsDic}
                              cField = {props.cField}
                              cNum = {props.cNum}
                              chartCell = {props.chartCell}
                              warning = {props.warning}
                              warningMsg = {props.warningMsg}
                              />
        </div>
      }
      placement="right">

        {props.cellLook}

    </HtmlTooltip>
  )

}