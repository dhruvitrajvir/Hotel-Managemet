/**
 * GRAND ROYALE LUXURY HOTEL - GUEST & USER PANEL LOGIC ENGINE
 * Full reactive integration with appStore and Django REST API endpoints.
 */

// Seeded verified feedbacks fallback
const SEEDED_FEEDBACKS = [
  {
    id: 1,
    guest_name: "Maharaja Vikramaditya Singh",
    stay_type: "Presidential Sky Villa",
    rating: 5,
    title: "Unrivalled royal treatment and impeccable privacy",
    comments: "Our five nights in the Presidential Sky Villa were transcendental. Butler Jeeves anticipated every desire, from the Dom Pérignon chilling on arrival to the private sunset yacht cruise. An architectural masterpiece.",
    category: "Room Stay & Suites",
    created_at: "2026-10-25T14:30:00Z"
  },
  {
    id: 2,
    guest_name: "Lady Charlotte Montagu",
    stay_type: "Royal Penthouse",
    rating: 5,
    title: "Forbes 5-star perfection overlooking the Arabian Sea",
    comments: "The views from the Royal Penthouse balcony during golden hour are unmatched anywhere in Asia. The Jiva Ayurvedic spa therapists restored our spirits completely after an arduous London flight.",
    category: "Spa & Wellness",
    created_at: "2026-10-24T18:20:00Z"
  },
  {
    id: 3,
    guest_name: "Dr. Sunita Rao",
    stay_type: "Marine Ocean Suite",
    rating: 5,
    title: "Exceptional culinary delights at The Palm Court",
    comments: "The Awadhi dum biryani and fresh rock lobster at the Ocean Grill are Michelin worthy. Every team member greeted me by name and ensured my medical conference schedule went flawlessly.",
    category: "Gastronomy & Dining",
    created_at: "2026-10-22T09:15:00Z"
  },
  {
    id: 4,
    guest_name: "Arjun Singhania",
    stay_type: "Executive Suite",
    rating: 5,
    title: "Flawless airport Mercedes transfer & check-in",
    comments: "Seamless Chauffeur Mercedes S-Class pickup straight from Terminal 2. The express digital key worked instantly, and the seaside infinity pool was serene.",
    category: "Butler & Concierge Service",
    created_at: "2026-10-20T16:45:00Z"
  },
  {
    id: 5,
    guest_name: "Elena Rostova",
    stay_type: "Deluxe Ocean Room",
    rating: 5,
    title: "A sanctuary of peace in vibrant Mumbai",
    comments: "The morning ocean-facing yoga deck on the first floor atrium was the highlight of my stay. Impeccable cleanliness, Egyptian cotton bed linens, and warm gracious staff.",
    category: "Resort Facilities",
    created_at: "2026-10-18T11:00:00Z"
  }
];

// Sample Curated 5-Star Room Service & Concierge Menu
const LUXURY_SERVICES_CATALOG = [
  // Dining
  {
    id: "srv-d1",
    category: "dining",
    title: "Imperial Osetra Caviar & Blinis",
    desc: "30g Prime Caspian Caviar served with warm buckwheat blinis, crème fraîche, and chopped chives.",
    price: 4500,
    tag: "Chef Signature",
    tagColor: "gold",
    prepTime: "20 mins",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-d2",
    category: "dining",
    title: "Grilled Mediterranean Rock Lobster",
    desc: "Caught fresh, flame-grilled with herb butter, served alongside roasted asparagus and saffron velouté.",
    price: 3800,
    tag: "Seafood Special",
    tagColor: "emerald",
    prepTime: "30 mins",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-d3",
    category: "dining",
    title: "Royal Awadhi Dum Biryani",
    desc: "Slow-cooked saffron basmati rice with fragrant spices, tender cuts, mint raita, and mirchi salan.",
    price: 1600,
    tag: "Traditional Royalty",
    tagColor: "gold",
    prepTime: "25 mins",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-d4",
    category: "dining",
    title: "Black Truffle Hand-Rolled Tagliatelle",
    desc: "Fresh egg tagliatelle tossed in cultured alpine butter, 24-month Parmigiano-Reggiano, and shaved Umbrian winter truffle.",
    price: 2200,
    tag: "Vegetarian Gourmet",
    tagColor: "emerald",
    prepTime: "20 mins",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281729?auto=format&fit=crop&w=700&q=80"
  },

  // Cellar & Bar
  {
    id: "srv-b1",
    category: "bar",
    title: "Dom Pérignon Vintage Brut Champagne 750ml",
    desc: "Prestige cuvée chilled in a sterling silver ice bucket with twin crystal flutes.",
    price: 18500,
    tag: "Sommelier Pick",
    tagColor: "gold",
    prepTime: "10 mins",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-b2",
    category: "bar",
    title: "The Royale 24K Gold Leaf Martini",
    desc: "Belvedere 10, dry vermouth, edible 24K gold flakes, served with stuffed Spanish gordal olives.",
    price: 1400,
    tag: "Signature Cocktail",
    tagColor: "gold",
    prepTime: "10 mins",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80"
  },

  // Spa & Wellness
  {
    id: "srv-s1",
    category: "spa",
    title: "60-Min In-Suite Ayurvedic Herbal Ritual",
    desc: "Private therapist massage with warm sandalwood oils, herbal bolus, and soothing sound therapy in your suite.",
    price: 4200,
    tag: "Holistic Wellness",
    tagColor: "emerald",
    prepTime: "Schedule Slot",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-s2",
    category: "spa",
    title: "Himalayan Pink Salt Body Polish & Jacuzzi",
    desc: "Exfoliating mineral scrub followed by essential oils aromatic jacuzzi preparation with rose petals.",
    price: 3200,
    tag: "Rejuvenation",
    tagColor: "emerald",
    prepTime: "45 mins",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80"
  },

  // Concierge & Butler
  {
    id: "srv-c1",
    category: "concierge",
    title: "Evening Turndown & Lavender Aromatherapy",
    desc: "Suite refresh, slipper placement, pillow misting, and fresh chamomile bedside tea.",
    price: 0,
    tag: "Complimentary VIP",
    tagColor: "emerald",
    prepTime: "Immediate",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "srv-c2",
    category: "concierge",
    title: "Mercedes-Benz S-Class Airport Chauffeur",
    desc: "Private luxury airport departure or VIP arrival transfer with Wi-Fi, refreshments, and luggage escort.",
    price: 3500,
    tag: "Transport",
    tagColor: "gold",
    prepTime: "1 hour notice",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=700&q=80"
  }
];

class UserPanelController {
  constructor() {
    this.activeCustomer = null;
    this.activeBooking = null;
    this.activeCustomerBookings = [];
    this.cart = [];
    this.currentSuiteCategory = 'all';
    this.currentServiceCategory = 'dining';
    this.roomFilterCapacity = 'all';

    // Room Ambiance state simulation
    this.currentTemp = 21;
    this.moodIndex = 0;
    this.moodPresets = ["Gold Ambience", "Daylight Bright", "Romantic Soft", "Night Dim"];
    this.dndActive = false;

    // Service Orders placed this session
    this.serviceOrders = this.loadServiceOrders();
    this.feedbacks = [];
  }

  loadServiceOrders() {
    const raw = localStorage.getItem('GUEST_SERVICE_ORDERS_V1');
    if (raw) {
      try { return JSON.parse(raw); } catch (e) { }
    }
    return [
      {
        id: "SRQ-1082",
        itemTitle: "Dom Pérignon Vintage Brut Champagne",
        roomNumber: "301",
        category: "Cellar & Bar",
        amount: 18500,
        status: "Delivered",
        time: "Yesterday, 20:45"
      },
      {
        id: "SRQ-1095",
        itemTitle: "60-Min Ayurvedic Herbal Ritual",
        roomNumber: "301",
        category: "Spa & Wellness",
        amount: 4200,
        status: "Delivered",
        time: "Today, 11:30"
      }
    ];
  }

  saveServiceOrders() {
    localStorage.setItem('GUEST_SERVICE_ORDERS_V1', JSON.stringify(this.serviceOrders));
  }

  init() {
    // Determine active customer
    const savedEmail = localStorage.getItem('activeGuestEmail') || 'sunita.rao@apollo.org';
    this.setActiveCustomerByEmail(savedEmail);

    // Setup dates for booking inputs
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 3);

    const fmt = d => d.toISOString().split('T')[0];
    const bIn = document.getElementById('bookCheckIn');
    const bOut = document.getElementById('bookCheckOut');
    if (bIn) bIn.value = fmt(today);
    if (bOut) bOut.value = fmt(tomorrow);

    const qIn = document.getElementById('quickCheckIn');
    const qOut = document.getElementById('quickCheckOut');
    if (qIn) qIn.value = fmt(today);
    if (qOut) qOut.value = fmt(tomorrow);

    // Initial renders
    this.populateGuestDropdowns();
    this.renderAllGuestData();
    this.loadFeedbacks();

    // Default to 'hotel-info' tab for new users and visitors
    const tabName = (window.location.hash ? window.location.hash.replace('#', '') : 'hotel-info');
    const navLink = document.querySelector(`.sidebar-nav a[href="#${tabName}"]`);
    switchGuestTab(tabName, navLink);
  }

  setActiveCustomerByEmail(email) {
    if (!email) email = localStorage.getItem('activeGuestEmail') || 'sunita.rao@apollo.org';
    const customers = appStore.data.customers;
    let found = customers.find(c => c.email.toLowerCase() === email.toLowerCase());

    // If not found in existing list, automatically create a new customer record so ANYONE can log in!
    if (!found) {
      const savedName = localStorage.getItem('activeGuestName');
      const displayName = savedName || (email.includes('@') ? email.split('@')[0].replace(/[\._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : email);
      const validEmail = email.includes('@') ? email : `${email.toLowerCase().replace(/\s+/g, '')}@guest.grandroyale.com`;
      found = {
        id: `C-${Math.floor(100 + Math.random() * 900)}`,
        name: displayName,
        email: validEmail,
        phone: localStorage.getItem('activeGuestPhone') || '+91 98765 00000',
        city: 'Mumbai',
        country: 'India',
        tier: 'Silver',
        totalStays: 0,
        totalSpent: 0
      };
      appStore.data.customers.push(found);
      appStore.saveData();

      // Async sync to backend
      fetch(`${API_BASE}/customers/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: found.name,
          email: found.email,
          phone: found.phone,
          city: found.city,
          country: found.country,
          tier: found.tier
        })
      }).catch(() => {});
    }

    if (found) {
      this.activeCustomer = found;
      localStorage.setItem('activeGuestEmail', found.email);
      localStorage.setItem('activeGuestName', found.name);
      this.refreshCustomerBookings();
    }
  }

  refreshCustomerBookings() {
    if (!this.activeCustomer) return;

    const allBookings = appStore.data.bookings;
    this.activeCustomerBookings = allBookings.filter(b => {
      const matchName = b.guestName && b.guestName.toLowerCase() === this.activeCustomer.name.toLowerCase();
      const matchEmail = b.guestEmail && b.guestEmail.toLowerCase() === this.activeCustomer.email.toLowerCase();
      const matchCustId = b.customer === this.activeCustomer.id || b.customerId === this.activeCustomer.id;
      return matchName || matchEmail || matchCustId;
    });

    // Determine current active stay (Checked In first, then Confirmed)
    this.activeBooking = this.activeCustomerBookings.find(b => b.status === 'Checked In') ||
                         this.activeCustomerBookings.find(b => b.status === 'Confirmed') ||
                         this.activeCustomerBookings[0] || null;
  }

  populateGuestDropdowns() {
    const select = document.getElementById('topbarGuestSelect');
    if (!select) return;

    const customers = appStore.data.customers;
    select.innerHTML = customers.map(c => `
      <option value="${c.email}" ${this.activeCustomer && this.activeCustomer.email === c.email ? 'selected' : ''}>
        ${c.name} (${c.tier})
      </option>
    `).join('');

    // Also populate switch modal cards
    const switchCards = document.getElementById('guestSwitcherCards');
    if (switchCards) {
      switchCards.innerHTML = customers.map(c => `
        <div onclick="guestCtrl.switchGuest('${c.email}')" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border: 1px solid var(--border-color); border-radius: var(--radius-sm); cursor: pointer; background: var(--bg-surface); transition: var(--transition);" onmouseover="this.style.borderColor='var(--gold)'" onmouseout="this.style.borderColor='var(--border-color)'">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 34px; height: 34px; border-radius: 50%; background: var(--gold-gradient); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.9rem;">
              ${c.name.split(' ').map(n=>n[0]).join('')}
            </div>
            <div>
              <div style="font-weight: 700; font-size: 0.92rem;">${c.name}</div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">${c.email}</div>
            </div>
          </div>
          <span class="badge ${c.tier.includes('Platinum') ? 'badge-primary' : (c.tier.includes('Gold') ? 'badge-warning' : '')}">
            ${c.tier}
          </span>
        </div>
      `).join('');
    }
  }

  switchGuest(email) {
    this.setActiveCustomerByEmail(email);
    this.renderAllGuestData();
    closeModal('guestSwitcherModal');
    const select = document.getElementById('topbarGuestSelect');
    if (select) select.value = email;
    showToast('Guest Profile Switched', `Now viewing as ${this.activeCustomer.name} (${this.activeCustomer.tier}).`, 'success');
  }

  renderAllGuestData() {
    this.refreshCustomerBookings();
    this.renderSidebarMeta();
    this.renderOverview();
    this.renderSuitesCatalog();
    this.renderBookingsTab();
    this.renderServicesTab();
    this.renderBillingTab();
    this.renderLoyaltyTab();
    this.renderPreferencesTab();
    this.renderFeedbacks();
  }

  // --- SIDEBAR META ---
  renderSidebarMeta() {
    if (!this.activeCustomer) return;
    const c = this.activeCustomer;
    const b = this.activeBooking;

    const initials = c.name.split(' ').map(n=>n[0]).slice(0, 2).join('').toUpperCase();

    const elAv = document.getElementById('sidebarGuestAvatar');
    if (elAv) elAv.textContent = initials;

    const elName = document.getElementById('sidebarGuestName');
    if (elName) elName.textContent = c.name;

    const elTier = document.getElementById('sidebarGuestTier');
    if (elTier) elTier.textContent = c.tier;

    const elRoom = document.getElementById('sidebarGuestRoom');
    if (elRoom) {
      elRoom.textContent = b ? `Room ${b.roomNumber}` : 'No Active Stay';
    }

    const elCount = document.getElementById('sidebarGuestBookingsCount');
    if (elCount) elCount.textContent = this.activeCustomerBookings.length;

    // Also update Sticky Topbar User Pill
    const tbName = document.getElementById('topbarUserName');
    if (tbName) tbName.textContent = c.name;

    const tbTier = document.getElementById('topbarUserTier');
    if (tbTier) tbTier.textContent = `${c.tier} Member`;

    const tbAvatar = document.getElementById('topbarUserAvatar');
    if (tbAvatar) tbAvatar.textContent = initials;
  }

  // --- TAB 1: OVERVIEW ---
  renderOverview() {
    if (!this.activeCustomer) return;
    const c = this.activeCustomer;
    const b = this.activeBooking;

    // Hero Greetings
    const elGreeting = document.getElementById('heroGreeting');
    if (elGreeting) elGreeting.textContent = `Welcome back, ${c.name}`;

    const elTierPill = document.getElementById('heroTierPill');
    if (elTierPill) elTierPill.textContent = `★ ${c.tier} Elite Member`;

    const elSubtitle = document.getElementById('heroSubtitle');
    if (elSubtitle) {
      if (b && b.status === 'Checked In') {
        elSubtitle.textContent = `You are currently residing in Suite ${b.roomNumber} (${b.roomType}). Your personal butler Jeeves is standing by for your culinary and itinerary requests.`;
      } else if (b && b.status === 'Confirmed') {
        elSubtitle.textContent = `Your upcoming stay in Suite ${b.roomNumber} is confirmed for ${b.checkIn}. Online check-in is ready for instant digital key activation.`;
      } else {
        elSubtitle.textContent = `Explore our 5-star suites and reserve your next luxury getaway with exclusive ${c.tier} privileges and rewards.`;
      }
    }

    // Digital Key & Active Stay Card
    const elRoomNum = document.getElementById('overviewRoomNumber');
    const elRoomType = document.getElementById('overviewRoomType');
    const elBookId = document.getElementById('overviewBookingId');
    const elCheckIn = document.getElementById('overviewCheckIn');
    const elNights = document.getElementById('overviewNights');
    const elCheckOut = document.getElementById('overviewCheckOut');

    const elActiveBadge = document.getElementById('overviewActiveBadge');
    const nfcStatus = document.getElementById('nfcStatusText');
    const nfcZone = document.getElementById('nfcZone');

    if (b) {
      if (elActiveBadge) {
        elActiveBadge.textContent = b.status === 'Checked In' ? '● ACTIVE STAY VERIFIED' : '● RESERVATION CONFIRMED';
        elActiveBadge.style.background = 'rgba(5, 150, 105, 0.2)';
        elActiveBadge.style.color = '#34d399';
        elActiveBadge.style.border = '1px solid rgba(52, 211, 153, 0.3)';
      }
      if (elRoomNum) elRoomNum.textContent = `Suite ${b.roomNumber}`;
      if (elRoomType) elRoomType.textContent = `${b.roomType}`;
      if (elBookId) elBookId.textContent = `#${b.id || b.bookingId}`;
      if (elCheckIn) elCheckIn.textContent = b.checkIn;
      if (elNights) elNights.textContent = `${b.nights || 1} Nights`;
      if (elCheckOut) elCheckOut.textContent = b.checkOut;
      if (nfcStatus) nfcStatus.textContent = 'Tap to Unlock Door';
      if (nfcZone) {
        nfcZone.onclick = handleNfcUnlock;
        nfcZone.title = 'Click or Tap to Unlock Room Door';
      }
    } else {
      if (elActiveBadge) {
        elActiveBadge.textContent = '★ WELCOME DISTINGUISHED GUEST';
        elActiveBadge.style.background = 'rgba(217, 119, 6, 0.2)';
        elActiveBadge.style.color = '#fbbf24';
        elActiveBadge.style.border = '1px solid rgba(251, 191, 36, 0.3)';
      }
      if (elRoomNum) elRoomNum.textContent = "Reserve a Luxury Suite";
      if (elRoomType) elRoomType.textContent = "Click below to add a room & unlock digital key";
      if (elBookId) elBookId.textContent = "#EXPLORE";
      if (elCheckIn) elCheckIn.textContent = "--";
      if (elNights) elNights.textContent = "0 Nights";
      if (elCheckOut) elCheckOut.textContent = "--";
      if (nfcStatus) nfcStatus.textContent = '+ Add Room / Book Suite Now';
      if (nfcZone) {
        nfcZone.onclick = () => openAddRoomModal();
        nfcZone.title = 'Click to Add Room & Reserve Suite';
      }
    }

    // Stats
    const elStays = document.getElementById('statGuestStays');
    if (elStays) elStays.textContent = `${c.totalStays || this.activeCustomerBookings.length} Stays`;

    const points = (c.totalSpent ? Math.floor(c.totalSpent / 50) : 3850);
    const elPts = document.getElementById('statGuestPoints');
    if (elPts) elPts.textContent = `${points.toLocaleString('en-IN')} pts`;

    const elSpent = document.getElementById('statGuestSpent');
    if (elSpent) elSpent.textContent = `₹${(c.totalSpent || 130000).toLocaleString('en-IN')}`;

    // Calculate pending balance
    let balance = 0;
    this.activeCustomerBookings.forEach(bk => {
      const amt = Number(bk.amount || bk.totalAmount || 0);
      const paid = Number(bk.paidAmount || (bk.paymentStatus === 'Paid' ? amt : 0));
      balance += Math.max(0, amt - paid);
    });

    const elBal = document.getElementById('statGuestBalance');
    if (elBal) {
      elBal.textContent = `₹${balance.toLocaleString('en-IN')}`;
      elBal.style.color = balance > 0 ? 'var(--gold)' : 'var(--emerald)';
    }

    // Mini Bookings Table
    const tableBody = document.getElementById('overviewBookingsTableBody');
    if (tableBody) {
      if (this.activeCustomerBookings.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 24px;">No reservations found. Click "Reserve Another Suite" to book now!</td></tr>`;
      } else {
        tableBody.innerHTML = this.activeCustomerBookings.slice(0, 5).map(bk => `
          <tr>
            <td><strong>#${bk.id || bk.bookingId}</strong></td>
            <td>Suite ${bk.roomNumber} - <span style="font-size: 0.85rem; color: var(--text-muted);">${bk.roomType}</span></td>
            <td>${bk.checkIn}</td>
            <td>${bk.checkOut}</td>
            <td><strong>₹${Number(bk.amount || bk.totalAmount || 0).toLocaleString('en-IN')}</strong></td>
            <td><span class="badge ${bk.paymentStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${bk.paymentStatus || 'Paid'}</span></td>
            <td><span class="badge ${bk.status === 'Checked In' ? 'badge-primary' : (bk.status === 'Confirmed' ? 'badge-success' : 'badge-default')}">${bk.status}</span></td>
            <td style="text-align: right;">
              <button class="btn btn-secondary btn-sm" onclick="guestCtrl.openTaxFolio('${bk.id || bk.bookingId}')">
                🧾 Folio
              </button>
            </td>
          </tr>
        `).join('');
      }
    }
  }

  // --- TAB 2: EXPLORE & RESERVE SUITES ---
  renderSuitesCatalog() {
    const container = document.getElementById('suitesCatalogGrid');
    if (!container) return;

    let rooms = appStore.data.rooms;

    // Filter by category
    if (this.currentSuiteCategory !== 'all') {
      rooms = rooms.filter(r => r.type.toLowerCase().includes(this.currentSuiteCategory.toLowerCase()));
    }

    // Filter by capacity
    if (this.roomFilterCapacity !== 'all') {
      const cap = parseInt(this.roomFilterCapacity);
      rooms = rooms.filter(r => (r.capacity || 2) >= cap);
    }

    container.innerHTML = rooms.map(room => {
      const isAvailable = room.status === 'available';
      const amenitiesChips = (room.amenities || ["WiFi", "Ocean View", "Bathtub", "Smart TV"]).slice(0, 4).map(a => `
        <span style="background: var(--bg-subtle); border: 1px solid var(--border-color); padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; color: var(--text-muted);">${a}</span>
      `).join('');

      return `
        <div class="card" style="padding: 0; overflow: hidden; display: flex; flex-direction: column;">
          <div style="position: relative; height: 200px;">
            <img src="${room.image || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80'}" alt="${room.type}" style="width: 100%; height: 100%; object-fit: cover;">
            <span class="badge ${isAvailable ? 'badge-success' : 'badge-warning'}" style="position: absolute; top: 12px; right: 12px; backdrop-filter: blur(8px);">
              ${isAvailable ? '● Available for Booking' : '● ' + room.status.toUpperCase()}
            </span>
            <div style="position: absolute; bottom: 12px; left: 12px; background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(6px); color: #fff; padding: 4px 10px; border-radius: var(--radius-sm); font-size: 0.8rem; font-weight: 700;">
              Suite ${room.number} • Floor ${room.floor}
            </div>
          </div>

          <div style="padding: 18px; flex: 1; display: flex; flex-direction: column;">
            <h3 style="font-family: var(--font-heading); font-size: 1.25rem; margin-bottom: 6px;">${room.type}</h3>
            <div style="display: flex; gap: 12px; font-size: 0.82rem; color: var(--text-muted); margin-bottom: 12px;">
              <span>🛏️ ${room.bed || '1 King Bed'}</span>
              <span>👥 Max ${room.capacity || 2} Guests</span>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px;">
              ${amenitiesChips}
            </div>

            <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 14px;">
              <div>
                <span style="font-size: 0.78rem; color: var(--text-muted); display: block;">RATE PER NIGHT</span>
                <span style="font-size: 1.25rem; font-weight: 800; color: var(--gold);">₹${Number(room.price).toLocaleString('en-IN')}</span>
                <span style="font-size: 0.72rem; color: var(--text-muted);">+ 12% GST</span>
              </div>
              <button class="btn btn-primary" onclick="guestCtrl.openBookingModal('${room.id}', '${room.number}', '${room.type}', ${room.price}, '${room.image}', '${room.bed}', ${room.capacity})">
                Book Suite →
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  openBookingModal(roomId, number, type, price, image, bed, cap) {
    const m = document.getElementById('bookSuiteModal');
    if (!m) return;

    document.getElementById('modalBookRoomId').value = roomId;
    document.getElementById('modalBookRoomNumber').value = number;
    document.getElementById('modalBookPricePerNight').value = price;

    document.getElementById('modalBookSuiteTitle').textContent = `Reserve Suite ${number}`;
    document.getElementById('modalBookSuiteSubtitle').textContent = type;
    document.getElementById('modalBookRoomName').textContent = `Suite ${number} - ${type}`;
    document.getElementById('modalBookRoomImg').src = image || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80';
    document.getElementById('modalBookRoomMeta').textContent = `Floor ${number[0]} • ${bed || '1 King Bed'} • Max ${cap || 2} Guests`;
    document.getElementById('modalBookRoomPriceTag').textContent = `₹${Number(price).toLocaleString('en-IN')} / night`;

    // Sync dates from page filters if present
    const checkIn = document.getElementById('bookCheckIn').value;
    const checkOut = document.getElementById('bookCheckOut').value;
    if (checkIn) document.getElementById('mCheckIn').value = checkIn;
    if (checkOut) document.getElementById('mCheckOut').value = checkOut;

    calculateModalBookingTotal();
    openModal('bookSuiteModal');
  }

  // --- TAB 3: MY BOOKINGS ---
  renderBookingsTab(filterStatus = 'all') {
    const container = document.getElementById('guestBookingsDetailedContainer');
    if (!container) return;

    let list = this.activeCustomerBookings;
    const allCount = list.length;
    const activeCount = list.filter(b => b.status === 'Checked In').length;
    const upcomingCount = list.filter(b => b.status === 'Confirmed').length;
    const completedCount = list.filter(b => b.status === 'Checked Out').length;

    const elCAll = document.getElementById('countBookingsAll');
    if (elCAll) elCAll.textContent = allCount;
    const elCActive = document.getElementById('countBookingsActive');
    if (elCActive) elCActive.textContent = activeCount;
    const elCUpcoming = document.getElementById('countBookingsUpcoming');
    if (elCUpcoming) elCUpcoming.textContent = upcomingCount;
    const elCComp = document.getElementById('countBookingsCompleted');
    if (elCComp) elCComp.textContent = completedCount;

    if (filterStatus !== 'all') {
      list = list.filter(b => b.status === filterStatus);
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 48px 24px;">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">🏨</div>
          <h3>No Stays in This Category</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">You have no reservations currently matching "${filterStatus}".</p>
          <button class="btn btn-primary" onclick="switchGuestTab('book')">Browse Luxury Suites & Book</button>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(b => {
      const room = appStore.data.rooms.find(r => r.number === b.roomNumber) || {};
      const img = room.image || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80';
      const amt = Number(b.amount || b.totalAmount || 0);
      const isCurrent = b.status === 'Checked In';
      const isUpcoming = b.status === 'Confirmed';

      return `
        <div class="card" style="padding: 20px; border-left: 4px solid ${isCurrent ? 'var(--primary)' : (isUpcoming ? 'var(--emerald)' : 'var(--border-color)')};">
          <div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center;">
            <div style="display: flex; gap: 16px; align-items: center;">
              <img src="${img}" alt="${b.roomType}" style="width: 100px; height: 75px; object-fit: cover; border-radius: var(--radius-sm);">
              <div>
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                  <span style="font-weight: 800; font-size: 1.1rem;">Suite ${b.roomNumber}</span>
                  <span class="badge ${isCurrent ? 'badge-primary' : (isUpcoming ? 'badge-success' : 'badge-default')}">${b.status}</span>
                  <span class="badge ${b.paymentStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${b.paymentStatus || 'Paid'}</span>
                </div>
                <div style="font-size: 0.9rem; color: var(--text-main); font-weight: 600;">${b.roomType}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Reservation Ref: <strong>#${b.id || b.bookingId}</strong></div>
              </div>
            </div>

            <div style="display: flex; gap: 24px; font-size: 0.85rem;">
              <div>
                <span style="color: var(--text-muted); display: block; font-size: 0.75rem;">CHECK-IN</span>
                <strong>${b.checkIn}</strong>
              </div>
              <div>
                <span style="color: var(--text-muted); display: block; font-size: 0.75rem;">CHECK-OUT</span>
                <strong>${b.checkOut}</strong>
              </div>
              <div>
                <span style="color: var(--text-muted); display: block; font-size: 0.75rem;">NIGHTS</span>
                <strong>${b.nights || 1} Nights</strong>
              </div>
              <div>
                <span style="color: var(--text-muted); display: block; font-size: 0.75rem;">TOTAL PAID / DUE</span>
                <strong style="color: var(--gold); font-size: 1.05rem;">₹${amt.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn btn-secondary btn-sm" onclick="guestCtrl.openTaxFolio('${b.id || b.bookingId}')">
                🧾 View Tax Invoice
              </button>
              ${isUpcoming ? `
                <button class="btn btn-primary btn-sm" onclick="guestCtrl.onlineCheckIn('${b.id || b.bookingId}')">
                  🗝️ Check-In Online
                </button>
                <button class="btn btn-danger btn-sm" onclick="guestCtrl.cancelBooking('${b.id || b.bookingId}')">
                  ✕ Cancel Stay
                </button>
              ` : ''}
              ${isCurrent ? `
                <button class="btn btn-secondary btn-sm" onclick="switchGuestTab('services')">
                  🍽️ Room Service
                </button>
                <button class="btn btn-secondary btn-sm" onclick="guestCtrl.expressCheckOut('${b.id || b.bookingId}')">
                  🚪 Express Checkout
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- TAB 4: DINING & SERVICES ---
  renderServicesTab() {
    const container = document.getElementById('serviceItemsGrid');
    if (!container) return;

    const filtered = LUXURY_SERVICES_CATALOG.filter(s => s.category === this.currentServiceCategory);

    container.innerHTML = filtered.map(item => `
      <div class="service-item-card">
        <div style="position: relative;">
          <img class="service-item-img" src="${item.image}" alt="${item.title}">
          <span class="badge ${item.tagColor === 'emerald' ? 'badge-success' : 'badge-warning'}" style="position: absolute; top: 10px; right: 10px; backdrop-filter: blur(6px);">
            ${item.tag}
          </span>
          <span style="position: absolute; bottom: 8px; left: 8px; background: rgba(0,0,0,0.7); color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.72rem;">
            ⏱️ ${item.prepTime}
          </span>
        </div>
        <div class="service-item-body">
          <div class="service-item-title">${item.title}</div>
          <div class="service-item-desc">${item.desc}</div>
          <div class="service-item-footer">
            <div class="service-price">
              ${item.price === 0 ? 'Complimentary' : '₹' + item.price.toLocaleString('en-IN')}
            </div>
            <button class="btn btn-primary btn-sm" onclick="guestCtrl.addToCart('${item.id}')">
              + Add to Suite
            </button>
          </div>
        </div>
      </div>
    `).join('');

    this.renderGuestOrders();
    this.updateCartBadges();
  }

  renderGuestOrders() {
    const tbody = document.getElementById('guestServiceOrdersTableBody');
    if (!tbody) return;

    if (this.serviceOrders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">No room service orders placed yet. Choose from our gourmet menu above!</td></tr>`;
      return;
    }

    tbody.innerHTML = this.serviceOrders.map(o => `
      <tr>
        <td><strong>#${o.id}</strong></td>
        <td>${o.itemTitle}</td>
        <td>Suite ${o.roomNumber}</td>
        <td><span class="badge badge-default">${o.category}</span></td>
        <td><strong>₹${Number(o.amount).toLocaleString('en-IN')}</strong></td>
        <td><span class="badge ${o.status === 'Delivered' ? 'badge-success' : (o.status === 'Preparing' ? 'badge-primary' : 'badge-warning')}">${o.status}</span></td>
        <td style="font-size: 0.8rem; color: var(--text-muted);">${o.time}</td>
      </tr>
    `).join('');
  }

  // --- TAB 5: BILLING & FOLIO ---
  renderBillingTab() {
    if (!this.activeCustomer) return;

    let totalIncurred = 0;
    let totalPaid = 0;

    this.activeCustomerBookings.forEach(b => {
      const amt = Number(b.amount || b.totalAmount || 0);
      const paid = Number(b.paidAmount || (b.paymentStatus === 'Paid' ? amt : 0));
      totalIncurred += amt;
      totalPaid += paid;
    });

    // Add service orders
    this.serviceOrders.forEach(o => {
      totalIncurred += Number(o.amount || 0);
      totalPaid += Number(o.amount || 0); // Simulated paid or charged
    });

    const balanceDue = Math.max(0, totalIncurred - totalPaid);

    const elInc = document.getElementById('billingTotalIncurred');
    if (elInc) elInc.textContent = `₹${totalIncurred.toLocaleString('en-IN')}`;

    const elPaid = document.getElementById('billingTotalPaid');
    if (elPaid) elPaid.textContent = `₹${totalPaid.toLocaleString('en-IN')}`;

    const elBal = document.getElementById('billingBalanceDue');
    if (elBal) {
      elBal.textContent = `₹${balanceDue.toLocaleString('en-IN')}`;
      elBal.style.color = balanceDue > 0 ? 'var(--gold)' : 'var(--emerald)';
    }

    const btnPay = document.getElementById('btnPayBalance');
    const lblSettled = document.getElementById('labelAllSettled');
    if (btnPay && lblSettled) {
      if (balanceDue > 0) {
        btnPay.style.display = 'block';
        lblSettled.style.display = 'none';
        const settleAmt = document.getElementById('settleAmountLabel');
        if (settleAmt) settleAmt.textContent = `₹${balanceDue.toLocaleString('en-IN')}`;
      } else {
        btnPay.style.display = 'none';
        lblSettled.style.display = 'inline-block';
      }
    }

    // Payments Ledger
    const tbody = document.getElementById('guestPaymentsTableBody');
    if (!tbody) return;

    const payments = appStore.data.payments.filter(p => {
      return (p.guestName && p.guestName.toLowerCase() === this.activeCustomer.name.toLowerCase()) ||
             (p.customer === this.activeCustomer.id);
    });

    if (payments.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">No payment receipts recorded yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = payments.map(p => `
      <tr>
        <td><strong>${p.invoiceNo || 'INV-2026-001'}</strong></td>
        <td><code>${p.id || p.transactionId}</code></td>
        <td>${p.date || '04 Oct 2026'}</td>
        <td>${p.method || 'Credit Card / UPI'}</td>
        <td><strong style="color: var(--emerald);">₹${Number(p.amount).toLocaleString('en-IN')}</strong></td>
        <td><span class="badge badge-success">${p.status || 'Paid'}</span></td>
        <td style="text-align: right;">
          <button class="btn btn-secondary btn-sm" onclick="guestCtrl.openTaxFolio('${p.bookingId || (this.activeBooking && this.activeBooking.id)}')">
            🖨️ Tax Folio
          </button>
        </td>
      </tr>
    `).join('');
  }

  // --- TAB 6: LOYALTY ---
  renderLoyaltyTab() {
    if (!this.activeCustomer) return;
    const c = this.activeCustomer;

    const elTier = document.getElementById('loyaltyCardTier');
    if (elTier) elTier.textContent = c.tier;

    const elName = document.getElementById('loyaltyCardName');
    if (elName) elName.textContent = c.name;

    const elNum = document.getElementById('loyaltyCardNumber');
    if (elNum) elNum.textContent = `GR-${c.tier.split(' ').pop().toUpperCase()}-2026-${c.id || '441'}`;

    const points = (c.totalSpent ? Math.floor(c.totalSpent / 50) : 3850);
    const elPts = document.getElementById('loyaltyCardPoints');
    if (elPts) elPts.textContent = `${points.toLocaleString('en-IN')} Pts`;
  }

  // --- TAB 7: PREFERENCES ---
  renderPreferencesTab() {
    if (!this.activeCustomer) return;
    const c = this.activeCustomer;

    const elName = document.getElementById('prefName');
    if (elName) elName.value = c.name || '';

    const elEmail = document.getElementById('prefEmail');
    if (elEmail) elEmail.value = c.email || '';

    const elPhone = document.getElementById('prefPhone');
    if (elPhone) elPhone.value = c.phone || '';

    const elCity = document.getElementById('prefCity');
    if (elCity) elCity.value = `${c.city || 'Mumbai'}, ${c.country || 'India'}`;
  }

  // --- CART FUNCTIONALITY ---
  addToCart(serviceId) {
    const item = LUXURY_SERVICES_CATALOG.find(s => s.id === serviceId);
    if (!item) return;

    const existing = this.cart.find(c => c.id === serviceId);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.push({ ...item, qty: 1 });
    }

    this.updateCartBadges();
    showToast('Added to Room Cart', `${item.title} added to your order.`, 'info');
  }

  updateCartBadges() {
    const totalItems = this.cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = this.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    const fBadge = document.getElementById('floatingCartBadge');
    const cCount = document.getElementById('cartCountBadge');
    const cTotal = document.getElementById('cartTotalBadge');
    const hCount = document.getElementById('headerCartCount');

    if (hCount) hCount.textContent = totalItems;

    if (fBadge) {
      if (totalItems > 0) {
        fBadge.style.display = 'flex';
        if (cCount) cCount.textContent = totalItems;
        if (cTotal) cTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
      } else {
        fBadge.style.display = 'none';
      }
    }
  }

  openTaxFolio(bookingId) {
    let booking = appStore.data.bookings.find(b => (b.id === bookingId || b.bookingId === bookingId));
    if (!booking) booking = this.activeBooking || appStore.data.bookings[0];

    const setting = appStore.data.settings;
    const rate = Number(booking.amount || booking.totalAmount || 26000);
    const subtotal = Math.round(rate / 1.12);
    const taxes = rate - subtotal;

    const area = document.getElementById('folioPrintableArea');
    if (!area) return;

    area.innerHTML = `
      <div style="font-family: var(--font-main); color: #0f172a;">
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px;">
          <div>
            <h2 style="font-family: var(--font-heading); font-size: 1.8rem; margin: 0; color: #0f172a;">${setting.hotelName}</h2>
            <div style="color: #64748b; font-size: 0.88rem; margin-top: 4px;">${setting.tagline}</div>
            <div style="font-size: 0.82rem; color: #64748b; margin-top: 2px;">${setting.address}</div>
            <div style="font-size: 0.82rem; color: #64748b;">GSTIN: <strong>${setting.gstin}</strong> | Phone: ${setting.phone}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.25rem; font-weight: 800; color: #b45309; text-transform: uppercase;">TAX INVOICE / FOLIO</div>
            <div style="font-weight: 700; margin-top: 4px;">INV-${booking.id || booking.bookingId}</div>
            <div style="font-size: 0.85rem; color: #64748b;">Date: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            <span class="badge badge-success" style="margin-top: 6px; display: inline-block;">✓ PAID & VERIFIED</span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: #f8fafc; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
          <div>
            <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700;">GUEST DETAILS</div>
            <div style="font-weight: 700; font-size: 1.05rem; margin-top: 2px;">${booking.guestName || this.activeCustomer.name}</div>
            <div style="font-size: 0.85rem; color: #475569;">Email: ${booking.guestEmail || this.activeCustomer.email}</div>
            <div style="font-size: 0.85rem; color: #475569;">Loyalty Tier: <strong>${this.activeCustomer.tier}</strong></div>
          </div>
          <div>
            <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700;">STAY PARTICULARS</div>
            <div style="font-weight: 700; margin-top: 2px;">Suite ${booking.roomNumber} - ${booking.roomType}</div>
            <div style="font-size: 0.85rem; color: #475569;">Check-In: <strong>${booking.checkIn}</strong> | Check-Out: <strong>${booking.checkOut}</strong></div>
            <div style="font-size: 0.85rem; color: #475569;">Nights: ${booking.nights || 1} Night(s) | Guests: ${booking.guests || 2}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 0.9rem;">
          <thead>
            <tr style="border-bottom: 2px solid #cbd5e1; text-align: left;">
              <th style="padding: 10px 8px;">Description</th>
              <th style="padding: 10px 8px; text-align: center;">Rate / Night</th>
              <th style="padding: 10px 8px; text-align: center;">Qty / Nights</th>
              <th style="padding: 10px 8px; text-align: right;">Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px 8px;">
                <strong>Luxury Suite Accommodation</strong><br>
                <span style="font-size: 0.8rem; color: #64748b;">Suite ${booking.roomNumber} (${booking.roomType})</span>
              </td>
              <td style="padding: 12px 8px; text-align: center;">₹${Math.round(subtotal / (booking.nights || 1)).toLocaleString('en-IN')}</td>
              <td style="padding: 12px 8px; text-align: center;">${booking.nights || 1}</td>
              <td style="padding: 12px 8px; text-align: right; font-weight: 600;">₹${subtotal.toLocaleString('en-IN')}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px 8px;">
                <strong>5-Star In-Suite Butler & Concierge Service</strong><br>
                <span style="font-size: 0.8rem; color: #64748b;">Included with VIP Platinum privileges</span>
              </td>
              <td style="padding: 12px 8px; text-align: center;">₹0</td>
              <td style="padding: 12px 8px; text-align: center;">1</td>
              <td style="padding: 12px 8px; text-align: right; font-weight: 600;">₹0.00</td>
            </tr>
          </tbody>
        </table>

        <div style="display: flex; justify-content: flex-end; margin-bottom: 24px;">
          <div style="width: 280px; font-size: 0.9rem;">
            <div style="display: flex; justify-content: space-between; padding: 4px 0;">
              <span style="color: #64748b;">Subtotal (Taxable):</span>
              <strong>₹${subtotal.toLocaleString('en-IN')}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 4px 0;">
              <span style="color: #64748b;">GST Hospitality Tax (12%):</span>
              <strong>₹${taxes.toLocaleString('en-IN')}</strong>
            </div>
            <div style="border-top: 2px solid #0f172a; margin-top: 8px; padding-top: 8px; display: flex; justify-content: space-between; font-size: 1.15rem;">
              <strong>Grand Total:</strong>
              <strong style="color: #b45309;">₹${rate.toLocaleString('en-IN')}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 4px 0; color: #059669; font-weight: 600;">
              <span>Amount Paid:</span>
              <span>₹${rate.toLocaleString('en-IN')}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 4px 0; color: #64748b;">
              <span>Balance Due:</span>
              <span>₹0.00</span>
            </div>
          </div>
        </div>

        <div style="border-top: 1px dashed #cbd5e1; padding-top: 16px; font-size: 0.8rem; color: #64748b; text-align: center;">
          Thank you for choosing Grand Royale Palace & Luxury Resort. For billing queries, contact concierge@grandroyale.com.
        </div>
      </div>
    `;

    openModal('folioModal');
  }

  onlineCheckIn(bookingId) {
    const booking = appStore.data.bookings.find(b => (b.id === bookingId || b.bookingId === bookingId));
    if (booking) {
      booking.status = 'Checked In';
      const room = appStore.data.rooms.find(r => r.number === booking.roomNumber);
      if (room) room.status = 'occupied';
      appStore.saveData();

      // Attempt backend sync
      fetch(`${API_BASE}/bookings/${booking.id || bookingId}/check-in/`, { method: 'POST' }).catch(()=>{});

      this.renderAllGuestData();
      showToast('Online Check-In Complete!', `Digital key activated for Suite ${booking.roomNumber}. Welcome inside!`, 'success');
      switchGuestTab('overview');
    }
  }

  expressCheckOut(bookingId) {
    if (!confirm('Would you like to initiate express checkout for your suite? Housekeeping will be scheduled.')) return;

    const booking = appStore.data.bookings.find(b => (b.id === bookingId || b.bookingId === bookingId));
    if (booking) {
      booking.status = 'Checked Out';
      const room = appStore.data.rooms.find(r => r.number === booking.roomNumber);
      if (room) room.status = 'cleaning';
      appStore.saveData();

      // Attempt backend sync
      fetch(`${API_BASE}/bookings/${booking.id || bookingId}/check-out/`, { method: 'POST' }).catch(()=>{});

      this.renderAllGuestData();
      showToast('Checkout Complete', 'Thank you for staying at Grand Royale Palace. Your final tax receipt has been emailed.', 'success');
    }
  }

  cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this reservation?')) return;

    const booking = appStore.data.bookings.find(b => (b.id === bookingId || b.bookingId === bookingId));
    if (booking) {
      booking.status = 'Cancelled';
      const room = appStore.data.rooms.find(r => r.number === booking.roomNumber);
      if (room && room.status === 'occupied') room.status = 'available';
      appStore.saveData();

      // Attempt backend sync
      fetch(`${API_BASE}/bookings/${booking.id || bookingId}/cancel/`, { method: 'POST' }).catch(()=>{});

      this.renderAllGuestData();
      showToast('Reservation Cancelled', 'Your booking has been cancelled and frees the suite.', 'info');
    }
  }

  // --- TAB: HOTEL FEEDBACKS ---
  async loadFeedbacks() {
    try {
      const res = await fetch(`${API_BASE}/feedbacks/`);
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.results || []);
        if (list.length > 0) {
          this.feedbacks = list;
        } else {
          this.feedbacks = [...SEEDED_FEEDBACKS];
        }
      } else {
        this.feedbacks = [...SEEDED_FEEDBACKS];
      }
    } catch (err) {
      console.warn('Backend feedback fetch error, fallback to seeded data:', err);
      this.feedbacks = [...SEEDED_FEEDBACKS];
    }
    this.renderFeedbacks();
  }

  renderFeedbacks() {
    const container = document.getElementById('feedbacksContainer');
    if (!container) return;

    const catFilter = document.getElementById('filterFeedbackCategory') ? document.getElementById('filterFeedbackCategory').value : 'all';
    const ratFilter = document.getElementById('filterFeedbackRating') ? document.getElementById('filterFeedbackRating').value : 'all';

    let list = this.feedbacks || [];
    if (catFilter && catFilter !== 'all') {
      list = list.filter(f => (f.category || '').toLowerCase().includes(catFilter.toLowerCase()));
    }
    if (ratFilter && ratFilter !== 'all') {
      list = list.filter(f => Number(f.rating) >= Number(ratFilter));
    }

    if (list.length === 0) {
      container.innerHTML = `<div class="card" style="text-align: center; color: var(--text-muted); padding: 32px;">No feedbacks match your filter. Be the first distinguished guest to post a review!</div>`;
      return;
    }

    container.innerHTML = list.map(item => {
      const initials = (item.guest_name || 'Guest').split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
      const numRating = Number(item.rating || 5);
      const stars = '★'.repeat(numRating) + '☆'.repeat(Math.max(0, 5 - numRating));
      const dateStr = item.created_at ? new Date(item.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Verified Stay';

      return `
        <div class="feedback-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--gold-gradient); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1rem; box-shadow: var(--shadow-sm); flex-shrink: 0;">
                ${initials}
              </div>
              <div>
                <div style="font-weight: 700; font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                  <span>${item.guest_name}</span>
                  <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: #10b981; font-size: 0.7rem; padding: 2px 6px;">✓ Verified Guest</span>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
                  ${item.stay_type || 'Luxury Suite Stay'} • Stayed ${dateStr}
                </div>
              </div>
            </div>
            <div style="text-align: right;">
              <div class="feedback-stars">${stars}</div>
              <span class="badge" style="background: var(--bg-subtle); color: var(--gold); font-size: 0.72rem; margin-top: 4px; display: inline-block;">
                ${item.category || 'Luxury Stay'}
              </span>
            </div>
          </div>

          <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-main); margin-top: 4px;">
            "${item.title}"
          </div>

          <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin: 0;">
            ${item.comments}
          </p>

          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: var(--text-subtle); padding-top: 8px; border-top: 1px solid var(--border-light);">
            <span>🏨 Grand Royale Palace & Resort, Mumbai</span>
            <span style="color: var(--emerald); font-weight: 600;">✓ Authenticated Stay Experience</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Global user panel instance
const guestCtrl = new UserPanelController();

// ==========================================================================
// TAB SWITCHING
// ==========================================================================
function switchGuestTab(tabName, linkEl) {
  // Update nav links active class
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
  if (linkEl) {
    linkEl.classList.add('active');
  } else {
    const targetLink = document.querySelector(`.sidebar-nav a[href="#${tabName}"]`);
    if (targetLink) targetLink.classList.add('active');
  }

  // Hide all tab panes
  document.querySelectorAll('.guest-tab-pane').forEach(p => p.style.display = 'none');

  // Show target tab pane
  const pane = document.getElementById(`tab-${tabName}`);
  if (pane) {
    pane.style.display = 'block';
  }

  // Update URL hash smoothly
  window.history.replaceState(null, '', `#${tabName}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleGuestSelectChange(email) {
  guestCtrl.switchGuest(email);
}

function openUserAuthModal() {
  openModal('userAuthModal');
}

function openGuestSwitcherModal() {
  openModal('userAuthModal');
}

function switchModalAuthTab(mode) {
  const viewSignIn = document.getElementById('modalAuthViewSignIn');
  const viewReg = document.getElementById('modalAuthViewRegister');
  const btnSignIn = document.getElementById('modalAuthTabSignIn');
  const btnReg = document.getElementById('modalAuthTabRegister');

  if (mode === 'register') {
    if (viewSignIn) viewSignIn.style.display = 'none';
    if (viewReg) viewReg.style.display = 'block';
    if (btnSignIn) btnSignIn.classList.remove('active');
    if (btnReg) btnReg.classList.add('active');
  } else {
    if (viewSignIn) viewSignIn.style.display = 'block';
    if (viewReg) viewReg.style.display = 'none';
    if (btnSignIn) btnSignIn.classList.add('active');
    if (btnReg) btnReg.classList.remove('active');
  }
}

async function handleModalUserSignIn(e) {
  e.preventDefault();
  const emailInput = document.getElementById('modalLoginEmail');
  const passInput = document.getElementById('modalLoginPassword');
  if (!emailInput || !passInput) return;

  const email = emailInput.value.trim();
  const password = passInput.value.trim();

  if (!email || !password) {
    showToast('Missing Fields', 'Please enter your email and password.', 'warning');
    return;
  }

  // 1. Try Backend
  let userObj = null;
  try {
    const res = await fetch(`${API_BASE}/user/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      userObj = data.customer;
    } else if (res.status === 401) {
      showToast('Login Failed', data.error || 'Incorrect email or password.', 'danger');
      return;
    }
  } catch (err) {}

  // 2. Client-side fallback
  if (!userObj) {
    let existing = appStore.data.customers.find(c => c.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      userObj = existing;
    } else {
      showToast('Account Not Found', 'No account found with this email. Please register as a new user.', 'warning');
      switchModalAuthTab('register');
      const regEmail = document.getElementById('modalRegEmail');
      if (regEmail) regEmail.value = email;
      return;
    }
  }

  // Establish active session
  localStorage.setItem('hotelGuestLoggedIn', 'true');
  localStorage.setItem('hotelUserRole', 'user');
  localStorage.setItem('activeGuestEmail', userObj.email);
  localStorage.setItem('activeGuestName', userObj.name);
  if (userObj.phone) localStorage.setItem('activeGuestPhone', userObj.phone);

  guestCtrl.populateGuestDropdowns();
  guestCtrl.switchGuest(userObj.email);
  closeModal('userAuthModal');
  showToast('Welcome Back', `Logged in as ${userObj.name} (${userObj.tier}).`, 'success');
}

async function handleModalUserRegister(e) {
  e.preventDefault();
  const name = document.getElementById('modalRegName').value.trim();
  const email = document.getElementById('modalRegEmail').value.trim();
  const phone = document.getElementById('modalRegPhone').value.trim();
  const password = document.getElementById('modalRegPass').value.trim();
  const confirm = document.getElementById('modalRegPassConfirm').value.trim();
  const city = (document.getElementById('modalRegCity') ? document.getElementById('modalRegCity').value.trim() : 'Mumbai') || 'Mumbai';

  if (!name || !email || !password) {
    showToast('Incomplete Form', 'Please fill in all required fields.', 'warning');
    return;
  }

  if (password !== confirm) {
    showToast('Password Mismatch', 'The passwords you entered do not match.', 'danger');
    return;
  }

  if (password.length < 4) {
    showToast('Weak Password', 'Password must be at least 4 characters long.', 'warning');
    return;
  }

  let newCustomer = null;
  try {
    const res = await fetch(`${API_BASE}/user/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password, city })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      newCustomer = data.customer;
    } else if (res.status === 400 && data.error && data.error.includes('already exists')) {
      showToast('Account Exists', data.error, 'warning');
      switchModalAuthTab('signin');
      const signinEmail = document.getElementById('modalLoginEmail');
      if (signinEmail) signinEmail.value = email;
      return;
    }
  } catch (err) {}

  if (!newCustomer) {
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
    appStore.saveData();
  }

  localStorage.setItem('hotelGuestLoggedIn', 'true');
  localStorage.setItem('hotelUserRole', 'user');
  localStorage.setItem('activeGuestEmail', newCustomer.email);
  localStorage.setItem('activeGuestName', newCustomer.name);
  if (newCustomer.phone) localStorage.setItem('activeGuestPhone', newCustomer.phone);

  guestCtrl.populateGuestDropdowns();
  guestCtrl.switchGuest(newCustomer.email);
  closeModal('userAuthModal');
  showToast('Account Registered!', `Welcome to Grand Royale, ${newCustomer.name}!`, 'success');
}

function handleUserLogout() {
  if (confirm('Are you sure you wish to sign out of the Guest User Panel?')) {
    localStorage.removeItem('hotelGuestLoggedIn');
    localStorage.removeItem('hotelUserRole');
    localStorage.removeItem('activeGuestEmail');
    localStorage.removeItem('activeGuestName');
    localStorage.removeItem('activeGuestPhone');
    window.location.href = 'index.html?portal=guest';
  }
}

function handleLookupGuest() {
  const input = document.getElementById('lookupGuestInput').value.trim();
  if (!input) {
    showToast('Input Required', 'Please enter your guest email or booking ID.', 'warning');
    return;
  }

  // Search by email
  let foundCust = appStore.data.customers.find(c => c.email.toLowerCase() === input.toLowerCase());

  // Search by booking ID
  if (!foundCust) {
    const foundBooking = appStore.data.bookings.find(b => (b.id && b.id.toLowerCase() === input.toLowerCase()) || (b.bookingId && b.bookingId.toLowerCase() === input.toLowerCase()));
    if (foundBooking) {
      foundCust = appStore.data.customers.find(c => c.name.toLowerCase() === (foundBooking.guestName || '').toLowerCase());
    }
  }

  if (foundCust) {
    guestCtrl.switchGuest(foundCust.email);
    closeModal('userAuthModal');
    showToast('Stay Found', `Welcome back, ${foundCust.name}!`, 'success');
  } else {
    showToast('No Stay Found', 'No reservation found for this ID or email. Please register or verify.', 'warning');
  }
}

// ==========================================================================
// QUICK ADD ROOM & SUITE RESERVATIONS
// ==========================================================================
function openAddRoomModal(preselectedRoomNumber = null) {
  const modal = document.getElementById('quickAddRoomModal');
  if (!modal) return;

  const roomSelect = document.getElementById('qarSelectRoom');
  if (roomSelect) {
    const rooms = appStore.data.rooms || [];
    roomSelect.innerHTML = rooms.map(r => {
      const avail = r.status === 'available';
      const label = `Suite ${r.number} - ${r.type} (Floor ${r.floor}, ${r.bed}) - ₹${Number(r.price).toLocaleString('en-IN')}/night ${avail ? '🟢 Ready' : '🟡 ' + r.status.toUpperCase()}`;
      return `<option value="${r.number}" ${preselectedRoomNumber === r.number ? 'selected' : ''}>${label}</option>`;
    }).join('');

    if (!preselectedRoomNumber && rooms.length > 0) {
      const firstAvail = rooms.find(r => r.status === 'available') || rooms[0];
      roomSelect.value = firstAvail.number;
    }
  }

  // Set default dates (today & 3 days later)
  const today = new Date();
  const next3Days = new Date();
  next3Days.setDate(today.getDate() + 3);

  const fmt = d => d.toISOString().split('T')[0];
  const inEl = document.getElementById('qarCheckIn');
  const outEl = document.getElementById('qarCheckOut');
  if (inEl && !inEl.value) inEl.value = fmt(today);
  if (outEl && !outEl.value) outEl.value = fmt(next3Days);

  handleQarRoomChange();
  calculateQarTotal();
  openModal('quickAddRoomModal');
}

function handleQarRoomChange() {
  const roomSelect = document.getElementById('qarSelectRoom');
  if (!roomSelect) return;

  const roomNumber = roomSelect.value;
  const room = appStore.data.rooms.find(r => r.number === roomNumber);
  if (!room) return;

  const img = document.getElementById('qarRoomImg');
  const title = document.getElementById('qarRoomTitle');
  const meta = document.getElementById('qarRoomMeta');
  const priceTag = document.getElementById('qarRoomPriceTag');

  if (img) img.src = room.image || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80';
  if (title) title.textContent = `Suite ${room.number} - ${room.type}`;
  if (meta) meta.textContent = `Floor ${room.floor} • ${room.bed || '1 King Bed'} • Max ${room.capacity || 2} Guests • Status: ${room.status.toUpperCase()}`;
  if (priceTag) priceTag.textContent = `₹${Number(room.price).toLocaleString('en-IN')} / night (+12% GST)`;

  calculateQarTotal();
}

function calculateQarTotal() {
  const roomSelect = document.getElementById('qarSelectRoom');
  const inEl = document.getElementById('qarCheckIn');
  const outEl = document.getElementById('qarCheckOut');
  if (!roomSelect || !inEl || !outEl) return;

  const room = appStore.data.rooms.find(r => r.number === roomSelect.value);
  const price = room ? Number(room.price) : 6500;

  const d1 = new Date(inEl.value || new Date());
  const d2 = new Date(outEl.value || new Date());
  const nights = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) || 1);

  const subtotal = nights * price;
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;

  const nLabel = document.getElementById('qarNightsLabel');
  const rLabel = document.getElementById('qarRateLabel');
  const sLabel = document.getElementById('qarSubtotalLabel');
  const tLabel = document.getElementById('qarTaxLabel');
  const gLabel = document.getElementById('qarGrandTotalLabel');

  if (nLabel) nLabel.textContent = nights;
  if (rLabel) rLabel.textContent = `₹${price.toLocaleString('en-IN')}`;
  if (sLabel) sLabel.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (tLabel) tLabel.textContent = `₹${tax.toLocaleString('en-IN')}`;
  if (gLabel) gLabel.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
}

async function handleQuickAddRoomSubmit(e) {
  e.preventDefault();

  const roomSelect = document.getElementById('qarSelectRoom');
  const checkIn = document.getElementById('qarCheckIn').value;
  const checkOut = document.getElementById('qarCheckOut').value;
  const guests = parseInt(document.getElementById('qarGuests').value || 2);
  const payOpt = document.getElementById('qarPayment').value;
  const specialReq = document.getElementById('qarSpecialRequests').value.trim();

  const roomNumber = roomSelect.value;
  const room = appStore.data.rooms.find(r => r.number === roomNumber);
  const price = room ? Number(room.price) : 6500;
  const roomType = room ? room.type : "Deluxe Suite";

  const nights = Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) || 1);
  const subtotal = nights * price;
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;
  const isPaid = (payOpt === 'Pay Now');

  const bookingId = `B-${Math.floor(1000 + Math.random() * 9000)}`;

  const newBooking = {
    id: bookingId,
    bookingId: bookingId,
    customer: guestCtrl.activeCustomer.id,
    customerId: guestCtrl.activeCustomer.id,
    guestName: guestCtrl.activeCustomer.name,
    guestEmail: guestCtrl.activeCustomer.email,
    guestPhone: guestCtrl.activeCustomer.phone,
    roomNumber: roomNumber,
    roomType: roomType,
    checkIn: checkIn,
    checkOut: checkOut,
    nights: nights,
    guests: guests,
    amount: grandTotal,
    totalAmount: grandTotal,
    paidAmount: isPaid ? grandTotal : 0,
    paymentStatus: isPaid ? 'Paid' : 'Pending',
    status: 'Confirmed',
    specialRequests: specialReq
  };

  // Add to local store
  appStore.data.bookings.unshift(newBooking);

  if (isPaid) {
    const newTxn = {
      id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
      bookingId: bookingId,
      guestName: guestCtrl.activeCustomer.name,
      roomNumber: roomNumber,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      method: "Credit Card (Advance Payment)",
      amount: grandTotal,
      status: "Paid",
      invoiceNo: `INV-2026-${Math.floor(100 + Math.random() * 900)}`
    };
    appStore.data.payments.unshift(newTxn);
  }

  appStore.saveData();

  // Async sync to Django REST API
  try {
    await fetch(`${API_BASE}/bookings/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: guestCtrl.activeCustomer.id,
        room_number: roomNumber,
        check_in: checkIn,
        check_out: checkOut,
        nights: nights,
        guests_count: guests,
        total_amount: grandTotal,
        paid_amount: isPaid ? grandTotal : 0,
        payment_status: isPaid ? 'Paid' : 'Pending',
        status: 'Confirmed',
        special_requests: specialReq
      })
    });
  } catch (err) {
    console.warn('Backend booking sync error:', err);
  }

  closeModal('quickAddRoomModal');
  guestCtrl.renderAllGuestData();
  showToast('Room Added Successfully!', `Suite ${roomNumber} added to your stay (Booking #${bookingId}).`, 'success');
  switchGuestTab('bookings');
}

// ==========================================================================
// SMART SUITE CONTROLS (DIGITAL KEY, AC, MOOD LIGHTS, WI-FI)
// ==========================================================================
function handleNfcUnlock() {
  const nfc = document.getElementById('nfcZone');
  const txt = document.getElementById('nfcStatusText');
  if (!nfc) return;

  nfc.classList.add('unlocking');
  if (txt) txt.textContent = 'Verifying Encrypted Key...';

  setTimeout(() => {
    nfc.classList.remove('unlocking');
    if (txt) {
      txt.textContent = '✓ Suite 301 Unlocked!';
      txt.style.color = '#34d399';
      setTimeout(() => {
        txt.textContent = 'Tap to Unlock Door';
        txt.style.color = '#fbbf24';
      }, 3000);
    }
    showToast('Suite Door Unlocked', 'Digital smart key verified. Welcome inside your Sky Villa.', 'success');
  }, 1200);
}

function adjustSuiteTemp() {
  guestCtrl.currentTemp += 1;
  if (guestCtrl.currentTemp > 24) guestCtrl.currentTemp = 19;
  const label = document.getElementById('tempLabel');
  if (label) label.textContent = `AC ${guestCtrl.currentTemp}°C`;
  showToast('Climate Adjusted', `Suite temperature set to ${guestCtrl.currentTemp}°C.`, 'info');
}

function cycleMoodLight() {
  guestCtrl.moodIndex = (guestCtrl.moodIndex + 1) % guestCtrl.moodPresets.length;
  const preset = guestCtrl.moodPresets[guestCtrl.moodIndex];
  const label = document.getElementById('moodLightLabel');
  if (label) label.textContent = preset;
  showToast('Lighting Preset', `Ambient illumination set to ${preset}.`, 'info');
}

function copyWifiPassword() {
  const pwd = "SkyVilla#2026";
  navigator.clipboard.writeText(pwd).then(() => {
    showToast('Wi-Fi Password Copied', `SSID: GrandRoyale_VIP_5G • Key: ${pwd}`, 'success');
  }).catch(() => {
    showToast('Wi-Fi Network', 'Network: GrandRoyale_VIP_5G • Password: SkyVilla#2026', 'info');
  });
}

function toggleDnd() {
  guestCtrl.dndActive = !guestCtrl.dndActive;
  const btn = document.getElementById('btnDnd');
  const label = document.getElementById('dndLabel');
  if (guestCtrl.dndActive) {
    if (btn) btn.classList.add('active');
    if (label) label.textContent = 'DND Active';
    showToast('Do Not Disturb ON', 'Door indicator illuminated. Housekeeping will not disturb.', 'warning');
  } else {
    if (btn) btn.classList.remove('active');
    if (label) label.textContent = 'DND Mode';
    showToast('Do Not Disturb OFF', 'Suite status returned to normal service.', 'info');
  }
}

function quickRequest(title, details) {
  const room = guestCtrl.activeBooking ? guestCtrl.activeBooking.roomNumber : "301";
  const newOrder = {
    id: `SRQ-${Math.floor(1000 + Math.random() * 9000)}`,
    itemTitle: title,
    roomNumber: room,
    category: "Concierge & Butler",
    amount: 0,
    status: "Preparing",
    time: "Just now"
  };

  guestCtrl.serviceOrders.unshift(newOrder);
  guestCtrl.saveServiceOrders();
  guestCtrl.renderGuestOrders();

  // Backend sync
  fetch(`${API_BASE}/service-requests/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer_id: guestCtrl.activeCustomer.id,
      room_number: room,
      category: 'concierge',
      item_title: title,
      details: details,
      amount: 0,
      status: 'Preparing'
    })
  }).catch(()=>{});

  showToast('Butler Request Dispatched', `${title} request sent for Suite ${room}.`, 'success');
}

// ==========================================================================
// BOOKING CALCULATIONS & CREATION
// ==========================================================================
function calculateBookingEstimate() {
  // Trigger filter or calculation
}

function filterSuitesCatalog() {
  const cat = document.getElementById('suiteFilter').value;
  const guests = document.getElementById('bookGuests').value;
  guestCtrl.currentSuiteCategory = cat;
  guestCtrl.roomFilterCapacity = guests;
  guestCtrl.renderSuitesCatalog();
}

function calculateModalBookingTotal() {
  const inVal = document.getElementById('mCheckIn').value;
  const outVal = document.getElementById('mCheckOut').value;
  const price = Number(document.getElementById('modalBookPricePerNight').value || 0);

  let nights = 1;
  if (inVal && outVal) {
    const diff = (new Date(outVal) - new Date(inVal)) / (1000 * 60 * 60 * 24);
    nights = Math.max(1, Math.round(diff));
  }

  const subtotal = nights * price;
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;

  const elNights = document.getElementById('mNightsCount');
  if (elNights) elNights.textContent = nights;

  const elRate = document.getElementById('mRatePerNight');
  if (elRate) elRate.textContent = `₹${price.toLocaleString('en-IN')}`;

  const elSub = document.getElementById('mSubtotal');
  if (elSub) elSub.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  const elTax = document.getElementById('mTaxAmount');
  if (elTax) elTax.textContent = `₹${tax.toLocaleString('en-IN')}`;

  const elGrand = document.getElementById('mGrandTotal');
  if (elGrand) elGrand.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
}

async function handleConfirmBooking(e) {
  e.preventDefault();

  const roomId = document.getElementById('modalBookRoomId').value;
  const roomNumber = document.getElementById('modalBookRoomNumber').value;
  const checkIn = document.getElementById('mCheckIn').value;
  const checkOut = document.getElementById('mCheckOut').value;
  const guests = parseInt(document.getElementById('mGuests').value || 2);
  const payOpt = document.getElementById('mPaymentOption').value;
  const specialReq = document.getElementById('mSpecialRequests').value.trim();

  const price = Number(document.getElementById('modalBookPricePerNight').value || 0);
  const nights = Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)));
  const subtotal = nights * price;
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;

  const isPaid = (payOpt === 'Pay Now');
  const bookingId = `B-${Math.floor(1000 + Math.random() * 9000)}`;

  const room = appStore.data.rooms.find(r => r.number === roomNumber);
  const roomType = room ? room.type : "Deluxe Suite";

  const newBooking = {
    id: bookingId,
    bookingId: bookingId,
    customer: guestCtrl.activeCustomer.id,
    customerId: guestCtrl.activeCustomer.id,
    guestName: guestCtrl.activeCustomer.name,
    guestEmail: guestCtrl.activeCustomer.email,
    guestPhone: guestCtrl.activeCustomer.phone,
    roomNumber: roomNumber,
    roomType: roomType,
    checkIn: checkIn,
    checkOut: checkOut,
    nights: nights,
    guests: guests,
    amount: grandTotal,
    totalAmount: grandTotal,
    paidAmount: isPaid ? grandTotal : 0,
    paymentStatus: isPaid ? 'Paid' : 'Pending',
    status: 'Confirmed',
    specialRequests: specialReq
  };

  // Add to local store
  appStore.data.bookings.unshift(newBooking);

  if (isPaid) {
    const newTxn = {
      id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
      bookingId: bookingId,
      guestName: guestCtrl.activeCustomer.name,
      roomNumber: roomNumber,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      method: "Credit Card (Advance Payment)",
      amount: grandTotal,
      status: "Paid",
      invoiceNo: `INV-2026-${Math.floor(100 + Math.random() * 900)}`
    };
    appStore.data.payments.unshift(newTxn);
  }

  appStore.saveData();

  // Sync to Django REST API
  try {
    await fetch(`${API_BASE}/bookings/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: guestCtrl.activeCustomer.id,
        room_number: roomNumber,
        check_in: checkIn,
        check_out: checkOut,
        nights: nights,
        guests_count: guests,
        total_amount: grandTotal,
        paid_amount: isPaid ? grandTotal : 0,
        payment_status: isPaid ? 'Paid' : 'Pending',
        status: 'Confirmed',
        special_requests: specialReq
      })
    });
  } catch (err) {
    console.warn('Backend booking sync error:', err);
  }

  closeModal('bookSuiteModal');
  guestCtrl.renderAllGuestData();
  showToast('Suite Reserved Successfully!', `Reservation #${bookingId} confirmed for Suite ${roomNumber}.`, 'success');
  switchGuestTab('bookings');
}

// ==========================================================================
// CART & ROOM SERVICE DISPATCH
// ==========================================================================
function switchServiceCategory(cat, btn) {
  guestCtrl.currentServiceCategory = cat;
  document.querySelectorAll('#tab-services .portal-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  guestCtrl.renderServicesTab();
}

function openCartModal() {
  const room = guestCtrl.activeBooking ? guestCtrl.activeBooking.roomNumber : "301";
  const rInput = document.getElementById('cartDeliveryRoom');
  if (rInput) rInput.value = `Suite ${room} (${guestCtrl.activeCustomer.name})`;

  const list = document.getElementById('cartItemsList');
  if (!list) return;

  if (guestCtrl.cart.length === 0) {
    list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px;">Your cart is empty. Browse the luxury menu to add dishes and concierge requests.</div>`;
  } else {
    list.innerHTML = guestCtrl.cart.map(item => `
      <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-surface); padding: 10px 14px; border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
        <div>
          <div style="font-weight: 700;">${item.title}</div>
          <div style="font-size: 0.8rem; color: var(--gold);">${item.price === 0 ? 'Complimentary' : '₹' + item.price.toLocaleString('en-IN')}</div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn btn-secondary btn-sm" onclick="changeCartQty('${item.id}', -1)" style="padding: 2px 8px;">-</button>
          <span style="font-weight: 700; width: 20px; text-align: center;">${item.qty}</span>
          <button class="btn btn-secondary btn-sm" onclick="changeCartQty('${item.id}', 1)" style="padding: 2px 8px;">+</button>
        </div>
      </div>
    `).join('');
  }

  const subtotal = guestCtrl.cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const tax = Math.round(subtotal * 0.05);
  const grand = subtotal + tax;

  const elSub = document.getElementById('cartSubtotalText');
  if (elSub) elSub.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  const elTax = document.getElementById('cartTaxText');
  if (elTax) elTax.textContent = `₹${tax.toLocaleString('en-IN')}`;

  const elGrand = document.getElementById('cartGrandTotalText');
  if (elGrand) elGrand.textContent = `₹${grand.toLocaleString('en-IN')}`;

  openModal('cartModal');
}

function changeCartQty(id, delta) {
  const item = guestCtrl.cart.find(c => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    guestCtrl.cart = guestCtrl.cart.filter(c => c.id !== id);
  }

  guestCtrl.updateCartBadges();
  openCartModal(); // Refresh view
}

function clearCart() {
  guestCtrl.cart = [];
  guestCtrl.updateCartBadges();
  closeModal('cartModal');
  showToast('Cart Cleared', 'All room service items removed.', 'info');
}

async function submitRoomServiceOrder() {
  if (guestCtrl.cart.length === 0) {
    showToast('Cart is Empty', 'Please add items before dispatching order.', 'warning');
    return;
  }

  const room = guestCtrl.activeBooking ? guestCtrl.activeBooking.roomNumber : "301";
  const notes = document.getElementById('cartSpecialInstructions').value.trim();

  const titles = guestCtrl.cart.map(i => `${i.qty}x ${i.title}`).join(', ');
  const subtotal = guestCtrl.cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const tax = Math.round(subtotal * 0.05);
  const grand = subtotal + tax;

  const orderId = `SRQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const newOrder = {
    id: orderId,
    itemTitle: titles,
    roomNumber: room,
    category: "In-Room Dining",
    amount: grand,
    status: "Preparing",
    time: "Just now"
  };

  guestCtrl.serviceOrders.unshift(newOrder);
  guestCtrl.saveServiceOrders();

  // Django REST API sync
  try {
    await fetch(`${API_BASE}/service-requests/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: guestCtrl.activeCustomer.id,
        room_number: room,
        category: 'dining',
        item_title: titles,
        details: notes || 'Delivery to suite requested via user panel',
        amount: grand,
        status: 'Preparing'
      })
    });
  } catch (err) {
    console.warn('Backend service request sync error:', err);
  }

  guestCtrl.cart = [];
  guestCtrl.updateCartBadges();
  closeModal('cartModal');
  guestCtrl.renderServicesTab();

  showToast('Order Sent to Kitchen', `Order #${orderId} dispatched to Butler & Kitchen. Estimated delivery ~25 mins.`, 'success');
}

// ==========================================================================
// BILL SETTLEMENT MODAL
// ==========================================================================
function openSettleBillModal() {
  openModal('settleBillModal');
}

function handleProcessPayment(e) {
  e.preventDefault();
  const method = document.getElementById('payMethod').value;
  const ref = document.getElementById('payReference').value.trim();

  // Mark all bookings as paid
  guestCtrl.activeCustomerBookings.forEach(b => {
    b.paymentStatus = 'Paid';
    b.paidAmount = b.amount || b.totalAmount;
  });
  appStore.saveData();

  closeModal('settleBillModal');
  guestCtrl.renderAllGuestData();
  showToast('Payment Authorized!', `Outstanding balance cleared via ${method}. Thank you!`, 'success');
}

// ==========================================================================
// REWARDS REDEMPTION & PREFERENCES
// ==========================================================================
function redeemPoints(title, pointsCost) {
  const currentPts = (guestCtrl.activeCustomer.totalSpent ? Math.floor(guestCtrl.activeCustomer.totalSpent / 50) : 3850);
  if (currentPts < pointsCost) {
    showToast('Insufficient Points', `You need ${pointsCost} points to redeem ${title}. Current balance: ${currentPts} pts.`, 'warning');
    return;
  }

  showToast('Reward Voucher Redeemed!', `Redeemed ${pointsCost} Pts for "${title}". Voucher added to your room folio.`, 'success');
}

function handleSaveGuestPreferences(e) {
  e.preventDefault();
  const name = document.getElementById('prefName').value.trim();
  const phone = document.getElementById('prefPhone').value.trim();
  const city = document.getElementById('prefCity').value.trim();

  if (guestCtrl.activeCustomer) {
    guestCtrl.activeCustomer.name = name;
    guestCtrl.activeCustomer.phone = phone;
    guestCtrl.activeCustomer.city = city;
    appStore.saveData();

    // Backend sync
    fetch(`${API_BASE}/customers/${guestCtrl.activeCustomer.id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, city })
    }).catch(()=>{});

    guestCtrl.renderAllGuestData();
    showToast('Preferences Saved', 'Your bespoke suite and dining preferences have been updated.', 'success');
  }
}

// ==========================================================================
// QUICK AVAILABILITY SEARCH BAR HANDLER
// ==========================================================================
function handleQuickBarSearch() {
  const qIn = document.getElementById('quickCheckIn').value;
  const qOut = document.getElementById('quickCheckOut').value;
  const qGuests = document.getElementById('quickGuests').value;
  const qType = document.getElementById('quickSuiteType').value;

  // Sync to book tab inputs
  const bIn = document.getElementById('bookCheckIn');
  const bOut = document.getElementById('bookCheckOut');
  const bGuests = document.getElementById('bookGuests');
  const bFilter = document.getElementById('suiteFilter');

  if (bIn && qIn) bIn.value = qIn;
  if (bOut && qOut) bOut.value = qOut;
  if (bGuests && qGuests) bGuests.value = qGuests;
  if (bFilter && qType) bFilter.value = qType;

  // Apply filters
  guestCtrl.currentSuiteCategory = qType;
  guestCtrl.roomFilterCapacity = qGuests;
  guestCtrl.renderSuitesCatalog();

  // Switch to book tab
  switchGuestTab('book');
  showToast('Live Suite Availability', 'Showing all available suites for your selected dates & category.', 'success');
}

// ==========================================================================
// HOTEL FACILITIES FILTERING
// ==========================================================================
function filterFacilities(category, btn) {
  const buttons = document.querySelectorAll('#tab-facilities .btn-secondary');
  buttons.forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const cards = document.querySelectorAll('#facilitiesContainer .facility-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// ==========================================================================
// HOTEL FEEDBACKS INTERACTIVE STAR RATING & SUBMISSION
// ==========================================================================
function setFeedbackRating(val) {
  const picker = document.getElementById('feedbackStarPicker');
  const hiddenInput = document.getElementById('fbRatingVal');
  const label = document.getElementById('fbRatingLabel');
  if (!picker) return;

  const stars = picker.querySelectorAll('span');
  stars.forEach((star, idx) => {
    if (idx < val) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });

  if (hiddenInput) hiddenInput.value = val;

  const ratingDescriptions = {
    5: "5 Stars - Exceptional Luxury & Perfection",
    4: "4 Stars - Very Good Experience",
    3: "3 Stars - Pleasant Stay",
    2: "2 Stars - Room for Improvement",
    1: "1 Star - Needs Attention"
  };

  if (label) label.textContent = ratingDescriptions[val] || `${val} Stars`;
}

function filterFeedbackFeed() {
  guestCtrl.renderFeedbacks();
}

async function handleFeedbackSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('fbGuestName').value.trim();
  const email = document.getElementById('fbGuestEmail').value.trim();
  const stayType = document.getElementById('fbStayType').value;
  const rating = parseInt(document.getElementById('fbRatingVal').value || 5);
  const category = document.getElementById('fbCategory').value;
  const title = document.getElementById('fbTitle').value.trim();
  const comments = document.getElementById('fbComments').value.trim();
  const isRecommended = document.getElementById('fbRecommend').checked;

  const newFeedback = {
    id: `fb-${Date.now()}`,
    guest_name: name,
    guest_email: email,
    stay_type: stayType,
    rating: rating,
    category: category,
    title: title,
    comments: comments,
    is_recommended: isRecommended,
    is_published: true,
    created_at: new Date().toISOString()
  };

  // Add immediately to in-memory feed
  if (!guestCtrl.feedbacks) guestCtrl.feedbacks = [];
  guestCtrl.feedbacks.unshift(newFeedback);
  guestCtrl.renderFeedbacks();

  // Async sync to Django REST API
  try {
    await fetch(`${API_BASE}/feedbacks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guest_name: name,
        guest_email: email,
        stay_type: stayType,
        rating: rating,
        category: category,
        title: title,
        comments: comments,
        is_recommended: isRecommended
      })
    });
  } catch (err) {
    console.warn('Backend feedback POST warning:', err);
  }

  // Reset form
  document.getElementById('formSubmitFeedback').reset();
  setFeedbackRating(5);

  showToast('Feedback Published!', `Thank you ${name}! Your verified ${rating}★ review has been published.`, 'success');

  // Scroll to review
  const container = document.getElementById('feedbacksContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth' });
  }
}

// ==========================================================================
// OFFERS & PACKAGE BOOKING
// ==========================================================================
function bookOfferPackage(packageName, suiteCategory, defaultNights) {
  // Find a room matching category or first available room
  const rooms = appStore.data.rooms || [];
  let found = rooms.find(r => r.type && r.type.toLowerCase().includes(suiteCategory.toLowerCase()) && r.status === 'available');
  if (!found) {
    found = rooms.find(r => r.status === 'available') || rooms[0];
  }

  if (!found) {
    showToast('Suites Catalog', 'Please select your preferred suite from the catalog.', 'info');
    switchGuestTab('book');
    return;
  }

  // Pre-fill modal
  guestCtrl.openBookModal(found);

  // Set default dates & special requests
  const today = new Date();
  const checkout = new Date();
  checkout.setDate(today.getDate() + (defaultNights || 3));

  const fmt = d => d.toISOString().split('T')[0];
  const mIn = document.getElementById('mCheckIn');
  const mOut = document.getElementById('mCheckOut');
  const mSpecial = document.getElementById('mSpecialRequests');

  if (mIn) mIn.value = fmt(today);
  if (mOut) mOut.value = fmt(checkout);
  if (mSpecial) mSpecial.value = `[Special Package: ${packageName}] Includes champagne, couples spa ritual, and 4 PM late check-out.`;

  calculateModalBookingTotal();
  showToast('Package Selected', `Configured reservation for "${packageName}". Confirm below to book.`, 'info');
}

// ==========================================================================
// CONCIERGE INQUIRY SUBMISSION
// ==========================================================================
function handleConciergeInquirySubmit(e) {
  e.preventDefault();

  const name = document.getElementById('ciName').value.trim();
  const phone = document.getElementById('ciPhone').value.trim();
  const topic = document.getElementById('ciTopic').value;

  // Backend sync simulation
  fetch(`${API_BASE}/service-requests/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer_id: guestCtrl.activeCustomer ? guestCtrl.activeCustomer.id : null,
      room_number: "INQUIRY",
      category: 'concierge',
      item_title: `Inquiry: ${topic}`,
      details: `Guest: ${name} (Phone: ${phone}) requested callback.`,
      amount: 0,
      status: 'Preparing'
    })
  }).catch(()=>{});

  e.target.reset();
  showToast('Concierge Inquiry Dispatched', `Thank you ${name}! Head Concierge Jeeves will call you at ${phone} within 15 minutes.`, 'success');
}

// ==========================================================================
// INITIALIZATION ON DOM READY
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  guestCtrl.init();
});
