import React, { useMemo } from 'react';
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import {matchSorter} from 'match-sorter'
import { useAppContext } from '../../../context/AppContext';

function processYearSemLabel(yearPos, semesterPos){
    let yearChoice = ['', 'Freshman', 'Sophomore', 'Junior', 'Senior']
    let semesterChoice = ['','Fall', 'Spring', 'Summer']
    return `${yearChoice[yearPos]} ${semesterChoice[semesterPos]}`;
}

export default function SearchBarClass(props) {
    const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue, {keys: ['name']});

    const context = useAppContext();
  
    const allCourseNames = useMemo(()=>{
        let id2 = 1;
        return context.catalog_data.map(({Field, Num}) => ({name:`${Field} ${Num}`, id: id2++}))
    },[])
    
    const defaultValue = useMemo(()=>{
        let courses = props.courseTaken.filter(({semesterPos, yearPos}) => yearPos === props.yearPos && semesterPos === props.semesterPos);
        if(courses && courses.length === 1){
            courses = courses[0].courses.map(({cField, cNum}) => ({name: `${cField} ${cNum}`}) );
            courses = courses.reduce((prevSet, obj) => prevSet.add(obj.name) , new Set());

            return allCourseNames.filter(({name}) => courses.has(name) )
        }

        return [];
    },[])
    
    return (
        <Autocomplete
            defaultValue={defaultValue}
            readOnly={props.readOnly}
            sx={{marginLeft: "5pt"}}
            multiple
            options={allCourseNames}            
            getOptionLabel={option => option.name}
            filterOptions={filterOptions}
            onChange={(event, value, reason) => {
                    if(reason === 'selectOption'  || reason === 'removeOption'){
                        const yearPos = props.yearPos;
                        const semesterPos = props.semesterPos;

                        const newCourses = value.map(({name})=>({cField: name.split(' ')[0], cNum: name.split(' ')[1], colorIdx: 6 }));

                        props.setCourseTaken(chartTableCourses => {                            
                            const idx = chartTableCourses.findIndex(course => course.yearPos === yearPos && course.semesterPos === semesterPos);

                            if(idx === -1){
                                return [...chartTableCourses, {courses: newCourses, semesterPos, yearPos, isFuture: false}];
                            }else{
                                let temp_state = [...chartTableCourses];
                                let temp_element = { ...temp_state[idx] };

                                temp_element.courses = newCourses;
                                temp_state[idx] = temp_element;
                                return temp_state;
                            }
                        });
                    }
                }
            }
            renderInput={(params) => (
                <TextField
                {...params}
                style={{backgroundColor: 'white', borderRadius:"5pt"}} 
                label={processYearSemLabel(props.yearPos, props.semesterPos)}
                variant="filled"
                />
            )}
        />
    )
}