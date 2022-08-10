import React, {useState, forwardRef, useImperativeHandle} from 'react';
import EvalComments from './Evaluation/EvalComments';
import { Scrollbars } from 'react-custom-scrollbars';
import EvalScores from './Evaluation/EvalScores';
import Description from './Description/Description';
import Warning from './Warning/Warning';

const CellTooltipTitle = forwardRef(({catalogInfo, ysToInstrDic, instrToYsDic, instructorYS, cField, cNum, chartCell, warning, warningMsg}, ref) => {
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
            <div style={{ width: 500, height: "100%"}}>
                <Scrollbars style={{ width: "100%", height: 500 }} autoHide={true}>
                    {
                        chartCell ?
                        <Warning type={warning} warningMsg = {warningMsg}/>
                        :
                        <></>
                    }
                    <div style={{paddingTop: 20, paddingBottom: 20}}>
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