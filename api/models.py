from django.db import models
from django.utils import timezone
from decimal import Decimal
import random

class Room(models.Model):
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('occupied', 'Occupied'),
        ('cleaning', 'Cleaning / Turndown'),
        ('maintenance', 'Maintenance'),
    ]

    room_number = models.CharField(max_length=10, unique=True, help_text="e.g. 101, 201")
    room_type = models.CharField(max_length=100, help_text="e.g. Deluxe Ocean Suite, Royal Penthouse")
    floor = models.IntegerField(default=1)
    price_per_night = models.DecimalField(max_digits=10, decimal_places=2, help_text="Price in INR")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    capacity = models.IntegerField(default=2)
    bed_type = models.CharField(max_length=100, default='1 King Bed')
    amenities = models.JSONField(default=list, blank=True, help_text="List of amenities: ['WiFi', 'Ocean View', ...]")
    image_url = models.URLField(max_length=500, blank=True, help_text="Room interior image URL")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['floor', 'room_number']
        verbose_name = 'Room & Suite'
        verbose_name_plural = 'Rooms & Suites'

    def __str__(self):
        return f"Room {self.room_number} - {self.room_type} ({self.get_status_display()})"


class Customer(models.Model):
    TIER_CHOICES = [
        ('VIP Platinum', 'VIP Platinum'),
        ('Gold', 'Gold'),
        ('Silver', 'Silver'),
        ('Standard', 'Standard'),
    ]

    customer_id = models.CharField(max_length=20, unique=True, blank=True)
    name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=30)
    city = models.CharField(max_length=100, default='Mumbai')
    country = models.CharField(max_length=100, default='India')
    tier = models.CharField(max_length=30, choices=TIER_CHOICES, default='Silver')
    id_proof_type = models.CharField(max_length=50, default='Passport / Aadhar')
    id_proof_number = models.CharField(max_length=50, blank=True)
    id_verified = models.BooleanField(default=True)
    password = models.CharField(max_length=128, blank=True, default='', help_text="Hashed guest account password")
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Guest (CRM)'
        verbose_name_plural = 'Guests (CRM)'

    def save(self, *args, **kwargs):
        if not self.customer_id:
            self.customer_id = f"C-{random.randint(100, 999)}"
        super().save(*args, **kwargs)

    @property
    def total_stays(self):
        return self.bookings.filter(status__in=['Checked In', 'Checked Out']).count()

    @property
    def total_spent(self):
        total = self.bookings.filter(payment_status='Paid').aggregate(models.Sum('total_amount'))['total_amount__sum']
        return total or Decimal('0.00')

    def __str__(self):
        return f"{self.name} ({self.tier}) - {self.phone}"


class Booking(models.Model):
    STATUS_CHOICES = [
        ('Confirmed', 'Confirmed'),
        ('Checked In', 'Checked In'),
        ('Checked Out', 'Checked Out'),
        ('Cancelled', 'Cancelled'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('Paid', 'Paid'),
        ('Partial', 'Partial'),
        ('Pending', 'Pending'),
    ]

    booking_id = models.CharField(max_length=20, unique=True, blank=True)
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='bookings')
    room = models.ForeignKey(Room, on_delete=models.PROTECT, related_name='bookings')
    check_in = models.DateField()
    check_out = models.DateField()
    nights = models.IntegerField(default=1)
    guests_count = models.IntegerField(default=2)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    paid_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='Pending')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Confirmed')
    special_requests = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Reservation'
        verbose_name_plural = 'Reservations'

    def save(self, *args, **kwargs):
        if not self.booking_id:
            self.booking_id = f"B-{random.randint(1000, 9999)}"
        
        # Calculate nights automatically if dates exist
        if self.check_in and self.check_out:
            diff = (self.check_out - self.check_in).days
            self.nights = max(1, diff)
            
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Reservation {self.booking_id}: {self.customer.name} -> Room {self.room.room_number}"


class Payment(models.Model):
    STATUS_CHOICES = [
        ('Paid', 'Paid'),
        ('Partial', 'Partial'),
        ('Refunded', 'Refunded'),
    ]

    transaction_id = models.CharField(max_length=30, unique=True, blank=True)
    invoice_no = models.CharField(max_length=30, unique=True, blank=True)
    booking = models.ForeignKey(Booking, on_delete=models.SET_NULL, null=True, blank=True, related_name='payments')
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True, blank=True, related_name='payments')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    payment_method = models.CharField(max_length=60, default='UPI')
    payment_date = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Paid')
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-payment_date']
        verbose_name = 'Payment & Transaction'
        verbose_name_plural = 'Payments & Transactions'

    def save(self, *args, **kwargs):
        if not self.transaction_id:
            self.transaction_id = f"TXN-{random.randint(100, 999)}"
        if not self.invoice_no:
            count = Payment.objects.count() + 1
            self.invoice_no = f"INV-2026-{count:03d}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.invoice_no} ({self.transaction_id}) - ₹{self.amount} via {self.payment_method}"


class PropertySetting(models.Model):
    hotel_name = models.CharField(max_length=200, default='Grand Royale Palace & Luxury Resort')
    tagline = models.CharField(max_length=200, default='5-Star Forbes Certified Luxury Property')
    address = models.TextField(default='Marine Drive & Boulevard 10, Mumbai 400001')
    phone = models.CharField(max_length=50, default='+91 22 8899 7700')
    email = models.EmailField(default='concierge@grandroyale.com')
    gstin = models.CharField(max_length=50, default='27AAACG1234F1Z8')
    currency = models.CharField(max_length=10, default='₹')
    tax_rate = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('12.00'))
    check_in_time = models.CharField(max_length=20, default='14:00')
    check_out_time = models.CharField(max_length=20, default='11:00')

    class Meta:
        verbose_name = 'Property Configuration'
        verbose_name_plural = 'Property Configuration'

    def __str__(self):
        return self.hotel_name


class ServiceRequest(models.Model):
    CATEGORY_CHOICES = [
        ('dining', 'In-Room Dining'),
        ('housekeeping', 'Housekeeping & Amenities'),
        ('spa', 'Spa & Wellness'),
        ('concierge', 'Concierge & Transport'),
    ]
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Preparing', 'Preparing'),
        ('Delivered', 'Delivered / Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    request_id = models.CharField(max_length=30, unique=True, blank=True)
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='service_requests')
    booking = models.ForeignKey(Booking, on_delete=models.SET_NULL, null=True, blank=True, related_name='service_requests')
    room_number = models.CharField(max_length=10)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='dining')
    item_title = models.CharField(max_length=200)
    details = models.TextField(blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Guest Service Request'
        verbose_name_plural = 'Guest Service Requests'

    def save(self, *args, **kwargs):
        if not self.request_id:
            self.request_id = f"SRQ-{random.randint(1000, 9999)}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.request_id} - {self.item_title} (Room {self.room_number}) [{self.status}]"


class HotelFeedback(models.Model):
    guest_name = models.CharField(max_length=150)
    guest_email = models.EmailField(blank=True)
    room_type = models.CharField(max_length=100, default='Luxury Suite')
    rating = models.IntegerField(default=5, help_text="Rating from 1 to 5 stars")
    category = models.CharField(max_length=100, default='Overall Stay Experience')
    comment = models.TextField()
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Hotel Feedback'
        verbose_name_plural = 'Hotel Feedbacks'

    def __str__(self):
        return f"{self.guest_name} ({self.rating}★) - {self.category}"

