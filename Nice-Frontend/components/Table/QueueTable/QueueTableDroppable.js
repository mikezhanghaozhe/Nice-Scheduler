import React, { useEffect, useState } from 'react';
import uuid from 'react-uuid';
import { useDrop } from 'react-dnd';
import { Scrollbars } from 'react-custom-scrollbars';
import { useAppContext } from '../../../context/AppContext';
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
      setHeight("58vh")
      setTopPos("35%")
    }
  }, [change, zoom])

  const context = useAppContext();

  /**
   * queueCells
   */
  const [queueCells, setQueCells] = useState([]);
  const [isStoreLoad, setIfStoreLoad] = useState(false);

  useEffect(()=>{
    let server = props.queueCells.map(({cField, cNum, colorIdx}, _) => 
                                          ({
                                              cellId: uuid(),
                                              cField: cField,
                                              cNum: cNum,
                                              colorIdx: colorIdx
                                          })
                                      );
    let client = JSON.parse(window.localStorage.getItem("queueCells"));

    if (client === null) {
      // use data from server & save a copy at client side
      window.localStorage.setItem("queueCells", JSON.stringify(server));
      setQueCells(server);
    }else{
      // both server and client data exist, take the union of client and server, i.e. take the server element that cannot be found in client
      setQueCells([...client, ...server.filter(({cField, cNum}) => client.findIndex((cdata) => cdata.cField === cField && cNum === cdata.cNum) === -1 )]);
    }

    setIfStoreLoad(true);
  },[])

  useEffect(()=>{
    // if the chartTable has loaded from local
    if(isStoreLoad){
      // update local storage when the chartTable changes
      window.localStorage.setItem("queueCells", JSON.stringify(queueCells));
    }
  }, [queueCells]);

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
      constructQueueCell({cField: props.searchClass.name.split(' ')[0], cNum: props.searchClass.name.split(' ')[1], colorIdx: 0});
    }
  },[props.searchClass])

  useEffect(()=>{
    const userId = context.session.user.id;

    // upload queueCells to db after change
    fetch(process.env.NEXT_PUBLIC_MONGO_USERINFO_REQUEST_URL, {
      method: 'PUT',
      body: JSON.stringify({
        requestType: CONSTANTS.REQUESTTYPE_USERINFO_UPDATEQUEUECELL,
        userId: userId,
        queueCells: queueCells.map(({cField, cNum, colorIdx}) => ({cField, cNum, colorIdx})),
      })
    })
  }, [queueCells])

  /**
   * degreepacks
   */
  const [degreePacks, setDegPacks] = useState(props.degreePacks.map(({degreeName, colorIdx}, _) =>
                                                                      ({
                                                                          packetId: uuid(),
                                                                          degreeName: degreeName,
                                                                          colorIdx: colorIdx
                                                                      })
                                                                    ));

  const constructDegreePackage = (degreeName) => {
    setDegPacks(degreePacks =>  [...degreePacks,
                                    {
                                      packetId: uuid(),
                                      degreeName: degreeName,
                                      colorIdx: ((degreePacks.length === 0 ? 0 : degreePacks[degreePacks.length-1].colorIdx) + 1) % 6
                                    }
                                ]);
  }
  const destructDegreePackage = (packageId) => {
    // remove degree from local storage
    let degreeName = degreePacks.filter((degreePack) => degreePack.packetId === packageId)[0].degreeName;
    window.localStorage.removeItem(`degreeInfo:${degreeName}`);

    // update state
    setDegPacks(degreePacks=>degreePacks.filter((degreePack) => degreePack.packetId !== packageId))
  }

  useEffect(()=>{
    if(props.searchDeg){
      constructDegreePackage(props.searchDeg.name);
    }
  },[props.searchDeg])

  useEffect(()=>{
    const userId = context.session.user.id;

    // upload degreepacks to db after change
    fetch(process.env.NEXT_PUBLIC_MONGO_USERINFO_REQUEST_URL, {
      method: 'PUT',
      body: JSON.stringify({
        requestType: CONSTANTS.REQUESTTYPE_USERINFO_UPDATEDEGREEPACK,
        userId: userId,
        degreePacks: degreePacks.map(({degreeName, colorIdx}) => ({degreeName, colorIdx})),
      })
    })
  }, [degreePacks])


  /**
   * cellIdToInqueue is used when a chartCell is dropped without setInqueue function
   * this happens after user refresh the page. the cellIdToInqueue finds the specific queueCell
   * that was dropped and restore its inQueue state
   */
  const [cellIdToInqueue, setCellIdToInqueue] = useState();

  /**
   * Droppable setup
   */
  const [{ isOver }, drop] = useDrop(() => ({
    accept: CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE,
    drop: ({ cField, cNum, colorIdx, setInQueue, cellId }, monitor) => {

        // when a chartCell is dropped in Queue table, it uses the setInQueue if any, if not it looks up the cellId

        if(setInQueue){
          setInQueue(true);
        }else{
          if(cellId){
            setCellIdToInqueue(cellId);
          }else{
            constructQueueCell({cField: cField, cNum: cNum, colorIdx: colorIdx})
          }
        }

        return {DROPTYPE: CONSTANTS.DROPTYPE_QUEUETABLEDROPPABLE}
    },
    collect: monitor => ({
      isOver: !!monitor.isOver(),
    }),
  }));
    
  return (
    <>
      <div ref = {drop} className='box-right-border pb-3 ps-4 my-3' style={{position: "fixed", top: topPos, left: 0, height: height}} data-tut="queueBlock">
        <div className='gradient-border-down' style={{height: "10px", width: "18vw", position: "absolute", top: 0, left: 0, zIndex: 50}}></div>
        
        <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide 
                    renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
                    renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
                    >
                    <div style={{width: "100%", height: "100%"}} className="pt-2 pe-3">
                          <div className='container p-0 pt-1 ps-1'>
                                {
                                  queueCells.map(({cellId, colorIdx, cField, cNum}, _) => 
                                                <QueueCellDraggable key={cellId}
                                                                    colorIdx = {colorIdx}
                                                                    removeItSelf = {()=>destructQueueCell(cellId)}
                                                                    
                                                                    cField = {cField}
                                                                    cNum = {cNum}
                                                />
                                        )
                                }

                                {
                                  degreePacks.map(({packetId, colorIdx, degreeName}, _) =>
                                                <DegreePack key={packetId}
                                                            colorIdx = {colorIdx}
                                                            removeItSelf = {()=>destructDegreePackage(packetId)}
                                                            
                                                            degreeName = {degreeName}
                                                            cellIdToInqueue = {cellIdToInqueue}
                                                            setRowIdToRemove = {props.setRowIdToRemove}
                                                />
                                        )
                                }
                          </div>
                    </div>
        </Scrollbars>
      </div>

      <QueueTrashDroppable setCellIdToInqueue = {setCellIdToInqueue}/>
    </>
  )
}
