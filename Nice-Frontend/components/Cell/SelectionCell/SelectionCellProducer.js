import React, {useMemo, useState} from 'react';
import SelectCourseGroups from './SelectCourseGroups';
import SelectionCell from './SelectionCell';

export default function SelectionCellProducer(props){
    const [recall, setRecall] = useState();
    const [complete, setComplete] = useState(props.indentLevel === 1 ? false : props.complete);

    const updateParent = (childrenNewState) => {
        if(props.indentLevel === 0){
            return;
        }

        const checkComplete = () => {
            const getAllSelCour = (requirement) => {
                // get all courses
                let selCourses = [];

                for(let idx = 0 ; idx < requirement.courses.length ; idx ++){
                    let subreq = requirement.courses[idx];
                    if(subreq.name || subreq.names){
                        // base case
                        if(subreq.isSelect){
                            selCourses.push(subreq);
                        }
                    }else{
                      // recursive case
                      selCourses = selCourses.concat(getAllSelCour(subreq));
                    }
                }
                
                return selCourses;
            }

            const selCourses = getAllSelCour(props.requirement);
            const totalCredits = selCourses.reduce((totalCredit, course)=>totalCredit + course.credit[0], 0);
            const threeHundCou = selCourses.reduce((numberCour, course)=>numberCour + (parseInt((course.name?course.name.split(' ')[1]:course.names[0].split(' ')[1])) >= 300 ? 1 : 0), 0);
            const numGroups = selCourses.reduce((currentGroups, course)=>currentGroups.add(course.groupNum[props.indentLevel]), new Set()).size;

            // console.log(totalCredits, threeHundCou, numGroups, selCourses, props.requirement);

            // group number
            if(numGroups < props.requirement.gp_num){
                return false;
            }
            // credit hour
            if(totalCredits < props.requirement.credit[0] ){
                return false;
            }
            // 300 course
            if(threeHundCou < props.requirement.num_300){
                return false;
            }

            return true;
        }

        const completeness = childrenNewState && checkComplete();

        // children state changes
            // previously complete but now incomplete, tell parent
            // previously incomplete but now complete, tell parent
        if(completeness !== complete){
            setComplete(completeness);
            props.requirement.complete = completeness;
            props.requirement.groupNum = props.groupNum;
            props.updateParent(completeness);
        }
    }

    const children = useMemo(()=>
            props.requirement.courses.map((subreq, idx)=>{
                if(subreq.name || subreq.names){
                    return (
                        <SelectionCell  key = {idx}
                                        setUpdateDegreeInfo = {props.setUpdateDegreeInfo}
                                        groupNum = {props.indentLevel === 0 ? [idx] : [...props.groupNum, idx]}
                                        updateParent = {updateParent}
                                        complete = {props.indentLevel === 1 ? complete : props.complete}
                                        requirement = {subreq}
                                        colorIdx = {props.colorIdx}
                                        cellIdToInqueue = {props.cellIdToInqueue}

                                        cField = {subreq.name ? subreq.name.substr(0, 4) : subreq.names[0].substr(0, 4)}
                                        cNum = {subreq.name ? subreq.name.substr(5) : subreq.names[0].substr(5)}
                                        isDefaultSelect = {props.indentLevel === 0}
                                        recall = {recall}
                                        setRowIdToRemove = {props.setRowIdToRemove}
                        />
                    )
                }else{
                    return (
                        <SelectionCellProducer  key={idx}
                                                setUpdateDegreeInfo = {props.setUpdateDegreeInfo}
                                                groupNum = {props.indentLevel === 0 ? [idx] : [...props.groupNum, idx]}
                                                updateParent = {updateParent}
                                                complete = {props.indentLevel === 1 ? complete : props.complete}
                                                requirement = {subreq}
                                                colorIdx = {props.colorIdx}
                                                cellIdToInqueue = {props.cellIdToInqueue}

                                                indentLevel = {props.indentLevel + 1}
                                                setRowIdToRemove = {props.setRowIdToRemove}
                        />
                    )
                }
            })
    , [props.requirement, complete, props.complete, recall, props.cellIdToInqueue])

    return (
        <>
            <SelectCourseGroups description = {props.requirement.description}
                                indentLevel = {props.indentLevel}
                                colorIdx = {props.colorIdx}
                                setRecall = {setRecall}
                                children = {children}
                />
        </>
    )
}