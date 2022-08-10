import React from 'react';
import useSWR from 'swr'
import * as CONSTANTS from '../../Constants';
import MySpinner from '../../BackgroundElements/Spinner';
import EvalScoresSuccess from './EvalScoresSuccess';

export default function EvalScores(props){
    const fetcher = (url) => fetch(url).then(res => res.json());

    const param = {
        requestType: CONSTANTS.REQUESTTYPE_COURSEEVAL_SCORE_SEMESTER_YEAR,
        cField: props.cField,
        cNum: props.cNum
    }

    var url = new URL(process.env.NEXT_PUBLIC_MONGO_EVALINFO_REQUEST_URL);
    url.search = new URLSearchParams(param);

    const { data, error } = useSWR(url.toString(), fetcher);

    if(error || !data)
        return (<div style={{width: "100%"}} className="d-flex justify-content-center py-2">
                   <MySpinner/>
                </div>)

    return <EvalScoresSuccess scores = {data} 
                              instructorYS = {props.instructorYS}
                              setCommentType = {props.setCommentType}
                              setCommentInsYS = {props.setCommentInsYS}
                              ysToInstrDic = {props.ysToInstrDic}
                              instrToYsDic = {props.instrToYsDic}
                              setExpand={props.setExpand} 
                            />
}