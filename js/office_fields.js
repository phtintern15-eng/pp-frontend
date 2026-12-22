(function (global) {
  'use strict';

  const PRESET_OFFICE_AMENITIES = [
    'High-Speed Fiber',
    'Reception Desk',
    'Pantry / Cafeteria',
    '100% Power Backup',
    'Central AC',
    '24/7 Security / CCTV',
    'Conference AV',
    'Elevator Access',
    'Visitor Lounge'
  ];

  function isOfficeType(val) {
    const norm = String(val || '').trim().toUpperCase();
    return norm === 'OFFICE' || norm === 'PRIVATE_OFFICE' || norm === 'PRIVATE OFFICE ATELIER' || norm === 'PRIVATE OFFICE / ATELIER';
  }

  function isOfficeProperty(prop) {
    if (!prop) return false;
    return isOfficeType(prop.property_type || prop.propertyType || prop.category);
  }

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseAmenities(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) {
      return Array.from(new Set(raw.map(x => String(x || '').trim()).filter(Boolean)));
    }
    const str = String(raw).trim();
    if (!str) return [];
    if (str.startsWith('[')) {
      try {
        const arr = JSON.parse(str);
        if (Array.isArray(arr)) {
          return Array.from(new Set(arr.map(x => String(x || '').trim()).filter(Boolean)));
        }
      } catch (_) {}
    }
    return Array.from(new Set(str.split(/[\r\n,]+/).map(x => x.trim()).filter(Boolean)));
  }

  function formatNumber(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '';
    return Number.isInteger(num) ? num.toLocaleString('en-IN') : num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function getEnteredOfficeSpecs(prop) {
    if (!prop || !isOfficeProperty(prop)) {
      return { specs: [], amenities: [] };
    }
    const specs = [];

    const carpetRaw = (prop.carpet_area !== null && prop.carpet_area !== undefined && prop.carpet_area !== '')
      ? prop.carpet_area
      : prop.area_sqft;
    const carpetNum = (carpetRaw !== null && carpetRaw !== undefined && carpetRaw !== '') ? Number(carpetRaw) : NaN;
    if (Number.isFinite(carpetNum) && carpetNum > 0) {
      specs.push({ key: 'carpet_area', label: 'CARPET AREA', value: `${formatNumber(carpetNum)} sqft` });
    }

    const statusVal = String(prop.possession_status || '').trim();
    if (statusVal) {
      specs.push({ key: 'status', label: 'STATUS', value: statusVal });
    }

    const floorVal = String(prop.floor_info || '').trim();
    if (floorVal) {
      specs.push({ key: 'floor', label: 'FLOOR', value: floorVal });
    }

    const txVal = String(prop.transaction_type || '').trim();
    if (txVal) {
      specs.push({ key: 'transaction', label: 'TRANSACTION', value: txVal });
    }

    const parkingVal = String(prop.car_parking || '').trim();
    if (parkingVal) {
      specs.push({ key: 'car_parking', label: 'CAR PARKING', value: parkingVal });
    }

    if (prop.bathrooms !== null && prop.bathrooms !== undefined && String(prop.bathrooms).trim() !== '') {
      const bathNum = Number(prop.bathrooms);
      if (Number.isFinite(bathNum) && bathNum >= 0) {
        specs.push({ key: 'bathrooms', label: 'BATHROOM', value: String(Math.round(bathNum)) });
      }
    }

    const furnishVal = String(prop.furnishing_status || '').trim();
    if (furnishVal) {
      specs.push({ key: 'furnishing', label: 'FURNISHING', value: furnishVal });
    }

    if (prop.workstations !== null && prop.workstations !== undefined && String(prop.workstations).trim() !== '') {
      const wsNum = Number(prop.workstations);
      if (Number.isFinite(wsNum) && wsNum >= 0) {
        specs.push({ key: 'workstations', label: 'WORKSTATIONS', value: `${Math.round(wsNum)} Seats` });
      }
    }

    if (prop.cabins !== null && prop.cabins !== undefined && String(prop.cabins).trim() !== '') {
      const cabNum = Number(prop.cabins);
      if (Number.isFinite(cabNum) && cabNum >= 0) {
        specs.push({ key: 'cabins', label: 'CABINS', value: String(Math.round(cabNum)) });
      }
    }

    if (prop.meeting_rooms !== null && prop.meeting_rooms !== undefined && String(prop.meeting_rooms).trim() !== '') {
      const mrNum = Number(prop.meeting_rooms);
      if (Number.isFinite(mrNum) && mrNum >= 0) {
        specs.push({ key: 'meeting_rooms', label: 'MEETING ROOMS', value: String(Math.round(mrNum)) });
      }
    }

    const amenities = parseAmenities(prop.office_amenities);
    return { specs, amenities };
  }

  function buildOfficeExpandableSection(prop, options) {
    if (!isOfficeProperty(prop)) return '';
    const { specs, amenities } = getEnteredOfficeSpecs(prop);
    if (specs.length === 0 && amenities.length === 0) {
      return '';
    }

    const initiallyExpanded = !(options && options.collapsedByDefault);
    const hasCollapsibleExtras = specs.length > 3 || amenities.length > 0;

    const cellsHtml = specs.map((item, idx) => {
      const extraCls = idx >= 3 ? ' is-extra-cell' : '';
      const mobileHideCls = (idx >= 2 && specs.length > 2) ? ' is-mobile-collapse-hide' : '';
      return `
        <div class="office-detail-cell${extraCls}${mobileHideCls}">
          <div class="office-detail-label">${escapeHtml(item.label)}</div>
          <div class="office-detail-value">${escapeHtml(item.value)}</div>
        </div>
      `;
    }).join('');

    const amenitiesHtml = amenities.length > 0 ? `
      <div class="office-amenities-row">
        <div class="office-detail-label">AVAILABLE AMENITIES</div>
        <div class="office-amenities-tags">
          ${amenities.map(a => `<span class="office-amenity-pill">${escapeHtml(a)}</span>`).join('')}
        </div>
      </div>
    ` : '';

    const collapsedHeaderOnly = specs.length === 0 && amenities.length > 0 ? `
      <div class="office-details-collapsed-note">
        <span><i class="fas fa-briefcase" style="margin-right: 4px; color: #9C6C38;"></i> Available Amenities (${amenities.length})</span>
      </div>
    ` : '';

    const showToggle = hasCollapsibleExtras || specs.length > 2;
    const toggleBtnHtml = showToggle ? `
      <button type="button"
              class="office-details-toggle-btn"
              aria-expanded="${initiallyExpanded ? 'true' : 'false'}"
              aria-label="${initiallyExpanded ? 'Collapse office details' : 'Expand office details'}"
              title="${initiallyExpanded ? 'Collapse details' : 'Expand details'}"
              onclick="PrimeOfficeHelper.togglePanel(this, event)">
        <i class="fas fa-chevron-${initiallyExpanded ? 'up' : 'down'}"></i>
      </button>
    ` : '';

    return `
      <div class="office-details-panel ${initiallyExpanded ? '' : 'is-collapsed'}"
           data-expanded="${initiallyExpanded ? 'true' : 'false'}"
           onclick="event.stopPropagation()">
        <div class="office-details-content">
          ${specs.length > 0 ? `<div class="office-details-grid">${cellsHtml}</div>` : ''}
          ${collapsedHeaderOnly}
          ${amenitiesHtml}
        </div>
        ${toggleBtnHtml}
      </div>
    `;
  }

  function togglePanel(btn, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (!btn) return;
    const panel = btn.closest('.office-details-panel');
    if (!panel) return;
    const isExpanded = panel.getAttribute('data-expanded') !== 'false';
    const nextExpanded = !isExpanded;
    panel.setAttribute('data-expanded', nextExpanded ? 'true' : 'false');
    panel.classList.toggle('is-collapsed', !nextExpanded);
    btn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
    btn.setAttribute('aria-label', nextExpanded ? 'Collapse office details' : 'Expand office details');
    btn.setAttribute('title', nextExpanded ? 'Collapse details' : 'Expand details');
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = `fas fa-chevron-${nextExpanded ? 'up' : 'down'}`;
    }
  }

  function buildOfficeFieldsetMarkup(prefix) {
    return `
      <div id="${prefix}OfficeSpecsSection" class="office-specs-fieldset" style="display: none;">
        <div class="office-specs-header">
          <div class="office-specs-header-title">
            <i class="fas fa-briefcase"></i>
            <span>Private Office / Atelier Specifications</span>
          </div>
          <span class="office-specs-header-sub">Optional — only entered values are displayed</span>
        </div>
        <div class="office-specs-form-grid">
          <div>
            <label class="office-field-label" for="${prefix}PossessionStatus">Status</label>
            <select id="${prefix}PossessionStatus" class="office-field-control">
              <option value="">-- Select Status --</option>
              <option value="Ready to Move">Ready to Move</option>
              <option value="Immediate Availability">Immediate Availability</option>
              <option value="Under Construction">Under Construction</option>
              <option value="Warm Shell">Warm Shell</option>
              <option value="Bare Shell">Bare Shell</option>
              <option value="Plug &amp; Play">Plug &amp; Play</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}FloorInfo">Floor</label>
            <input type="text" id="${prefix}FloorInfo" class="office-field-control" placeholder="e.g. Ground out of 5">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}TransactionType">Transaction Type</label>
            <select id="${prefix}TransactionType" class="office-field-control">
              <option value="">-- Select Transaction --</option>
              <option value="New Property">New Property</option>
              <option value="Resale">Resale</option>
              <option value="Direct Lease">Direct Lease</option>
              <option value="Sublease">Sublease</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}CarParking">Car Parking</label>
            <input type="text" id="${prefix}CarParking" class="office-field-control" placeholder="e.g. 8 Covered">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}FurnishingStatus">Furnishing Status</label>
            <select id="${prefix}FurnishingStatus" class="office-field-control">
              <option value="">-- Select Furnishing --</option>
              <option value="Fully Furnished">Fully Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
              <option value="Warm Shell">Warm Shell</option>
              <option value="Bare Shell">Bare Shell</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}Workstations">Workstations / Seating</label>
            <input type="number" id="${prefix}Workstations" class="office-field-control" min="0" placeholder="e.g. 45">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}Cabins">Cabins</label>
            <input type="number" id="${prefix}Cabins" class="office-field-control" min="0" placeholder="e.g. 4">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}MeetingRooms">Meeting Rooms</label>
            <input type="number" id="${prefix}MeetingRooms" class="office-field-control" min="0" placeholder="e.g. 2">
          </div>
        </div>
        <div class="office-amenities-picker">
          <label class="office-field-label">Available Amenities</label>
          <div class="office-amenity-chips" id="${prefix}AmenityChips">
            ${PRESET_OFFICE_AMENITIES.map(a => `
              <label class="office-amenity-chip">
                <input type="checkbox" value="${escapeHtml(a)}">
                <span>${escapeHtml(a)}</span>
              </label>
            `).join('')}
          </div>
          <input type="text" id="${prefix}AmenitiesOther" class="office-field-control" placeholder="Other amenities (comma separated, e.g. Biometric Entry, EV Charging)">
        </div>
      </div>
    `;
  }

  function attachForm(cfg) {
    const typeSelect = document.getElementById(cfg.typeSelectId);
    const bedroomsInput = cfg.bedroomsInputId ? document.getElementById(cfg.bedroomsInputId) : null;
    const bathroomsInput = cfg.bathroomsInputId ? document.getElementById(cfg.bathroomsInputId) : null;
    const areaInput = cfg.areaInputId ? document.getElementById(cfg.areaInputId) : null;
    const anchorEl = document.getElementById(cfg.mountBeforeId || cfg.sectionAnchorId);
    if (!typeSelect) return null;

    const prefix = cfg.prefix;
    let section = document.getElementById(`${prefix}OfficeSpecsSection`);
    if (!section) {
      const wrap = document.createElement('div');
      wrap.innerHTML = buildOfficeFieldsetMarkup(prefix).trim();
      section = wrap.firstElementChild;
      if (anchorEl && anchorEl.parentNode) {
        if (cfg.mountInsideGrid && cfg.gridSpanFull) {
          section.style.gridColumn = '1 / -1';
        }
        anchorEl.parentNode.insertBefore(section, anchorEl);
      } else {
        const form = typeSelect.closest('form');
        if (form) form.appendChild(section);
      }
    }

    const bedroomsWrap = bedroomsInput ? (bedroomsInput.closest('.form-group') || bedroomsInput.parentElement) : null;
    const areaLabel = areaInput ? (document.querySelector(`label[for="${areaInput.id}"]`) || (areaInput.parentElement ? areaInput.parentElement.querySelector('label') : null)) : null;
    const defaultAreaLabelText = areaLabel ? areaLabel.textContent : 'Area (sq ft)';
    const defaultAreaPlaceholder = areaInput ? (areaInput.getAttribute('placeholder') || '') : '';
    const defaultBathPlaceholder = bathroomsInput ? (bathroomsInput.getAttribute('placeholder') || '') : '';

    // Track user edits so hardcoded form defaults (like admin value="4" / "4200") aren't treated as owner-entered for OFFICE
    [bathroomsInput, areaInput].forEach(inp => {
      if (!inp) return;
      inp.addEventListener('input', () => {
        inp.dataset.userEdited = '1';
      });
    });

    function syncVisibility() {
      const office = isOfficeType(typeSelect.value);
      if (section) {
        section.style.display = office ? 'block' : 'none';
      }
      if (bedroomsWrap) {
        bedroomsWrap.style.display = office ? 'none' : '';
      }
      if (areaLabel) {
        areaLabel.textContent = office ? 'Carpet Area (sq ft)' : defaultAreaLabelText;
      }
      if (areaInput) {
        areaInput.setAttribute('placeholder', office ? 'e.g. 10500' : defaultAreaPlaceholder);
        if (office && cfg.clearPrefilledDefaults && areaInput.dataset.userEdited !== '1') {
          areaInput.value = '';
        } else if (!office && cfg.clearPrefilledDefaults && areaInput.dataset.userEdited !== '1' && !areaInput.value && areaInput.defaultValue) {
          areaInput.value = areaInput.defaultValue;
        }
      }
      if (bathroomsInput) {
        bathroomsInput.setAttribute('placeholder', office ? 'e.g. 4' : defaultBathPlaceholder);
        if (office && cfg.clearPrefilledDefaults && bathroomsInput.dataset.userEdited !== '1') {
          bathroomsInput.value = '';
        } else if (!office && cfg.clearPrefilledDefaults && bathroomsInput.dataset.userEdited !== '1' && !bathroomsInput.value && bathroomsInput.defaultValue) {
          bathroomsInput.value = bathroomsInput.defaultValue;
        }
      }
    }

    typeSelect.addEventListener('change', syncVisibility);

    function reset(opts) {
      const keepBasicDefaults = Boolean(opts && opts.keepBasicDefaults);
      if (bathroomsInput) delete bathroomsInput.dataset.userEdited;
      if (areaInput) delete areaInput.dataset.userEdited;
      if (!keepBasicDefaults) {
        if (bedroomsInput && !bedroomsInput.defaultValue) bedroomsInput.value = '';
      }
      ['PossessionStatus', 'FloorInfo', 'TransactionType', 'CarParking', 'FurnishingStatus', 'Workstations', 'Cabins', 'MeetingRooms', 'AmenitiesOther'].forEach(suffix => {
        const el = document.getElementById(`${prefix}${suffix}`);
        if (el) el.value = '';
      });
      const chipsWrap = document.getElementById(`${prefix}AmenityChips`);
      if (chipsWrap) {
        chipsWrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.checked = false;
        });
      }
      syncVisibility();
    }

    function populate(prop) {
      reset({ keepBasicDefaults: true });
      if (!prop) return;
      if (bathroomsInput && prop.bathrooms !== null && prop.bathrooms !== undefined && prop.bathrooms !== '') {
        bathroomsInput.dataset.userEdited = '1';
      }
      const resolvedCarpet = (prop.carpet_area !== null && prop.carpet_area !== undefined && prop.carpet_area !== '')
        ? prop.carpet_area
        : prop.area_sqft;
      if (areaInput && resolvedCarpet !== null && resolvedCarpet !== undefined && resolvedCarpet !== '') {
        areaInput.value = resolvedCarpet;
        areaInput.dataset.userEdited = '1';
      }
      const setVal = (suffix, val) => {
        const el = document.getElementById(`${prefix}${suffix}`);
        if (el) el.value = (val !== null && val !== undefined) ? String(val) : '';
      };
      setVal('PossessionStatus', prop.possession_status || '');
      setVal('FloorInfo', prop.floor_info || '');
      setVal('TransactionType', prop.transaction_type || '');
      setVal('CarParking', prop.car_parking || '');
      setVal('FurnishingStatus', prop.furnishing_status || '');
      setVal('Workstations', prop.workstations);
      setVal('Cabins', prop.cabins);
      setVal('MeetingRooms', prop.meeting_rooms);

      const amList = parseAmenities(prop.office_amenities);
      const chipsWrap = document.getElementById(`${prefix}AmenityChips`);
      const extraAmenities = [];
      if (chipsWrap) {
        const chipInputs = Array.from(chipsWrap.querySelectorAll('input[type="checkbox"]'));
        const presetMap = new Map(chipInputs.map(cb => [cb.value.toLowerCase(), cb]));
        amList.forEach(item => {
          const cb = presetMap.get(item.toLowerCase());
          if (cb) {
            cb.checked = true;
          } else {
            extraAmenities.push(item);
          }
        });
      } else {
        extraAmenities.push(...amList);
      }
      setVal('AmenitiesOther', extraAmenities.join(', '));
      syncVisibility();
    }

    function collectPayload() {
      const office = isOfficeType(typeSelect.value);
      const parseOptionalInt = (val) => {
        const s = String(val == null ? '' : val).trim();
        if (!s) return null;
        const n = parseInt(s, 10);
        return Number.isFinite(n) && n >= 0 ? n : null;
      };
      const parseOptionalFloat = (val) => {
        const s = String(val == null ? '' : val).trim();
        if (!s) return null;
        const n = parseFloat(s);
        return Number.isFinite(n) && n >= 0 ? n : null;
      };

      const areaVal = areaInput ? parseOptionalFloat(areaInput.value) : null;
      const bathsVal = bathroomsInput ? parseOptionalInt(bathroomsInput.value) : null;
      const bedsVal = (!office && bedroomsInput) ? parseOptionalInt(bedroomsInput.value) : null;

      if (!office) {
        return {
          isOffice: false,
          bedrooms: bedsVal,
          bathrooms: bathsVal,
          area_sqft: areaVal,
          carpet_area: null,
          possession_status: null,
          floor_info: null,
          transaction_type: null,
          car_parking: null,
          furnishing_status: null,
          workstations: null,
          cabins: null,
          meeting_rooms: null,
          office_amenities: null
        };
      }

      const strOrNull = (suffix) => {
        const el = document.getElementById(`${prefix}${suffix}`);
        const s = el ? String(el.value || '').trim() : '';
        return s || null;
      };
      const intOrNull = (suffix) => {
        const el = document.getElementById(`${prefix}${suffix}`);
        return el ? parseOptionalInt(el.value) : null;
      };

      const selectedAmenities = [];
      const chipsWrap = document.getElementById(`${prefix}AmenityChips`);
      if (chipsWrap) {
        chipsWrap.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
          if (cb.value) selectedAmenities.push(cb.value.trim());
        });
      }
      const otherRaw = strOrNull('AmenitiesOther');
      if (otherRaw) {
        otherRaw.split(/[\r\n,]+/).map(s => s.trim()).filter(Boolean).forEach(s => selectedAmenities.push(s));
      }
      const uniqueAmenities = Array.from(new Set(selectedAmenities));

      return {
        isOffice: true,
        bedrooms: null,
        bathrooms: bathsVal,
        area_sqft: areaVal,
        carpet_area: areaVal,
        possession_status: strOrNull('PossessionStatus'),
        floor_info: strOrNull('FloorInfo'),
        transaction_type: strOrNull('TransactionType'),
        car_parking: strOrNull('CarParking'),
        furnishing_status: strOrNull('FurnishingStatus'),
        workstations: intOrNull('Workstations'),
        cabins: intOrNull('Cabins'),
        meeting_rooms: intOrNull('MeetingRooms'),
        office_amenities: uniqueAmenities.length > 0 ? uniqueAmenities : null
      };
    }

    syncVisibility();
    return {
      isOfficeSelected: () => isOfficeType(typeSelect.value),
      syncVisibility,
      reset,
      populate,
      collectPayload
    };
  }

  global.PrimeOfficeHelper = {
    isOfficeType,
    isOfficeProperty,
    parseAmenities,
    getEnteredOfficeSpecs,
    buildOfficeExpandableSection,
    togglePanel,
    attachForm
  };
})(window);
