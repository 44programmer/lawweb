from django.shortcuts import render


def base1(request):
    return render(request, 'home.html')

def associates(request):
    return render(request, 'associate.html')

def tc(request):
    return render(request, 'tc.html')

def faq(request):
    return render(request, 'faq.html')

def qa(request):
    return render(request, 'qaforum.html')