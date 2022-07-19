import json
import time
from http.server import BaseHTTPRequestHandler
from datetime import datetime


f = open("Modeling/alterMemoFull.json", "r")
g = open("Modeling/Course_Time_Mining/crs_predict_term.json", "r")
fall = open("Modeling/Course_Time_Mining/crs_predict_fall.json")
spring = open("Modeling/Course_Time_Mining/crs_predict_spring.json")
alterMemoMap = json.load(f)
crsTermMap = json.load(g)
fallTime = json.load(fall)
springTime = json.load(spring)

print('good')

# Find the course prerequisites.


def findCrsPrereq(crn):
    prereq = []
    for key, value in alterMemoMap.items():
        if key[2:10] == crn:
            tmp = value
            tmp.append(key[14:22])
            prereq.append(tmp)
    return prereq


def convert_sched_format(front_sched):
    crs_lst = []
    for crs in front_sched:
        crs_lst.append(crs['courseInfo']['cField'] +
                       ' '+crs['courseInfo']['cNum'])
    return crs_lst

# Get the adjacent map according to the course prerequisites and return the error set.


def get_prereq_map(lst, p_map):
    err = {}
    for crs in lst:
        prereq = findCrsPrereq(crs)
        for i in range(len(prereq)):
            found = False
            for j in range(len(prereq[i])):
                if prereq[i][j] in lst:
                    found = True
                    p_map[lst.index(prereq[i][j])].append(lst.index(crs))
                    break
            if not found:
                # print(crs, prereq)
                if crs not in err:
                    err[crs] = []
                err[crs].append(prereq[i])
    return err


# Get the in-degree map.
def get_indeg(p_map):
    in_deg = [0] * len(p_map)
    for i in range(len(p_map)):
        for j in range(len(p_map[i])):
            in_deg[p_map[i][j]] += 1
    return in_deg


# Check if the course is offered in this term.
def checkSeme(crs, term):
    if crs not in crsTermMap:
        return True
    offered = True
    if term == 1:
        offered = crsTermMap[crs]['isSpring']
    elif term == 0:
        offered = crsTermMap[crs]['isFall']
    else:
        offered = crsTermMap[crs]['isSummer']
    return offered


# Check time conflict
def convertT(t):
    arr = t.split(":")
    arr[0] = int(arr[0])
    if arr[1].find("PM") != -1 and arr[0] != 12:
        arr[0] += 12
    arr[1] = int(arr[1][:2])
    return arr[0] * 60 + arr[1]


def isOverlap(time1, time2):
    week1 = time1['weekday']
    week2 = time2['weekday']
    sameday = False
    for i in week1:
        if week2.find(i) != -1:
            sameday = True
    if not sameday:
        return False
    if convertT(time1['start']) <= convertT(time2['start']) <= convertT(time1['end']) or\
            convertT(time1['start']) < convertT(time2['end']) and\
            convertT(time1['end']) >= convertT(time2['start']):
        return True
    return False


def toTimeLst(lst, seme):
    if seme % 3 == 0:
        predict = fallTime
    elif seme % 3 == 1:
        predict = springTime
    else:
        return []
    res = []
    for crs in lst:
        if crs not in predict or len(predict[crs]) == 0:
            continue
        res.append(predict[crs])
    return res


def backtrackTime(time_lst, slot_lst, idx, slot):
    if idx == len(time_lst):
        return True
    if slot == len(time_lst[idx]):
        return False
    cur_t = time_lst[idx][slot]
    for i in range(idx):
        if isOverlap(time_lst[i][slot_lst[i]], cur_t):
            return backtrackTime(time_lst, slot_lst, idx, slot+1)
    slot_lst[idx] = slot
    if not backtrackTime(time_lst, slot_lst, idx+1, 0):
        return backtrackTime(time_lst, slot_lst, idx, slot+1)
    return True


# Check if a list of courses is compatible in the given semester
def checkTime(lst, seme):
    t_lst = toTimeLst(lst, seme)
    if len(t_lst) == 0:
        return True
    for i in range(len(t_lst[0])):
        if backtrackTime(t_lst, [-1]*len(t_lst), 0, i):
            return True
    return False


# Convert from number to course name.
def convert_name(name_lst, lst):
    test_data = []
    for i in lst:
        test_data.append(name_lst[int(i)])
    return test_data


# Get all permutations of a list of courses
def perms(res: list, name_lst: list, lst: list, data: list, idx, i, p_len, seme):
    if idx == p_len:
        # Check time conflict in data
        # Limit the number of produced data
        if checkTime(convert_name(name_lst, data), seme):
            res.append(data[:])
        return
    if i >= len(lst):
        return
    if checkSeme(name_lst[lst[i]], seme):
        data[idx] = lst[i]
        perms(res, name_lst, lst, data, idx+1, i+1, p_len, seme)
    perms(res, name_lst, lst, data, idx, i+1, p_len, seme)


# Get all 0-in-degree courses.
def get_indeg_zeros(in_deg, visited):
    res = []
    for i in range(len(in_deg)):
        if in_deg[i] == 0 and not visited[i]:
            res.append(i)
    return res


def add_sched(res, ori_tb, name_lst, adj_map, in_deg, visited, tb, seme, seme_num, t_time, seconds):
    if seme % 3 == 2:
        add_sched(res, ori_tb, name_lst, adj_map, in_deg,
                  visited, tb, seme+1, seme_num, t_time, seconds)
        return
    if time.time() - t_time >= seconds or len(res) >= 1:
        return
    if seme == seme_num:
        for i in visited:
            if not i:
                return
        res.append(tb[:])
        return
    zeros = get_indeg_zeros(in_deg, visited)
    if len(zeros) == 0:
        res.append(tb[:])
        return
    ps = []
    p_len = 5 - len(ori_tb[seme])
    while len(ps) == 0:
        perms(ps, name_lst, zeros, [""]*p_len, 0, 0, p_len, seme % 3)
        if p_len == 1:
            break
        p_len -= 1
    if len(ps) == 0:
        # return
        tb[seme] = []
        add_sched(res, ori_tb, name_lst, adj_map, in_deg,
                  visited, tb, seme+1, seme_num, t_time, seconds)
    for element in ps:
        # comb_lst = element[:]
        # comb_lst.extend(ori_tb[seme])
        if not checkTime(element + ori_tb[seme], seme):
            continue
        # del comb_lst
        tb[seme] = element[:]
        for i in range(len(tb[seme])):
            tb[seme][i] = name_lst[tb[seme][i]]
        for i in range(len(element)):
            visited[element[i]] = True
            for ele in adj_map[element[i]]:
                in_deg[ele] -= 1
        add_sched(res, ori_tb, name_lst, adj_map, in_deg,
                  visited, tb, seme+1, seme_num, t_time, seconds)
        for i in range(len(element)):
            visited[element[i]] = False
            for ele in adj_map[element[i]]:
                in_deg[ele] += 1


def start_sched(lst):
    start_t = time.time()
    add_sched(lst[0], lst[1], lst[2], lst[3], lst[4], [False]
              * len(lst[2]), [[]]*12, 0, 12, start_t, lst[5])


def new_sched(name_lst):
    adj_map = []
    for _ in name_lst:
        adj_map.append([])
    get_prereq_map(name_lst, adj_map)
    in_deg = get_indeg(adj_map)
    res_dict = {}
    visited = [False] * len(name_lst)
    zeros = get_indeg_zeros(in_deg, visited)
    if len(zeros) == 0:
        return
    ps = []
    p_len = 5
    while len(ps) == 0:
        perms(ps, name_lst, zeros, [""]*p_len, 0, 0, p_len, 0)
        if p_len == 1:
            break
        p_len -= 1
    # Get 10 schedules
    to_proc = []
    for i in range(1):
        element = ps[0]
        tb = [[]] * 12
        tb[0] = element[:]
        for i in range(len(tb[0])):
            tb[0][i] = name_lst[tb[0][i]]
        for i in range(len(element)):
            visited[element[i]] = True
            for ele in adj_map[element[i]]:
                in_deg[ele] -= 1
        res_ele = []
        lst_ele = name_lst[:]
        for crs in tb[0]:
            lst_ele.remove(crs)
        prereq_ele = []
        for i in lst_ele:
            prereq_ele.append([])
        get_prereq_map(lst_ele, prereq_ele)
        indeg_ele = get_indeg(prereq_ele)
        to_proc.append((res_ele, tb, lst_ele, prereq_ele, indeg_ele, 3))

    def proc(lst):
        start_sched(lst)
        res_dict[tuple(lst[1][0])] = lst[0]

    for i in to_proc:
        proc(i)

    # with ThreadPool(10) as pool:
    #     pool.map(proc, tuple(to_proc))
    return res_dict


def produce_result(res_dict):
    res_tb = []
    for i in res_dict:
        if len(res_dict[i]) == 0:
            continue
        if len(res_dict[i]) >= 2:
            res_dict[i][-1][0] = list(i)
            res_tb.append(res_dict[i][-1])
        res_dict[i][0][0] = list(i)
        res_tb.append(res_dict[i][-1])
    return res_tb


# Let's create our 4-year plan from scratch.
def create_new_sched(name_lst):
    return produce_result(new_sched(convert_sched_format(name_lst)))


class handler(BaseHTTPRequestHandler):

    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'text/plain')
        self.end_headers()
        self.wfile.write(
            str(datetime.now().strftime('%Y-%m-%d %H:%M:%S')).encode())
        return

    def do_POST(self):
        content_len = int(self.headers.get('Content-Length'))
        post_body = self.rfile.read(content_len)
        data = json.loads(post_body.decode('utf-8'))
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps(create_new_sched(data)))
        return
