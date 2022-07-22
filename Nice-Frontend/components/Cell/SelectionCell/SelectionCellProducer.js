import React, {useState} from 'react';
import uuid from 'react-uuid';
import SelectCourseGroups from './SelectCourseGroups';
import SelectionCell from './SelectionCell';

export default function SelectionCellProducer(props){
    const [recall, setRecall] = useState(uuid());
    const [complete, setComplete] = useState(false);

    const updateParent = () => {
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

            // group number
            // credit hour
            console.log(props.requirement);
            if(totalCredits < props.requirement.credit[0]){
                return false;
            }
            // 300 course
            // check previous

            return true;
        }

        setComplete(checkComplete());

        if(props.isChild && complete){
            props.updateParent();
        }
    }

    return (
        <>
            <SelectCourseGroups description = {props.requirement.description} 
                                isChild = {props.isChild}
                                setRecall = {setRecall}
                                children = {props.requirement.courses.map((subreq, idx)=>{
                                    if(subreq.name || subreq.names){
                                        return (
                                            <SelectionCell  key = {idx}
                                                            recall = {recall}
                                                            updateParent = {updateParent}
                                                            complete = {complete}
                                                            cField = {subreq.name ? subreq.name.substr(0, 4) : subreq.names[0].substr(0, 4)}
                                                            cNum = {subreq.name ? subreq.name.substr(5) : subreq.names[0].substr(5)}
                                                            requirement = {subreq}
                                                            colorIdx = {props.colorIdx}
                                            />
                                        )
                                    }else{
                                        return (
                                            <SelectionCellProducer  key={idx}
                                                                    updateParent = {updateParent}
                                                                    isChild = {true}
                                                                    complete = {complete}
                                                                    requirement = {subreq}
                                                                    colorIdx = {props.colorIdx}
                                            />
                                        )
                                    }
                                })}
                />
        </>
    )
}