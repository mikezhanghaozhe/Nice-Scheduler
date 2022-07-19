import copy
import json
from collections import defaultdict
from time_convert import get_time_dict

crs_predict_time_fall = defaultdict(list)
crs_predict_time_spring = defaultdict(list)
crs_predict_time_summer = defaultdict(list)

crs_predict_term = defaultdict(lambda: defaultdict(dict))


def get_time(info):
    tmp = info.split(', ')
    res = []
    for i in range(len(tmp)):
        slot = tmp[i].split(' ')
        if slot[0] == 'TBA':
            # res.append('TBA TBA')
            pass
        elif slot[0] == 'FULLY':
            # res.append('FULLY ONLINE')
            pass
        else:
            res.append(slot[0] + ' ' + slot[1] + ' ' + slot[2] + ' ' + slot[3])
    return res


def get_weekday(info):
    res = info.split(' ')[-1]
    if len(res) == 0:
        print('oh no')
    # if len(res) > 1 and (res != 'MWF' and res != 'TR' and res != 'MW'):
    #     print(res)
    return res


f = open('meeting.json', 'r')
mt = json.load(f)
terms_fall = ['2018_Fall', '2019_Fall', '2021_Fall']
terms_spring = ['2018_Spring', '2019_Spring', '2020_Spring']
terms_summer = ['2018_Summer', '2019_Summer', '2020_Summer']
# for i in terms_spring:
#     for crs in mt[i]:
#         if len(crs) > 0 and crs[0] == 'COMP 322':
#             print(crs)

crs_time_fall = defaultdict(lambda: defaultdict(int))
fall_occur = defaultdict(int)
crs_time_spring = defaultdict(lambda: defaultdict(int))
spring_occur = defaultdict(int)
crs_time_summer = defaultdict(lambda: defaultdict(int))
summer_occur = defaultdict(int)

for i in terms_fall:
    for crs in mt[i]:
        if len(crs) > 0:
            for slot in get_time(crs[1]):
                crs_time_fall[crs[0]][slot] += 1

for i in terms_spring:
    for crs in mt[i]:
        if len(crs) > 0:
            for slot in get_time(crs[1]):
                crs_time_spring[crs[0]][slot] += 1

for i in terms_summer:
    for crs in mt[i]:
        if len(crs) == 2:
            for slot in get_time(crs[1]):
                crs_time_summer[crs[0]][slot] += 1

# print(crs_time_spring['COMP 310'])
#
# print(crs_time_spring['ECON 203'])
# print(crs_time_fall['ECON 203'])
num = 0
for crs in crs_time_spring:
    crs_predict_term[crs]['isSpring'] = True
    t = []
    single = True
    for slot in crs_time_spring[crs]:
        # if len(crs_time_spring[crs]) < 2:
        # print(crs, crs_time_spring[crs])
        if crs_time_spring[crs][slot] >= 3 or len(crs_time_spring[crs]) < 2:
            t.append(slot)
            if len(get_weekday(slot)) != 1:
                single = False
    if len(t) == 0:
        num += 1
    else:
        if not single:
            for slot in t:
                if len(get_weekday(slot)) == 1: t.remove(slot)
    crs_predict_time_spring[crs] = t
print(num)
print(len(crs_time_spring))

num = 0
for crs in crs_time_fall:
    crs_predict_term[crs]['isFall'] = True
    t = []
    single = True
    for slot in crs_time_fall[crs]:
        if crs_time_fall[crs][slot] >= 3 or len(crs_time_fall[crs]) < 2:
            t.append(slot)
            if len(get_weekday(slot)) != 1:
                single = False
    if len(t) == 0:
        num += 1
    else:
        if not single:
            for slot in copy.deepcopy(t):
                if len(get_weekday(slot)) == 1:
                    t.remove(slot)
    crs_predict_time_fall[crs] = t
print(num)
print(len(crs_time_fall))

num = 0
for crs in crs_time_summer:
    crs_predict_term[crs]['isSummer'] = True
    t = []
    single = True
    for slot in crs_time_summer[crs]:
        if crs_time_summer[crs][slot] >= 3 or len(crs_time_summer[crs]) < 2:
            t.append(slot)
            if len(get_weekday(slot)) != 1:
                single = False
    if len(t) == 0:
        num += 1
    else:
        if not single:
            for slot in t:
                if len(get_weekday(slot)) == 1: t.remove(slot)
    crs_predict_time_summer[crs] = t

for crs in crs_predict_term:
    lst = ['isSpring', 'isSummer', 'isFall']
    for term in lst:
        if term not in crs_predict_term[crs].keys():
            crs_predict_term[crs][term] = False

# format
for crs in crs_predict_time_fall:
    for i in range(len(crs_predict_time_fall[crs])):
        crs_predict_time_fall[crs][i] = get_time_dict(crs_predict_time_fall[crs][i])[0][0]

for crs in crs_predict_time_spring:
    for i in range(len(crs_predict_time_spring[crs])):
        crs_predict_time_spring[crs][i] = get_time_dict(crs_predict_time_spring[crs][i])[0][0]

for crs in crs_predict_time_summer:
    for i in range(len(crs_predict_time_summer[crs])):
        crs_predict_time_summer[crs][i] = get_time_dict(crs_predict_time_summer[crs][i])[0][0]


print(crs_predict_time_fall['MATH 212'])
print(crs_predict_time_summer['MATH 355'])
print(crs_predict_time_spring['PHYS 112'])
print(crs_predict_term['PHYS 112'])

f1 = open('./crs_predict_fall.json', 'w')
f2 = open('./crs_predict_spring.json', 'w')
f3 = open('./crs_predict_summer.json', 'w')
f4 = open('./crs_predict_term.json', 'w')
json.dump(crs_predict_time_fall, f1)
json.dump(crs_predict_time_spring, f2)
json.dump(crs_predict_time_summer, f3)
json.dump(crs_predict_term, f4)
