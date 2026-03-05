from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.shortcuts import render
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib.auth.models import User, Group
from .models import Imagebox

def site1(request):
    return render(request,'test.html')
    
def login(request):
    return render(request, 'login.html')  

def setting(request):
    return render(request, 'settings.html') 

@login_required
def lib(request):
    images = Imagebox.objects.filter(user=request.user)
    return render(request, 'imglib.html', {"images": images})

@login_required
def upload_image(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    uploaded_file = request.FILES.get("image")
    if not uploaded_file:
        return JsonResponse({"error": "No image selected"}, status=400)

    image = Imagebox.objects.create(user=request.user, image1=uploaded_file)
    return JsonResponse(
        {
            "id": image.id,
            "image_url": image.image1.url,
        }
    )

@login_required
def delete_image(request, image_id):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    image = get_object_or_404(Imagebox, id=image_id, user=request.user)
    image.delete()
    return JsonResponse({"success": True})

def home(request):
    return render(request, 'home.html') 

def _is_admin(user):
    return user.is_staff or user.is_superuser

@login_required
@user_passes_test(_is_admin)
def admin_dashboard(request):
    context = {
        "user_count": User.objects.count(),
        "staff_count": User.objects.filter(is_staff=True).count(),
        "superuser_count": User.objects.filter(is_superuser=True).count(),
        "group_count": Group.objects.count(),
    }
    return render(request, "admin_dashboard.html", context)
