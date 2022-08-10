import React from 'react';
import useSWR from 'swr'
import * as CONSTANTS from '../../Constants';
import EvalCommentsSuccess from './EvalCommentsSuccess';

export default function EvalComments(props) {
  const fetcher = (url) => fetch(url).then(res => res.json());

  const param = {
    requestType: CONSTANTS.REQUESTTYPE_COURSEEVAL_COMMENTS_SEMESTER_YEAR,
    cField: props.cField,
    cNum: props.cNum
  }

  var url = new URL(process.env.NEXT_PUBLIC_MONGO_EVALINFO_REQUEST_URL);
  url.search = new URLSearchParams(param);

  const { data, error } = useSWR(url.toString(), fetcher);

  if (error || !data) 
      return  <></>
  
  return <EvalCommentsSuccess instructorYS = {props.instructorYS}
                              commentType = {props.commentType}
                              commentInsYS = {props.commentInsYS}
                              ysToInstrDic = {props.ysToInstrDic}
                              instrToYsDic = {props.instrToYsDic}
                              expand={props.expand} 
                              setExpand={props.setExpand}
                              comments = {data}
                            />
}