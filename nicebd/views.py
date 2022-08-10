from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from asgiref.sync import sync_to_async
from .modelDeploy import new_sched
import json


# Create your views here.

@csrf_exempt
def front(request):
    data = json.loads(request.body.decode('utf-8'))
    print(data)
    print(request.method)
    if request.method == 'POST':
        res = JsonResponse(
            {'status': 'success', 'result': json.dumps(new_sched(), default=lambda o: o.__dict__)})
        res['Access-Control-Allow-Origin'] = '*'
        return res
    else:
        res = JsonResponse({'status': 'error', 'error': 'Not correct format.'})
        res['Access-Control-Allow-Origin'] = '*'
        return res


async_front = sync_to_async(front, thread_sensitive=False)
