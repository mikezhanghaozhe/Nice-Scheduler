import React, { useEffect, useMemo } from 'react';
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { purple } from '@mui/material/colors';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {matchSorter} from 'match-sorter'
import uuid from 'react-uuid';
import { useAppContext } from '../../context/AppContext';

export default function SearchBar(props) {
    const theme = createTheme({
        palette: {
          primary: {
            main: purple[500],
          }
        },
      });
    
    const context = useAppContext();
  
    const allDegreeNames = useMemo(()=>{
        let id1 = 1;
        return context.degreereq_data ? context.degreereq_data.map(({name})=>({name, id: id1++})) : [];
    },[])

    const allCourseNames = useMemo(()=>{
        let id2 = 1;
        return context.catalog_data.map(({Field, Num}) => ({name:`${Field} ${Num}`, id: id2++}))
    },[])

    const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue, {keys: ['name']});

    return (
        <div>
            <Autocomplete
                disablePortal
                fullWidth
                onChange={(event, value, reason) => {
                                if(reason === 'selectOption'){
                                    // stamp is to make sure the state rerenders
                                    if(value.name.search(/[0-9]+/) !== -1) 
                                        props.setSearchClass({name: value.name, stamp: uuid()});
                                    else
                                        props.setSearchDeg({name: value.name, stamp: uuid()});
                                }
                            }
                        }
                clearOnBlur = {true}
                renderOption={(props, item) =>(
                    <span {...props} style={{whiteSpace: "initial", color:'black',  display: 'block', textAlign: 'left'}}>
                        {item.name}
                    </span>
                )}
                options={[...allCourseNames, ...allDegreeNames]}
                filterOptions={filterOptions}
                getOptionLabel={option => option.name}
                renderInput={(params)=> <ThemeProvider theme={theme}><TextField {...params} style={{backgroundColor: 'white'}} className="rounded-corners" size='small' placeholder={props.placeholder}/></ThemeProvider>}
            />
        </div>
        
  )
}