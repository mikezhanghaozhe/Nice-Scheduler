import json

class Course:

    def __init__(self, credit, field, name, semester, time: str, prob, classEval, workLoad, difficulty, instructorEval, prereq, coreq, cross, exc):
        self.credit = credit
        self.field = field
        self.name = name
        self.semester = semester #[0-10] for 8 semesters and 3 summers
        self.time = time #a string time, eg 008:00-09:00 110:00-11:00
        if prob > 1.0:
            self.prob = 1.0 + (prob-1.0) / 3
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
            workLoadWeight = coeff1/((self.workLoad-target_work)**2*0.5+1)
        else:
            workLoadWeight = coeff1/((self.workLoad-target_work)**2+1)

        instructWeight = self.instructorEval*coeff2

        classWeight = self.classEval * coeff3

        diffWeight = 0
        if self.difficulty < target_diff:
            diffWeight = coeff4/((self.difficulty-target_diff)**2*0.5+1)
        else:
            diffWeight = coeff4/((self.difficulty-target_diff)**2*0.5+1)
        self.weight = (workLoadWeight + instructWeight + classWeight + diffWeight) * self.prob * coeff5

    def __str__(self) -> str:
        return self.name + " " + str(self.timeArray)

    def __eq__(self, __o: object) -> bool:
        return (isinstance(__o, type(self)) and (self.name, self.semester, self.time) == (__o.name, __o.semester, __o.time))

    def __hash__(self) -> int:
        return hash((self.name, self.semester, self.time))
