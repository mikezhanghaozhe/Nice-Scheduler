import React, {useState, useEffect} from 'react';
import { Scrollbars } from 'react-custom-scrollbars';
import EvalComment from './EvalComment';

export default function EvalCommentsSuccess(props) {
  const [specComment, setSpecComment] = useState();

  useEffect(()=>{
    if(props.commentInsYS){
      const {instructor, yearSem} = props.commentInsYS;
      if(instructor && yearSem){
        const comment = props.comments.filter((comment)=>comment.instructor === instructor && yearSem === `${comment.year} ${comment.semester}`);
        setSpecComment({comments: comment[0].comments, instructor_comments: comment[0].instructor_comments});
      }
    }
  },[props.commentInsYS])

  return (
      props.expand ?
          <div style={{paddingTop: 20, paddingBottom: 20, width: 300, backgroundColor: "rgba(255, 255, 255, 0.3)"}} className="p-2">
            <Scrollbars style={{ width: "100%", height: "100%", position: "relative"}} autoHide={true}>
                <div style={{position: "absolute", right: 5, top: 5}}>
                  <i onClick={props.setExpand} className="bi bi-caret-left-fill fs-6 color-purple" style={{cursor: "pointer"}}></i>
                </div>
                <div className='pt-5 px-2'>
                  {
                    specComment.comments.map((comment, idx)=>
                      <EvalComment key={idx} num = {idx} comment = {comment}/>
                    )
                  }
                </div>
              </Scrollbars>
          </div>
      :
      <></>
    )
}