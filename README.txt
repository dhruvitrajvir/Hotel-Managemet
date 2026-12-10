GRAND ROYALE LUXURY HOTEL MANAGEMENT SYSTEM (PMS)
===================================================
A complete, production-grade full-stack Hotel Management System built with:
- Backend: Python 3 & Django 6 + Django REST Framework (DRF) + django-cors-headers
- Database: SQLite (default zero-config) & MySQL ready (`mysqlclient` / `mysql-connector-python`)
- Frontend: HTML5, CSS3 Luxury Design System, Vanilla JavaScript with live backend API sync

PROJECT STRUCTURE:
-----------------
hotel_management/
│
├── manage.py                          -> Django project CLI runner
├── db.sqlite3                         -> Seeded SQLite Database
│
├── hotel_core/                        -> Django Project Configuration
│   ├── settings.py                    -> Config with DRF, CORS, SQLite/MySQL
│   ├── urls.py                        -> Root routing (Admin + REST APIs + Frontend)
│   ├── wsgi.py                        -> WSGI gateway for production servers
│   └── asgi.py                        -> ASGI gateway
│
├── api/                               -> Core PMS Django Application
│   ├── models.py                      -> Room, Customer (CRM), Booking, Payment, PropertySetting
│   ├── serializers.py                 -> ModelSerializers with automatic calculations
│   ├── views.py                       -> DRF ViewSets, Dashboard Stats, Analytics, Folio, Auth
│   ├── urls.py                        -> API routing (/api/rooms, /api/bookings, etc.)
│   ├── admin.py                       -> Customized Django Admin with color status badges & actions
│   └── management/commands/
│       └── seed_data.py               -> 1-click initial database seeder
│
├── index.html                         -> Login Portal with Staff & Guest 1-click selectors
├── user-panel.html                    -> Guest Experience Portal & User Panel (Booking, Digital Key, In-Room Dining, Folio)
├── dashboard.html                     -> Executive Operations Dashboard
├── rooms.html                         -> Suite & Room Inventory Management
├── bookings.html                      -> Reservation Ledger & Folio Generator
├── customers.html                     -> Guest Directory & CRM
├── payments.html                      -> Billing, Ledger & Tax Invoice Printer
├── reports.html                       -> Analytics & Financial Auditing
├── profile.html                       -> Property Configuration & Staff Roles
│
├── css/style.css                      -> Unified Luxury CSS Design System (Light/Dark mode)
├── js/app.js                          -> Frontend engine with live Django REST API synchronization
└── js/user-panel.js                   -> Guest portal engine (Digital NFC key, suite booking, service orders, folio)

===================================================
HOW TO RUN THE BACKEND & APPLICATION:
===================================================

1. RUN DJANGO SERVER (RECOMMENDED):
   In the project directory, run:
   > python manage.py runserver 8000

   Then open your browser to:
   - Web App / Login:   http://127.0.0.1:8000/
   - Guest User Panel:  http://127.0.0.1:8000/user-panel.html
   - Dashboard:         http://127.0.0.1:8000/dashboard.html
   - Django Admin:      http://127.0.0.1:8000/admin/
   - REST API Root:     http://127.0.0.1:8000/api/

2. DEMO CREDENTIALS:
   - Guest User Panel:  1-click select (Dr. Sunita Rao, Rahul Patel, Elena Rostova) or email
   - Django Admin:      admin / admin123
   - Reception Desk:    reception / hotel123
   - General Manager:   manager / manager123

3. RE-SEEDING INITIAL DATA:
   To reset and reload sample rooms, guests, bookings, and payments:
   > python manage.py seed_data

4. HOW TO SWITCH FROM SQLITE TO MYSQL:
   Open `hotel_core/settings.py` and set:
   USE_MYSQL = True
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.mysql',
           'NAME': 'hotel_management_db',
           'USER': 'root',
           'PASSWORD': 'your_mysql_password',
           'HOST': 'localhost',
           'PORT': '3306',
       }
   }
   Then run:
   > python manage.py migrate
   > python manage.py seed_data

===================================================
REST API ENDPOINTS SPECIFICATION:
===================================================
- GET   /api/dashboard/stats/          -> Real-time KPIs, room matrix & recent arrivals
- GET   /api/rooms/                    -> List suites (supports ?floor= & ?status= & ?search=)
- POST  /api/rooms/                    -> Create new room
- POST  /api/rooms/<id>/set-status/    -> Quick update room status (available, cleaning, occupied)
- GET   /api/bookings/                 -> List reservations (supports ?status= & ?search=)
- POST  /api/bookings/                 -> Create new reservation (auto calculates nights & amount)
- POST  /api/bookings/<id>/check-in/   -> Check-in guest & auto-occupies room
- POST  /api/bookings/<id>/check-out/  -> Check-out guest & schedules room for cleaning
- POST  /api/bookings/<id>/cancel/     -> Cancel booking & frees room
- GET   /api/bookings/<id>/folio/      -> Structured itemized tax invoice data
- GET   /api/customers/                -> Guest CRM list (supports ?tier= & ?search=)
- POST  /api/customers/                -> Enroll new guest
- GET   /api/payments/                 -> Audited transaction ledger
- POST  /api/payments/                 -> Record payment
- GET   /api/reports/analytics/        -> Revenue trends, room yield & channel breakdown
- GET   /api/settings/                 -> Hotel tax GSTIN & operational policies
- POST  /api/auth/login/               -> Staff terminal authentication
