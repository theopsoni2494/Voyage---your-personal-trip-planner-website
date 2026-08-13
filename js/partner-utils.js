/* =============================================================
   VoyageAI — Partner Redirect Utilities
   ─────────────────────────────────────────────────────────────
   Handles showing partner redirect modals and opening partner
   URLs. All partner URLs come from config.js (VoyageConfig).
   ============================================================= */

'use strict';

/**
 * Show partner redirect modal, then open partner URL in new tab
 * @param {string} service - Partner service key (e.g., 'flights', 'hotels')
 * @param {object} params - Optional query params to append to partner URL
 */
function redirectToPartner(service, params = {}) {
  const partner = VoyageConfig.partners[service];
  
  if (!partner) {
    console.error(`Partner not found: ${service}`);
    showToast('Partner link not available. Please try again.', 'error');
    return;
  }

  // Show modal first
  showPartnerRedirectModal(partner.name, partner.url);

  // Build URL with optional params
  let url = partner.url;
  const queryString = new URLSearchParams(params).toString();
  if (queryString) {
    url += (url.includes('?') ? '&' : '?') + queryString;
  }

  // Open in new tab after short delay (so user sees modal)
  setTimeout(() => {
    window.open(url, '_blank', 'noopener,noreferrer');
  }, 600);
}

/**
 * Display partner redirect modal with notice and disclaimer
 * @param {string} partnerName - Name of the travel partner
 * @param {string} partnerUrl - Partner's website URL
 */
function showPartnerRedirectModal(partnerName, partnerUrl) {
  // Remove any existing modal
  const existing = document.getElementById('partnerRedirectModal');
  if (existing) existing.remove();

  // Create modal HTML
  const modal = document.createElement('div');
  modal.id = 'partnerRedirectModal';
  modal.className = 'modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'partnerModalTitle');

  modal.innerHTML = `
    <div class="modal" style="max-width:450px;">
      <div class="modal-header">
        <h3 class="modal-title" id="partnerModalTitle">Redirecting to ${partnerName}</h3>
        <button class="modal-close" onclick="closePartnerModal()" aria-label="Close">✕</button>
      </div>
      <div class="modal-body">
        <div style="padding:var(--sp-lg);background:rgba(46,204,113,0.1);border-radius:var(--r-md);border-left:3px solid #2ecc71;margin-bottom:var(--sp-lg);">
          <p style="font-size:0.9rem;color:rgba(255,255,255,0.9);margin:0;line-height:1.6;">
            ✓ <strong>Safe &amp; Secure:</strong> You're being redirected to ${partnerName}'s official website.
          </p>
        </div>
        <p style="font-size:0.9rem;color:rgba(255,255,255,0.85);line-height:1.7;margin:0 0 var(--sp-lg) 0;">
          <strong>${VoyageConfig.redirectNotice}</strong>
        </p>
        <div style="padding:var(--sp-md);background:rgba(255,255,255,0.05);border-radius:var(--r-sm);border:1px solid rgba(255,255,255,0.1);">
          <p style="font-size:0.8rem;color:var(--muted);margin:0;">
            <strong>Partner URL:</strong><br/>
            <code style="font-size:0.75rem;word-break:break-all;color:var(--gold);">${partnerUrl}</code>
          </p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-glass" onclick="closePartnerModal()">Cancel</button>
        <button class="btn btn-gold" onclick="proceedToPartner('${partnerUrl}')">Continue to ${partnerName}</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Handle Escape key
  document.addEventListener('keydown', function closeOnEscape(e) {
    if (e.key === 'Escape') {
      closePartnerModal();
      document.removeEventListener('keydown', closeOnEscape);
    }
  });

  // Click backdrop to close
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closePartnerModal();
    }
  });
}

/**
 * Close partner redirect modal
 */
function closePartnerModal() {
  const modal = document.getElementById('partnerRedirectModal');
  if (modal) {
    modal.style.animation = 'fadeOut 0.2s ease forwards';
    setTimeout(() => modal.remove(), 200);
  }
}

/**
 * Proceed to partner after confirmation
 * @param {string} url - Partner URL to open
 */
function proceedToPartner(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
  closePartnerModal();
}

/**
 * Validate search form fields
 * @param {object} fields - Object with field name as key, value as input value
 * @returns {object} - { isValid: bool, errors: array }
 */
function validateSearchForm(fields) {
  const errors = [];

  if (fields.from && !fields.from.trim()) {
    errors.push('Please enter departure location');
  }
  if (fields.to && !fields.to.trim()) {
    errors.push('Please enter destination');
  }
  if (fields.date && !fields.date) {
    errors.push('Please select travel date');
  }
  if (fields.depart && !fields.depart) {
    errors.push('Please select departure date');
  }
  if (fields.return && !fields.return) {
    errors.push('Please select return date');
  }

  // Date validation
  if (fields.depart && fields.return) {
    const depart = new Date(fields.depart);
    const returnDate = new Date(fields.return);
    if (returnDate <= depart) {
      errors.push('Return date must be after departure date');
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

/**
 * Show search results (mock data for now)
 * @param {string} service - Service type (flights, hotels, etc.)
 * @param {object} params - Search params
 */
function showSearchResults(service, params) {
  console.log(`Search for ${service}:`, params);

  // Mock: Generate 3–5 random results
  const results = generateMockResults(service, params);

  if (results.length === 0) {
    showNoResults(service);
    return;
  }

  displayResults(service, results);
}

/**
 * Generate mock results for demo
 * @param {string} service - Service type
 * @param {object} params - Search params
 * @returns {array} - Mock results
 */
function generateMockResults(service, params) {
  const mockData = {
    flights: [
      { provider: 'IndiGo', departure: '08:00', arrival: '11:30', duration: '3h 30m', price: '₹3,499', baggage: '15 kg', refundable: true },
      { provider: 'Air India', departure: '10:15', arrival: '14:00', duration: '3h 45m', price: '₹4,199', baggage: '20 kg', refundable: false },
      { provider: 'SpiceJet', departure: '14:30', arrival: '18:00', duration: '3h 30m', price: '₹2,999', baggage: 'No baggage', refundable: true },
      { provider: 'Vistara', departure: '16:45', arrival: '20:30', duration: '3h 45m', price: '₹5,299', baggage: '25 kg', refundable: true },
    ],
    hotels: [
      { name: 'The Grand Plaza', stars: 5, price: '₹8,500/night', rating: 4.8, reviews: 2341, amenities: 'Pool, Gym, WiFi' },
      { name: 'City Budget Inn', stars: 3, price: '₹2,200/night', rating: 4.2, reviews: 891, amenities: 'WiFi, AC' },
      { name: 'Riverside Resort', stars: 4, price: '₹5,800/night', rating: 4.6, reviews: 1567, amenities: 'Pool, Spa, Restaurant' },
    ],
    trains: [
      { name: 'Rajdhani Express', departure: '08:00', arrival: '20:30', duration: '12h 30m', price: '₹2,499', class: 'AC 1st', seats: 45 },
      { name: 'Shatabdi Express', departure: '09:30', arrival: '17:45', duration: '8h 15m', price: '₹1,899', class: 'AC 2nd', seats: 120 },
      { name: 'Local Express', departure: '15:00', arrival: '03:30+1', duration: '12h 30m', price: '₹499', class: 'Unreserved', seats: 'Many' },
    ],
    buses: [
      { operator: 'RedBus Premier', departure: '08:00', arrival: '18:30', duration: '10h 30m', price: '₹1,299', type: 'AC Sleeper', seats: 12 },
      { operator: 'Travels XYZ', departure: '18:00', arrival: '05:00+1', duration: '11h', price: '₹899', type: 'AC Semi', seats: 8 },
      { operator: 'Budget Coach', departure: '22:00', arrival: '08:00+1', duration: '10h', price: '₹599', type: 'Non-AC', seats: 20 },
    ],
    cabs: [
      { service: 'Ola Outstation', estTime: '2 days', price: '₹12,500', vehicle: 'Sedan', rating: 4.7 },
      { service: 'Uber Intercity', estTime: '2 days', price: '₹11,800', vehicle: 'Premium', rating: 4.6 },
      { service: 'SavaariCar', estTime: '2 days', price: '₹10,999', vehicle: 'Sedan+', rating: 4.5 },
    ],
    cruises: [
      { name: 'Caribbean Dream', nights: 7, departure: '2026-12-20', price: '₹1,20,000', ship: 'Royal Caribbean', cabins: 8 },
      { name: 'Mediterranean Escape', nights: 5, departure: '2026-11-15', price: '₹95,000', ship: 'Carnival Cruises', cabins: 5 },
      { name: 'Asian Explorer', nights: 10, departure: '2026-10-01', price: '₹2,50,000', ship: 'Disney Cruise', cabins: 15 },
    ],
  };

  return (mockData[service] || []).slice(0, 5);
}

/**
 * Display results in a results container
 * @param {string} service - Service type
 * @param {array} results - Array of result objects
 */
function displayResults(service, results) {
  let resultsHTML = '';

  if (service === 'flights') {
    resultsHTML = results.map(r => `
      <div class="result-card">
        <div class="result-header">
          <span class="result-provider">${r.provider}</span>
          <span class="result-rating">★★★★★</span>
        </div>
        <div class="result-body">
          <div class="result-time">${r.departure} → ${r.arrival}</div>
          <div class="result-duration">${r.duration}</div>
          <div class="result-meta">${r.baggage} | ${r.refundable ? 'Refundable' : 'Non-refundable'}</div>
        </div>
        <div class="result-footer">
          <div class="result-price">${r.price}</div>
          <button class="btn btn-gold btn-sm" onclick="redirectToPartner('flights')">Book</button>
        </div>
      </div>
    `).join('');
  } else if (service === 'hotels') {
    resultsHTML = results.map(r => `
      <div class="result-card">
        <div class="result-header">
          <span class="result-provider">${r.name}</span>
          <span class="result-rating">${'★'.repeat(r.stars)}</span>
        </div>
        <div class="result-body">
          <div class="result-rating-text">${r.rating} (${r.reviews} reviews)</div>
          <div class="result-meta">${r.amenities}</div>
        </div>
        <div class="result-footer">
          <div class="result-price">${r.price}</div>
          <button class="btn btn-gold btn-sm" onclick="redirectToPartner('hotels')">Book</button>
        </div>
      </div>
    `).join('');
  } else if (service === 'trains') {
    resultsHTML = results.map(r => `
      <div class="result-card">
        <div class="result-header">
          <span class="result-provider">${r.name}</span>
          <span class="result-badge">${r.class}</span>
        </div>
        <div class="result-body">
          <div class="result-time">${r.departure} → ${r.arrival}</div>
          <div class="result-duration">${r.duration}</div>
          <div class="result-meta">${r.seats} seats available</div>
        </div>
        <div class="result-footer">
          <div class="result-price">${r.price}</div>
          <button class="btn btn-gold btn-sm" onclick="redirectToPartner('trains')">Book</button>
        </div>
      </div>
    `).join('');
  }

  // Display in results container
  const container = document.getElementById('searchResults');
  if (container) {
    container.innerHTML = resultsHTML;
    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Show no results message
 * @param {string} service - Service type
 */
function showNoResults(service) {
  const container = document.getElementById('searchResults');
  if (container) {
    container.innerHTML = `
      <div style="text-align:center;padding:var(--sp-3xl) var(--sp-lg);">
        <div style="font-size:3rem;margin-bottom:var(--sp-lg);">🔍</div>
        <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:0.5rem;">No results found</h3>
        <p style="color:var(--muted);margin-bottom:var(--sp-lg);">
          Try adjusting your search criteria or contact our support team.
        </p>
        <a href="pages/contact.html" class="btn btn-glass">Contact Support</a>
      </div>
    `;
    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Handle search form submission
 * @param {object} formData - Form field values
 * @param {string} service - Service type (flights, hotels, etc.)
 */
function handleSearchSubmit(formData, service) {
  // Validate form
  const validation = validateSearchForm(formData);
  if (!validation.isValid) {
    validation.errors.forEach(err => showToast(err, 'error'));
    return;
  }

  // Show loading state
  showLoadingState();

  // Simulate API delay
  setTimeout(() => {
    hideLoadingState();
    showSearchResults(service, formData);
  }, 1500);
}

/**
 * Show loading spinner
 */
function showLoadingState() {
  const container = document.getElementById('searchResults');
  if (container) {
    container.innerHTML = `
      <div style="text-align:center;padding:var(--sp-3xl) var(--sp-lg);">
        <div class="spinner" style="width:40px;height:40px;margin:0 auto var(--sp-lg);"></div>
        <p style="color:var(--muted);">Searching flights, hotels & more...</p>
      </div>
    `;
    container.style.display = 'block';
  }
}

/**
 * Hide loading state
 */
function hideLoadingState() {
  const container = document.getElementById('searchResults');
  if (container) {
    container.innerHTML = '';
  }
}

/**
 * Submit enquiry form (for holiday packages, etc.)
 * @param {object} formData - Form data
 * @param {string} type - Enquiry type (package, visa, insurance, etc.)
 */
function submitEnquiry(formData, type = 'general') {
  console.log(`Enquiry submitted (${type}):`, formData);

  // Mock: Save to console / localStorage
  const enquiries = JSON.parse(localStorage.getItem('voyageai_enquiries') || '[]');
  enquiries.push({
    timestamp: new Date().toISOString(),
    type: type,
    data: formData,
  });
  localStorage.setItem('voyageai_enquiries', JSON.stringify(enquiries));

  showToast('Thank you! Your enquiry has been received. We\'ll contact you within 24 hours.', 'success');
}
