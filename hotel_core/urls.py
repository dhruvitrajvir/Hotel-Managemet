"""
URL Configuration for Grand Royale Hotel Management System.
"""
from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render
from django.conf import settings
from django.conf.urls.static import static
from pathlib import Path

# Helper view to serve existing HTML frontend pages directly via Django
def serve_page(template_name):
    def view(request):
        return render(request, template_name)
    return view

urlpatterns = [
    # Django Administration Panel
    path('admin/', admin.site.urls),

    # PMS REST API Endpoints
    path('api/', include('api.urls')),

    # Frontend Page Serving (Direct Access via Django Server)
    path('', serve_page('index.html'), name='login'),
    path('index', serve_page('index.html')),
    path('index/', serve_page('index.html')),
    path('index.html', serve_page('index.html')),

    path('dashboard', serve_page('dashboard.html')),
    path('dashboard/', serve_page('dashboard.html')),
    path('dashboard.html', serve_page('dashboard.html'), name='dashboard'),

    path('rooms', serve_page('rooms.html')),
    path('rooms/', serve_page('rooms.html')),
    path('rooms.html', serve_page('rooms.html'), name='rooms'),

    path('bookings', serve_page('bookings.html')),
    path('bookings/', serve_page('bookings.html')),
    path('bookings.html', serve_page('bookings.html'), name='bookings'),

    path('customers', serve_page('customers.html')),
    path('customers/', serve_page('customers.html')),
    path('customers.html', serve_page('customers.html'), name='customers'),

    path('payments', serve_page('payments.html')),
    path('payments/', serve_page('payments.html')),
    path('payments.html', serve_page('payments.html'), name='payments'),

    path('reports', serve_page('reports.html')),
    path('reports/', serve_page('reports.html')),
    path('reports.html', serve_page('reports.html'), name='reports'),

    path('profile', serve_page('profile.html')),
    path('profile/', serve_page('profile.html')),
    path('profile.html', serve_page('profile.html'), name='profile'),

    # User / Guest Panel Routes
    path('user-panel', serve_page('user-panel.html')),
    path('user-panel/', serve_page('user-panel.html')),
    path('user-panel.html', serve_page('user-panel.html'), name='user-panel'),

    path('guest-portal', serve_page('user-panel.html')),
    path('guest-portal/', serve_page('user-panel.html')),
    path('guest-portal.html', serve_page('user-panel.html'), name='guest-portal'),
]

# Static files routes
urlpatterns += static('/css/', document_root=settings.BASE_DIR / 'css')
urlpatterns += static('/js/', document_root=settings.BASE_DIR / 'js')
