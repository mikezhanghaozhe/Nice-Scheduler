import React, {useState} from 'react';
import SelectionQueuecellDraggable from './SelectionQueuecellDraggable';
import CourseBtnGeneral from '../CourseBtnGeneral';
import CellTooltip from '../CellTooltip';

export default function SelectionCell(props){
    const [isSelect, setIsSelect] = useState(false);

    const setSelect = () => {
      props.requirement.isSelect = !isSelect;
      setIsSelect(isSelect=>!isSelect);
      props.updateParent();
    }

    return (
      isSelect
      ?
      <SelectionQueuecellDraggable  recall = {props.recall}
                                    cField = {props.cField}
                                    cNum = {props.cNum}
                                    colorIdx = {props.colorIdx}
                                    setSelect = {setSelect}
                          />
      :
      <CellTooltip  cField = {props.cField}
                    cNum = {props.cNum}
                    cellLook = {<div onClick = {setSelect} style={{width: "100%", pointerEvents: props.complete ? 'none' : 'auto'}}>
                                    <CourseBtnGeneral btnType={'major'} color={props.colorIdx} name={`${props.cField} ${props.cNum}`}/>
                                </div>}
          />
    );
}