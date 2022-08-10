import React, { useMemo } from 'react';
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import {matchSorter} from 'match-sorter'
import Chip from "@material-ui/core/Chip";
import Typography from "@mui/material/Typography";
import { useAppContext } from '../../../context/AppContext';

export default function SearchBarDegree(props) {
    const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue, {keys: ['name']});

    const context = useAppContext();
  
    const allDegreeNames = useMemo(()=>{
        let id1 = 1;
        return context.degreereq_data.map(({name})=>({name, id: id1++}))
    },[])

    const defaultValue = useMemo(()=>{
        let degrees = props.setPlanMajor ? props.planMajor :  props.planMinor;
        degrees = degrees.reduce((prevSet, obj) => prevSet.add(obj.degreeName) , new Set());

        return allDegreeNames.filter(({name}) => degrees.has(name) )
    },[])

    return (
        <Autocomplete
            defaultValue={defaultValue}
            readOnly={props.readOnly}
            sx={{width: "29vw"}}
            multiple
            options={allDegreeNames}            
            getOptionLabel={(option) => option.name}
            filterOptions={filterOptions}
            onChange={(event, value, reason) => {
                    if(reason === 'selectOption' || reason === 'removeOption'){
                        if(props.setPlanMajor){
                            props.setPlanMajor(value.map(({name}, idx)=>({degreeName: name, colorIdx: (idx + props.planMinor.length + 1) % 6}) ));
                        }else{
                            props.setPlanMinor(value.map(({name}, idx)=>({degreeName: name, colorIdx: (idx + props.planMajor.length + 1) % 6}) ));
                        }
                        // console.log(value)
                    }
                }
            }
            renderInput={(params) => (
            <TextField
                {...params}
                style={{backgroundColor: 'white', padding: "10pt", color: "black"}} 
                className="rounded-corners"
                variant="standard"
                placeholder= {props.setPlanMajor ? "e.g. BA in Philosophy" : 'e.g. Minor in Business'}
                size='small'
            />
            )}

            renderTags={(tagValue, getTagProps) => {
                return tagValue.map((option, index) => (
                  <Chip {...getTagProps({ index })} label={<Typography style={{whiteSpace: 'normal'}} className="p-1">{option.name}</Typography>} style={{height: "100%"}}/>
                ));
              }}
        />
    )
}