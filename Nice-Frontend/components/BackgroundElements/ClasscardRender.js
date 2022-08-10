import React, {useState} from 'react';
import { Scrollbars } from 'react-custom-scrollbars';
import { signIn } from "next-auth/react";
import Tooltip from '@mui/material/Tooltip';
import uuid from 'react-uuid';
import EvalScores from '../Cell/Evaluation/EvalScores';
import Description from '../Cell/Description/Description';
import EvalComments from '../Cell/Evaluation/EvalComments';
import { useRouter } from 'next/router';

export default function ClasscardRender(props) {
    const router = useRouter();
    const [expand, setExpand] = useState(false);
    const [commentType, setCommentType] = useState();
    const [commentInsYS, setCommentInsYS] = useState({});
    const [addCourseSuccess, setAddCourseSuccess] = useState(<></>);

    const handleAddCourse = () => {
        const {className} = props;

        const cField = className.split(' ')[0];
        const cNum = className.split(' ')[1];
        const colorIdx = 0;
        const cellId = uuid();

        let client = JSON.parse(window.localStorage.getItem("queueCells"));
        
        if (client === null) {
            // use data from server & save a copy at client side
            window.localStorage.setItem("queueCells", JSON.stringify([{cField, cNum, colorIdx, cellId}]));
        }else if(client.findIndex((cdata) => cdata.cField === cField && cField && cNum === cdata.cNum) === -1){
            // if the element is not in client, add to client
            client.push({cField, cNum, colorIdx, cellId});
            window.localStorage.setItem("queueCells", JSON.stringify(client));
        }

        setAddCourseSuccess(<div className='mx-2 appear-fast'> <font className="color-light-green2">Courses added successfully.</font> 
            <b className='color-light-purple' style={{cursor: "pointer"}} onClick={()=>{router.push("/degreetable")}}
            > CLICK HERE</b> to check.
        </div>)
    }

    return (
        <div className='card m-3 color-light-grey' style={{backgroundColor: "rgba(60, 60, 60, 1)"}}>
            <div className='d-flex' style={{minWidth: "35em", maxWidth:"48em", height: "500px"}}>
                <div style={{width: "35em", height: "100%"}}>
                    <Scrollbars style={{ width: "100%", height: "100%" }} autoHide={true}>
                        <div className='p-4'>
                            <div className='d-flex justify-content-between'>
                                <h5>{props.className}</h5>
                                <button type="button" className="btn-close btn-close-white" 
                                    onClick={(e)=>
                                        {e.preventDefault();
                                    props.removeFunc(props.className)}}>
                                </button>
                            </div>
                            
                            <Description catalogInfo={props.catalogInfo}/>
                            <div>
                            {
                            props.userSession
                            ?
                            <>
                            <EvalScores
                                    instructorYS = {null} 
                                    setCommentInsYS = {setCommentInsYS}
                                    setCommentType = {setCommentType}
                                    ysToInstrDic = {props.ysToInstrDic}
                                    instrToYsDic = {props.instrToYsDic}
                                    cField = {props.className.split(' ')[0]}
                                    cNum = {props.className.split(' ')[1]}
                                    setExpand={()=>setExpand(true)} />  
                            <div className='d-flex justify-content-end align-items-center mt-2'>
                                {addCourseSuccess}
                                <Tooltip title="Add this course to my Degree Planning" placement="top">
                                    <button onClick={handleAddCourse} type = "button" className='btn btn-outline-light color-light-purple border-light-purple rounded-corners p-0 px-2 text-bold fs-3'> + </button>
                                </Tooltip>
                                
                            </div>
                            </>
                                
                                :
                                <div className='d-flex color-light-purple justify-content-center p-2 align-items-center'>
                                    Please 
                                    <button type="button" className='btn btn-outline-light text-bold mx-2' onClick={signIn}>LOGIN</button>
                                    to view course evaluations.
                                </div>
                            
                            }
                            </div>  
                        </div>
                        
                    </Scrollbars>
                </div>
                
                
                {
                    expand?
                    <EvalComments 
                    instructorYS = {null}
                    commentType = {commentType}
                    commentInsYS = {commentInsYS}
                    ysToInstrDic = {props.ysToInstrDic}
                    instrToYsDic = {props.instrToYsDic}
                    cField = {props.className.split(' ')[0]}
                    cNum = {props.className.split(' ')[1]}
                    expand={expand} 
                    setExpand={()=>setExpand(false)}/>
                    :
                    <></>
                }
                
                
            </div>
            
            
        
        </div>
      )
}
