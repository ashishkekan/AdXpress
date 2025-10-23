from django.shortcuts import render, redirect
from django.http import JsonResponse
from .models import Design
import json

def index(request):
    return render(request, 'designer/index.html')

def editor(request):
    design_id = request.GET.get('design_id')
    design = None
    if design_id:
        design = Design.objects.get(id=design_id)
    return render(request, 'designer/editor.html', {'design': design})

def gallery(request):
    designs = Design.objects.all()
    return render(request, 'designer/gallery.html', {'designs': designs})

def save_design(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        name = data.get('name', 'Untitled')
        content = json.dumps(data.get('content'))
        design = Design.objects.create(name=name, content=content)
        return JsonResponse({'success': True, 'id': design.id})
    return JsonResponse({'success': False})
