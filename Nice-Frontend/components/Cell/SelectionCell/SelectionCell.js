import React, {useState, useEffect} from 'react';
import uuid from 'react-uuid';
import SelectionQueuecellDraggable from './SelectionQueuecellDraggable';
import CourseBtnGeneral from '../CourseBtnGeneral';
import CellTooltip from '../CellTooltip';

export default function SelectionCell(props){
    const [isSelect, setIsSelect] = useState(props.isDefaultSelect || props.requirement.isSelect);

    useEffect(()=>{
      setIsSelect(props.isDefaultSelect || props.requirement.isSelect);
      if(props.requirement.isSelect){
        props.updateParent(props.requirement.isSelect);
      }
    }, [props.requirement])

    const setSelect = () => {
      if(props.isDefaultSelect){
        return;
      }
      props.requirement.isSelect = !isSelect;
      props.requirement.groupNum = props.groupNum;
      setIsSelect(isSelect=>!isSelect);
      props.updateParent(props.requirement.isSelect);
      props.setUpdateDegreeInfo(uuid());
    }

    return (
      isSelect
      ?
      <div className='mb-2' style={{width: "fit-content"}}>
        <SelectionQueuecellDraggable  
                                    recall = {props.recall}
                                    cField = {props.cField}
                                    cNum = {props.cNum}
                                    colorIdx = {props.colorIdx}
                                    setSelect = {setSelect}
                                    requirement = {props.requirement}
                                    setUpdateDegreeInfo = {props.setUpdateDegreeInfo}

                                    cellIdToInqueue = {props.cellIdToInqueue}
                                    setRowIdToRemove = {props.setRowIdToRemove}
                          />
      </div>
      :
      <div className='mb-2' style={{width: "fit-content"}}>
        <CellTooltip  cField = {props.cField}
                            cNum = {props.cNum}
                            cellLook = {<div onClick = {setSelect} style={{width: "100%", pointerEvents: props.complete ? 'none' : 'auto'}}>
                                            <CourseBtnGeneral btnType={props.complete ? 'non-selected' :'major'} color={props.colorIdx} name={`${props.cField} ${props.cNum}`}/>
                                        </div>}
          />
      </div>
      
    );
}