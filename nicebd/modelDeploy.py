import json
import os
from collections import defaultdict

class Course:

    def __init__(self, credit, field, name, semester, time: str, prob, classEval, workLoad, difficulty, instructorEval,
                 prereq, coreq, cross, exc):
        self.credit = credit
        self.field = field
        self.name = name
        self.semester = semester  # [0-10] for 8 semesters and 3 summers
        self.time = time  # a string time, eg 008:00-09:00 110:00-11:00
        if prob > 1.0:
            self.prob = 1.0 + (prob - 1.0) / 3
        else:
            self.prob = prob
        self.classEval = classEval
        self.workLoad = workLoad
        self.difficulty = difficulty
        self.instructorEval = instructorEval
        self.prereq = prereq
        self.coreq = coreq
        self.cross = cross
        self.exc = exc
        self.setTimeArray()
        self.weight = 0

    '''
    return time in an array of tuples of strings, in the form of semester[0-10] + date[0-6] + time
    '''

    def setTimeArray(self):
        temp = self.time.split()
        result = []
        for item in temp:
            day = item[0]
            time = item[1:]
            times = time.split('-')
            start = self.semester + day + times[0]
            end = self.semester + day + times[1]
            result.append((start, end))
        self.timeArray = result

    '''
    set the weight of the object
    '''

    def calculateWeight(self, target_diff, target_work, coeff1, coeff2, coeff3, coeff4, coeff5):
        workLoadWeight = 0
        if self.workLoad < target_work:
            workLoadWeight = coeff1 / ((self.workLoad - target_work) ** 2 * 0.5 + 1)
        else:
            workLoadWeight = coeff1 / ((self.workLoad - target_work) ** 2 + 1)

        instructWeight = self.instructorEval * coeff2

        classWeight = self.classEval * coeff3

        diffWeight = 0
        if self.difficulty < target_diff:
            diffWeight = coeff4 / ((self.difficulty - target_diff) ** 2 * 0.5 + 1)
        else:
            diffWeight = coeff4 / ((self.difficulty - target_diff) ** 2 * 0.5 + 1)
        self.weight = (workLoadWeight + instructWeight + classWeight + diffWeight) * self.prob * coeff5

    def __str__(self) -> str:
        return self.name + " " + str(self.timeArray)

    def __eq__(self, __o: object) -> bool:
        return (isinstance(__o, type(self)) and (self.name, self.semester, self.time) == (
        __o.name, __o.semester, __o.time))

    def __hash__(self) -> int:
        return hash((self.name, self.semester, self.time))

def model(inputCourse, existCourse, plan_start, plan_end):
    #These are inputs
    #inputCourse = ['COMP 140', 'MATH 221', 'PSYC 101', 'FWIS 100', 'SPAN 141', 'COMP 182', 'MATH 222', 'LING 200', 'CHIN 332', 'FWIS 165', 'FOTO 210', 'MATH 331', 'MATH 354', 'COMP 215', 'ECON 100', 'STAT 315', 'COMP 310', 'MATH 401', 'ELEC 220', 'COMP 322', 'MATH 356', 'COMP 321', 'MATH 381', 'COMP 382']
    #timeFrame = (0, 6)
    #existCourse = []
    timeFrame = (plan_start, plan_end)
    
    #coeffs
    coeff1 = 1
    coeff2 = 1
    coeff3 = 1
    coeff4 = 1
    coeff5 = 1
    target_diff = 2
    target_work = 2.5
    #read file
    # working_directory = os.getcwd()
    allDataF = open(os.path.join(os.path.dirname(os.path.realpath(__file__)), 'Rawdata/data.json'), encoding = 'utf-8')
    allData = json.load(allDataF)
    allDataF.close()
    #schedule
    def scheduling(courseObjects, courseList, existing, credit):
        if len(courseList) == 0:
            return existing, 0
        else:
            temp1 = courseList.copy()
            added = temp1.pop(0)
            temp2 = existing.copy()
            temp2.append(added)
            tempDict = credit.copy()
            tempDict[added.semester] += int(added.credit)
            exist1, addedWeight = scheduling(courseObjects, updateList(courseObjects, temp1, added, temp2, tempDict), temp2, tempDict)
            newWeight = added.weight + addedWeight
            exist2, noWeight = scheduling(courseObjects, temp1, existing.copy(), credit.copy())
            if newWeight > noWeight:
                return exist1, newWeight
            else:
                return exist2, noWeight
    #helper update function
    def updateList(courseObjects, courseList, addedCourse, existing, credit):
    #add coreq
        temp1 = courseList.copy()
        for item in addedCourse.coreq:
            temp1.append(courseObjects[item])

        '''
        #add avaliable, optimize using a reverse map in the future
        existName = []
        for item in existing:
            if not item.name in existName:
                existName.append(item.name)
        newCourses = []
        for key in courseObjects.keys():
            if not key in existName:
                preqlist = courseObjects[key][0].prereq
                if len(preqlist) == 0:
                    continue
                flag1 = True
                for list1 in preqlist:
                    flag2 = False
                    for preqs in list1:
                        if preqs in existName:
                            flag2 = True
                            break
                    if not flag2:
                        flag1 = False
                        break
                if flag1:
                    newCourses.append(courseObjects[key][0].name)

        for name in newCourses:
            temp1.extend(courseObjects[name])
        '''

        #remove credit
        temp3 = []
        for item in temp1:
            if credit[item.semester] + int(item.credit) < 18:
                temp3.append(item)
        temp2 = []
        #remove duplicate
        for item in temp3:
            if not item.name == addedCourse.name:
                temp2.append(item)

        #remove conflict
        temp1 = temp2.copy()
        temp2 = []
        addedTime = addedCourse.timeArray
        for item in temp1:
            timeArray = item.timeArray
            flag2 = True
            for time1 in timeArray:
                flag = True
                for time2 in addedTime:
                    if (time1[0] >= time2[0] and time1[0] < time2[1]) or (time1[1] > time2[0] and time1[1] <= time2[1]):
                        flag = False
                        break
                if not flag:
                    flag2 = False
                    break
            if flag2:
                temp2.append(item)
        return temp2
    def addNewCourse(courseObjects, existCourse):
        courseList = []
        for key in courseObjects.keys():
            for item in courseObjects[key]:
                preqList = item.prereq
                flag2 = True
                for item1 in preqList:
                    flag = False
                    for item2 in item1:
                        if item2 in existCourse:
                            flag = True
                            break
                    if not flag:
                        flag2 = False
                if flag2:
                    courseList.append(item)
        return courseList
    def setWeight(courseObjects, coeff1, coeff2, coeff3, coeff4, coeff5, target_work, target_diff):
        for key in courseObjects.keys():
            for item in courseObjects[key]:
                item.calculateWeight(target_diff, target_work, coeff1, coeff2, coeff3, coeff4, coeff5)
    def sortFunc(e):
        return e['prob']
    def getCourseObjects(input, timeFrame, thresh):
        result = defaultdict(list)
        for key in allData.keys():
            if key in input:
                sortedList = allData[key]
                sortedList.sort( reverse=True,key=sortFunc)
                filterdList = list(filter(lambda c:int(c['semester'])>=timeFrame[0] and int(c['semester'])<=timeFrame[1], sortedList))
                for i in range(min(thresh, len(filterdList))):
                    a = filterdList[i]
                    result[key].append(Course(a['credit'], a['field'], a['name'], a['semester'], a['time'], a['prob'], a['classEval'], a['workLoad'], a['difficulty'], a['instructorEval'], a['prereq'], a['coreq'], a['cross'], a['exc']))
        return result

    def wrap():
        inputNew = inputCourse.copy()
        existNew = existCourse.copy()
        ultResult = set()
        ultScore = 0
        for i in range(timeFrame[0], timeFrame[1]+1):
            thresh = 3
            if(len(inputNew) < 15):
                thresh = 5
            courseObjects = getCourseObjects(inputNew, (i, i), thresh)
            setWeight(courseObjects, coeff1, coeff2, coeff3, coeff4, coeff5, target_work, target_diff)
            testList = addNewCourse(courseObjects, existNew)
            result, score= scheduling(courseObjects, testList, list(ultResult), defaultdict(int))
            ultResult = ultResult.union(set(result))
            existSet = set(existNew)
            for item in ultResult:
                existSet.add(item.name)
            existNew = list(existSet)
            for item in inputNew.copy():
                if item in existNew:
                    inputNew.remove(item)
            ultScore += score
        return ultResult

    rawResult = wrap()
    trueResult = defaultdict(list)
    added = []
    for item in rawResult:
        timeInfo = item.semester
        trueResult[timeInfo].append(item)
        added.append(item.name)

    missed = []
    for item in inputCourse:
        if not item in added:
            missed.append(item)
    return trueResult, missed

def do_GET(self):
    result, missed = self.model()

def new_sched(inputCourse, existCourse, plan_start, plan_end):
    result, missed = model(inputCourse, existCourse, plan_start, plan_end)
    print(result, missed)
    return {'table': result, 'missed': missed}
