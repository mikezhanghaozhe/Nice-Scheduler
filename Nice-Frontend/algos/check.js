import {ref, child, get } from "firebase/database";
import { db } from "../firebase/setup";

export default function check(info, dataRaw){

    //create exist course and future course
    var exist = []
    var future = []
    for(let i=0;i<info.length;i++){
        if(!info[i]['isFuture']){
            var courseName = info[i]['courseInfo']['cField'] + ' ' + info[i]['courseInfo']['cNum'];
            exist.push(courseName)
        }
        else{
            var courseName = info[i]['courseInfo']['cField'] + ' ' + info[i]['courseInfo']['cNum'];
            var dict = {'name': courseName, 'semester':info[i]['semesterPos'], 'year':info[i]['yearPos']}
            future.push(dict)
        }
    }

    //local storage
    const saved = localStorage.getItem("data");
    const initialValue = JSON.parse(saved)
    var localData = initialValue || {}

    //find missing
    var missing = []
    for(let i=0;i<exist.length;i++){
        if(!(exist[i] in localData)){   
            missing.push(exist[i])
        }
    }
    for(let i=0;i<future.length;i++){
        if(!(future[i]['name'] in localData)){
            missing.push(future[i]['name'])
        }
    }

    //get from firebase
    if(missing.length > 0){
        console.log('getting data from firebase')
        const resultPromise1 = new Promise((resolve, reject) => {
            const dbRef = ref(db)
            var promises = []
            for(let i=0;i<missing.length;i++){
                promises.push(get(child(dbRef, '/' + missing[i])))
            }
            Promise.allSettled(promises).then((results) => {
                for(let i=0;i<results.length;i++){
                    var value = results[i].value.val()
                    if(value !==null && value !== undefined)
                    localData[value[0]['name']] = value
                }

                localStorage.setItem('data', JSON.stringify(localData))
                var result = checkHelper(exist, future, info, localData)
                resolve(result)
            })
            setTimeout(() => {reject('Time out')}, 3000)
        })
        return(resultPromise1) 
    } else {
        const resultPromise2 = new Promise((resolve, reject) => {
            var result = checkHelper(exist, future, info, localData)
            resolve(result)
            setTimeout(() => {reject('Time out')}, 3000)
        })
        return(resultPromise2)
    }

    
}

function checkHelper(exist, future, info, data){
    var errorCourses = []
    var missingInfo = []
    //check for prereq
    for(let i=0;i<future.length;i++){
        if(!(future[i]['name'] in data)){
            var errorMessage = future[i]['name'] + " has no previous information"
            if(!(missingInfo.includes(future[i]['name']))){
                errorCourses.push({
                    'type': 0,
                    'course': future[i]['name'],
                    'message': errorMessage
                })
                missingInfo.push(future[i]['name'])
            }
            continue
        }

        var prereq = data[future[i]['name']][0]['prereq']
        if(prereq === undefined){
            continue
        }
        var pre = [...exist]
        for(let j=0;j<future.length;j++){
            if((future[j]['year'] < future[i]['year']) || (future[j]['year'] == future[i]['year'] && future[j]['semester'] < future[i]['semester'])){
                pre.push(future[j]['name'])
            }
        }
        for(let j=0;j<prereq.length;j++){
            var flag = false
            for(let k=0;k<prereq[j].length;k++){
                if(pre.includes(prereq[j][k])){
                    flag = true
                    break
                }
            }
            if(!flag){
                errorCourses.push({
                    'type':1,
                    'course': future[i]['name'],
                    'message': future[i]['name'] + " needs prerequisite! Missing courses from one of the following: " + prereq[j].toString(),
                    'info': prereq[j].toString()
                })
            }
        }
    }

    //check for coreq
    for(let i=0;i<future.length;i++){
        if(!(future[i]['name'] in data)){
            var errorMessage = future[i]['name'] + " has no previous information"
            if(!(missingInfo.includes(future[i]['name']))){
                errorCourses.push({
                    'type': 0,
                    'course': future[i]['name'],
                    'message': errorMessage
                })
                missingInfo.push(future[i]['name'])
            }
            continue
        }
        var coreq = data[future[i]['name']][0]["coreq"]
        if(coreq === undefined){
            continue
        }
        var coCourses = []
        for(let j=0;k<future.length;j++){
            if(future[j]['semester'] == future[i]['semester'] && future[j]['year'] == future[i]['year']){
                coCourses.push(future[j]['name'])
            }
        }
        for(let k=0;k<coreq;k++){
            if(!coCourses.includes(coreq[k])){
                errorCourses.push({
                    'type': 2,
                    'course': future[i]['name'],
                    'message': future[i]['name'] + ' needs corequisite! Missing: ' + coreq.toString(),
                    'info': coreq.toString()
                })
            }
        }
    }

    //check for mutex
    var allCourses = []
    for(let i=0;i<info.length;i++){
            var courseName = info[i]['courseInfo']['cField'] + ' ' + info[i]['courseInfo']['cNum'];
            allCourses.push(courseName)
    }

    for(let i=0;i<allCourses.length;i++){
        if(!(allCourses[i] in data)){
            var errorMessage = allCourses[i] + " has no previous information"
            if(!(missingInfo.includes(allCourses[i]))){
                errorCourses.push({
                    'type': 0,
                    'course': allCourses[i],
                    'message': errorMessage
                })
                missingInfo.push(allCourses[i])
            }
            continue
        }
        var muteEx = data[allCourses[i]][0]["exc"]
        if(muteEx !== undefined){
            for(let k=0;k<muteEx.length;k++){
                if(allCourses.includes(muteEx[k])){
                    errorCourses.push({
                        'type': 3,
                        'message': allCourses[i] + " and " + muteEx[k] + " are mutally exclusive!",
                        'info': [allCourses[i], muteEx[k]]
                    })
                }
            }
        }
    }

    var creditList = []
    //check for credit
    for(let i=0;i<future.length;i++){
        if(!(future[i]['name'] in data)){
            var errorMessage = future[i]['name'] + " has no previous information"
            if(!(missingInfo.includes(future[i]['name']))){
                errorCourses.push({
                    'type': 0,
                    'course': future[i]['name'],
                    'message': errorMessage
                })
                missingInfo.push(future[i]['name'])
            }
            continue
        }
        var sum = 0
        for(let j=0;j<future.length;j++){
            if(!(future[j]['name'] in data)){
                var errorMessage = future[j]['name'] + " has no previous information"
                if(!(missingInfo.includes(future[j]['name']))){
                    errorCourses.push({
                        'type': 0,
                        'course': future[j]['name'],
                        'message': errorMessage
                    })
                    missingInfo.push(future[j]['name'])
                }
                continue
            }
            if(future[j]['semester'] == future[i]['semester'] && future[j]['year'] == future[i]['year']){
                sum += parseInt(data[future[j]['name']][0]['credit'])
            }
        }
        var tempDict = {
            'type': 4,
            'message': "Year " + future[i]['year'] + " Semester " + future[i]['semester'] + " credit hour exceeding 18",
            'info': future[i]['year'].toString()+future[i]['semester'].toString()
        }
        if(sum > 18 && !creditList.includes(future[i]['year'].toString()+future[i]['semester'].toString())){
            creditList.push(future[i]['year'].toString()+future[i]['semester'].toString())
            errorCourses.push(tempDict)
        }
    }
    
    //group course by time
    var allTimeCourse = []
    for(let i=0;i<info.length;i++){
        var courseName = info[i]['courseInfo']['cField'] + ' ' + info[i]['courseInfo']['cNum'];
        var dict = {'name': courseName, 'semester':info[i]['semesterPos'], 'year':info[i]['yearPos']}
        allTimeCourse.push(dict)

    }


    var missingTimeCourse = []
    var timeFrame = []
    var timeCourse = {}
    for(let i=0;i<allTimeCourse.length;i++){
        if(!(allTimeCourse[i]['name'] in data)){
            var errorMessage = allTimeCourse[i]['name'] + " has no previous information"
            if(!(missingInfo.includes(allTimeCourse[i]['name']))){
                errorCourses.push({
                    'type': 0,
                    'course': allTimeCourse[i]['name'],
                    'message': errorMessage
                })
                missingInfo.push(allTimeCourse[i]['name'])
            }
            missingTimeCourse.push(allTimeCourse[i])
            continue
        }
        var time = (allTimeCourse[i]['year']-1).toString() + (allTimeCourse[i]['semester']-1).toString()
        if(timeFrame.includes(time)){
            timeCourse[time].push(allTimeCourse[i]['name'])
        } else {
            timeFrame.push(time)
            timeCourse[time] = []
            timeCourse[time].push(allTimeCourse[i]['name'])
        }
    }

    var scheduleTable = {}

    //get course objects
    for(var key in timeCourse){
        var semester = key[1]
        var objs = []
        for(let i=0;i<timeCourse[key].length;i++){
            for(let j=0;j<data[timeCourse[key][i]].length;j++){  
                if(data[timeCourse[key][i]][j]['semester'] == semester){ 
                    objs.push(data[timeCourse[key][i]][j])
                }
            }
        }

        var result = scheduling(objs, [])
        var semesterSchedule = result[0]

        for(let i=0;i<result[0].length;i++){
            if(result[0][i]['prob'] < 0.3){
                errorCourses.push({
                    "type": 5,
                    "course": result[0][i]['name'],
                    'message': result[0][i]['name'] + " is unlikely to happen in this semester"
                })
            }
        }
        for(let i=0;i<timeCourse[key].length;i++){
            flag = false
            for(let j=0;j<result[0].length;j++){
                if(timeCourse[key][i] == result[0][j]['name']){
                    flag = true
                    break
                }
            }
            if(!flag){
                errorCourses.push({
                    "type": 5,
                    "course": timeCourse[key][i],
                    'message': timeCourse[key][i] + " is unlikely to happen in this semester"
                })
                var tempCourse = {...data[timeCourse[key][i]][0]}
                tempCourse['time'] = 'not certain'
                tempCourse['timeArray'] = []
                semesterSchedule.push(tempCourse)
            }
        }

        scheduleTable[key] = semesterSchedule

    }

    for(let i=0;i<missingTimeCourse.length;i++){
        var missingTime = (missingTimeCourse[i]['year']-1).toString() + (missingTimeCourse[i]['semester']-1).toString()
        var tempObj = {'classEval': 0, 'credit': 0, 'difficulty': 0, 'field': missingTimeCourse[i]['name'].split(' ')[0], 'instructorEval': 0, 'name': missingTimeCourse[i]['name'], 'prob': 0, 'semester': missingTimeCourse[i]['semester']-1, 'time': 'not certain', 'timeArray': [], 'weight': 0, 'workLoad': 0}
        if(missingTime in scheduleTable){
            scheduleTable[missingTime].push(tempObj)
        } else {
            scheduleTable[missingTime] = []
            scheduleTable[missingTime].push(tempObj)
        }
    }

    console.log(errorCourses)

    return([errorCourses, scheduleTable])

}

function scheduling(courseList, existList){
    if(courseList.length == 0){
        return [[...existList], 0]
    }
    var temp1 = [...courseList]
    var added = temp1.pop()
    var temp2 = [...existList]
    temp2.push(added)
    
    var result1 = scheduling(updateList([...temp1], added), [...temp2])
    var result2 = scheduling([...temp1], [...existList])
    var addedProb = added['prob']
    if (addedProb >= 1.0){
        addedProb = 1.0
    }
    if(result1[1] +  addedProb > result2[1]){
        return [result1[0],  addedProb + result1[1]]
    }
    else{
        return [result2[0], result2[1]]
    }
}

function updateList(courseList, addedCourse){

    //remove duplicate
    var temp4 = []
    for(let i=0; i<courseList.length;i++){
        if(courseList[i]['name'] != addedCourse['name']){
            temp4.push(courseList[i])
        }
    }

    //remove conflict
    var temp3 = []
    var addedTime = addedCourse['timeArray']
    for(let i=0;i<temp4.length;i++){
        var timeArray = temp4[i]['timeArray']
        var flag2 = true
        for(let j=0;j<timeArray.length;j++){
            var flag = true
            for(let k=0;k<addedTime.length;k++){
                if((timeArray[j][0]>=addedTime[k][0]&&timeArray[j][0]<addedTime[k][1])||(timeArray[j][1]>addedTime[k][0]&&timeArray[j][1]<=addedTime[k][1])){
                    flag = false
                    break
                }
            }
            if(!flag){
                flag2 = false
                break
            }
        }
        if(flag2){
            temp3.push(temp4[i])
        }
    }
    return(temp3)
}