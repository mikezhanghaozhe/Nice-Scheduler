import React, {useEffect, useState} from 'react';
import { useDrag } from 'react-dnd';
import uuid from 'react-uuid';
import * as CONSTANTS from '../../Constants';
import SelectionQueuecell from './SelectionQueuecell';

export default function SelectionQueuecellDraggable(props){
    const [isInQueue, setInQueue] = useState(true && (props.requirement.isInQueue == undefined || props.requirement.isInQueue));
    const [cellId, setCellId] = useState(props.requirement.cellId ? props.requirement.cellId : uuid());
    const [rowId, setRowId] = useState(props.requirement.rowId);

    // this is need because the props.requirement is loaded for the second time (useEffect retrieve local storage)
    useEffect(()=>{
      if(props.requirement.cellId != undefined){
        setCellId(props.requirement.cellId ? props.requirement.cellId : uuid());
      }
    },[props.requirement.cellId])

    // this is need because the props.requirement is loaded for the second time (useEffect retrieve local storage)
    useEffect(()=>{
      if(props.requirement.isInQueue != undefined){
        setInQueue(true && (props.requirement.isInQueue == undefined || props.requirement.isInQueue));
      }
    },[props.requirement.isInQueue])

    useEffect(()=>{
      // When the cell is dropped (props.cellIdToInqueue changes), use cellIdToInqueue to confirm this is the cell to restore inQueue
      if(props.cellIdToInqueue && props.cellIdToInqueue === cellId){
        // write into json
        props.requirement.isInQueue = true;

        // tell parent to update json local storage
        props.setUpdateDegreeInfo(uuid());

        // update state
        setInQueue(true);
      }
    },[props.cellIdToInqueue])

    useEffect(()=>{
      if(props.recall){
        // write into json
        props.requirement.isInQueue = true;

        // tell parent to update json local storage
        props.setUpdateDegreeInfo(uuid());

        // update state
        setInQueue(true);

        console.log(props.cField, props.cNum, rowId);
        // delete the row
        props.setRowIdToRemove(rowIdArray => [...rowIdArray, rowId]);
      }
    },[props.recall])

    const [{isDragging}, drag] = useDrag(() => ({
        type: CONSTANTS.DRAGTYPE_SELECTIONCELLDRAGGABLE,
        item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, cellId: cellId, setInQueue: setInQueue},
        end: (item, monitor) => {
          // dropped into chartTable
          if(monitor.didDrop() && monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE){
              const rowId = monitor.getDropResult().rowId;
              
              // write into json
              props.requirement.rowId = rowId;
              props.requirement.cellId = cellId;
              props.requirement.isInQueue = false;

              // tell parent to update json local storage
              props.setUpdateDegreeInfo(uuid());

              // set state of rowId (linking chartRow with selectionCell)
              setRowId(rowId);

              // update state
              setInQueue(false);
          }
        },
        collect: monitor => ({
          isDragging: !!monitor.isDragging(),
        }),
      }),[props.requirement]);

    return (
        isInQueue
        ?
          <div ref={drag}>
              <SelectionQueuecell   isDragging = {isDragging}
                                    cField = {props.cField} 
                                    cNum = {props.cNum} 
                                    colorIdx = {props.colorIdx}
                                    setSelect = {props.setSelect}
                                    />
          </div>
        :
          <></>
    )
}