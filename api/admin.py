from django.contrib import admin
from django.utils.html import format_html
from .models import Room, Customer, Booking, Payment, PropertySetting, ServiceRequest

admin.site.site_header = "Grand Royale Luxury Hotel & Resort PMS"
admin.site.site_title = "Grand Royale PMS"
admin.site.index_title = "Executive Property Management Portal"

@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ('room_number', 'room_type', 'floor', 'price_per_night', 'status_badge', 'bed_type')
    list_filter = ('status', 'floor', 'room_type')
    search_fields = ('room_number', 'room_type')
    ordering = ('floor', 'room_number')

    def status_badge(self, obj):
        colors = {
            'available': '#059669',
            'occupied': '#2563eb',
            'cleaning': '#d97706',
            'maintenance': '#e11d48'
        }
        color = colors.get(obj.status, '#64748b')
        return format_html(
            '<span style="background-color: {}; color: #fff; padding: 3px 10px; border-radius: 12px; font-weight: bold; font-size: 11px;">{}</span>',
            color, obj.get_status_display()
        )
    status_badge.short_description = 'Room Status'


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('customer_id', 'name', 'phone', 'email', 'city', 'tier_badge', 'total_stays_count', 'total_spent_val')
    list_filter = ('tier', 'city')
    search_fields = ('customer_id', 'name', 'email', 'phone')

    def tier_badge(self, obj):
        bg = '#1e293b' if 'Platinum' in obj.tier else ('#b45309' if 'Gold' in obj.tier else '#64748b')
        return format_html(
            '<span style="background-color: {}; color: #fff; padding: 2px 8px; border-radius: 10px; font-size: 11px;">{}</span>',
            bg, obj.tier
        )
    tier_badge.short_description = 'Loyalty Tier'

    def total_stays_count(self, obj):
        return f"{obj.total_stays} Stays"
    total_stays_count.short_description = 'Stays'

    def total_spent_val(self, obj):
        return f"₹{obj.total_spent:,.2f}"
    total_spent_val.short_description = 'LTV Spend'


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('booking_id', 'customer', 'room', 'check_in', 'check_out', 'nights', 'total_amount', 'status_badge', 'payment_status')
    list_filter = ('status', 'payment_status', 'check_in')
    search_fields = ('booking_id', 'customer__name', 'customer__phone', 'room__room_number')
    actions = ['mark_checked_in', 'mark_checked_out']

    def status_badge(self, obj):
        colors = {
            'Confirmed': '#059669',
            'Checked In': '#2563eb',
            'Checked Out': '#64748b',
            'Cancelled': '#e11d48',
        }
        color = colors.get(obj.status, '#64748b')
        return format_html(
            '<span style="background-color: {}; color: #fff; padding: 3px 9px; border-radius: 12px; font-size: 11px; font-weight: bold;">{}</span>',
            color, obj.status
        )
    status_badge.short_description = 'Status'

    @admin.action(description="Mark selected reservations as Checked In")
    def mark_checked_in(self, request, queryset):
        for b in queryset:
            b.status = 'Checked In'
            b.save()
            b.room.status = 'occupied'
            b.room.save()

    @admin.action(description="Mark selected reservations as Checked Out")
    def mark_checked_out(self, request, queryset):
        for b in queryset:
            b.status = 'Checked Out'
            b.save()
            b.room.status = 'cleaning'
            b.room.save()


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('invoice_no', 'transaction_id', 'customer', 'amount', 'payment_method', 'payment_date', 'status')
    list_filter = ('status', 'payment_method', 'payment_date')
    search_fields = ('invoice_no', 'transaction_id', 'customer__name')


@admin.register(PropertySetting)
class PropertySettingAdmin(admin.ModelAdmin):
    list_display = ('hotel_name', 'phone', 'email', 'gstin', 'tax_rate')


@admin.register(ServiceRequest)
class ServiceRequestAdmin(admin.ModelAdmin):
    list_display = ('request_id', 'customer', 'room_number', 'category', 'item_title', 'amount', 'status_badge', 'created_at')
    list_filter = ('status', 'category', 'created_at')
    search_fields = ('request_id', 'customer__name', 'room_number', 'item_title')

    def status_badge(self, obj):
        colors = {
            'Pending': '#d97706',
            'Preparing': '#2563eb',
            'Delivered': '#059669',
            'Cancelled': '#e11d48',
        }
        color = colors.get(obj.status, '#64748b')
        return format_html(
            '<span style="background-color: {}; color: #fff; padding: 2px 8px; border-radius: 10px; font-size: 11px;">{}</span>',
            color, obj.status
        )
    status_badge.short_description = 'Order Status'

