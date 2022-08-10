import React, {useState, useEffect, useMemo} from 'react';
import { Scrollbars } from 'react-custom-scrollbars';
import EvalComment from './EvalComment';

export default function EvalCommentsSuccess(props) {
  const [specComment, setSpecComment] = useState();

  useEffect(()=>{
    if(props.commentInsYS){
      const {instructor, yearSem} = props.commentInsYS;
      if(instructor && yearSem){
        const comments = props.comments.filter((comment)=>comment.instructor === instructor && yearSem === `${comment.year} ${comment.semester}`);
        for(let comment of comments){
          if(comment.comments && comment.instructor_comments){
            setSpecComment({comments: comment.comments, instructor_comments: comment.instructor_comments});
            return;
          }
        }
        setSpecComment({comments: comment[0].comments, instructor_comments: comment[0].instructor_comments});
      }
    }
  },[props.commentInsYS]);

  const courseComment = useMemo(()=>{
    return specComment && specComment.comments ? specComment.comments : [];
  }, [specComment])

  const instruComment = useMemo(()=>{
    return specComment && specComment.instructor_comments ? specComment.instructor_comments : [];
  }, [specComment])

  return (
      props.expand ?
          <div style={{paddingTop: 20, paddingBottom: 20, width: 300, backgroundColor: "rgba(250, 250, 250, 0.17)"}} >
            <Scrollbars style={{ width: "100%", height: "100%", position: "relative"}} autoHide={true}>
                <div style={{position: "absolute", right: 5, top: 5}}>
                  <i onClick={props.setExpand} className="bi bi-caret-left-fill fs-6 color-light-purple" style={{cursor: "pointer"}}></i>
                </div>
                <div className='pt-5 px-3'>
                {
                    props.commentType === 'Course'
                    ?
                    (
                      courseComment.length === 0
                      ?
                      <div className='d-flex flex-column justify-content-center align-items-center'>
                          <i class="bi bi-folder-x fs-2"></i>
                          <div>No past course comments available for this course.</div>
                      </div>
                      :
                      courseComment.map((comment, idx)=>
                        <EvalComment key={idx} num = {idx} comment = {comment}/>
                      )
                    )
                    :
                    (
                      instruComment.length === 0 || instruComment.filter(({instructor}) => instructor === props.commentType)[0].comments.length === 0
                      ?
                      <div className='d-flex flex-column justify-content-center align-items-center'>
                          <i class="bi bi-folder-x fs-2"></i>
                          <div>No past instructor comments available for this course.</div>
                      </div>
                      :
                      instruComment.filter(({instructor}) => instructor === props.commentType)[0].comments.map((comment, idx)=>
                        <EvalComment key={idx} num = {idx} comment = {comment}/>
                      )
                    )
                }
                </div>
              </Scrollbars>
          </div>
      :
      <></>
    )
}