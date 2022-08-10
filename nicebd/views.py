from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from asgiref.sync import sync_to_async
from .modelDeploy import new_sched
import json


# Create your views here.

@csrf_exempt
def front(request):
    try:
        data = json.loads(request.body.decode('utf-8'))
        print(data)
    except:
        return JsonResponse({'status': 'error'})

    if (not 'inputCourse' in data) or (not 'existCourse' in data) 
            or (not 'plan_start' in data) or (not 'plan_end' in data):
        return JsonResponse({'status': 'error'})

    inputCourse = data['inputCourse']
    existCourse = data['existCourse']
    plan_start = data['plan_start']
    plan_end = data['plan_end']
    print(request.method)
    if request.method == 'POST':
        res = JsonResponse(
            {'status': 'success', 'result': json.dumps(new_sched(inputCourse, existCourse, plan_start, plan_end), default=lambda o: o.__dict__)})
        res['Access-Control-Allow-Origin'] = '*'
        return res
    else:
        res = JsonResponse({'status': 'error', 'error': 'Not correct format.'})
        res['Access-Control-Allow-Origin'] = '*'
        return res


async_front = sync_to_async(front, thread_sensitive=False)
