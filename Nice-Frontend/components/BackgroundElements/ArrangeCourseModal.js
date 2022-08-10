import React, { useState } from 'react';
import Checkbox from './Checkbox';
import SemesterRangeBtn from './SemesterRangeBtn';
import ArrangeCourseCheckBoxGroup from './ArrangeCourseCheckBoxGroup';

export default function ArrangeCourseModal(props) {
    const [selectSemester, setSelect] = useState([])
    const [selectAll, setSelectAll] = useState(false)
    return (
        <div>
            <div>
                <button type="button" className={"btn btn-outline-light border-0 " + props.className} data-backdrop={false} data-bs-toggle="modal" data-bs-target="#exampleModal">
                    <div className='d-flex align-items-center justify-content-center'>
                        <h3 className='poppins text-bold'> GO </h3>
                    </div>
                </button>
            </div>

            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" data-tut="arrangeCourseForm">
                <div className="modal-dialog">
                    <div className="modal-content md-rounded-corners" style={{backgroundColor: "rgba(50, 50, 50, 0.85)", backdropFilter: "blur(5px)", width: "fit-content"}}>
                    <div className="modal-header border-0">
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body p-4 color-light-grey poppins">
                        <div>
                        <form>
                            <div className='row mb-3'>
                            <div className='col-4'> Major(s): </div>
                            <div className='col-8'>
                                <input className='form-control' type = "text"></input>
                            </div>
                            
                            </div>
                            <div className='row mb-3'>
                            <div className='col-4'> Minor(s): </div>
                            <div className='col-8'>
                                <input className='form-control' type = "text"></input>
                            </div>
                            </div>

                            <div className='row mb-3'>
                            <div className='col-6'> Intended years of graduation: </div>
                            <div className='col-6'>
                                <input className='form-control' type = "number"></input>
                            </div>
                            </div>
                            <div className='d-flex justify-content-between'>
                                <div className='color-light-purple'>
                                    I intend to arrange courses for semester(s):
                                </div>
                                <div>
                                    <Checkbox label="Select all" selectAll={selectAll} setSelectAll={setSelectAll}/>
                                </div>
                            </div>
                            <div className='mb-3'>
                                <div className='d-flex'>
                                    <div className='d-flex p-1'>
                                        <SemesterRangeBtn semester="Year1 Fall" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year1 Spring" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year1 Summer" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                    </div>
                                    <div className='d-flex p-1'>
                                        <SemesterRangeBtn semester="Year2 Fall" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year2 Spring" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year2 Summer" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                    </div>
                                </div>

                                <div className='d-flex'>
                                    <div className='d-flex p-1'>
                                        <SemesterRangeBtn semester="Year3 Fall" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year3 Spring" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year3 Summer" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                    </div>
                                    <div className='d-flex p-1'>
                                        <SemesterRangeBtn semester="Year4 Fall" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year4 Spring" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                        <SemesterRangeBtn semester="Year4 Summer" selectFunc= {setSelect} selectSemester={selectSemester} selectAll={selectAll}/>
                                    </div>
                                </div>
                                
                            </div>
                            
                            
                            <div className='color-light-purple'>I intend to arrange courses from:</div>
                            <ArrangeCourseCheckBoxGroup/>

                        </form>
                        </div>
                    </div>
                    <div className="modal-footer border-0">
                        <button type="button" className="btn btn-outline-light color-light-purple border-light-purple" data-bs-dismiss="modal">Start Arrangement</button>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}