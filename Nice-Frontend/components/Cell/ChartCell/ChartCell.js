import React, { useMemo} from 'react';
import CourseBtnGeneral from '../CourseBtnGeneral';
import CellTooltip from '../CellTooltip';

export default function ChartCell(props){
    const cellLook = useMemo(() => {
      return (
        <div style={{width: "100%"}}>
          <CourseBtnGeneral btnType={'major'} color={props.primaryColorIdx} name={`${props.cField} ${props.cNum}`}/>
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
                        />
      );
}