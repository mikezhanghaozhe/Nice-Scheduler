import React from 'react';
import { useDrop } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import Trash from '../../BackgroundElements/Trash';

export default function QueueTrashDroppable(props) {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: [CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE, CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE],
        drop: ({cellId}, monitor) => {
          if(cellId){
            // for chart cell that was originally dragged from degreepack, i.e. selectionCell
            // use cellId to restore the selectionCell to inQueue
            props.setCellIdToInqueue(cellId);
          }
          return {DROPTYPE: CONSTANTS.DROPTYPE_QUEUETRASHDROPPABLE}
        },
        collect: monitor => ({
          isOver: !!monitor.isOver(),
        }),
      }));

    return (
        <div ref = {drop} className='fixed-bottom' style={{width: "fit-content"}}>
          <div style={{width: "fit-content"}} data-tut="queueTrash">
            <div className='gradient-border-up' style={{ height: "10px", width: "17vw"}}></div>
            <div className='box-inner pb-3 pt-1 pe-3 bg-black d-flex justify-content-center'>
              <Trash isOver = {isOver}/>            
            </div>
          </div>
            
        </div>
    )
}
