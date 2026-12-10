from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    RoomViewSet, CustomerViewSet, BookingViewSet, PaymentViewSet, ServiceRequestViewSet,
    HotelFeedbackViewSet,
    DashboardStatsAPIView, ReportsAnalyticsAPIView, PropertySettingAPIView,
    LoginAPIView, GuestAuthAPIView, UserRegisterAPIView, UserLoginAPIView
)

router = DefaultRouter()
router.register(r'rooms', RoomViewSet, basename='room')
router.register(r'customers', CustomerViewSet, basename='customer')
router.register(r'bookings', BookingViewSet, basename='booking')
router.register(r'payments', PaymentViewSet, basename='payment')
router.register(r'service-requests', ServiceRequestViewSet, basename='service-request')
router.register(r'feedbacks', HotelFeedbackViewSet, basename='feedback')

urlpatterns = [
    # Dashboard & Operational Stats
    path('dashboard/stats/', DashboardStatsAPIView.as_view(), name='dashboard-stats'),

    # Analytics & Reports
    path('reports/analytics/', ReportsAnalyticsAPIView.as_view(), name='reports-analytics'),

    # Hotel Property Settings
    path('settings/', PropertySettingAPIView.as_view(), name='property-settings'),

    # Authentication Endpoints
    path('auth/login/', LoginAPIView.as_view(), name='auth-login'),
    path('guest/auth/', GuestAuthAPIView.as_view(), name='guest-auth'),
    path('user/register/', UserRegisterAPIView.as_view(), name='user-register'),
    path('user/login/', UserLoginAPIView.as_view(), name='user-login'),
    path('guest/register/', UserRegisterAPIView.as_view(), name='guest-register'),
    path('guest/login/', UserLoginAPIView.as_view(), name='guest-login'),

    # CRUD ViewSets
    path('', include(router.urls)),
]

