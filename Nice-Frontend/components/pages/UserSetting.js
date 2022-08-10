import React from 'react';
import useSWR from 'swr';
import * as CONSTANTS from '../../components/Constants';
import { useAppContext } from '../../context/AppContext';
import UserSettingSuccess from './UserSettingSuccess'

export default function UserSetting() {
    const context = useAppContext();

    const userId = context.session.user.id;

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
    
    const {courseTaken, gradute_year, major, minor, queueCells, degreePacks, student_category, student_grade, student_semester, transfer_credit, transfer_credit_major, transfer_credit_minor} = data[0];
    
        return <UserSettingSuccess  courseTaken = {courseTaken}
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
