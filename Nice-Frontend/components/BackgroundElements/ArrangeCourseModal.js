import React from 'react';
import Checkbox from './Checkbox';

export default function ArrangeCourseModal() {
  return (
    <>
        <div>
            <button type="button" className="btn btn-outline-light border-0 btn-arrange-course p-3 px-4" data-bs-toggle="modal" data-bs-target="#exampleModal">
                <h3> Help Me Arrange My Courses </h3>
            </button>
        </div>

        <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content md-rounded-corners" style={{backgroundColor: "rgba(100, 100, 100, 0.95)"}}>
                <div className="modal-header border-0">
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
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
                                <Checkbox label="Select all"/>
                            </div>
                        </div>
                        <div className='mb-3'>
                            <div className='d-flex'>
                                <div className='d-flex p-1'>
                                    <button className='btn btn-light btn-modal-select-semester'>Year1 Fall</button>
                                    <button className='btn btn-light btn-modal-select-semester'>Year1 Spring</button>
                                    <button className='btn btn-light btn-modal-select-semester'>Year1 Summer</button>
                                </div>
                                <div className='d-flex p-1'>
                                    <button className='btn-modal-select-semester'>Year2 Fall</button>
                                    <button className='btn-modal-select-semester'>Year2 Spring</button>
                                    <button className='btn-modal-select-semester'>Year2 Summer</button>
                                </div>
                            </div>

                            <div className='d-flex'>
                                <div className='d-flex p-1'>
                                    <button className='btn-modal-select-semester'>Year3 Fall</button>
                                    <button className='btn-modal-select-semester'>Year3 Spring</button>
                                    <button className='btn-modal-select-semester'>Year3 Summer</button>
                                </div>
                                <div className='d-flex p-1'>
                                    <button className='btn-modal-select-semester'>Year4 Fall</button>
                                    <button className='btn-modal-select-semester'>Year4 Spring</button>
                                    <button className='btn-modal-select-semester'>Year4 Summer</button>
                                </div>
                            </div>
                            
                        </div>
                        
                        
                        <div className='color-light-purple'>I intend to arrange courses from:</div>
                        <div className='row'>
                            <div className='col-4'>
                                <Checkbox label="Queue Block"/>
                            </div>

                            <div className='col-4'>
                                <Checkbox label="Major and Minor requirements"/>
                            </div>

                            <div className='col-4'>
                                <Checkbox label="Both"/>
                            </div>
                        </div>

                    </form>
                    </div>
                </div>
                <div className="modal-footer border-0">
                    <button type="button" className="btn btn-outline-light" data-bs-dismiss="modal">Start Arrangement</button>
                </div>
                </div>
            </div>
        </div>
    </>
  )
}