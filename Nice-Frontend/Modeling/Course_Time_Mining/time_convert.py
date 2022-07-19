import json
from collections import defaultdict

num = 0
def get_time_dict(info):
    global num
    tmp = info.split(', ')
    res = []
    found = False
    for i in range(len(tmp)):
        slot = tmp[i].split(' ')
        a = {}
        if slot[0] == 'TBA':
            num += 1
            # res.append('TBA TBA')
            a['start'] = 'TBA'
            a['end'] = 'TBA'
            a['weekday'] = 'TBA'
            found = True
        elif slot[0] == 'FULLY':
            # res.append('FULLY ONLINE')
            a['start'] = 'FULLY ONLINE'
            a['end'] = 'FULLY ONLINE'
            a['weekday'] = 'FULLY ONLINE'
        else:
            # res.append(slot[0]+' '+slot[1]+' '+slot[2]+' '+slot[3])
            a['start'] = slot[0]
            a['end'] = slot[2]
            a['weekday'] = slot[3]
        res.append(a)
    return res, found


# f = open('meeting.json', 'r')
# mt = json.load(f)
# new_mt = {}
# for term in mt:
#     new_mt[term] = defaultdict(list)
#     for crs in mt[term]:
#         if len(crs) == 2:
#             new_mt[term][crs[0]].append(get_time_dict(crs[1])[0])
#             if get_time_dict(crs[1])[1]:
#                 print(crs)
#             # if crs[0] in new_mt[term].keys():
#             #     new_mt[term][crs[0]].append(get_time(crs[1]))
#             # else:
#             #     new_mt[term][crs[0]] = get_time(crs[1])
# for i in new_mt['2021_Spring']['COMP 322']:
#     print(i)
#
# g = open('new_mt.json', 'w')
# json.dump(new_mt, g)
# print(num)