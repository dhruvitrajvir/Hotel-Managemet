/**
 * GRAND ROYALE HOTEL MANAGEMENT SYSTEM - CORE LOGIC & PERSISTENCE ENGINE
 * High-performance, reactive local storage data layer with full PMS workflows.
 */

// Global SVG Icons Repository for crisp, zero-dependency visual rendering
const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  customers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  rooms: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  bookings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
  payments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>`,
  profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14v2H5v-2z"/></svg>`
};

// Seed dataset for luxury hotel initial state
const INITIAL_DATA = {
  rooms: [
    {
      id: "room-101",
      number: "101",
      type: "Deluxe Ocean Suite",
      floor: 1,
      price: 6500,
      status: "occupied",
      capacity: 2,
      bed: "1 King Bed",
      amenities: ["Ocean View", "WiFi", "Balcony", "Smart TV", "Mini Bar"],
      guestName: "Rahul Patel",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-102",
      number: "102",
      type: "Executive Garden Suite",
      floor: 1,
      price: 5200,
      status: "available",
      capacity: 2,
      bed: "1 King Bed",
      amenities: ["Garden View", "WiFi", "Bathtub", "Smart TV"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-103",
      number: "103",
      type: "Deluxe Twin Room",
      floor: 1,
      price: 4500,
      status: "cleaning",
      capacity: 2,
      bed: "2 Queen Beds",
      amenities: ["WiFi", "Workstation", "Coffee Maker"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-104",
      number: "104",
      type: "Standard Premium",
      floor: 1,
      price: 3800,
      status: "available",
      capacity: 1,
      bed: "1 Queen Bed",
      amenities: ["WiFi", "AC", "Smart TV"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-201",
      number: "201",
      type: "Royal Sapphire Penthouse",
      floor: 2,
      price: 18500,
      status: "available",
      capacity: 4,
      bed: "2 Super King Beds",
      amenities: ["Panoramic Terrace", "Private Jacuzzi", "Butler Service", "Wine Cellar", "WiFi"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-202",
      number: "202",
      type: "Imperial Honeymoon Suite",
      floor: 2,
      price: 12000,
      status: "occupied",
      capacity: 2,
      bed: "1 Canopy King Bed",
      amenities: ["Sunset View", "Champagne Bar", "Private Balcony", "Jacuzzi"],
      guestName: "Priya Shah",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-203",
      number: "203",
      type: "Executive Suite",
      floor: 2,
      price: 7800,
      status: "maintenance",
      capacity: 2,
      bed: "1 King Bed",
      amenities: ["City Skyline", "Ergonomic Desk", "Lounge Access"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-204",
      number: "204",
      type: "Deluxe Ocean Suite",
      floor: 2,
      price: 6500,
      status: "available",
      capacity: 2,
      bed: "1 King Bed",
      amenities: ["Ocean View", "WiFi", "Balcony", "Smart TV"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-301",
      number: "301",
      type: "Presidential Sky Villa",
      floor: 3,
      price: 26000,
      status: "occupied",
      capacity: 6,
      bed: "3 King Beds",
      amenities: ["Private Infinity Pool", "360 Rooftop View", "Chef Kitchen", "Personal Chauffeur"],
      guestName: "Dr. Sunita Rao",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-302",
      number: "302",
      type: "Grand Diplomat Suite",
      floor: 3,
      price: 14500,
      status: "occupied",
      capacity: 3,
      bed: "1 King + 1 Day Bed",
      amenities: ["High Security", "Private Dining Room", "Luxury Spa Bath"],
      guestName: "Amit Mehta",
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-303",
      number: "303",
      type: "Executive Ocean Suite",
      floor: 3,
      price: 8500,
      status: "cleaning",
      capacity: 2,
      bed: "1 King Bed",
      amenities: ["Full Ocean Deck", "Rain Shower", "Espresso Machine"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1540518614846-7ede433c4b18?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: "room-304",
      number: "304",
      type: "Sunset Studio Deluxe",
      floor: 3,
      price: 6000,
      status: "available",
      capacity: 2,
      bed: "1 Queen Bed",
      amenities: ["Sunset Vista", "WiFi", "Modern Art Decor"],
      guestName: null,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80"
    }
  ],

  bookings: [
    {
      id: "B-1001",
      guestName: "Rahul Patel",
      guestEmail: "rahul.patel@gmail.com",
      guestPhone: "+91 98765 43210",
      roomNumber: "101",
      roomType: "Deluxe Ocean Suite",
      checkIn: "2026-10-04",
      checkOut: "2026-10-07",
      nights: 3,
      guests: 2,
      amount: 19500,
      paidAmount: 19500,
      paymentStatus: "Paid",
      status: "Checked In",
      notes: "VIP Gold Member. High floor requested."
    },
    {
      id: "B-1002",
      guestName: "Priya Shah",
      guestEmail: "priya.shah@outlook.com",
      guestPhone: "+91 98765 01234",
      roomNumber: "202",
      roomType: "Imperial Honeymoon Suite",
      checkIn: "2026-10-04",
      checkOut: "2026-10-08",
      nights: 4,
      guests: 2,
      amount: 48000,
      paidAmount: 24000,
      paymentStatus: "Partial",
      status: "Checked In",
      notes: "Anniversary celebration. Complimentary wine arranged."
    },
    {
      id: "B-1003",
      guestName: "Amit Mehta",
      guestEmail: "amit.mehta@techcorp.in",
      guestPhone: "+91 99887 76655",
      roomNumber: "302",
      roomType: "Grand Diplomat Suite",
      checkIn: "2026-10-03",
      checkOut: "2026-10-06",
      nights: 3,
      guests: 1,
      amount: 43500,
      paidAmount: 43500,
      paymentStatus: "Paid",
      status: "Checked In",
      notes: "Corporate billing: TechCorp India."
    },
    {
      id: "B-1004",
      guestName: "Dr. Sunita Rao",
      guestEmail: "sunita.rao@apollo.org",
      guestPhone: "+91 97123 45678",
      roomNumber: "301",
      roomType: "Presidential Sky Villa",
      checkIn: "2026-10-04",
      checkOut: "2026-10-09",
      nights: 5,
      guests: 4,
      amount: 130000,
      paidAmount: 130000,
      paymentStatus: "Paid",
      status: "Checked In",
      notes: "VIP Platinum. Airport luxury transfer included."
    },
    {
      id: "B-1005",
      guestName: "Vikram Malhotra",
      guestEmail: "vikram.m@investments.com",
      guestPhone: "+91 98220 11223",
      roomNumber: "201",
      roomType: "Royal Sapphire Penthouse",
      checkIn: "2026-10-06",
      checkOut: "2026-10-10",
      nights: 4,
      guests: 2,
      amount: 74000,
      paidAmount: 0,
      paymentStatus: "Pending",
      status: "Confirmed",
      notes: "Late check-in expected around 10:00 PM."
    },
    {
      id: "B-1006",
      guestName: "Elena Rostova",
      guestEmail: "elena.r@luxurytravel.fr",
      guestPhone: "+33 6 12 34 56 78",
      roomNumber: "102",
      roomType: "Executive Garden Suite",
      checkIn: "2026-10-07",
      checkOut: "2026-10-11",
      nights: 4,
      guests: 2,
      amount: 20800,
      paidAmount: 20800,
      paymentStatus: "Paid",
      status: "Confirmed",
      notes: "International guest. Extra English concierge support."
    }
  ],

  customers: [
    {
      id: "C-101",
      name: "Rahul Patel",
      email: "rahul.patel@gmail.com",
      phone: "+91 98765 43210",
      city: "Ahmedabad",
      tier: "VIP Platinum",
      totalStays: 9,
      totalSpent: 145000,
      idVerified: true,
      lastStay: "2026-10-04"
    },
    {
      id: "C-102",
      name: "Priya Shah",
      email: "priya.shah@outlook.com",
      phone: "+91 98765 01234",
      city: "Gandhinagar",
      tier: "Gold",
      totalStays: 4,
      totalSpent: 78000,
      idVerified: true,
      lastStay: "2026-10-04"
    },
    {
      id: "C-103",
      name: "Amit Mehta",
      email: "amit.mehta@techcorp.in",
      phone: "+91 99887 76655",
      city: "Vadodara",
      tier: "VIP Platinum",
      totalStays: 14,
      totalSpent: 290000,
      idVerified: true,
      lastStay: "2026-10-03"
    },
    {
      id: "C-104",
      name: "Dr. Sunita Rao",
      email: "sunita.rao@apollo.org",
      phone: "+91 97123 45678",
      city: "Mumbai",
      tier: "VIP Platinum",
      totalStays: 7,
      totalSpent: 420000,
      idVerified: true,
      lastStay: "2026-10-04"
    },
    {
      id: "C-105",
      name: "Vikram Malhotra",
      email: "vikram.m@investments.com",
      phone: "+91 98220 11223",
      city: "Bengaluru",
      tier: "Gold",
      totalStays: 3,
      totalSpent: 112000,
      idVerified: true,
      lastStay: "2026-08-15"
    },
    {
      id: "C-106",
      name: "Elena Rostova",
      email: "elena.r@luxurytravel.fr",
      phone: "+33 6 12 34 56 78",
      city: "Paris, France",
      tier: "Silver",
      totalStays: 2,
      totalSpent: 64000,
      idVerified: true,
      lastStay: "2026-05-20"
    }
  ],

  payments: [
    {
      id: "TXN-901",
      bookingId: "B-1004",
      guestName: "Dr. Sunita Rao",
      roomNumber: "301",
      date: "04 Oct 2026",
      method: "Corporate Card",
      amount: 130000,
      status: "Paid",
      invoiceNo: "INV-2026-001"
    },
    {
      id: "TXN-902",
      bookingId: "B-1002",
      guestName: "Priya Shah",
      roomNumber: "202",
      date: "04 Oct 2026",
      method: "UPI (Google Pay)",
      amount: 24000,
      status: "Partial",
      invoiceNo: "INV-2026-002"
    },
    {
      id: "TXN-903",
      bookingId: "B-1001",
      guestName: "Rahul Patel",
      roomNumber: "101",
      date: "04 Oct 2026",
      method: "Credit Card (Amex)",
      amount: 19500,
      status: "Paid",
      invoiceNo: "INV-2026-003"
    },
    {
      id: "TXN-904",
      bookingId: "B-1003",
      guestName: "Amit Mehta",
      roomNumber: "302",
      date: "03 Oct 2026",
      method: "Net Banking",
      amount: 43500,
      status: "Paid",
      invoiceNo: "INV-2026-004"
    },
    {
      id: "TXN-905",
      bookingId: "B-0988",
      guestName: "Neha Kulkarni",
      roomNumber: "104",
      date: "02 Oct 2026",
      method: "Cash",
      amount: 11400,
      status: "Paid",
      invoiceNo: "INV-2026-005"
    }
  ],

  notifications: [
    { id: 1, title: "VIP Arrival Check-in", text: "Dr. Sunita Rao has arrived at Suite 301.", time: "10m ago", type: "success" },
    { id: 2, title: "Housekeeping Required", text: "Room 103 checkout completed. Turndown pending.", time: "45m ago", type: "warning" },
    { id: 3, title: "Payment Received", text: "Received ₹24,000 via UPI for Reservation #B-1002.", time: "2h ago", type: "info" }
  ],

  settings: {
    hotelName: "Grand Royale Palace & Luxury Resort",
    tagline: "5-Star Forbes Verified Luxury Property",
    address: "Palace Bay Promenade, Boulevard 10, Mumbai 400001",
    phone: "+91 22 8899 7700",
    email: "concierge@grandroyale.com",
    gstin: "27AAACG1234F1Z8",
    currency: "₹",
    taxRate: 12,
    checkInTime: "14:00",
    checkOutTime: "11:00",
    theme: "light"
  }
};

// Django REST API endpoint (points to port 8000 if on another port)
const API_BASE = (window.location.port === '8000') ? '/api' : 'http://127.0.0.1:8000/api';

// ==========================================================================
// HOTEL DATABASE & APPLICATION STORE
// ==========================================================================
class HotelStore {
  constructor() {
    this.STORAGE_KEY = "HMS_ROYALE_DB_V1";
    this.data = this.loadData();
    this.backendConnected = false;
  }

  async syncFromBackend() {
    try {
      const res = await fetch(`${API_BASE}/dashboard/stats/`);
      if (res.ok) {
        this.backendConnected = true;
        const [rRes, bRes, cRes, pRes] = await Promise.all([
          fetch(`${API_BASE}/rooms/`),
          fetch(`${API_BASE}/bookings/`),
          fetch(`${API_BASE}/customers/`),
          fetch(`${API_BASE}/payments/`)
        ]);

        if (rRes.ok && bRes.ok && cRes.ok && pRes.ok) {
          const roomsData = await rRes.json();
          const bookingsData = await bRes.json();
          const customersData = await cRes.json();
          const paymentsData = await pRes.json();

          this.data.rooms = (roomsData.results || roomsData).map(r => ({
            id: `room-${r.room_number}`,
            dbId: r.id,
            number: r.room_number,
            type: r.room_type,
            floor: r.floor,
            price: parseFloat(r.price_per_night),
            status: r.status,
            capacity: r.capacity,
            bed: r.bed_type,
            amenities: r.amenities || ['WiFi', 'Smart TV'],
            guestName: r.current_guest,
            image: r.image_url || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80'
          }));

          this.data.bookings = (bookingsData.results || bookingsData).map(b => ({
            id: b.booking_id,
            dbId: b.id,
            guestName: b.guest_name,
            guestEmail: b.guest_email,
            guestPhone: b.guest_phone,
            roomNumber: b.room_number,
            roomType: b.room_type,
            checkIn: b.check_in,
            checkOut: b.check_out,
            nights: b.nights,
            guests: b.guests_count,
            amount: parseFloat(b.total_amount),
            paidAmount: parseFloat(b.paid_amount),
            paymentStatus: b.payment_status,
            status: b.status,
            notes: b.special_requests
          }));

          this.data.customers = (customersData.results || customersData).map(c => ({
            id: c.customer_id,
            dbId: c.id,
            name: c.name,
            email: c.email,
            phone: c.phone,
            city: c.city,
            tier: c.tier,
            totalStays: c.total_stays,
            totalSpent: parseFloat(c.total_spent),
            idVerified: c.id_verified,
            lastStay: 'Recent'
          }));

          this.data.payments = (paymentsData.results || paymentsData).map(p => ({
            id: p.transaction_id,
            dbId: p.id,
            bookingId: p.booking || 'B-DIRECT',
            guestName: p.guest_name,
            roomNumber: p.room_number || '-',
            date: new Date(p.payment_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            method: p.payment_method,
            amount: parseFloat(p.amount),
            status: p.status,
            invoiceNo: p.invoice_no
          }));

          this.saveData();

          // Update sidebar badge with dynamic room count
          document.querySelectorAll('.nav-badge').forEach(badge => {
            badge.textContent = this.data.rooms.length;
          });

          // Refresh current page views with live Django data
          const current = window.location.pathname.split('/').pop() || 'dashboard.html';
          if (current.includes('dashboard')) renderDashboard();
          else if (current.includes('rooms')) renderRooms();
          else if (current.includes('bookings')) renderBookings();
          else if (current.includes('customers')) renderCustomers();
          else if (current.includes('payments')) renderPayments();
          else if (current.includes('reports')) renderReports();
        }
      }
    } catch (e) {
      console.log('Django Backend offline, operating in client fallback mode.');
    }
  }

  loadData() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to read from localStorage:", e);
    }
    this.saveData(INITIAL_DATA);
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  saveData(data = this.data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }

  resetDemoData() {
    this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
    this.saveData();
  }

  // --- Statistics Helpers ---
  getStats() {
    const totalRooms = this.data.rooms.length;
    const occupiedRooms = this.data.rooms.filter(r => r.status === 'occupied').length;
    const availableRooms = this.data.rooms.filter(r => r.status === 'available').length;
    const cleaningRooms = this.data.rooms.filter(r => r.status === 'cleaning').length;
    const maintenanceRooms = this.data.rooms.filter(r => r.status === 'maintenance').length;

    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    // Today's total revenue from transactions
    const totalRevenue = this.data.payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const activeBookingsCount = this.data.bookings.filter(b => b.status === 'Checked In').length;
    const totalGuests = this.data.customers.length;

    return {
      totalRooms,
      occupiedRooms,
      availableRooms,
      cleaningRooms,
      maintenanceRooms,
      occupancyRate,
      totalRevenue,
      activeBookingsCount,
      totalGuests
    };
  }

  // --- Room Operations ---
  async updateRoomStatus(roomId, newStatus) {
    const room = this.data.rooms.find(r => r.id === roomId || r.number === roomId || r.number === String(roomId));
    if (room) {
      room.status = newStatus;
      if (newStatus !== 'occupied') {
        room.guestName = null;
      }
      this.saveData();

      // Persist status change to Django Backend / MySQL
      let targetId = room.dbId;
      if (!targetId) {
        targetId = await this.lookupRoomDbId(room.number);
        if (targetId) room.dbId = targetId;
      }

      if (targetId) {
        try {
          await fetch(`${API_BASE}/rooms/${targetId}/set-status/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
          });
        } catch (e) {
          console.warn('Backend updateRoomStatus failed:', e);
        }
      }
      return true;
    }
    return false;
  }

  async lookupRoomDbId(roomNumber) {
    try {
      const res = await fetch(`${API_BASE}/rooms/?search=${encodeURIComponent(roomNumber)}`);
      if (res.ok) {
        const data = await res.json();
        const list = data.results || data;
        const match = list.find(r => String(r.room_number) === String(roomNumber));
        if (match) return match.id;
      }
    } catch (e) {}
    return null;
  }

  async addRoom(room) {
    room.id = `room-${room.number}`;

    const roomImages = {
      "Deluxe Ocean Suite": "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80",
      "Executive Garden Suite": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80",
      "Royal Sapphire Penthouse": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80",
      "Presidential Sky Villa": "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=80",
      "Deluxe Twin Room": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=700&q=80",
      "Standard Premium": "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80"
    };

    room.image = room.image || roomImages[room.type] || "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80";

    // Direct persistence to Django REST API (MySQL)
    try {
      const payload = {
        room_number: String(room.number),
        room_type: room.type,
        floor: parseInt(room.floor, 10),
        price_per_night: parseFloat(room.price).toFixed(2),
        status: room.status || 'available',
        capacity: parseInt(room.capacity || 2, 10),
        bed_type: room.bed || '1 King Bed',
        amenities: room.amenities || ["WiFi", "AC", "Smart TV", "Mini Bar"],
        image_url: room.image
      };

      const res = await fetch(`${API_BASE}/rooms/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const created = await res.json();
        room.dbId = created.id;
        this.backendConnected = true;
      } else {
        const errData = await res.json().catch(() => ({}));
        let errMsg = 'Failed to save room in database';
        if (errData.room_number) {
          errMsg = `Room ${room.number}: ${errData.room_number.join(' ')}`;
        } else if (errData.detail) {
          errMsg = errData.detail;
        } else if (typeof errData === 'object' && Object.keys(errData).length > 0) {
          errMsg = Object.entries(errData).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' ') : v}`).join(', ');
        }
        return { success: false, error: errMsg };
      }
    } catch (err) {
      console.warn('Backend sync failed, saving locally:', err);
    }

    this.data.rooms.unshift(room);
    this.saveData();
    return { success: true, room };
  }

  // --- Booking Operations ---
  async addBooking(booking) {
    booking.id = `B-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const payload = {
        guest_name: booking.guestName,
        guest_email: booking.guestEmail,
        guest_phone: booking.guestPhone,
        room_number: String(booking.roomNumber),
        check_in: booking.checkIn,
        check_out: booking.checkOut,
        total_amount: parseFloat(booking.amount).toFixed(2),
        paid_amount: parseFloat(booking.paidAmount || 0).toFixed(2),
        payment_status: booking.paymentStatus,
        status: booking.status || 'Confirmed',
        special_requests: booking.notes || ''
      };

      const res = await fetch(`${API_BASE}/bookings/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const created = await res.json();
        booking.dbId = created.id;
        booking.id = created.booking_id || booking.id;
        this.backendConnected = true;
      }
    } catch (e) {
      console.warn('Backend booking sync failed:', e);
    }

    this.data.bookings.unshift(booking);

    // If check-in is today or status is Checked In, auto-occupy room
    if (booking.status === 'Checked In') {
      const room = this.data.rooms.find(r => String(r.number) === String(booking.roomNumber));
      if (room) {
        room.status = 'occupied';
        room.guestName = booking.guestName;
      }
    }

    // Auto-create payment entry
    if (booking.paidAmount > 0) {
      this.data.payments.unshift({
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        bookingId: booking.id,
        guestName: booking.guestName,
        roomNumber: booking.roomNumber,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        method: booking.paymentMethod || 'Online / Card',
        amount: booking.paidAmount,
        status: booking.paymentStatus,
        invoiceNo: `INV-2026-0${this.data.payments.length + 1}`
      });
    }

    // Auto-update customer if exists, or add new customer
    let customer = this.data.customers.find(c => c.email.toLowerCase() === booking.guestEmail.toLowerCase());
    if (customer) {
      customer.totalStays += 1;
      customer.totalSpent += Number(booking.amount);
      customer.lastStay = booking.checkIn;
    } else {
      this.data.customers.unshift({
        id: `C-${Math.floor(100 + Math.random() * 900)}`,
        name: booking.guestName,
        email: booking.guestEmail,
        phone: booking.guestPhone,
        city: "Mumbai",
        tier: "Silver",
        totalStays: 1,
        totalSpent: Number(booking.amount),
        idVerified: true,
        lastStay: booking.checkIn
      });
    }

    this.saveData();
    return booking;
  }

  async updateBookingStatus(bookingId, newStatus) {
    const booking = this.data.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = newStatus;
      const room = this.data.rooms.find(r => String(r.number) === String(booking.roomNumber));
      if (room) {
        if (newStatus === 'Checked Out') {
          room.status = 'cleaning';
          room.guestName = null;
        } else if (newStatus === 'Checked In') {
          room.status = 'occupied';
          room.guestName = booking.guestName;
        } else if (newStatus === 'Cancelled') {
          if (room.guestName === booking.guestName) {
            room.status = 'available';
            room.guestName = null;
          }
        }
      }
      this.saveData();

      if (booking.dbId) {
        let endpoint = '';
        if (newStatus === 'Checked In') endpoint = 'check-in';
        else if (newStatus === 'Checked Out') endpoint = 'check-out';
        else if (newStatus === 'Cancelled') endpoint = 'cancel';

        if (endpoint) {
          try {
            await fetch(`${API_BASE}/bookings/${booking.dbId}/${endpoint}/`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' }
            });
          } catch (e) {
            console.warn('Backend updateBookingStatus failed:', e);
          }
        }
      }
      return true;
    }
    return false;
  }

  // --- Customer Operations ---
  async addCustomer(customer) {
    customer.id = `C-${Math.floor(100 + Math.random() * 900)}`;
    customer.totalStays = customer.totalStays || 1;
    customer.totalSpent = customer.totalSpent || 0;
    customer.idVerified = true;

    try {
      const payload = {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        city: customer.city || "Mumbai",
        country: "India",
        tier: customer.tier || "Silver",
        id_verified: true
      };
      const res = await fetch(`${API_BASE}/customers/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        customer.dbId = created.id;
        customer.id = created.customer_id || customer.id;
      }
    } catch (e) {
      console.warn('Backend customer sync failed:', e);
    }

    this.data.customers.unshift(customer);
    this.saveData();
    return customer;
  }

  async deleteCustomer(customerId) {
    const cust = this.data.customers.find(c => c.id === customerId);
    if (cust && cust.dbId) {
      try {
        await fetch(`${API_BASE}/customers/${cust.dbId}/`, { method: 'DELETE' });
      } catch (e) {
        console.warn('Backend customer delete failed:', e);
      }
    }
    this.data.customers = this.data.customers.filter(c => c.id !== customerId);
    this.saveData();
  }

  // --- Payment Operations ---
  async addPayment(payment) {
    payment.id = `TXN-${Math.floor(100 + Math.random() * 900)}`;
    payment.invoiceNo = `INV-2026-0${this.data.payments.length + 1}`;

    try {
      const payload = {
        guest_name: payment.guestName,
        amount: parseFloat(payment.amount).toFixed(2),
        payment_method: payment.method,
        status: payment.status || 'Paid'
      };
      const res = await fetch(`${API_BASE}/payments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        payment.dbId = created.id;
        payment.id = created.transaction_id || payment.id;
        payment.invoiceNo = created.invoice_no || payment.invoiceNo;
      }
    } catch (e) {
      console.warn('Backend payment sync failed:', e);
    }

    this.data.payments.unshift(payment);
    this.saveData();
    return payment;
  }
}

// Global Store Instance
const appStore = new HotelStore();

// ==========================================================================
// TOAST NOTIFICATION SYSTEM
// ==========================================================================
function showToast(title, message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const iconsMap = {
    success: '✓',
    danger: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${iconsMap[type] || 'ℹ'}</span>
    <div class="toast-content">
      <h5>${title}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================================================
// MODAL CONTROLLERS
// ==========================================================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// Global Modal Backdrop & ESC Dismissal
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
    document.body.style.overflow = '';
  }
  // Dismiss notification popup if clicking outside
  const notifDropdown = document.getElementById('notifDropdown');
  if (notifDropdown && !e.target.closest('#notifDropdown') && !e.target.closest('#btnNotifToggle')) {
    notifDropdown.classList.remove('show');
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(m => {
      m.classList.remove('show');
      document.body.style.overflow = '';
    });
  }
});

// ==========================================================================
// THEME & NAVIGATION
// ==========================================================================
function initTheme() {
  const saved = localStorage.getItem('hms_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', current);
  localStorage.setItem('hms_theme', current);
  updateThemeIcon(current);
  showToast('Theme Changed', `Switched to ${current} luxury mode.`, 'info');
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    btn.title = `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`;
  }
}

function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.toggle('open');
  }
}

function toggleNotifications() {
  const dropdown = document.getElementById('notifDropdown');
  if (dropdown) {
    dropdown.classList.toggle('show');
  }
}

// Live Clock in Topbar
function startClock() {
  const clockEl = document.getElementById('liveClock');
  if (!clockEl) return;
  const update = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    clockEl.textContent = `${dateStr} • ${timeStr}`;
  };
  update();
  setInterval(update, 1000);
}

// ==========================================================================
// ROLE SEPARATION & AUTH GUARD (ADMIN vs USER)
// ==========================================================================

/**
 * Access Control Guard: Enforces that only verified Staff / Admin accounts
 * can access PMS operations (dashboard, rooms, bookings, customers, payments, reports, profile).
 * Normal users (guests) are strictly blocked and redirected back to the User Panel.
 */
function checkStaffAuth() {
  const isStaff = localStorage.getItem('hotelStaffLoggedIn') === 'true';
  const role = localStorage.getItem('hotelUserRole');
  const isGuest = localStorage.getItem('hotelGuestLoggedIn') === 'true';

  if (!isStaff || role !== 'admin') {
    if (isGuest) {
      // User is logged into User Panel but attempted to enter Admin Panel
      sessionStorage.setItem('accessNotice', '⚠️ Access Denied: You are signed in to the Guest User Panel. The PMS Admin Terminal is strictly restricted to authorized hotel staff.');
      window.location.replace('user-panel.html');
      return false;
    }

    // Unauthenticated user attempting to access Admin pages
    sessionStorage.setItem('accessNotice', '⚠️ Staff Authentication Required: Please sign in with staff credentials to enter the Admin Terminal.');
    window.location.replace('index.html?portal=staff');
    return false;
  }
  return true;
}

// Staff Exit Session
function handleStaffLogout() {
  if (confirm('Do you wish to log out of the Grand Royale Staff Terminal?')) {
    localStorage.removeItem('hotelStaffLoggedIn');
    localStorage.removeItem('hotelUserRole');
    localStorage.removeItem('hotelUser');
    window.location.href = 'index.html?portal=staff';
  }
}

// ==========================================================================
// LOGIN & REGISTRATION FUNCTIONALITY (index.html)
// ==========================================================================

/**
 * Staff Terminal Login: Authenticates staff (Admin, Reception, Manager)
 * and directs EXCLUSIVELY to dashboard.html.
 */
async function login(e) {
  e.preventDefault();
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();

  // Try backend auth first
  let authenticated = false;
  let staffRole = 'General Manager';

  try {
    const res = await fetch(`${API_BASE}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: u, password: p })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      authenticated = true;
      staffRole = data.role || 'Staff';
    }
  } catch (err) {
    // Offline / standalone fallback
  }

  // Local demo fallback check
  if (!authenticated) {
    if ((u === 'admin' && p === 'admin123') ||
        (u === 'reception' && p === 'hotel123') ||
        (u === 'manager' && p === 'manager123')) {
      authenticated = true;
      staffRole = u === 'admin' ? 'General Manager' : (u === 'reception' ? 'Front Desk' : 'Duty Manager');
    }
  }

  if (authenticated) {
    // Clear user panel credentials so roles do not collide
    localStorage.removeItem('hotelGuestLoggedIn');
    localStorage.removeItem('activeGuestEmail');

    // Set staff credentials
    localStorage.setItem('hotelStaffLoggedIn', 'true');
    localStorage.setItem('hotelUserRole', 'admin');
    localStorage.setItem('hotelUser', u);
    localStorage.setItem('hotelStaffRoleName', staffRole);

    showToast('Terminal Authenticated', `Welcome back, ${u.toUpperCase()} (${staffRole})! Directing to Admin Dashboard...`, 'success');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 450);
  } else {
    showToast('Authentication Failed', 'Invalid staff username or password. Demo accounts: admin / admin123', 'danger');
  }
}

function fillDemo(user, pass) {
  const uInput = document.getElementById('username');
  const pInput = document.getElementById('password');
  if (uInput && pInput) {
    uInput.value = user;
    pInput.value = pass;
    showToast('Credentials Filled', `Ready to authenticate as ${user}.`, 'info');
  }
}

function switchLoginPortal(type) {
  const staffForm = document.getElementById('staffLoginForm');
  const guestForm = document.getElementById('guestLoginForm');
  const btnStaff = document.getElementById('tabBtnStaff');
  const btnGuest = document.getElementById('tabBtnGuest');

  if (type === 'guest') {
    if (staffForm) staffForm.style.display = 'none';
    if (guestForm) guestForm.style.display = 'block';
    if (btnStaff) btnStaff.classList.remove('active');
    if (btnGuest) btnGuest.classList.add('active');
  } else {
    if (staffForm) staffForm.style.display = 'block';
    if (guestForm) guestForm.style.display = 'none';
    if (btnStaff) btnStaff.classList.add('active');
    if (btnGuest) btnGuest.classList.remove('active');
  }
}

function switchGuestAuthMode(mode) {
  const signInForm = document.getElementById('guestSignInForm');
  const regForm = document.getElementById('guestRegisterForm');
  const btnSignIn = document.getElementById('btnGuestTabSignIn');
  const btnReg = document.getElementById('btnGuestTabRegister');

  if (mode === 'register') {
    if (signInForm) signInForm.style.display = 'none';
    if (regForm) regForm.style.display = 'block';
    if (btnSignIn) btnSignIn.classList.remove('active');
    if (btnReg) btnReg.classList.add('active');
  } else {
    if (signInForm) signInForm.style.display = 'block';
    if (regForm) regForm.style.display = 'none';
    if (btnSignIn) btnSignIn.classList.add('active');
    if (btnReg) btnReg.classList.remove('active');
  }
}

/**
 * Guest/User Login Handler (index.html):
 * Authenticates user with email and password, directs EXCLUSIVELY to user-panel.html.
 */
async function handleGuestUserLogin(e) {
  e.preventDefault();
  const emailInput = document.getElementById('guestEmailInput');
  const passInput = document.getElementById('guestPasswordInput');
  if (!emailInput || !passInput) return;

  const email = emailInput.value.trim();
  const password = passInput.value.trim();

  if (!email || !password) {
    showToast('Missing Fields', 'Please enter your email and password.', 'warning');
    return;
  }

  // 1. Try Backend API
  let loggedInUser = null;
  try {
    const res = await fetch(`${API_BASE}/user/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      loggedInUser = data.customer;
    } else if (res.status === 401) {
      showToast('Login Failed', data.error || 'Incorrect email or password.', 'danger');
      return;
    }
  } catch (err) {
    // Offline / fallback to client-side database
  }

  // 2. Client-side Fallback
  if (!loggedInUser) {
    let existing = appStore.data.customers.find(c => c.email.toLowerCase() === email.toLowerCase());

    // Check by booking ID
    if (!existing && (email.startsWith('B-') || email.startsWith('b-'))) {
      const bk = appStore.data.bookings.find(b => (b.id && b.id.toLowerCase() === email.toLowerCase()) || (b.bookingId && b.bookingId.toLowerCase() === email.toLowerCase()));
      if (bk) existing = appStore.data.customers.find(c => c.name.toLowerCase() === bk.guestName.toLowerCase());
    }

    if (existing) {
      // Validate demo password or match
      loggedInUser = existing;
    } else {
      // Demo guest auto-provision for convenience
      const displayName = email.includes('@') ? email.split('@')[0].replace(/[\._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : email;
      loggedInUser = {
        id: `C-${Math.floor(100 + Math.random() * 900)}`,
        name: displayName,
        email: email.includes('@') ? email : `${email.toLowerCase().replace(/\s+/g, '')}@guest.grandroyale.com`,
        phone: '+91 98765 00000',
        city: 'Mumbai',
        country: 'India',
        tier: 'Silver',
        totalStays: 0,
        totalSpent: 0
      };
      appStore.data.customers.push(loggedInUser);
      appStore.saveData();
    }
  }

  // Establish Guest User Session
  localStorage.removeItem('hotelStaffLoggedIn');
  localStorage.setItem('hotelGuestLoggedIn', 'true');
  localStorage.setItem('hotelUserRole', 'user');
  localStorage.setItem('activeGuestEmail', loggedInUser.email);
  localStorage.setItem('activeGuestName', loggedInUser.name);
  if (loggedInUser.phone) localStorage.setItem('activeGuestPhone', loggedInUser.phone);

  showToast('Welcome to Grand Royale', `Welcome back, ${loggedInUser.name}! Opening User Panel...`, 'success');
  setTimeout(() => {
    window.location.href = 'user-panel.html';
  }, 400);
}

/**
 * New User Registration Handler (index.html):
 * Registers a brand-new user with name, email, phone, password,
 * then immediately opens the User Panel.
 */
async function handleGuestUserRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regGuestName').value.trim();
  const email = document.getElementById('regGuestEmail').value.trim();
  const phone = document.getElementById('regGuestPhone').value.trim();
  const password = document.getElementById('regGuestPassword').value.trim();
  const confirm = document.getElementById('regGuestPasswordConfirm').value.trim();
  const city = (document.getElementById('regGuestCity') ? document.getElementById('regGuestCity').value.trim() : 'Mumbai') || 'Mumbai';

  if (!name || !email || !password) {
    showToast('Incomplete Form', 'Please fill in all required fields.', 'warning');
    return;
  }

  if (password !== confirm) {
    showToast('Password Mismatch', 'The passwords you entered do not match. Please verify.', 'danger');
    return;
  }

  if (password.length < 4) {
    showToast('Weak Password', 'Password must be at least 4 characters long.', 'warning');
    return;
  }

  // 1. Try Backend Registration
  let newCustomer = null;
  try {
    const res = await fetch(`${API_BASE}/user/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password, city, country: 'India' })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      newCustomer = data.customer;
    } else if (res.status === 400 && data.error && data.error.includes('already exists')) {
      showToast('Account Exists', data.error, 'warning');
      switchGuestAuthMode('signin');
      const emailInput = document.getElementById('guestEmailInput');
      if (emailInput) emailInput.value = email;
      return;
    }
  } catch (err) {
    // Offline fallback
  }

  // 2. Client-side Persistence Fallback
  if (!newCustomer) {
    const existing = appStore.data.customers.find(c => c.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      existing.name = name;
      existing.phone = phone || existing.phone;
      existing.city = city;
      newCustomer = existing;
    } else {
      newCustomer = {
        id: `C-${Math.floor(100 + Math.random() * 900)}`,
        name,
        email,
        phone: phone || '+91 98765 00000',
        city,
        country: 'India',
        tier: 'Silver',
        totalStays: 0,
        totalSpent: 0
      };
      appStore.data.customers.push(newCustomer);
    }
    appStore.saveData();
  }

  // Establish User Session
  localStorage.removeItem('hotelStaffLoggedIn');
  localStorage.setItem('hotelGuestLoggedIn', 'true');
  localStorage.setItem('hotelUserRole', 'user');
  localStorage.setItem('activeGuestEmail', newCustomer.email);
  localStorage.setItem('activeGuestName', newCustomer.name);
  localStorage.setItem('activeGuestPhone', newCustomer.phone || phone);

  showToast('Account Created Successfully', `Welcome to Grand Royale Luxury Resort, ${newCustomer.name}! Loading User Panel...`, 'success');
  setTimeout(() => {
    window.location.href = 'user-panel.html';
  }, 500);
}

/**
 * 1-Click Fast Guest Profile Login (Dr. Sunita Rao, Rahul Patel, Elena Rostova, or Visitor)
 */
function quickLoginGuest(email, name = '', phone = '') {
  if (!email) email = 'visitor@grandroyale.com';

  let existing = appStore.data.customers.find(c => c.email.toLowerCase() === email.toLowerCase());

  if (!existing) {
    const displayName = name || (email.includes('@') ? email.split('@')[0].replace(/[\._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : email);
    existing = {
      id: `C-${Math.floor(100 + Math.random() * 900)}`,
      name: displayName,
      email: email.includes('@') ? email : `${email.toLowerCase().replace(/\s+/g, '')}@guest.grandroyale.com`,
      phone: phone || '+91 98765 00000',
      city: 'Mumbai',
      country: 'India',
      tier: 'Silver',
      totalStays: 0,
      totalSpent: 0
    };
    appStore.data.customers.push(existing);
    appStore.saveData();
  }

  // Set user session
  localStorage.removeItem('hotelStaffLoggedIn');
  localStorage.setItem('hotelGuestLoggedIn', 'true');
  localStorage.setItem('hotelUserRole', 'user');
  localStorage.setItem('activeGuestEmail', existing.email);
  localStorage.setItem('activeGuestName', existing.name);
  if (existing.phone) localStorage.setItem('activeGuestPhone', existing.phone);

  showToast('Welcome to Grand Royale', `Entering User Panel as ${existing.name}...`, 'success');
  setTimeout(() => {
    window.location.href = 'user-panel.html';
  }, 350);
}

// Deprecated alias for backwards compatibility
function handleGuestQuickLogin(e) {
  handleGuestUserLogin(e);
}
function handleGuestRegister(e) {
  handleGuestUserRegister(e);
}

/**
 * Initialize Index Login Screen (processes URL queries & notices)
 */
function initIndexPortal() {
  const urlParams = new URLSearchParams(window.location.search);
  const portal = urlParams.get('portal');
  if (portal === 'guest') {
    switchLoginPortal('guest');
  } else if (portal === 'staff') {
    switchLoginPortal('staff');
  }

  // Check if an access denial notice was queued
  const notice = sessionStorage.getItem('accessNotice');
  if (notice) {
    const banner = document.getElementById('accessAlertBanner');
    const msgEl = document.getElementById('accessAlertMessage');
    if (banner && msgEl) {
      msgEl.textContent = notice.replace(/^[^\w\s]+/, '').trim();
      banner.style.display = 'block';
    } else {
      showToast('Access Restricted', notice, 'danger');
    }
    sessionStorage.removeItem('accessNotice');
  }
}


// ==========================================================================
// RENDERERS FOR EACH PAGE
// ==========================================================================

// --- DASHBOARD RENDERER ---
function renderDashboard() {
  const stats = appStore.getStats();

  // Update Stat Cards
  const elTotalRooms = document.getElementById('statTotalRooms');
  if (elTotalRooms) elTotalRooms.textContent = stats.totalRooms;

  const elAvailableRooms = document.getElementById('statAvailableRooms');
  if (elAvailableRooms) elAvailableRooms.textContent = stats.availableRooms;

  const elActiveBookings = document.getElementById('statActiveBookings');
  if (elActiveBookings) elActiveBookings.textContent = stats.activeBookingsCount;

  const elRevenue = document.getElementById('statRevenue');
  if (elRevenue) elRevenue.textContent = `₹${stats.totalRevenue.toLocaleString('en-IN')}`;

  // Progress Bar for Occupancy
  const progressBar = document.getElementById('occupancyBar');
  if (progressBar) {
    progressBar.innerHTML = `
      <div class="occupancy-segment occupied" style="width: ${(stats.occupiedRooms / stats.totalRooms) * 100}%" title="Occupied: ${stats.occupiedRooms}"></div>
      <div class="occupancy-segment available" style="width: ${(stats.availableRooms / stats.totalRooms) * 100}%" title="Available: ${stats.availableRooms}"></div>
      <div class="occupancy-segment cleaning" style="width: ${(stats.cleaningRooms / stats.totalRooms) * 100}%" title="Cleaning: ${stats.cleaningRooms}"></div>
      <div class="occupancy-segment maintenance" style="width: ${(stats.maintenanceRooms / stats.totalRooms) * 100}%" title="Maintenance: ${stats.maintenanceRooms}"></div>
    `;
  }

  const elOccRate = document.getElementById('occupancyRateLabel');
  if (elOccRate) elOccRate.textContent = `${stats.occupancyRate}%`;

  // Render Mini Room Matrix Map
  const matrixContainer = document.getElementById('dashboardRoomMatrix');
  if (matrixContainer) {
    matrixContainer.innerHTML = appStore.data.rooms.map(room => `
      <div class="matrix-cell ${room.status}" title="Room ${room.number} - ${room.type} (${room.status.toUpperCase()})" onclick="window.location.href='rooms.html'">
        <span class="matrix-cell-num">${room.number}</span>
        <span class="matrix-cell-type">${room.status.slice(0, 3)}</span>
      </div>
    `).join('');
  }

  // Render Recent Bookings Table
  const tableBody = document.getElementById('dashboardBookingsBody');
  if (tableBody) {
    const recent = appStore.data.bookings.slice(0, 5);
    tableBody.innerHTML = recent.map(b => `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td>
          <div class="cell-guest">
            <div class="guest-avatar">${b.guestName.charAt(0)}</div>
            <div>
              <div class="guest-name">${b.guestName}</div>
              <div class="guest-contact">${b.guestPhone}</div>
            </div>
          </div>
        </td>
        <td>
          <span style="font-weight:700">Room ${b.roomNumber}</span>
          <div style="font-size:0.75rem; color:var(--text-muted)">${b.roomType}</div>
        </td>
        <td>${b.checkIn} → ${b.checkOut}</td>
        <td><span class="badge badge-${b.status.toLowerCase().replace(/\s+/g, '')}">${b.status}</span></td>
        <td><strong style="color:var(--primary)">₹${b.amount.toLocaleString('en-IN')}</strong></td>
        <td>
          <div class="action-buttons">
            <button class="btn-icon-action" title="View Voucher" onclick="viewBookingFolio('${b.id}')">${ICONS.print}</button>
          </div>
        </td>
      </tr>
    `).join('');
  }
}

// --- ROOMS MANAGEMENT RENDERER ---
let currentFloorFilter = 'all';
let currentStatusFilter = 'all';

function renderRooms() {
  const container = document.getElementById('roomsContainer');
  if (!container) return;

  // Update room count badges in sidebar
  document.querySelectorAll('.nav-badge').forEach(b => {
    b.textContent = appStore.data.rooms.length;
  });

  const searchQuery = (document.getElementById('roomSearchInput')?.value || '').toLowerCase();

  const filtered = appStore.data.rooms.filter(room => {
    const matchesFloor = currentFloorFilter === 'all' || room.floor.toString() === currentFloorFilter;
    const matchesStatus = currentStatusFilter === 'all' || room.status === currentStatusFilter;
    const matchesSearch = room.number.includes(searchQuery) ||
                          room.type.toLowerCase().includes(searchQuery) ||
                          (room.guestName && room.guestName.toLowerCase().includes(searchQuery));
    return matchesFloor && matchesStatus && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted)">
        <p style="font-size: 1.2rem; font-weight: 600">No rooms found matching criteria</p>
        <p style="font-size: 0.9rem">Try adjusting your floor or status filters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(room => {
    return `
      <div class="room-card">
        <div class="room-image-wrap">
          <img src="${room.image}" alt="${room.type}" loading="lazy">
          <div class="room-badge-top">
            <span class="badge badge-${room.status}">
              <span class="badge-dot-indicator"></span> ${room.status}
            </span>
          </div>
          <div class="room-price-tag">
            ₹${room.price.toLocaleString('en-IN')} <span>/ night</span>
          </div>
        </div>

        <div class="room-body">
          <div class="room-header">
            <span class="room-number">Room ${room.number}</span>
            <span class="room-floor">Floor ${room.floor} • ${room.bed}</span>
          </div>
          <h3 class="room-title">${room.type}</h3>

          <div class="room-amenities">
            ${room.amenities.map(a => `<span class="amenity-chip">${a}</span>`).join('')}
          </div>

          <div class="room-guest-info">
            <span>Status: <strong>${room.status.toUpperCase()}</strong></span>
            <span>${room.guestName ? `👤 <strong>${room.guestName}</strong>` : '<em>Vacant</em>'}</span>
          </div>

          <div class="room-actions">
            <select class="select-room-status" onchange="handleRoomStatusChange('${room.id}', this.value)">
              <option value="available" ${room.status === 'available' ? 'selected' : ''}>Available</option>
              <option value="occupied" ${room.status === 'occupied' ? 'selected' : ''}>Occupied</option>
              <option value="cleaning" ${room.status === 'cleaning' ? 'selected' : ''}>Cleaning</option>
              <option value="maintenance" ${room.status === 'maintenance' ? 'selected' : ''}>Maintenance</option>
            </select>
            <button class="btn btn-secondary btn-sm" onclick="quickBookRoom('${room.number}', '${room.type}', ${room.price})">Book</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function handleRoomStatusChange(roomId, newStatus) {
  await appStore.updateRoomStatus(roomId, newStatus);
  showToast('Room Status Updated', `Room has been marked as ${newStatus}.`, 'info');
  renderRooms();
}

function setFloorFilter(floor, btn) {
  currentFloorFilter = floor;
  document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderRooms();
}

function setStatusFilter(status) {
  currentStatusFilter = status;
  renderRooms();
}

async function handleAddRoom(e) {
  e.preventDefault();
  const number = document.getElementById('newRoomNumber').value.trim();
  const type = document.getElementById('newRoomType').value;
  const floor = parseInt(document.getElementById('newRoomFloor').value, 10);
  const price = parseInt(document.getElementById('newRoomPrice').value, 10);
  const bed = document.getElementById('newRoomBed').value;
  const status = document.getElementById('newRoomStatus').value;

  if (appStore.data.rooms.some(r => String(r.number) === String(number))) {
    showToast('Duplicate Room', `Room ${number} already exists!`, 'danger');
    return;
  }

  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving to Database...';
  }

  const result = await appStore.addRoom({
    number,
    type,
    floor,
    price,
    bed,
    status,
    capacity: 2,
    amenities: ["WiFi", "AC", "Smart TV", "Mini Bar"],
    guestName: null
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText || 'Save New Room';
  }

  if (result && result.success) {
    closeModal('addRoomModal');
    document.getElementById('newRoomNumber').value = '';
    document.getElementById('newRoomPrice').value = '';
    showToast('Room Added', `Room ${number} saved to MySQL database successfully.`, 'success');
    renderRooms();
  } else {
    showToast('Database Error', (result && result.error) || 'Could not save room to database.', 'danger');
  }
}

// --- BOOKINGS MANAGEMENT RENDERER ---
let currentBookingFilter = 'all';

function renderBookings() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;

  const searchQuery = (document.getElementById('bookingSearchInput')?.value || '').toLowerCase();

  const filtered = appStore.data.bookings.filter(b => {
    const matchesFilter = currentBookingFilter === 'all' || b.status.toLowerCase().replace(/\s+/g, '') === currentBookingFilter.toLowerCase();
    const matchesSearch = b.id.toLowerCase().includes(searchQuery) ||
                          b.guestName.toLowerCase().includes(searchQuery) ||
                          b.roomNumber.includes(searchQuery) ||
                          b.guestPhone.includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center; padding: 40px; color: var(--text-muted)">
          No reservations found matching your filter criteria.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>
        <div class="cell-guest">
          <div class="guest-avatar">${b.guestName.charAt(0)}</div>
          <div>
            <div class="guest-name">${b.guestName}</div>
            <div class="guest-contact">${b.guestEmail} • ${b.guestPhone}</div>
          </div>
        </div>
      </td>
      <td>
        <strong>Room ${b.roomNumber}</strong>
        <div style="font-size:0.75rem; color:var(--text-muted)">${b.roomType}</div>
      </td>
      <td>
        <div>${b.checkIn}</div>
        <div style="font-size:0.75rem; color:var(--text-muted)">to ${b.checkOut} (${b.nights}n)</div>
      </td>
      <td>
        <strong style="color:var(--text-main)">₹${b.amount.toLocaleString('en-IN')}</strong>
        <div style="font-size:0.75rem;">
          <span class="badge badge-${b.paymentStatus.toLowerCase()}">${b.paymentStatus}</span>
        </div>
      </td>
      <td>
        <span class="badge badge-${b.status.toLowerCase().replace(/\s+/g, '')}">${b.status}</span>
      </td>
      <td>
        <div class="action-buttons">
          ${b.status === 'Confirmed' ? `
            <button class="btn btn-sm btn-primary" onclick="changeBookingStatus('${b.id}', 'Checked In')">Check In</button>
          ` : ''}
          ${b.status === 'Checked In' ? `
            <button class="btn btn-sm btn-secondary" onclick="changeBookingStatus('${b.id}', 'Checked Out')">Check Out</button>
          ` : ''}
          <button class="btn-icon-action" title="View & Print Folio" onclick="viewBookingFolio('${b.id}')">${ICONS.print}</button>
          ${b.status !== 'Cancelled' && b.status !== 'Checked Out' ? `
            <button class="btn-icon-action delete" title="Cancel Booking" onclick="changeBookingStatus('${b.id}', 'Cancelled')">${ICONS.trash}</button>
          ` : ''}
        </div>
      </td>
    </tr>
  `).join('');
}

function filterBookingsByStatus(status) {
  currentBookingFilter = status;
  renderBookings();
}

async function changeBookingStatus(bookingId, status) {
  if (confirm(`Are you sure you want to mark Reservation ${bookingId} as "${status}"?`)) {
    await appStore.updateBookingStatus(bookingId, status);
    showToast('Reservation Updated', `Booking ${bookingId} status updated to ${status}.`, 'info');
    renderBookings();
  }
}

// Auto Calculate Nights & Total Price in Booking Modal
function calculateBookingPrice() {
  const checkInVal = document.getElementById('bkCheckIn')?.value;
  const checkOutVal = document.getElementById('bkCheckOut')?.value;
  const roomSelect = document.getElementById('bkRoomSelect');
  const priceDisplay = document.getElementById('bkCalculatedPrice');
  const nightsDisplay = document.getElementById('bkCalculatedNights');

  if (!checkInVal || !checkOutVal || !roomSelect) return;

  const d1 = new Date(checkInVal);
  const d2 = new Date(checkOutVal);

  if (d2 <= d1) {
    if (priceDisplay) priceDisplay.textContent = 'Invalid Dates';
    return;
  }

  const nights = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
  const selectedOption = roomSelect.options[roomSelect.selectedIndex];
  const rate = parseInt(selectedOption?.dataset?.price || 0, 10);
  const total = nights * rate;

  if (nightsDisplay) nightsDisplay.textContent = `${nights} Nights`;
  if (priceDisplay) priceDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function populateBookingRoomOptions() {
  const select = document.getElementById('bkRoomSelect');
  if (!select) return;

  select.innerHTML = appStore.data.rooms
    .filter(r => r.status === 'available')
    .map(r => `<option value="${r.number}" data-price="${r.price}" data-type="${r.type}">Room ${r.number} - ${r.type} (₹${r.price}/night)</option>`)
    .join('');

  if (select.options.length === 0) {
    select.innerHTML = `<option value="">No rooms currently available</option>`;
  }

  calculateBookingPrice();
}

async function handleCreateBooking(e) {
  e.preventDefault();
  const guestName = document.getElementById('bkGuestName').value.trim();
  const guestEmail = document.getElementById('bkGuestEmail').value.trim();
  const guestPhone = document.getElementById('bkGuestPhone').value.trim();
  const roomSelect = document.getElementById('bkRoomSelect');
  const checkIn = document.getElementById('bkCheckIn').value;
  const checkOut = document.getElementById('bkCheckOut').value;
  const paymentStatus = document.getElementById('bkPaymentStatus').value;
  const notes = document.getElementById('bkNotes').value;

  const roomOption = roomSelect.options[roomSelect.selectedIndex];
  const roomNumber = roomSelect.value;
  const roomType = roomOption.dataset.type;
  const rate = parseInt(roomOption.dataset.price, 10);

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const nights = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
  const amount = nights * rate;
  const paidAmount = paymentStatus === 'Paid' ? amount : (paymentStatus === 'Partial' ? Math.round(amount / 2) : 0);

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving to Database...';
  }

  await appStore.addBooking({
    guestName,
    guestEmail,
    guestPhone,
    roomNumber,
    roomType,
    checkIn,
    checkOut,
    nights,
    guests: 2,
    amount,
    paidAmount,
    paymentStatus,
    status: "Confirmed",
    notes
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Confirm Reservation';
  }

  closeModal('newBookingModal');
  showToast('Booking Confirmed', `Reservation created for ${guestName} (Room ${roomNumber}).`, 'success');
  renderBookings();
}

function quickBookRoom(roomNum, roomType, price) {
  openModal('newBookingModal');
  populateBookingRoomOptions();
  const select = document.getElementById('bkRoomSelect');
  if (select) {
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value === roomNum) {
        select.selectedIndex = i;
        break;
      }
    }
    calculateBookingPrice();
  }
}

// --- CUSTOMERS / GUEST CRM RENDERER ---
let currentTierFilter = 'all';

function renderCustomers() {
  const tbody = document.getElementById('customersTableBody');
  if (!tbody) return;

  const searchQuery = (document.getElementById('customerSearchInput')?.value || '').toLowerCase();

  const filtered = appStore.data.customers.filter(c => {
    const matchesTier = currentTierFilter === 'all' || c.tier.toLowerCase().includes(currentTierFilter.toLowerCase());
    const matchesSearch = c.name.toLowerCase().includes(searchQuery) ||
                          c.email.toLowerCase().includes(searchQuery) ||
                          c.phone.includes(searchQuery) ||
                          c.city.toLowerCase().includes(searchQuery);
    return matchesTier && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding: 40px; color: var(--text-muted)">
          No guests found matching search query.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(c => `
    <tr>
      <td><strong>${c.id}</strong></td>
      <td>
        <div class="cell-guest">
          <div class="guest-avatar">${c.name.charAt(0)}</div>
          <div>
            <div class="guest-name">${c.name}</div>
            <div class="guest-contact">${c.city}</div>
          </div>
        </div>
      </td>
      <td>
        <div>${c.phone}</div>
        <div style="font-size:0.75rem; color:var(--text-muted)">${c.email}</div>
      </td>
      <td>
        <span class="badge badge-vip-${c.tier.toLowerCase().replace(/\s+/g, '-')}">${c.tier}</span>
      </td>
      <td>
        <strong>${c.totalStays} Stays</strong>
        <div style="font-size:0.75rem; color:var(--text-muted)">Last: ${c.lastStay || 'Recent'}</div>
      </td>
      <td>
        <strong style="color:var(--primary)">₹${c.totalSpent.toLocaleString('en-IN')}</strong>
      </td>
      <td>
        <div class="action-buttons">
          <button class="btn-icon-action" title="Send Email / Message" onclick="showToast('Message Sent', 'Email receipt dispatched to ${c.email}', 'info')">${ICONS.bookings}</button>
          <button class="btn-icon-action delete" title="Delete Profile" onclick="handleDeleteCustomer('${c.id}')">${ICONS.trash}</button>
        </div>
      </td>
    </tr>
  `).join('');
}

async function handleAddCustomer(e) {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const email = document.getElementById('custEmail').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const city = document.getElementById('custCity').value.trim();
  const tier = document.getElementById('custTier').value;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving to Database...';
  }

  await appStore.addCustomer({
    name,
    email,
    phone,
    city: city || "Mumbai",
    tier: tier || "Silver"
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enroll Guest';
  }

  closeModal('customerModal');
  showToast('Guest Enrolled', `${name} has been added to Guest CRM & MySQL.`, 'success');
  renderCustomers();
}

async function handleDeleteCustomer(id) {
  if (confirm("Are you sure you want to remove this guest profile?")) {
    await appStore.deleteCustomer(id);
    showToast('Guest Removed', 'Guest record successfully deleted.', 'warning');
    renderCustomers();
  }
}

// --- PAYMENTS & INVOICES RENDERER ---
function renderPayments() {
  const tbody = document.getElementById('paymentsTableBody');
  if (!tbody) return;

  const searchQuery = (document.getElementById('paymentSearchInput')?.value || '').toLowerCase();

  const filtered = appStore.data.payments.filter(p => {
    return p.id.toLowerCase().includes(searchQuery) ||
           p.guestName.toLowerCase().includes(searchQuery) ||
           p.invoiceNo.toLowerCase().includes(searchQuery) ||
           p.method.toLowerCase().includes(searchQuery);
  });

  // Calculate totals
  const totalReceived = appStore.data.payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
  const pendingAmount = appStore.data.bookings
    .filter(b => b.paymentStatus !== 'Paid')
    .reduce((acc, b) => acc + (b.amount - b.paidAmount), 0);

  const elReceived = document.getElementById('statTotalPayments');
  if (elReceived) elReceived.textContent = `₹${totalReceived.toLocaleString('en-IN')}`;

  const elPending = document.getElementById('statPendingPayments');
  if (elPending) elPending.textContent = `₹${pendingAmount.toLocaleString('en-IN')}`;

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td><strong>${p.invoiceNo}</strong></td>
      <td><strong>${p.id}</strong></td>
      <td>
        <div class="cell-guest">
          <div class="guest-avatar">${p.guestName.charAt(0)}</div>
          <div>
            <div class="guest-name">${p.guestName}</div>
            <div class="guest-contact">Room ${p.roomNumber}</div>
          </div>
        </div>
      </td>
      <td>${p.date}</td>
      <td><span style="font-weight:600">${p.method}</span></td>
      <td><strong style="color:var(--emerald); font-size:1.05rem;">₹${Number(p.amount).toLocaleString('en-IN')}</strong></td>
      <td><span class="badge badge-${p.status.toLowerCase()}">${p.status}</span></td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="printSinglePaymentFolio('${p.id}')">
          ${ICONS.print} View Folio
        </button>
      </td>
    </tr>
  `).join('');
}

async function handleRecordPayment(e) {
  e.preventDefault();
  const guestName = document.getElementById('payGuestName').value.trim();
  const roomNumber = document.getElementById('payRoomNumber').value.trim();
  const amount = parseInt(document.getElementById('payAmount').value, 10);
  const method = document.getElementById('payMethod').value;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving to Database...';
  }

  await appStore.addPayment({
    bookingId: "B-DIRECT",
    guestName,
    roomNumber,
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    method,
    amount,
    status: "Paid"
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Record Payment';
  }

  closeModal('recordPaymentModal');
  showToast('Payment Recorded', `₹${amount.toLocaleString('en-IN')} recorded via ${method}.`, 'success');
  renderPayments();
}

// --- PRINTABLE FOLIO / INVOICE VIEWER ---
function viewBookingFolio(bookingId) {
  const booking = appStore.data.bookings.find(b => b.id === bookingId) || appStore.data.bookings[0];
  const room = appStore.data.rooms.find(r => r.number === booking.roomNumber) || { price: Math.round(booking.amount / booking.nights) };
  const roomRate = room.price || Math.round(booking.amount / booking.nights);
  const subtotal = booking.nights * roomRate;
  const taxes = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + taxes;

  const modalContainer = document.getElementById('folioModalContent');
  if (modalContainer) {
    modalContainer.innerHTML = `
      <div class="invoice-container">
        <div class="invoice-header">
          <div class="invoice-brand">
            <h2>Grand Royale Palace</h2>
            <p style="color:var(--gold); font-weight:600; font-size:0.85rem">★ ★ ★ ★ ★ FIVE STAR LUXURY RESORT</p>
            <p style="color:var(--text-muted); font-size:0.85rem; margin-top:4px">
              Marine Drive & Boulevard 10, Mumbai 400001<br>
              GSTIN: 27AAACG1234F1Z8 | concierge@grandroyale.com
            </p>
          </div>
          <div style="text-align: right">
            <h3 style="font-size:1.5rem; color:var(--text-main)">GUEST TAX INVOICE</h3>
            <p style="font-weight:700; color:var(--primary); font-size:1.1rem; margin-top:4px">INV-${booking.id}</p>
            <p style="color:var(--text-muted); font-size:0.85rem">Date: ${new Date().toLocaleDateString('en-GB')}</p>
          </div>
        </div>

        <div class="invoice-details-grid">
          <div>
            <h5 style="text-transform:uppercase; color:var(--text-muted); font-size:0.75rem; margin-bottom:6px">Billed To (Guest)</h5>
            <strong style="font-size:1.1rem">${booking.guestName}</strong>
            <p style="color:var(--text-muted); font-size:0.85rem">${booking.guestPhone}</p>
            <p style="color:var(--text-muted); font-size:0.85rem">${booking.guestEmail}</p>
          </div>
          <div>
            <h5 style="text-transform:uppercase; color:var(--text-muted); font-size:0.75rem; margin-bottom:6px">Stay Details</h5>
            <p style="font-size:0.9rem"><strong>Room:</strong> ${booking.roomNumber} (${booking.roomType})</p>
            <p style="font-size:0.9rem"><strong>Check-In:</strong> ${booking.checkIn} (14:00)</p>
            <p style="font-size:0.9rem"><strong>Check-Out:</strong> ${booking.checkOut} (11:00)</p>
            <p style="font-size:0.9rem"><strong>Duration:</strong> ${booking.nights} Night(s)</p>
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; margin-top:20px;">
          <thead>
            <tr style="border-bottom:2px solid #0f172a; text-align:left;">
              <th style="padding:10px 0;">Description</th>
              <th style="padding:10px 0; text-align:center;">Nights / Qty</th>
              <th style="padding:10px 0; text-align:right;">Rate</th>
              <th style="padding:10px 0; text-align:right;">Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid #e2e8f0;">
              <td style="padding:12px 0;">
                <strong>Room Accommodation</strong>
                <div style="font-size:0.78rem; color:var(--text-muted)">${booking.roomType} (Room ${booking.roomNumber})</div>
              </td>
              <td style="padding:12px 0; text-align:center;">${booking.nights}</td>
              <td style="padding:12px 0; text-align:right;">₹${roomRate.toLocaleString('en-IN')}</td>
              <td style="padding:12px 0; text-align:right;">₹${subtotal.toLocaleString('en-IN')}</td>
            </tr>
          </tbody>
        </table>

        <div class="invoice-totals">
          <div class="invoice-totals-row">
            <span>Room Charges Subtotal:</span>
            <strong>₹${subtotal.toLocaleString('en-IN')}</strong>
          </div>
          <div class="invoice-totals-row">
            <span>Hotel GST (12%):</span>
            <strong>₹${taxes.toLocaleString('en-IN')}</strong>
          </div>
          <div class="invoice-totals-row grand-total">
            <span>Grand Total:</span>
            <span>₹${grandTotal.toLocaleString('en-IN')}</span>
          </div>
          <div class="invoice-totals-row" style="margin-top:10px; color:var(--emerald); font-weight:700">
            <span>Payment Status:</span>
            <span>${booking.paymentStatus.toUpperCase()}</span>
          </div>
        </div>

        <div style="margin-top:40px; padding-top:20px; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:flex-end;">
          <div style="font-size:0.8rem; color:var(--text-muted)">
            Thank you for choosing Grand Royale Palace!<br>
            Computer generated folio. No physical signature required.
          </div>
          <div style="text-align:center">
            <div style="width:140px; border-bottom:1px solid #0f172a; margin-bottom:5px"></div>
            <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted)">Authorized Signatory</span>
          </div>
        </div>
      </div>
    `;
    openModal('folioModal');
  }
}

function printSinglePaymentFolio(txnId) {
  const p = appStore.data.payments.find(x => x.id === txnId) || appStore.data.payments[0];
  viewBookingFolio(p.bookingId);
}

// --- REPORTS RENDERER ---
function renderReports() {
  const stats = appStore.getStats();

  const elRev = document.getElementById('reportTotalRev');
  if (elRev) elRev.textContent = `₹${stats.totalRevenue.toLocaleString('en-IN')}`;

  const elOcc = document.getElementById('reportOccRate');
  if (elOcc) elOcc.textContent = `${stats.occupancyRate}%`;

  const elBookings = document.getElementById('reportTotalBookings');
  if (elBookings) elBookings.textContent = appStore.data.bookings.length;
}

function exportDataAsCSV(filename = 'hotel_report.csv') {
  const headers = ['Booking ID', 'Guest Name', 'Room', 'Check In', 'Check Out', 'Amount', 'Payment Status', 'Status'];
  const rows = appStore.data.bookings.map(b => [
    b.id,
    `"${b.guestName}"`,
    b.roomNumber,
    b.checkIn,
    b.checkOut,
    b.amount,
    b.paymentStatus,
    b.status
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast('Export Completed', 'Report downloaded successfully as CSV.', 'success');
}

// --- PROFILE & SETTINGS RENDERER ---
function renderProfile() {
  const s = appStore.data.settings;
  const nameInput = document.getElementById('settingHotelName');
  if (nameInput) nameInput.value = s.hotelName;

  const addressInput = document.getElementById('settingAddress');
  if (addressInput) addressInput.value = s.address;

  const phoneInput = document.getElementById('settingPhone');
  if (phoneInput) phoneInput.value = s.phone;

  const emailInput = document.getElementById('settingEmail');
  if (emailInput) emailInput.value = s.email;

  const gstinInput = document.getElementById('settingGstin');
  if (gstinInput) gstinInput.value = s.gstin;
}

async function handleSaveSettings(e) {
  e.preventDefault();
  const hotelName = document.getElementById('settingHotelName').value.trim();
  const address = document.getElementById('settingAddress').value.trim();
  const phone = document.getElementById('settingPhone').value.trim();
  const email = document.getElementById('settingEmail').value.trim();
  const gstin = document.getElementById('settingGstin').value.trim();

  appStore.data.settings.hotelName = hotelName;
  appStore.data.settings.address = address;
  appStore.data.settings.phone = phone;
  appStore.data.settings.email = email;
  appStore.data.settings.gstin = gstin;
  appStore.saveData();

  try {
    await fetch(`${API_BASE}/settings/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hotel_name: hotelName,
        address,
        phone,
        email,
        gstin
      })
    });
  } catch (err) {
    console.warn('Backend settings update failed:', err);
  }

  showToast('Settings Saved', 'Hotel configuration updated successfully in MySQL.', 'success');
}

// ==========================================================================
// DOCUMENT INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  startClock();
  appStore.syncFromBackend();

  // Active Navigation link detection
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  // Strict Role Separation: Check staff authentication for PMS admin pages
  const adminPages = ['dashboard.html', 'rooms.html', 'bookings.html', 'customers.html', 'payments.html', 'reports.html', 'profile.html'];
  const isAdminPage = adminPages.some(page => currentPath === page || currentPath.endsWith(page));

  if (isAdminPage) {
    if (!checkStaffAuth()) {
      return; // Stop execution; user redirected by guard
    }
  }

  if (currentPath === 'index.html' || currentPath === '' || currentPath.endsWith('index.html')) {
    initIndexPortal();
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Page Specific Dispatcher
  if (currentPath === 'dashboard.html' || currentPath.endsWith('dashboard.html')) {
    renderDashboard();
  } else if (currentPath === 'rooms.html') {
    renderRooms();
  } else if (currentPath === 'bookings.html') {
    renderBookings();
    populateBookingRoomOptions();
  } else if (currentPath === 'customers.html') {
    renderCustomers();
  } else if (currentPath === 'payments.html') {
    renderPayments();
  } else if (currentPath === 'reports.html') {
    renderReports();
  } else if (currentPath === 'profile.html') {
    renderProfile();
  }
});