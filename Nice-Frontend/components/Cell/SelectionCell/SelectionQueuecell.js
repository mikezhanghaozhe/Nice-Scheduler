import React, { useMemo} from 'react';
import CourseBtnGeneral from '../CourseBtnGeneral';
import CellTooltip from '../CellTooltip';

export default function SelectionQueuecell(props){
    const cellLook = useMemo(() => {
      return (
        <div onClick = {props.setSelect} style={{width: "fit-content"}}>
          <CourseBtnGeneral  btnType={'selected'} color={props.colorIdx} name={`${props.cField} ${props.cNum}`}/>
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