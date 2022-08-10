import React, {useMemo} from 'react';
import CellTooltip from '../CellTooltip';
import ChartCellWarning from './ChartCellWarning';

export default function ChartCell(props){
    const cellLook = useMemo(() => {
      return (
        <div style={{width: "fit-content"}} className="bg-transparent">
          <ChartCellWarning color={props.colorIdx} name={`${props.cField} ${props.cNum}`} warning = {"override"}/>
        </div>
      )
    }, []);

    return (
        props.isDragging
        ?
          <>
            {cellLook}
          </>
        :
          <CellTooltip  cField = {props.cField}
                        cNum = {props.cNum}
                        cellLook = {cellLook}
                        chartCell = {true}
                        warning = {props.chartErr.filter(({course}) => course === `${props.cField} ${props.cNum}`).length === 0 ? 'None' : "override"}
                        warningMsg = {props.chartErr.filter(({course}) => course === `${props.cField} ${props.cNum}`).map(({message}) => message)}
                        />
      );
}