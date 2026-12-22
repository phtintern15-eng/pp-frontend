/**
 * Prime Property - Shared Country, State/UT, City, Locality & Postal Code Module
 * Supports India (28 States + 8 Union Territories, 6-digit PIN) and 10 international portfolios.
 */
(function (global) {
  'use strict';

  const INDIA_STATES_AND_UTS = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry',
  ];

  const COUNTRY_CONFIGS = {
    in: {
      code: 'in',
      name: 'India',
      adminLabel: 'State / Union Territory',
      allStatesLabel: 'All States',
      allCitiesLabel: 'All Cities',
      postalLabel: 'PIN Code',
      postalPlaceholder: 'e.g. 560001',
      postalSearchPlaceholder: 'Search 6-digit PIN code...',
      postalRegex: /^\d{6}$/,
      postalError: 'Indian PIN code must be exactly 6 digits (e.g. 560001).',
      states: INDIA_STATES_AND_UTS,
      stateAliases: {
        'delhi ncr': 'Delhi',
        'nct of delhi': 'Delhi',
        'new delhi': 'Delhi',
        'ka': 'Karnataka',
        'mh': 'Maharashtra',
        'tn': 'Tamil Nadu',
        'ts': 'Telangana',
        'dl': 'Delhi',
        'hr': 'Haryana',
        'up': 'Uttar Pradesh',
        'wb': 'West Bengal',
        'rj': 'Rajasthan',
        'gj': 'Gujarat',
        'kl': 'Kerala',
        'ga': 'Goa',
        'jammu & kashmir': 'Jammu and Kashmir',
        'andaman & nicobar islands': 'Andaman and Nicobar Islands',
        'dadra & nagar haveli and daman & diu': 'Dadra and Nagar Haveli and Daman and Diu',
        'pondicherry': 'Puducherry',
        'orissa': 'Odisha',
      },
      citiesByState: {
        'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur', 'Amaravati'],
        'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat'],
        'Assam': ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat'],
        'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
        'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur'],
        'Goa': ['Panaji', 'Assagao', 'Candolim', 'Margao', 'Mapusa', 'Vasco da Gama'],
        'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'],
        'Haryana': ['Gurugram', 'Faridabad', 'Panchkula', 'Panipat', 'Sonipat'],
        'Himachal Pradesh': ['Shimla', 'Manali', 'Dharamshala', 'Kasauli', 'Solan'],
        'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad'],
        'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi', 'Udupi'],
        'Kerala': ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Munnar'],
        'Madhya Pradesh': ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
        'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Alibaug', 'Lonavala'],
        'Manipur': ['Imphal'],
        'Meghalaya': ['Shillong'],
        'Mizoram': ['Aizawl'],
        'Nagaland': ['Kohima', 'Dimapur'],
        'Odisha': ['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela'],
        'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali', 'Patiala'],
        'Rajasthan': ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota', 'Ajmer'],
        'Sikkim': ['Gangtok'],
        'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Ooty', 'Kodaikanal'],
        'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad'],
        'Tripura': ['Agartala'],
        'Uttar Pradesh': ['Noida', 'Greater Noida', 'Lucknow', 'Ghaziabad', 'Agra', 'Varanasi', 'Kanpur'],
        'Uttarakhand': ['Dehradun', 'Mussoorie', 'Rishikesh', 'Nainital', 'Haridwar'],
        'West Bengal': ['Kolkata', 'Siliguri', 'Howrah', 'Durgapur', 'Darjeeling'],
        'Andaman and Nicobar Islands': ['Port Blair'],
        'Chandigarh': ['Chandigarh'],
        'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Diu', 'Silvassa'],
        'Delhi': ['New Delhi', 'Delhi', 'South Delhi', 'Lutyens Delhi'],
        'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Gulmarg'],
        'Ladakh': ['Leh', 'Kargil'],
        'Lakshadweep': ['Kavaratti'],
        'Puducherry': ['Puducherry', 'Auroville'],
      },
    },
    ae: {
      code: 'ae',
      name: 'UAE',
      adminLabel: 'Emirate',
      allStatesLabel: 'All Emirates',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal / P.O. Box',
      postalPlaceholder: 'e.g. 00000',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^[A-Za-z0-9\s-]{3,12}$/,
      postalError: 'Enter a valid postal or P.O. Box code.',
      states: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'],
      stateAliases: { 'dubai': 'Dubai', 'abu dhabi': 'Abu Dhabi' },
      citiesByState: {
        'Dubai': ['Dubai', 'Palm Jumeirah', 'Downtown Dubai', 'Emirates Hills', 'Dubai Marina', 'Al Barari'],
        'Abu Dhabi': ['Abu Dhabi', 'Saadiyat Island', 'Yas Island'],
        'Sharjah': ['Sharjah'],
      },
    },
    us: {
      code: 'us',
      name: 'USA',
      adminLabel: 'State',
      allStatesLabel: 'All States',
      allCitiesLabel: 'All Cities',
      postalLabel: 'ZIP Code',
      postalPlaceholder: 'e.g. 90210',
      postalSearchPlaceholder: 'Search ZIP code...',
      postalRegex: /^\d{5}(?:-\d{4})?$/,
      postalError: 'US ZIP code should be 5 digits (or ZIP+4, e.g. 90210).',
      states: [
        'California', 'New York', 'Florida', 'Texas', 'Colorado', 'Washington',
        'Massachusetts', 'Illinois', 'Nevada', 'Arizona', 'Georgia', 'Hawaii',
        'New Jersey', 'North Carolina', 'Pennsylvania', 'Virginia',
      ],
      stateAliases: { ca: 'California', ny: 'New York', fl: 'Florida', tx: 'Texas', co: 'Colorado' },
      citiesByState: {
        'California': ['Beverly Hills', 'Los Angeles', 'Malibu', 'San Francisco', 'San Diego'],
        'New York': ['New York', 'Manhattan', 'Tribeca', 'Brooklyn', 'Hamptons'],
        'Florida': ['Miami', 'Miami Beach', 'Palm Beach', 'Naples'],
        'Texas': ['Austin', 'Dallas', 'Houston'],
        'Colorado': ['Aspen', 'Denver', 'Vail'],
      },
    },
    uk: {
      code: 'uk',
      name: 'United Kingdom',
      adminLabel: 'Country / Region',
      allStatesLabel: 'All Regions',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postcode',
      postalPlaceholder: 'e.g. SW1A 1AA',
      postalSearchPlaceholder: 'Search postcode...',
      postalRegex: /^[A-Za-z0-9\s-]{3,10}$/,
      postalError: 'Enter a valid UK postcode (e.g. SW1A 1AA).',
      states: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
      stateAliases: { london: 'England', surrey: 'England', gloucestershire: 'England' },
      citiesByState: {
        'England': ['London', 'Chelsea', 'Mayfair', 'Cotswolds', 'Surrey', 'Manchester'],
        'Scotland': ['Edinburgh', 'Glasgow'],
      },
    },
    ca: {
      code: 'ca',
      name: 'Canada',
      adminLabel: 'Province / Territory',
      allStatesLabel: 'All Provinces',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. M5V 2T6',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^[A-Za-z0-9\s-]{3,10}$/,
      postalError: 'Enter a valid Canadian postal code.',
      states: ['Ontario', 'British Columbia', 'Quebec', 'Alberta', 'Manitoba', 'Nova Scotia'],
      stateAliases: { on: 'Ontario', bc: 'British Columbia', qc: 'Quebec', ab: 'Alberta' },
      citiesByState: {
        'Ontario': ['Toronto', 'Ottawa', 'Oakville'],
        'British Columbia': ['Vancouver', 'Whistler', 'Victoria'],
        'Quebec': ['Montreal', 'Outremont', 'Quebec City'],
      },
    },
    au: {
      code: 'au',
      name: 'Australia',
      adminLabel: 'State / Territory',
      allStatesLabel: 'All States',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postcode',
      postalPlaceholder: 'e.g. 2000',
      postalSearchPlaceholder: 'Search postcode...',
      postalRegex: /^\d{4}$/,
      postalError: 'Australian postcode must be 4 digits.',
      states: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia', 'Tasmania', 'Australian Capital Territory', 'Northern Territory'],
      stateAliases: { nsw: 'New South Wales', vic: 'Victoria', qld: 'Queensland', wa: 'Western Australia' },
      citiesByState: {
        'New South Wales': ['Sydney', 'Byron Bay'],
        'Victoria': ['Melbourne', 'Toorak'],
        'Queensland': ['Gold Coast', 'Brisbane'],
      },
    },
    sg: {
      code: 'sg',
      name: 'Singapore',
      adminLabel: 'Planning Region',
      allStatesLabel: 'All Regions',
      allCitiesLabel: 'All Districts',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. 238801',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^\d{6}$/,
      postalError: 'Singapore postal code must be 6 digits.',
      states: ['Central Region', 'East Region', 'North Region', 'North-East Region', 'West Region'],
      stateAliases: { singapore: 'Central Region' },
      citiesByState: {
        'Central Region': ['Singapore', 'Orchard', 'Nassim', 'Sentosa Cove', 'Marina Bay'],
      },
    },
    fr: {
      code: 'fr',
      name: 'France',
      adminLabel: 'Region',
      allStatesLabel: 'All Regions',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. 75008',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^\d{5}$/,
      postalError: 'French postal code must be 5 digits.',
      states: ['Île-de-France', 'Provence-Alpes-Côte d\'Azur', 'Auvergne-Rhône-Alpes', 'Nouvelle-Aquitaine', 'Occitanie'],
      stateAliases: { 'ile-de-france': 'Île-de-France', 'french riviera': 'Provence-Alpes-Côte d\'Azur' },
      citiesByState: {
        'Île-de-France': ['Paris', 'Neuilly-sur-Seine'],
        'Provence-Alpes-Côte d\'Azur': ['Saint-Tropez', 'Cannes', 'Nice', 'Antibes'],
      },
    },
    de: {
      code: 'de',
      name: 'Germany',
      adminLabel: 'State (Bundesland)',
      allStatesLabel: 'All States',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. 80331',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^\d{5}$/,
      postalError: 'German postal code must be 5 digits.',
      states: ['Bavaria', 'Berlin', 'Hamburg', 'Hesse', 'Baden-Württemberg', 'North Rhine-Westphalia'],
      stateAliases: { bayern: 'Bavaria' },
      citiesByState: {
        'Bavaria': ['Munich', 'Lake Starnberg', 'Tutzing'],
        'Berlin': ['Berlin'],
        'Hesse': ['Frankfurt'],
      },
    },
    ch: {
      code: 'ch',
      name: 'Switzerland',
      adminLabel: 'Canton',
      allStatesLabel: 'All Cantons',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. 8001',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^\d{4}$/,
      postalError: 'Swiss postal code must be 4 digits.',
      states: ['Zurich', 'Geneva', 'Graubünden', 'Vaud', 'Bern', 'Zug', 'Ticino'],
      stateAliases: { 'zürich': 'Zurich', 'genève': 'Geneva', 'graubuenden': 'Graubünden' },
      citiesByState: {
        'Zurich': ['Zurich'],
        'Geneva': ['Geneva', 'Cologny'],
        'Graubünden': ['St. Moritz'],
      },
    },
    jp: {
      code: 'jp',
      name: 'Japan',
      adminLabel: 'Prefecture',
      allStatesLabel: 'All Prefectures',
      allCitiesLabel: 'All Cities',
      postalLabel: 'Postal Code',
      postalPlaceholder: 'e.g. 106-0032',
      postalSearchPlaceholder: 'Search postal code...',
      postalRegex: /^\d{3}-?\d{4}$/,
      postalError: 'Japanese postal code must be 7 digits (e.g. 106-0032).',
      states: ['Tokyo', 'Kyoto', 'Hokkaido', 'Osaka', 'Kanagawa', 'Fukuoka', 'Okinawa'],
      stateAliases: {},
      citiesByState: {
        'Tokyo': ['Tokyo', 'Minato-ku', 'Shibuya'],
        'Kyoto': ['Kyoto'],
        'Hokkaido': ['Niseko', 'Sapporo'],
      },
    },
  };

  const COUNTRY_ALIASES = {
    in: 'in', india: 'in', ind: 'in',
    ae: 'ae', uae: 'ae', 'united arab emirates': 'ae',
    us: 'us', usa: 'us', 'united states': 'us', 'united states of america': 'us',
    uk: 'uk', gb: 'uk', 'united kingdom': 'uk', 'great britain': 'uk', england: 'uk',
    ca: 'ca', canada: 'ca',
    au: 'au', australia: 'au',
    sg: 'sg', singapore: 'sg',
    fr: 'fr', france: 'fr',
    de: 'de', germany: 'de',
    ch: 'ch', switzerland: 'ch',
    jp: 'jp', japan: 'jp',
  };

  function normalizeCountryCode(raw) {
    if (raw === null || raw === undefined) return '';
    const txt = String(raw).trim().toLowerCase();
    if (!txt) return '';
    return COUNTRY_ALIASES[txt] || txt;
  }

  function getCountryConfig(countryCode) {
    const code = normalizeCountryCode(countryCode);
    return COUNTRY_CONFIGS[code] || null;
  }

  function normalizeState(countryCode, rawState) {
    const st = String(rawState || '').trim();
    if (!st) return '';
    const cfg = getCountryConfig(countryCode);
    if (!cfg) return st;
    const lower = st.toLowerCase();
    if (cfg.stateAliases && cfg.stateAliases[lower]) {
      return cfg.stateAliases[lower];
    }
    const exact = (cfg.states || []).find(s => s.toLowerCase() === lower);
    return exact || st;
  }

  function validatePostalCode(countryCode, rawZip) {
    const cleaned = String(rawZip || '').trim();
    const code = normalizeCountryCode(countryCode);
    const cfg = getCountryConfig(code);
    if (code === 'in') {
      if (!/^\d{6}$/.test(cleaned)) {
        return { valid: false, cleaned, error: cfg.postalError };
      }
      return { valid: true, cleaned, error: '' };
    }
    if (!cleaned) {
      return { valid: false, cleaned, error: 'Postal / ZIP code is required.' };
    }
    if (cfg && cfg.postalRegex && !cfg.postalRegex.test(cleaned)) {
      return { valid: false, cleaned, error: cfg.postalError };
    }
    return { valid: true, cleaned, error: '' };
  }

  function getSupportedCountries() {
    return Object.values(COUNTRY_CONFIGS).map(c => ({ code: c.code, name: c.name }));
  }

  function attachLocationForm(cfg) {
    const countryEl = document.getElementById(cfg.countrySelectId);
    const stateEl = document.getElementById(cfg.stateSelectId);
    const cityEl = document.getElementById(cfg.cityInputId);
    const datalistEl = cfg.cityDatalistId ? document.getElementById(cfg.cityDatalistId) : null;
    const localityEl = cfg.localityInputId ? document.getElementById(cfg.localityInputId) : null;
    const zipEl = document.getElementById(cfg.zipInputId);
    const stateLabelEl = cfg.stateLabelId ? document.getElementById(cfg.stateLabelId) : null;
    const zipLabelEl = cfg.zipLabelId ? document.getElementById(cfg.zipLabelId) : null;
    const zipErrorEl = cfg.zipErrorId ? document.getElementById(cfg.zipErrorId) : null;

    if (!countryEl || !stateEl || !cityEl || !zipEl) {
      return null;
    }

    function populateCountries() {
      const prev = countryEl.value;
      const list = getSupportedCountries();
      countryEl.innerHTML = '<option value="">Select Country</option>' +
        list.map(c => `<option value="${c.code}">${c.name}</option>`).join('');
      if (prev) countryEl.value = prev;
    }

    function populateStates(preserveVal) {
      const code = normalizeCountryCode(countryEl.value);
      const cc = getCountryConfig(code);
      const prev = preserveVal !== undefined ? preserveVal : stateEl.value;
      const states = cc ? (cc.states || []) : [];

      if (stateLabelEl) {
        const reqMark = cfg.stateRequired !== false ? ' *' : '';
        stateLabelEl.textContent = (cc ? cc.adminLabel : 'State / Region') + reqMark;
      }
      if (zipLabelEl) {
        const reqMark = cfg.zipRequired !== false ? ' *' : '';
        zipLabelEl.textContent = (cc ? cc.postalLabel : 'Zip / Postal Code') + reqMark;
      }
      if (cc && cc.postalPlaceholder) {
        zipEl.placeholder = cc.postalPlaceholder;
      }

      const placeholderText = cc ? `Select ${cc.adminLabel}` : 'Select State / Region';
      let opts = `<option value="">${placeholderText}</option>` +
        states.map(s => `<option value="${s}">${s}</option>`).join('');
      const normalizedPrev = normalizeState(code, prev);
      if (normalizedPrev && !states.some(s => s.toLowerCase() === normalizedPrev.toLowerCase())) {
        opts += `<option value="${normalizedPrev}">${normalizedPrev}</option>`;
      }
      stateEl.innerHTML = opts;
      if (normalizedPrev) {
        stateEl.value = normalizedPrev;
      }
      populateCityDatalist();
    }

    function populateCityDatalist() {
      if (!datalistEl) return;
      const code = normalizeCountryCode(countryEl.value);
      const cc = getCountryConfig(code);
      const st = stateEl.value;
      let cities = [];
      if (cc && cc.citiesByState) {
        if (st && cc.citiesByState[st]) {
          cities = cc.citiesByState[st];
        } else {
          const all = new Set();
          Object.values(cc.citiesByState).forEach(arr => arr.forEach(c => all.add(c)));
          cities = Array.from(all);
        }
      }
      datalistEl.innerHTML = cities.map(c => `<option value="${c}"></option>`).join('');
    }

    function updateZipValidationUI(showIfEmpty) {
      const val = (zipEl.value || '').trim();
      if (!val && !showIfEmpty) {
        if (zipErrorEl) {
          zipErrorEl.textContent = '';
          zipErrorEl.style.display = 'none';
        }
        zipEl.setCustomValidity('');
        return true;
      }
      const res = validatePostalCode(countryEl.value, val);
      if (!res.valid) {
        if (zipErrorEl) {
          zipErrorEl.textContent = res.error;
          zipErrorEl.style.display = 'block';
        }
        zipEl.setCustomValidity(res.error);
        return false;
      }
      if (zipErrorEl) {
        zipErrorEl.textContent = '';
        zipErrorEl.style.display = 'none';
      }
      zipEl.setCustomValidity('');
      return true;
    }

    populateCountries();
    populateStates(cfg.defaultState || '');

    countryEl.addEventListener('change', function () {
      populateStates('');
      updateZipValidationUI(false);
    });
    stateEl.addEventListener('change', populateCityDatalist);
    zipEl.addEventListener('input', function () {
      updateZipValidationUI(false);
    });
    zipEl.addEventListener('blur', function () {
      updateZipValidationUI(false);
    });

    return {
      populate: function (prop) {
        const p = prop || {};
        const code = normalizeCountryCode(p.country || '');
        if (code && !Array.from(countryEl.options).some(o => o.value === code)) {
          const opt = document.createElement('option');
          opt.value = code;
          opt.textContent = p.country;
          countryEl.appendChild(opt);
        }
        countryEl.value = code;
        populateStates(p.state || '');
        cityEl.value = p.city || '';
        if (localityEl) localityEl.value = p.locality || '';
        zipEl.value = p.zip_code || '';
        updateZipValidationUI(false);
      },
      reset: function () {
        countryEl.value = cfg.defaultCountry || '';
        populateStates(cfg.defaultState || '');
        cityEl.value = '';
        if (localityEl) localityEl.value = '';
        zipEl.value = '';
        updateZipValidationUI(false);
      },
      validate: function () {
        const code = normalizeCountryCode(countryEl.value);
        if (!code) {
          countryEl.focus();
          return { valid: false, error: 'Please select a Country.' };
        }
        if (!(stateEl.value || '').trim()) {
          stateEl.focus();
          return { valid: false, error: 'Please select a State / Union Territory / Region.' };
        }
        if (!(cityEl.value || '').trim()) {
          cityEl.focus();
          return { valid: false, error: 'Please enter a City or Town.' };
        }
        const zipOk = updateZipValidationUI(true);
        if (!zipOk) {
          zipEl.focus();
          return { valid: false, error: (zipErrorEl && zipErrorEl.textContent) || 'Invalid postal / PIN code.' };
        }
        return { valid: true, error: '' };
      },
      getValues: function () {
        return {
          country: normalizeCountryCode(countryEl.value) || null,
          state: (stateEl.value || '').trim(),
          city: (cityEl.value || '').trim(),
          locality: localityEl ? ((localityEl.value || '').trim() || null) : null,
          zip_code: (zipEl.value || '').trim(),
        };
      },
    };
  }

  global.PrimeLocationHelper = {
    INDIA_STATES_AND_UTS,
    COUNTRY_CONFIGS,
    normalizeCountryCode,
    getCountryConfig,
    normalizeState,
    validatePostalCode,
    getSupportedCountries,
    attachLocationForm,
  };
})(window);
