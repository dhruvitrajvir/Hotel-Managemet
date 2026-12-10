from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.utils import timezone
from decimal import Decimal
import datetime

from api.models import Room, Customer, Booking, Payment, PropertySetting

class Command(BaseCommand):
    help = 'Seeds initial 5-star luxury hotel PMS data into the database'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.NOTICE("Initializing Grand Royale PMS Database..."))

        # 1. Create Superuser 'admin' / 'admin123'
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@grandroyale.com', 'admin123')
            self.stdout.write(self.style.SUCCESS("[OK] Created Superuser: admin / admin123"))
        else:
            self.stdout.write(self.style.WARNING("Superuser 'admin' already exists."))

        # 2. Seed Property Settings
        setting, _ = PropertySetting.objects.get_or_create(
            id=1,
            defaults={
                'hotel_name': 'Grand Royale Palace & Luxury Resort',
                'tagline': '5-Star Forbes Certified Luxury Property',
                'address': 'Marine Drive & Boulevard 10, Mumbai 400001',
                'phone': '+91 22 8899 7700',
                'email': 'concierge@grandroyale.com',
                'gstin': '27AAACG1234F1Z8',
                'currency': '₹',
                'tax_rate': Decimal('12.00'),
                'check_in_time': '14:00',
                'check_out_time': '11:00'
            }
        )
        self.stdout.write(self.style.SUCCESS("[OK] Seeded Property Settings."))

        # 3. Seed Rooms & Suites
        rooms_data = [
            {
                'room_number': '101', 'room_type': 'Deluxe Ocean Suite', 'floor': 1,
                'price_per_night': Decimal('6500.00'), 'status': 'occupied', 'capacity': 2,
                'bed_type': '1 King Bed',
                'amenities': ['Ocean View', 'WiFi', 'Balcony', 'Smart TV', 'Mini Bar'],
                'image_url': 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '102', 'room_type': 'Executive Garden Suite', 'floor': 1,
                'price_per_night': Decimal('5200.00'), 'status': 'available', 'capacity': 2,
                'bed_type': '1 King Bed',
                'amenities': ['Garden View', 'WiFi', 'Bathtub', 'Smart TV'],
                'image_url': 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '103', 'room_type': 'Deluxe Twin Room', 'floor': 1,
                'price_per_night': Decimal('4500.00'), 'status': 'cleaning', 'capacity': 2,
                'bed_type': '2 Queen Beds',
                'amenities': ['WiFi', 'Workstation', 'Coffee Maker'],
                'image_url': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '104', 'room_type': 'Standard Premium', 'floor': 1,
                'price_per_night': Decimal('3800.00'), 'status': 'available', 'capacity': 1,
                'bed_type': '1 Queen Bed',
                'amenities': ['WiFi', 'AC', 'Smart TV'],
                'image_url': 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '201', 'room_type': 'Royal Sapphire Penthouse', 'floor': 2,
                'price_per_night': Decimal('18500.00'), 'status': 'available', 'capacity': 4,
                'bed_type': '2 Super King Beds',
                'amenities': ['Panoramic Terrace', 'Private Jacuzzi', 'Butler Service', 'Wine Cellar', 'WiFi'],
                'image_url': 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '202', 'room_type': 'Imperial Honeymoon Suite', 'floor': 2,
                'price_per_night': Decimal('12000.00'), 'status': 'occupied', 'capacity': 2,
                'bed_type': '1 Canopy King Bed',
                'amenities': ['Sunset View', 'Champagne Bar', 'Private Balcony', 'Jacuzzi'],
                'image_url': 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '203', 'room_type': 'Executive Suite', 'floor': 2,
                'price_per_night': Decimal('7800.00'), 'status': 'maintenance', 'capacity': 2,
                'bed_type': '1 King Bed',
                'amenities': ['City Skyline', 'Ergonomic Desk', 'Lounge Access'],
                'image_url': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '204', 'room_type': 'Deluxe Ocean Suite', 'floor': 2,
                'price_per_night': Decimal('6500.00'), 'status': 'available', 'capacity': 2,
                'bed_type': '1 King Bed',
                'amenities': ['Ocean View', 'WiFi', 'Balcony', 'Smart TV'],
                'image_url': 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '301', 'room_type': 'Presidential Sky Villa', 'floor': 3,
                'price_per_night': Decimal('26000.00'), 'status': 'occupied', 'capacity': 6,
                'bed_type': '3 King Beds',
                'amenities': ['Private Infinity Pool', '360 Rooftop View', 'Chef Kitchen', 'Personal Chauffeur'],
                'image_url': 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '302', 'room_type': 'Grand Diplomat Suite', 'floor': 3,
                'price_per_night': Decimal('14500.00'), 'status': 'occupied', 'capacity': 3,
                'bed_type': '1 King + 1 Day Bed',
                'amenities': ['High Security', 'Private Dining Room', 'Luxury Spa Bath'],
                'image_url': 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '303', 'room_type': 'Executive Ocean Suite', 'floor': 3,
                'price_per_night': Decimal('8500.00'), 'status': 'cleaning', 'capacity': 2,
                'bed_type': '1 King Bed',
                'amenities': ['Full Ocean Deck', 'Rain Shower', 'Espresso Machine'],
                'image_url': 'https://images.unsplash.com/photo-1540518614846-7ede433c4b18?auto=format&fit=crop&w=700&q=80'
            },
            {
                'room_number': '304', 'room_type': 'Sunset Studio Deluxe', 'floor': 3,
                'price_per_night': Decimal('6000.00'), 'status': 'available', 'capacity': 2,
                'bed_type': '1 Queen Bed',
                'amenities': ['Sunset Vista', 'WiFi', 'Modern Art Decor'],
                'image_url': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80'
            }
        ]

        rooms_map = {}
        for rdata in rooms_data:
            num = rdata.pop('room_number')
            room, _ = Room.objects.update_or_create(room_number=num, defaults=rdata)
            rooms_map[num] = room
        self.stdout.write(self.style.SUCCESS(f"[OK] Seeded {len(rooms_map)} Rooms & Suites."))

        # 4. Seed Customers (CRM)
        customers_data = [
            {
                'customer_id': 'C-101', 'name': 'Rahul Patel', 'email': 'rahul.patel@gmail.com',
                'phone': '+91 98765 43210', 'city': 'Ahmedabad', 'tier': 'VIP Platinum',
                'notes': 'Prefers ocean view suites. High floor.'
            },
            {
                'customer_id': 'C-102', 'name': 'Priya Shah', 'email': 'priya.shah@outlook.com',
                'phone': '+91 98765 01234', 'city': 'Gandhinagar', 'tier': 'Gold',
                'notes': 'Anniversary regular.'
            },
            {
                'customer_id': 'C-103', 'name': 'Amit Mehta', 'email': 'amit.mehta@techcorp.in',
                'phone': '+91 99887 76655', 'city': 'Vadodara', 'tier': 'VIP Platinum',
                'notes': 'Corporate account: TechCorp India.'
            },
            {
                'customer_id': 'C-104', 'name': 'Dr. Sunita Rao', 'email': 'sunita.rao@apollo.org',
                'phone': '+91 97123 45678', 'city': 'Mumbai', 'tier': 'VIP Platinum',
                'notes': 'Apollo Director. VIP car transfers.'
            },
            {
                'customer_id': 'C-105', 'name': 'Vikram Malhotra', 'email': 'vikram.m@investments.com',
                'phone': '+91 98220 11223', 'city': 'Bengaluru', 'tier': 'Gold',
                'notes': 'Late arrival preferred.'
            },
            {
                'customer_id': 'C-106', 'name': 'Elena Rostova', 'email': 'elena.r@luxurytravel.fr',
                'phone': '+33 6 12 34 56 78', 'city': 'Paris, France', 'tier': 'Silver',
                'notes': 'International concierge assistance.'
            }
        ]

        customers_map = {}
        for cdata in customers_data:
            cid = cdata.pop('customer_id')
            cust, _ = Customer.objects.update_or_create(customer_id=cid, defaults=cdata)
            customers_map[cid] = cust
        self.stdout.write(self.style.SUCCESS(f"[OK] Seeded {len(customers_map)} Guests in CRM."))

        # 5. Seed Bookings
        today = datetime.date(2026, 10, 4)
        bookings_data = [
            {
                'booking_id': 'B-1001', 'customer': customers_map['C-101'], 'room': rooms_map['101'],
                'check_in': today, 'check_out': today + datetime.timedelta(days=3),
                'nights': 3, 'guests_count': 2, 'total_amount': Decimal('19500.00'),
                'paid_amount': Decimal('19500.00'), 'payment_status': 'Paid', 'status': 'Checked In',
                'special_requests': 'VIP Gold Member. High floor requested.'
            },
            {
                'booking_id': 'B-1002', 'customer': customers_map['C-102'], 'room': rooms_map['202'],
                'check_in': today, 'check_out': today + datetime.timedelta(days=4),
                'nights': 4, 'guests_count': 2, 'total_amount': Decimal('48000.00'),
                'paid_amount': Decimal('24000.00'), 'payment_status': 'Partial', 'status': 'Checked In',
                'special_requests': 'Anniversary celebration. Complimentary wine.'
            },
            {
                'booking_id': 'B-1003', 'customer': customers_map['C-103'], 'room': rooms_map['302'],
                'check_in': today - datetime.timedelta(days=1), 'check_out': today + datetime.timedelta(days=2),
                'nights': 3, 'guests_count': 1, 'total_amount': Decimal('43500.00'),
                'paid_amount': Decimal('43500.00'), 'payment_status': 'Paid', 'status': 'Checked In',
                'special_requests': 'Corporate billing: TechCorp India.'
            },
            {
                'booking_id': 'B-1004', 'customer': customers_map['C-104'], 'room': rooms_map['301'],
                'check_in': today, 'check_out': today + datetime.timedelta(days=5),
                'nights': 5, 'guests_count': 4, 'total_amount': Decimal('130000.00'),
                'paid_amount': Decimal('130000.00'), 'payment_status': 'Paid', 'status': 'Checked In',
                'special_requests': 'VIP Platinum. Airport luxury transfer included.'
            },
            {
                'booking_id': 'B-1005', 'customer': customers_map['C-105'], 'room': rooms_map['201'],
                'check_in': today + datetime.timedelta(days=2), 'check_out': today + datetime.timedelta(days=6),
                'nights': 4, 'guests_count': 2, 'total_amount': Decimal('74000.00'),
                'paid_amount': Decimal('0.00'), 'payment_status': 'Pending', 'status': 'Confirmed',
                'special_requests': 'Late check-in expected around 10:00 PM.'
            },
            {
                'booking_id': 'B-1006', 'customer': customers_map['C-106'], 'room': rooms_map['102'],
                'check_in': today + datetime.timedelta(days=3), 'check_out': today + datetime.timedelta(days=7),
                'nights': 4, 'guests_count': 2, 'total_amount': Decimal('20800.00'),
                'paid_amount': Decimal('20800.00'), 'payment_status': 'Paid', 'status': 'Confirmed',
                'special_requests': 'International guest. Concierge assistance.'
            }
        ]

        bookings_map = {}
        for bdata in bookings_data:
            bid = bdata.pop('booking_id')
            booking, _ = Booking.objects.update_or_create(booking_id=bid, defaults=bdata)
            bookings_map[bid] = booking
        self.stdout.write(self.style.SUCCESS(f"[OK] Seeded {len(bookings_map)} Reservations."))

        # 6. Seed Payments
        payments_data = [
            {
                'transaction_id': 'TXN-901', 'invoice_no': 'INV-2026-001',
                'booking': bookings_map['B-1004'], 'customer': customers_map['C-104'],
                'amount': Decimal('130000.00'), 'payment_method': 'Corporate Card (Amex)',
                'status': 'Paid'
            },
            {
                'transaction_id': 'TXN-902', 'invoice_no': 'INV-2026-002',
                'booking': bookings_map['B-1002'], 'customer': customers_map['C-102'],
                'amount': Decimal('24000.00'), 'payment_method': 'UPI (Google Pay)',
                'status': 'Partial'
            },
            {
                'transaction_id': 'TXN-903', 'invoice_no': 'INV-2026-003',
                'booking': bookings_map['B-1001'], 'customer': customers_map['C-101'],
                'amount': Decimal('19500.00'), 'payment_method': 'Credit Card (Visa)',
                'status': 'Paid'
            },
            {
                'transaction_id': 'TXN-904', 'invoice_no': 'INV-2026-004',
                'booking': bookings_map['B-1003'], 'customer': customers_map['C-103'],
                'amount': Decimal('43500.00'), 'payment_method': 'Net Banking (HDFC)',
                'status': 'Paid'
            }
        ]

        for pdata in payments_data:
            tx = pdata.pop('transaction_id')
            Payment.objects.update_or_create(transaction_id=tx, defaults=pdata)
        self.stdout.write(self.style.SUCCESS("[OK] Seeded Payment Transactions."))

        self.stdout.write(self.style.SUCCESS("\n[SUCCESS] Grand Royale PMS Backend successfully initialized!"))
