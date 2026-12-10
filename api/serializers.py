from rest_framework import serializers
from .models import Room, Customer, Booking, Payment, PropertySetting, ServiceRequest, HotelFeedback
from decimal import Decimal

class RoomSerializer(serializers.ModelSerializer):
    current_guest = serializers.SerializerMethodField()

    class Meta:
        model = Room
        fields = [
            'id', 'room_number', 'room_type', 'floor', 'price_per_night',
            'status', 'capacity', 'bed_type', 'amenities', 'image_url',
            'current_guest', 'created_at', 'updated_at'
        ]

    def get_current_guest(self, obj):
        active_booking = obj.bookings.filter(status='Checked In').first()
        return active_booking.customer.name if active_booking else None


class CustomerSerializer(serializers.ModelSerializer):
    total_stays = serializers.ReadOnlyField()
    total_spent = serializers.ReadOnlyField()

    class Meta:
        model = Customer
        fields = [
            'id', 'customer_id', 'name', 'email', 'phone', 'city', 'country',
            'tier', 'id_proof_type', 'id_proof_number', 'id_verified',
            'notes', 'total_stays', 'total_spent', 'created_at'
        ]


class BookingSerializer(serializers.ModelSerializer):
    guest_name = serializers.CharField(source='customer.name', read_only=True)
    guest_email = serializers.CharField(source='customer.email', read_only=True)
    guest_phone = serializers.CharField(source='customer.phone', read_only=True)
    room_number = serializers.CharField(source='room.room_number', read_only=True)
    room_type = serializers.CharField(source='room.room_type', read_only=True)

    # For creation/updates via frontend forms
    customer_id = serializers.PrimaryKeyRelatedField(
        queryset=Customer.objects.all(), source='customer', write_only=True, required=False
    )
    room_id = serializers.PrimaryKeyRelatedField(
        queryset=Room.objects.all(), source='room', write_only=True, required=False
    )

    class Meta:
        model = Booking
        fields = [
            'id', 'booking_id', 'customer', 'customer_id', 'guest_name', 'guest_email',
            'guest_phone', 'room', 'room_id', 'room_number', 'room_type',
            'check_in', 'check_out', 'nights', 'guests_count', 'total_amount',
            'paid_amount', 'payment_status', 'status', 'special_requests',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['customer', 'room', 'nights', 'booking_id']

    def create(self, validated_data):
        # Auto calculate total_amount if not specified
        room = validated_data.get('room')
        check_in = validated_data.get('check_in')
        check_out = validated_data.get('check_out')

        if check_in and check_out:
            nights = max(1, (check_out - check_in).days)
            validated_data['nights'] = nights
            if 'total_amount' not in validated_data or not validated_data['total_amount']:
                validated_data['total_amount'] = nights * room.price_per_night

        booking = super().create(validated_data)

        # If checked in right away, mark room as occupied
        if booking.status == 'Checked In':
            room.status = 'occupied'
            room.save()

        # If payment made, create payment record
        if booking.paid_amount > Decimal('0.00'):
            Payment.objects.create(
                booking=booking,
                customer=booking.customer,
                amount=booking.paid_amount,
                payment_method='Credit Card / Advance',
                status='Paid'
            )

        return booking


class PaymentSerializer(serializers.ModelSerializer):
    guest_name = serializers.CharField(source='customer.name', read_only=True)
    room_number = serializers.CharField(source='booking.room.room_number', read_only=True)

    class Meta:
        model = Payment
        fields = [
            'id', 'transaction_id', 'invoice_no', 'booking', 'customer',
            'guest_name', 'room_number', 'amount', 'payment_method',
            'payment_date', 'status', 'notes'
        ]


class PropertySettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertySetting
        fields = '__all__'


class ServiceRequestSerializer(serializers.ModelSerializer):
    guest_name = serializers.CharField(source='customer.name', read_only=True)
    customer_id = serializers.PrimaryKeyRelatedField(
        queryset=Customer.objects.all(), source='customer', write_only=True, required=False
    )
    booking_id = serializers.PrimaryKeyRelatedField(
        queryset=Booking.objects.all(), source='booking', write_only=True, required=False
    )

    class Meta:
        model = ServiceRequest
        fields = [
            'id', 'request_id', 'customer', 'customer_id', 'booking', 'booking_id',
            'guest_name', 'room_number', 'category', 'item_title', 'details',
            'amount', 'status', 'created_at'
        ]
        read_only_fields = ['request_id', 'created_at', 'customer', 'booking']


class HotelFeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = HotelFeedback
        fields = [
            'id', 'guest_name', 'guest_email', 'room_type', 'rating',
            'category', 'comment', 'is_published', 'created_at'
        ]



