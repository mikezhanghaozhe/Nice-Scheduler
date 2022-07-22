import React, {useMemo, useState} from 'react';
import { useRouter } from 'next/router';
import { ReactSearchAutocomplete } from 'react-search-autocomplete';
import { useAppContext } from '../../context/AppContext';

export default function DegreeSearchBar(props) {
  const router = useRouter();
  const [ifSearchCourse, setIfSearchCourse] = useState(false);
  const [spotLight, setSpotLight] = useState("")
  const context = useAppContext();

  const handleOnSearch = (input, results) => {
      // onSearch will have as the first callback parameter
      // the string searched and for the second the results.
      const testIfCourse = (input) => {
          // find if there is any number
          return input.search(/[0-9]+/) !== -1;
      }

      if(testIfCourse(input) !== ifSearchCourse){
          setIfSearchCourse(! ifSearchCourse);
      }

      // console.log("handleOnSearch", input, results)
  }
      
  const handleOnHover = (result) => {
      // the item hovered
      // console.log("handleOnHover: ", result)
  }

  const handleOnFocus = () => {
      // console.log('Focused')
  }

  const handleOnSelect = (item) => {
      // the item selected
      if(! ifSearchCourse){
          props.setSearchDeg(item.name);
      }else{
          props.setSearchClass(item.name);
      }
  }

  const formatResult = (item) => 
      <span style={{whiteSpace: "initial", color:'black',  display: 'block', textAlign: 'left'}}>
          {item.name}
      </span>
  
  const allDegreeNames = useMemo(()=>{
    let id1 = 1;
    return context.degreereq_data.map(({name})=>({name, id: id1++}));
  },[])

  const allCourseNames = useMemo(()=>{
    let id2 = 1;
    return context.catalog_data.map(({Field, Num}) => ({name:`${Field} ${Num}`, id: id2++}) )
  },[])

  function onExplore(e){
    e.preventDefault();
    router.push("/gallery")
}

  return (
    props.isFold
    ?
    <>
      {/* <div className='box-light-grey'></div>
      <div className='box-purple'></div> */}
      <div className='box-grey position-relative px-4 pt-3 text-white d-flex flex-column justify-content-center' 
        style={{height: "100%"}}>
            <div>
              <ReactSearchAutocomplete
                      style={{whiteSpace: "initial"}}
                      items={ifSearchCourse ? allCourseNames : allDegreeNames}
                      onSearch={handleOnSearch}
                      onHover={handleOnHover}
                      onSelect={handleOnSelect}
                      onFocus={handleOnFocus}
                      formatResult={formatResult}
                      placeholder={""}
                      autoFocus
                  />
            </div>
            <div>
              <button type="button" className="btn p-0 my-2 color-orange bg-dark-grey">Help Me Arrange My Courses</button>
            </div>
      </div>
    </>
    :
    <>
      {/* <div className='box-light-grey'></div>
      <div className='box-purple'></div> */}
      <div className='position-relative px-4 pt-3 pb-3 text-white d-flex flex-column justify-content-center' style={{height: "100%", width: "30%"}}>
      <div className={spotLight} 
          onMouseEnter={()=>setSpotLight("move-text-spotlight")} 
          onMouseLeave={()=>{setSpotLight("")}} 
          style={{cursor: "pointer"}}
          onClick={(e)=>onExplore(e)}> <font style={{letterSpacing: "-4px", fontWeight: "bold", paddingRight: "5px"}}> {"<<"}</font> Go Explore </div>
            <h3 className='mt-5'> Available Courses </h3>
            <h6 className='color-light-purple'> Search for Major/Minor/Other courses</h6>
            <div>
              <ReactSearchAutocomplete
                      styling={{height: "35px", zIndex: 50}}
                      className="d-flex align-items-center"
                      items={ifSearchCourse ? allCourseNames : allDegreeNames}
                      onSearch={handleOnSearch}
                      onHover={handleOnHover}
                      onSelect={handleOnSelect}
                      onFocus={handleOnFocus}
                      formatResult={formatResult}
                      placeholder={""}
                      autoFocus
                  />
            </div>
      </div>
    </>
  )
}
