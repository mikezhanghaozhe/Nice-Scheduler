import React from 'react';
import useSWR from 'swr';
import { useAppContext } from '../../context/AppContext';
import DegreeScrollSuccess from './DegreeScrollSuccess';
import * as CONSTANTS from '../Constants';

export default function DegreeScroll() {
    const context = useAppContext();

    /**
     * userId used to retrieve user info from db
     */
    const userId = context.session.user.id;

    /**
     * retrieve user info from db using swr
     */
    const fetcher = (url) => fetch(url).then(res => res.json());
    const param = {
      requestType: CONSTANTS.REQUESTTYPE_USERINFO_GETUSERSETTING,
      userId: userId,
    };
    var url = new URL(process.env.NEXT_PUBLIC_MONGO_USERINFO_REQUEST_URL);
    url.search = new URLSearchParams(param);
    const { data, error } = useSWR(url.toString(), fetcher);

    if (error || !data) 
        return  <></>
    
    /**
     * courseTaken: the past courses the student has taken
     * gradute_year: the student's personal intended graduation year
     * major: the student's major
     * minor: the student's minor
     * queueCells: the student's stored past queuecells
     * degreePacks: the student's stored degreepacks
     * student_category: undergraduate / graduate
     * student_grade: 1-4 (freshmen - senior)
     * student_semester 1-3 (fall, spring, summer)
     */
    const {courseTaken, gradute_year, major, minor, queueCells, degreePacks, student_category, student_grade, student_semester, transfer_credit, transfer_credit_major, transfer_credit_minor} = data[0];

    return <DegreeScrollSuccess courseTaken = {courseTaken}
                                gradute_year = {gradute_year}
                                major = {major}
                                minor = {minor}
                                queueCells = {queueCells}
                                degreePacks = {degreePacks}
                                student_category = {student_category}
                                student_grade = {student_grade}
                                student_semester = {student_semester}
                                transfer_credit = {transfer_credit}
                                transfer_credit_major = {transfer_credit_major}
                                transfer_credit_minor = {transfer_credit_minor}
                                />
}
