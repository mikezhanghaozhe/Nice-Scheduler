import React, {useState, forwardRef, useImperativeHandle} from 'react';
import EvalComments from './Evaluation/EvalComments';
import { Scrollbars } from 'react-custom-scrollbars';
import EvalScores from './Evaluation/EvalScores';
import Description from './Description/Description';

const CellTooltipTitle = forwardRef(({catalogInfo, ysToInstrDic, instrToYsDic, instructorYS, cField, cNum}, ref) => {
    const [expand, setExpand] = useState(false);
    const [commentType, setCommentType] = useState();
    const [commentInsYS, setCommentInsYS] = useState({});

    useImperativeHandle(ref, () => ({
        getInstructorYS() {
            return {instructor: commentInsYS.instructor, yearSem: commentInsYS.yearSem};
        }
      }));
    
    return (
        <div className='d-flex'>
            <div style={{paddingTop: 20, paddingBottom: 20, width: 500, height: "100%"}}>
                <Scrollbars style={{ width: "100%", height: 500 }} autoHide={true}>

                <div style={{paddingLeft: 20, paddingRight: 20, marginRight: 5, maxWidth: 500}}>
                    <Description catalogInfo = {catalogInfo}/>
                    <EvalScores
                                instructorYS = {instructorYS} 
                                setCommentInsYS = {setCommentInsYS}
                                setCommentType = {setCommentType}
                                ysToInstrDic = {ysToInstrDic}
                                instrToYsDic = {instrToYsDic}
                                cField = {cField}
                                cNum = {cNum}
                                setExpand={()=>setExpand(true)} />  
                </div>

                </Scrollbars>
            </div>
            <EvalComments 
                         instructorYS = {instructorYS}
                         commentType = {commentType}
                         commentInsYS = {commentInsYS}
                         ysToInstrDic = {ysToInstrDic}
                         instrToYsDic = {instrToYsDic}
                         cField = {cField}
                         cNum = {cNum}
                         expand={expand} 
                         setExpand={()=>setExpand(false)}/>
        </div>
  )
})

export default CellTooltipTitle;