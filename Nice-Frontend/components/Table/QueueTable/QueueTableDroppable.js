import React, { useEffect, useState } from 'react';
import uuid from 'react-uuid';
import { useDrop } from 'react-dnd';
import { Scrollbars } from 'react-custom-scrollbars';
import QueueCellDraggable from '../../Cell/QueueCell/QueueCellDraggable';
import QueueTrashDroppable from './QueueTrashDroppable';
import DegreePack from './DegreePack';
import * as CONSTANTS from '../../Constants';

export default function QueueTableDroppable(props) {
  const [height, setHeight] = useState("55vh")
  const [topPos, setTopPos] = useState("40%")

  const change = props.change;
  const zoom = props.zoom;
  useEffect(()=>{
    if (change || zoom){
      setHeight("80vh")
      setTopPos("15%")
    } else{
      setHeight("55vh")
      setTopPos("40%")
    }
  }, [change, zoom])

  const [queueCells, setQueCells] = useState(props.queueCells.map(({cField, cNum, colorIdx}, _) => 
                                                                                          ({
                                                                                              cellId: uuid(),
                                                                                              cField: cField,
                                                                                              cNum: cNum,
                                                                                              colorIdx: colorIdx
                                                                                          })
                                            ));
  const constructQueueCell = ({cField, cNum, colorIdx}) => {
    setQueCells(queueCells => [...queueCells,
                    {
                        cellId: uuid(),
                        cField: cField,
                        cNum: cNum,
                        colorIdx: colorIdx
                    }
                ]);
  }
  const destructQueueCell = (cellId) => {
      setQueCells(queueCells=>queueCells.filter((queueCell) => queueCell.cellId !== cellId));
  }

  useEffect(()=>{
    if(props.searchClass){
      constructQueueCell({cField: props.searchClass.split(' ')[0], cNum: props.searchClass.split(' ')[1], colorIdx: 6});
    }
  },[props.searchClass])


  const [degreePacks, setDegPacks] = useState(props.degreePacks.map(({degreeName, colorIdx}, _) =>
    ({
        packetId: uuid(),
        degreeName: degreeName,
        colorIdx: (colorIdx % 6) + 1
    })
  ));
  const constructDegreePackage = (degreeName) => {
    setDegPacks(degreePacks =>  [...degreePacks,
                                    {
                                      packetId: uuid(),
                                      degreeName: degreeName,
                                      colorIdx: (((degreePacks.length === 0 ? 0 : degreePacks[degreePacks.length-1].colorIdx + 1) + 1) % 6) + 1
                                    }
                                ]);
  }
  const destructDegreePackage = (packageId) => {
    setDegPacks(degreePacks=>degreePacks.filter((degreePack) => degreePack.packetId !== packageId))
  }

  useEffect(()=>{
    if(props.searchDeg){
      constructDegreePackage(props.searchDeg);
    }
  },[props.searchDeg])

  const [{ isOver }, drop] = useDrop(() => ({
    accept: CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE,
    drop: ({ cField, cNum, colorIdx, setInQueue }, monitor) => {
        if(! setInQueue){
          // this course was never inside QueueTable in the first place
          constructQueueCell({cField: cField, cNum: cNum, colorIdx: colorIdx})
        }

        return {DROPTYPE: CONSTANTS.DROPTYPE_QUEUETABLEDROPPABLE}
    },
    collect: monitor => ({
      isOver: !!monitor.isOver(),
    }),
  }));
    
  return (
    <div ref = {drop} className='box-right-border pb-3 ps-4 my-3' style={{position: "fixed", top: topPos, left: 0, height: height}}>
      <div className='gradient-border-down' style={{height: "10px", width: "18vw", position: "absolute", top: 0, left: 0, zIndex: 50}}></div>
      <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}>
        <div style={{width: "100%", height: "100%"}} className="pe-4">
              <div className='container p-0 pt-1 ps-1'>
                {
                  queueCells.map(({cellId, colorIdx, cField, cNum}, _) => 
                                <QueueCellDraggable key={cellId}
                                                    colorIdx = {colorIdx}
                                                    cField = {cField}
                                                    cNum = {cNum}
                                                    removeItSelf = {()=>destructQueueCell(cellId)}
                                />
                        )
                }

                {
                  degreePacks.map(({packetId, colorIdx, degreeName}, _) =>
                                <DegreePack key={packetId}
                                            colorIdx = {colorIdx}
                                            degreeName = {degreeName}
                                            removeItSelf = {()=>destructDegreePackage(packetId)}
                                />
                        )
                }
              </div>
          </div>
      </Scrollbars>
      <QueueTrashDroppable/>
    </div>
  )
}
