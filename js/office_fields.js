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

  function toPositiveFloat(val) {
    if (val === null || val === undefined || val === '') return null;
    const num = Number(val);
    return Number.isFinite(num) && num > 0 ? num : null;
  }

  function toNonNegativeInt(val) {
    if (val === null || val === undefined || val === '') return null;
    const s = String(val).trim();
    if (!s) return null;
    const num = Number(s);
    return Number.isFinite(num) && num >= 0 ? Math.round(num) : null;
  }

  function formatNumber(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '';
    return Number.isInteger(num)
      ? num.toLocaleString('en-IN')
      : num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function formatAreaNumber(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num <= 0) return '';
    return Number.isInteger(num)
      ? num.toLocaleString('en-US')
      : num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  function formatFloorDisplay(prop) {
    if (!prop) return '';
    const fn = String(prop.floor_number || '').trim();
    const tf = toNonNegativeInt(prop.total_floors);
    if (fn && tf && tf > 0) {
      return `${fn} (Out of ${tf} Floors)`;
    }
    if (fn) return fn;
    if (tf && tf > 0) return `Out of ${tf} Floors`;
    return String(prop.floor_info || '').trim();
  }

  function formatCarParkingDisplay(prop) {
    if (!prop) return '';
    const cnt = toNonNegativeInt(prop.car_parking_count);
    const pt = String(prop.car_parking_type || '').trim();
    if (cnt !== null) {
      if (cnt === 0 && !pt) return '';
      return pt ? `${cnt} ${pt}` : String(cnt);
    }
    if (pt) return pt;
    return String(prop.car_parking || '').trim();
  }

  function computePricePerSqft(priceVal, superArea, carpetArea, preferredBasis) {
    let price = null;
    if (typeof priceVal === 'number') {
      price = Number.isFinite(priceVal) && priceVal > 0 ? priceVal : null;
    } else if (priceVal !== null && priceVal !== undefined && String(priceVal).trim() !== '') {
      if (global.PrimePriceParser && typeof global.PrimePriceParser.parsePrice === 'function') {
        const parsed = global.PrimePriceParser.parsePrice(String(priceVal));
        if (parsed && parsed.valid && Number.isFinite(parsed.value) && parsed.value > 0) {
          price = parsed.value;
        }
      } else {
        const n = Number(String(priceVal).replace(/[^0-9.]/g, ''));
        if (Number.isFinite(n) && n > 0) price = n;
      }
    }

    const sb = toPositiveFloat(superArea);
    const ca = toPositiveFloat(carpetArea);
    const req = String(preferredBasis || '').trim().toLowerCase();

    let basis = null;
    if (req === 'carpet' || req === 'carpet_area') {
      basis = ca ? 'carpet' : (sb ? 'super_builtup' : null);
    } else if (req === 'super_builtup' || req === 'super_built_up') {
      basis = sb ? 'super_builtup' : (ca ? 'carpet' : null);
    } else {
      basis = sb ? 'super_builtup' : (ca ? 'carpet' : null);
    }

    const area = basis === 'carpet' ? ca : (basis === 'super_builtup' ? sb : null);
    if (!area || area <= 0 || !price || price <= 0) {
      return { valid: false, basis, basisLabel: basis === 'carpet' ? 'Carpet Area' : (basis === 'super_builtup' ? 'Super Built-Up Area' : ''), area: area || null, pricePerSqft: null, formatted: '' };
    }

    const rawPps = price / area;
    const rounded = rawPps >= 100 ? Math.round(rawPps) : Math.round(rawPps * 100) / 100;
    const formattedPrice = (global.PrimePriceParser && typeof global.PrimePriceParser.formatINR === 'function')
      ? global.PrimePriceParser.formatINR(rounded)
      : ('₹' + formatNumber(rounded));
    const basisLabel = basis === 'carpet' ? 'Carpet Area' : 'Super Built-Up Area';

    return {
      valid: true,
      basis,
      basisLabel,
      area,
      pricePerSqft: rounded,
      formatted: `${formattedPrice}/sqft`
    };
  }

  function resolvePropertyPrice(prop) {
    if (!prop) return null;
    if (Number.isFinite(Number(prop.priceValue)) && Number(prop.priceValue) > 0 && prop.priceValue < 1000 && prop.price) {
      return Number(prop.price);
    }
    const direct = Number(prop.price);
    if (Number.isFinite(direct) && direct > 0) return direct;
    const pVal = Number(prop.priceValue);
    if (Number.isFinite(pVal) && pVal > 0 && pVal >= 1000) return pVal;
    return null;
  }

  function getPropertyAreaData(prop) {
    const office = isOfficeProperty(prop);
    const sb = toPositiveFloat(prop?.super_builtup_area);
    let ca = toPositiveFloat(prop?.carpet_area);
    if (!ca && office) {
      ca = toPositiveFloat(prop?.area_sqft);
    }
    const rawPrice = resolvePropertyPrice(prop);
    const defaultBasis = prop?.area_basis === 'carpet'
      ? (ca ? 'carpet' : (sb ? 'super_builtup' : null))
      : (prop?.area_basis === 'super_builtup'
        ? (sb ? 'super_builtup' : (ca ? 'carpet' : null))
        : (office ? (ca ? 'carpet' : (sb ? 'super_builtup' : null)) : (sb ? 'super_builtup' : (ca ? 'carpet' : null))));

    return {
      sb,
      ca,
      rawPrice,
      defaultBasis,
      sbCalc: sb ? computePricePerSqft(rawPrice, sb, ca, 'super_builtup') : null,
      caCalc: ca ? computePricePerSqft(rawPrice, sb, ca, 'carpet') : null
    };
  }

  function getEnteredPropertySpecs(prop) {
    if (!prop) {
      return { specs: [], amenities: [], areaData: null, isOffice: false };
    }
    const isOffice = isOfficeProperty(prop);
    const areaData = getPropertyAreaData(prop);
    const specs = [];

    if (areaData.defaultBasis) {
      const isCarpet = areaData.defaultBasis === 'carpet';
      const activeArea = isCarpet ? areaData.ca : areaData.sb;
      const calc = isCarpet ? areaData.caCalc : areaData.sbCalc;
      const bothAreas = Boolean(areaData.sb && areaData.ca);
      specs.push({
        key: 'area',
        isAreaCell: true,
        label: isCarpet ? 'Carpet Area' : 'Super Built-Up Area',
        value: `${formatAreaNumber(activeArea)} sqft`,
        ppsFormatted: calc && calc.valid ? calc.formatted : '',
        ppsBasisShort: isCarpet ? 'Carpet Area' : 'Super Built-Up Area',
        bothAreas,
        activeBasis: areaData.defaultBasis,
        sbValue: areaData.sb ? `${formatAreaNumber(areaData.sb)} sqft` : '',
        caValue: areaData.ca ? `${formatAreaNumber(areaData.ca)} sqft` : '',
        sbPps: areaData.sbCalc && areaData.sbCalc.valid ? areaData.sbCalc.formatted : '',
        caPps: areaData.caCalc && areaData.caCalc.valid ? areaData.caCalc.formatted : ''
      });
    }

    const developerVal = String(prop.developer_name || '').trim();
    const projectVal = String(prop.project_name || '').trim();
    const floorVal = formatFloorDisplay(prop);
    const statusVal = String(prop.possession_status || '').trim();
    const facingVal = String(prop.facing || '').trim();
    const liftsNum = toNonNegativeInt(prop.lifts_count);
    const furnishVal = String(prop.furnishing_status || '').trim();
    const parkingVal = formatCarParkingDisplay(prop);

    if (isOffice) {
      // Exact Private Office / Atelier 3-column order:
      // Row 1: Carpet Area   | Status           | Floor
      // Row 2: Transaction   | Furnished Status | Car Parking
      // Row 3: Bathrooms     | Workstations     | Cabins
      // Row 4: Meeting Rooms | (plus any entered building fields)
      if (statusVal) specs.push({ key: 'status', label: 'Status', value: statusVal });
      if (floorVal) specs.push({ key: 'floor', label: 'Floor', value: floorVal });
      const txVal = String(prop.transaction_type || '').trim();
      if (txVal) specs.push({ key: 'transaction', label: 'Transaction', value: txVal });
      if (furnishVal) specs.push({ key: 'furnishing', label: 'Furnished Status', value: furnishVal });
      if (parkingVal) specs.push({ key: 'car_parking', label: 'Car Parking', value: parkingVal });
      const bathNum = toNonNegativeInt(prop.bathrooms);
      if (bathNum !== null) specs.push({ key: 'bathrooms', label: 'Bathrooms', value: String(bathNum) });
      const wsNum = toNonNegativeInt(prop.workstations);
      if (wsNum !== null) specs.push({ key: 'workstations', label: 'Workstations', value: `${wsNum} Seats` });
      const cabNum = toNonNegativeInt(prop.cabins);
      if (cabNum !== null) specs.push({ key: 'cabins', label: 'Cabins', value: String(cabNum) });
      const mrNum = toNonNegativeInt(prop.meeting_rooms);
      if (mrNum !== null) specs.push({ key: 'meeting_rooms', label: 'Meeting Rooms', value: String(mrNum) });
      if (developerVal) specs.push({ key: 'developer', label: 'Developer', value: developerVal });
      if (projectVal) specs.push({ key: 'project', label: 'Project', value: projectVal });
      if (facingVal) specs.push({ key: 'facing', label: 'Facing', value: facingVal });
      if (liftsNum !== null) specs.push({ key: 'lifts', label: 'Lifts', value: String(liftsNum) });

      const amenities = parseAmenities(prop.office_amenities);
      return { specs, amenities, areaData, isOffice: true };
    }

    // Residential / Commercial structured 3-column order:
    // Row 1: Super Built-Up Area | Developer | Project
    // Row 2: Floor               | Status    | Facing
    // Row 3: Lifts               | Furnished Status | Car Parking
    if (developerVal) specs.push({ key: 'developer', label: 'Developer', value: developerVal });
    if (projectVal) specs.push({ key: 'project', label: 'Project', value: projectVal });
    if (floorVal) specs.push({ key: 'floor', label: 'Floor', value: floorVal });
    if (statusVal) specs.push({ key: 'status', label: 'Status', value: statusVal });
    if (facingVal) specs.push({ key: 'facing', label: 'Facing', value: facingVal });
    if (liftsNum !== null) specs.push({ key: 'lifts', label: 'Lifts', value: String(liftsNum) });
    if (furnishVal) specs.push({ key: 'furnishing', label: 'Furnished Status', value: furnishVal });
    if (parkingVal) specs.push({ key: 'car_parking', label: 'Car Parking', value: parkingVal });

    const propTypeUpper = String(prop.property_type || '').trim().toUpperCase();
    if (propTypeUpper === 'COMMERCIAL') {
      const bathNum = toNonNegativeInt(prop.bathrooms);
      if (bathNum !== null) specs.push({ key: 'bathrooms', label: 'Bathrooms', value: String(bathNum) });
    }

    return { specs, amenities: [], areaData, isOffice: false };
  }

  function getSpecIcon(key) {
    const map = {
      area: 'fa-ruler-combined',
      developer: 'fa-building',
      project: 'fa-city',
      floor: 'fa-layer-group',
      status: 'fa-circle-check',
      facing: 'fa-compass',
      lifts: 'fa-arrows-up-down',
      furnishing: 'fa-couch',
      car_parking: 'fa-car',
      transaction: 'fa-file-signature',
      bathrooms: 'fa-bath',
      workstations: 'fa-laptop',
      cabins: 'fa-door-closed',
      meeting_rooms: 'fa-users',
    };
    return map[key] || 'fa-circle-info';
  }

  function renderAreaCellHtml(item, extraCls, mobileHideCls) {
    const toggleBtn = item.bothAreas
      ? `<button type="button" class="prop-area-basis-btn" onclick="PrimePropertySpecs.toggleAreaBasis(this, event)" title="Switch between Super Built-Up Area and Carpet Area">&#9662;</button>`
      : '';
    const ppsHtml = item.ppsFormatted
      ? `<div class="prop-detail-pps-sub" data-role="pps-sub">${escapeHtml(item.ppsFormatted)} &middot; ${escapeHtml(item.ppsBasisShort)}</div>`
      : `<div class="prop-detail-pps-sub" data-role="pps-sub" style="display: none;"></div>`;

    return `
      <div class="office-detail-cell prop-pill-badge${extraCls}${mobileHideCls}"
           data-role="area-cell"
           data-basis="${escapeHtml(item.activeBasis)}"
           data-sb-val="${escapeHtml(item.sbValue)}"
           data-sb-pps="${escapeHtml(item.sbPps)}"
           data-ca-val="${escapeHtml(item.caValue)}"
           data-ca-pps="${escapeHtml(item.caPps)}">
        <div class="office-detail-label" data-role="area-label"><i class="fas fa-ruler-combined prop-pill-icon"></i><span>${escapeHtml(item.label)}</span></div>
        <div class="office-detail-value">
          <span data-role="area-val">${escapeHtml(item.value)}</span>
          ${toggleBtn}
        </div>
        ${ppsHtml}
      </div>
    `;
  }

  function buildDetailsSection(prop, options) {
    const { specs, amenities, isOffice } = getEnteredPropertySpecs(prop);
    if (specs.length === 0 && amenities.length === 0) {
      return '';
    }

    const initiallyExpanded = !(options && options.collapsedByDefault);
    const hasMultiRow = specs.length > 3 || amenities.length > 0;
    const compactCls = hasMultiRow ? '' : ' is-single-row';

    const cellsHtml = specs.map((item, idx) => {
      const extraCls = idx >= 3 ? ' is-extra-cell' : '';
      const mobileHideCls = (idx >= 2 && specs.length > 2) ? ' is-mobile-collapse-hide' : '';
      if (item.isAreaCell) {
        return renderAreaCellHtml(item, extraCls, mobileHideCls);
      }
      return `
        <div class="office-detail-cell prop-pill-badge${extraCls}${mobileHideCls}">
          <div class="office-detail-label"><i class="fas ${getSpecIcon(item.key)} prop-pill-icon"></i><span>${escapeHtml(item.label)}</span></div>
          <div class="office-detail-value"><span>${escapeHtml(item.value)}</span></div>
        </div>
      `;
    }).join('');

    const amenitiesHtml = amenities.length > 0 ? `
      <div class="office-amenities-row">
        <div class="office-detail-label">Available Amenities</div>
        <div class="office-amenities-tags">
          ${amenities.map(a => `<span class="office-amenity-pill">${escapeHtml(a)}</span>`).join('')}
        </div>
      </div>
    ` : '';

    return `
      <div class="office-details-panel property-details-panel${initiallyExpanded ? '' : ' is-collapsed'}${compactCls}"
           data-expanded="${initiallyExpanded ? 'true' : 'false'}"
           onclick="event.stopPropagation()">
        <div class="office-details-content">
          ${specs.length > 0 ? `<div class="office-details-grid">${cellsHtml}</div>` : ''}
          ${amenitiesHtml}
        </div>
        ${hasMultiRow ? `
        <button type="button"
                class="office-details-toggle-btn"
                aria-expanded="${initiallyExpanded ? 'true' : 'false'}"
                aria-label="${initiallyExpanded ? 'Collapse property details' : 'Expand property details'}"
                title="${initiallyExpanded ? 'Collapse details' : 'Expand details'}"
                onclick="PrimePropertySpecs.togglePanel(this, event)">
          <i class="fas fa-chevron-${initiallyExpanded ? 'up' : 'down'}"></i>
        </button>` : ''}
      </div>
    `;
  }

  function toggleAreaBasis(btn, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const cell = btn ? btn.closest('[data-role="area-cell"]') : null;
    if (!cell) return;
    const sbVal = cell.getAttribute('data-sb-val');
    const caVal = cell.getAttribute('data-ca-val');
    if (!sbVal || !caVal) return;

    const current = cell.getAttribute('data-basis') === 'carpet' ? 'carpet' : 'super_builtup';
    const next = current === 'super_builtup' ? 'carpet' : 'super_builtup';
    cell.setAttribute('data-basis', next);

    const labelEl = cell.querySelector('[data-role="area-label"]');
    const valEl = cell.querySelector('[data-role="area-val"]');
    const ppsEl = cell.querySelector('[data-role="pps-sub"]');
    const nextLabel = next === 'carpet' ? 'Carpet Area' : 'Super Built-Up Area';
    const nextVal = next === 'carpet' ? caVal : sbVal;
    const nextPps = next === 'carpet' ? cell.getAttribute('data-ca-pps') : cell.getAttribute('data-sb-pps');

    if (labelEl) labelEl.textContent = nextLabel;
    if (valEl) valEl.textContent = nextVal;
    if (ppsEl) {
      if (nextPps) {
        ppsEl.innerHTML = `${escapeHtml(nextPps)} &middot; ${escapeHtml(nextLabel)}`;
        ppsEl.style.display = '';
      } else {
        ppsEl.style.display = 'none';
      }
    }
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
    btn.setAttribute('aria-label', nextExpanded ? 'Collapse property details' : 'Expand property details');
    btn.setAttribute('title', nextExpanded ? 'Collapse details' : 'Expand details');
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = `fas fa-chevron-${nextExpanded ? 'up' : 'down'}`;
    }
  }

  function buildSpecsFieldsetMarkup(prefix) {
    return `
      <div id="${prefix}PropertySpecsSection" class="prop-specs-fieldset">
        <div class="office-specs-header">
          <div class="office-specs-header-title">
            <i class="fas fa-layer-group"></i>
            <span>Property &amp; Building Details</span>
          </div>
          <span class="office-specs-header-sub">Optional — blank fields stay hidden</span>
        </div>

        <div class="office-specs-form-grid">
          <div>
            <label class="office-field-label" for="${prefix}CarpetArea">Carpet Area (sqft)</label>
            <input type="number" id="${prefix}CarpetArea" class="office-field-control" min="0" step="0.01" placeholder="e.g. 1500">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}AreaBasis">Price/sqft Basis</label>
            <select id="${prefix}AreaBasis" class="office-field-control">
              <option value="super_builtup">Super Built-Up Area</option>
              <option value="carpet">Carpet Area</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}DeveloperName">Developer / Builder</label>
            <input type="text" id="${prefix}DeveloperName" class="office-field-control" placeholder="e.g. Assetz Property Group">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}ProjectName">Project Name</label>
            <input type="text" id="${prefix}ProjectName" class="office-field-control" placeholder="e.g. Assetz Marq 3.0">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}FloorNumber">Floor Number</label>
            <input type="text" id="${prefix}FloorNumber" class="office-field-control" placeholder="e.g. 20 or Ground">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}TotalFloors">Total Floors</label>
            <input type="number" id="${prefix}TotalFloors" class="office-field-control" min="1" placeholder="e.g. 29">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}PossessionStatus">Possession Status</label>
            <select id="${prefix}PossessionStatus" class="office-field-control">
              <option value="">-- Select Status --</option>
              <option value="Immediately">Immediately</option>
              <option value="Ready to Move">Ready to Move</option>
              <option value="Under Construction">Under Construction</option>
              <option value="Immediate Availability">Immediate Availability</option>
              <option value="Warm Shell">Warm Shell</option>
              <option value="Bare Shell">Bare Shell</option>
              <option value="Plug &amp; Play">Plug &amp; Play</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}Facing">Facing Direction</label>
            <select id="${prefix}Facing" class="office-field-control">
              <option value="">-- Select Facing --</option>
              <option value="East">East</option>
              <option value="West">West</option>
              <option value="North">North</option>
              <option value="South">South</option>
              <option value="North-East">North-East</option>
              <option value="North-West">North-West</option>
              <option value="South-East">South-East</option>
              <option value="South-West">South-West</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}LiftsCount">Number of Lifts</label>
            <input type="number" id="${prefix}LiftsCount" class="office-field-control" min="0" placeholder="e.g. 3">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}FurnishingStatus">Furnished Status</label>
            <select id="${prefix}FurnishingStatus" class="office-field-control">
              <option value="">-- Select Furnishing --</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Fully Furnished">Fully Furnished</option>
              <option value="Furnished">Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
              <option value="Warm Shell">Warm Shell</option>
              <option value="Bare Shell">Bare Shell</option>
            </select>
          </div>
          <div>
            <label class="office-field-label" for="${prefix}CarParkingCount">Car Parking Count</label>
            <input type="number" id="${prefix}CarParkingCount" class="office-field-control" min="0" placeholder="e.g. 2">
          </div>
          <div>
            <label class="office-field-label" for="${prefix}CarParkingType">Car Parking Type</label>
            <select id="${prefix}CarParkingType" class="office-field-control">
              <option value="">-- Select Type --</option>
              <option value="Covered">Covered</option>
              <option value="Open">Open</option>
              <option value="Covered &amp; Open">Covered &amp; Open</option>
              <option value="Stilt">Stilt</option>
              <option value="Basement">Basement</option>
              <option value="Valet">Valet</option>
            </select>
          </div>
        </div>

        <div id="${prefix}PpsReadout" class="prop-pps-readout is-empty" aria-live="polite">
          <i class="fas fa-calculator"></i>
          <span>Enter Price and Super Built-Up Area or Carpet Area to auto-calculate price per sqft.</span>
        </div>

        <div id="${prefix}OfficeSpecsSection" class="prop-office-subblock" style="display: none;">
          <div class="office-specs-header" style="border-bottom: none; padding-bottom: 0; margin-bottom: 0.65rem;">
            <div class="office-specs-header-title">
              <i class="fas fa-briefcase"></i>
              <span>Private Office / Atelier Specifications</span>
            </div>
          </div>
          <div class="office-specs-form-grid">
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
      </div>
    `;
  }

  function attachForm(cfg) {
    const typeSelect = document.getElementById(cfg.typeSelectId);
    const bedroomsInput = cfg.bedroomsInputId ? document.getElementById(cfg.bedroomsInputId) : null;
    const bathroomsInput = cfg.bathroomsInputId ? document.getElementById(cfg.bathroomsInputId) : null;
    const areaInput = cfg.areaInputId ? document.getElementById(cfg.areaInputId) : null;
    const priceInput = cfg.priceInputId ? document.getElementById(cfg.priceInputId) : null;
    const anchorEl = document.getElementById(cfg.mountBeforeId || cfg.sectionAnchorId);
    if (!typeSelect) return null;

    const prefix = cfg.prefix;
    let section = document.getElementById(`${prefix}PropertySpecsSection`);
    if (!section) {
      const wrap = document.createElement('div');
      wrap.innerHTML = buildSpecsFieldsetMarkup(prefix).trim();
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

    const officeSub = document.getElementById(`${prefix}OfficeSpecsSection`);
    const carpetInput = document.getElementById(`${prefix}CarpetArea`);
    const basisSelect = document.getElementById(`${prefix}AreaBasis`);
    const ppsReadout = document.getElementById(`${prefix}PpsReadout`);

    const bedroomsWrap = bedroomsInput ? (bedroomsInput.closest('.form-group') || bedroomsInput.parentElement) : null;
    const areaLabel = areaInput
      ? (document.querySelector(`label[for="${areaInput.id}"]`) || (areaInput.parentElement ? areaInput.parentElement.querySelector('label') : null))
      : null;

    if (areaLabel) {
      areaLabel.textContent = 'Super Built-Up Area (sqft)';
    }
    if (areaInput) {
      areaInput.setAttribute('placeholder', 'e.g. 1937');
    }

    let basisUserEdited = false;

    function updatePpsReadout() {
      if (!ppsReadout) return;
      const sbVal = areaInput ? areaInput.value : '';
      const caVal = carpetInput ? carpetInput.value : '';

      if (!basisUserEdited && basisSelect) {
        if (toPositiveFloat(sbVal) && !toPositiveFloat(caVal)) {
          basisSelect.value = 'super_builtup';
        } else if (!toPositiveFloat(sbVal) && toPositiveFloat(caVal)) {
          basisSelect.value = 'carpet';
        } else if (isOfficeType(typeSelect.value) && toPositiveFloat(caVal)) {
          basisSelect.value = 'carpet';
        }
      }

      const basisChoice = basisSelect ? basisSelect.value : 'super_builtup';
      const calc = computePricePerSqft(priceInput ? priceInput.value : null, sbVal, caVal, basisChoice);

      if (calc.valid) {
        ppsReadout.classList.remove('is-empty');
        ppsReadout.innerHTML = `<i class="fas fa-calculator" style="color: #D4AF37;"></i> <strong>Price per sqft: ${escapeHtml(calc.formatted)}</strong> <span>(calculated using <strong>${escapeHtml(calc.basisLabel)}</strong>: ${escapeHtml(formatAreaNumber(calc.area))} sqft)</span>`;
      } else {
        const sbNum = areaInput && areaInput.value !== '' ? Number(areaInput.value) : null;
        const caNum = carpetInput && carpetInput.value !== '' ? Number(carpetInput.value) : null;
        const invalidZero = (sbNum !== null && (!Number.isFinite(sbNum) || sbNum <= 0)) || (caNum !== null && (!Number.isFinite(caNum) || caNum <= 0));
        ppsReadout.classList.add('is-empty');
        ppsReadout.innerHTML = invalidZero
          ? `<i class="fas fa-circle-info"></i> <span>Area must be greater than 0 sqft to calculate price per sqft.</span>`
          : `<i class="fas fa-calculator"></i> <span>Enter a valid Price and Super Built-Up or Carpet Area to calculate price per sqft.</span>`;
      }
    }

    [areaInput, carpetInput, priceInput].forEach(el => {
      if (!el) return;
      el.addEventListener('input', updatePpsReadout);
      el.addEventListener('change', updatePpsReadout);
    });
    if (basisSelect) {
      basisSelect.addEventListener('change', () => {
        basisUserEdited = true;
        updatePpsReadout();
      });
    }

    [bedroomsInput, bathroomsInput, areaInput].forEach(inp => {
      if (!inp) return;
      inp.addEventListener('input', () => {
        inp.dataset.userEdited = '1';
      });
    });

    function syncVisibility() {
      const typeUpper = String(typeSelect.value || '').trim().toUpperCase();
      const office = isOfficeType(typeUpper);
      const commercial = typeUpper === 'COMMERCIAL';
      if (officeSub) {
        officeSub.style.display = office ? 'block' : 'none';
      }
      if (bedroomsWrap) {
        bedroomsWrap.style.display = (office || commercial) ? 'none' : '';
      }
      if (cfg.clearPrefilledDefaults) {
        if (office && areaInput && areaInput.dataset.userEdited !== '1') {
          areaInput.value = '';
        }
        if (office && bathroomsInput && bathroomsInput.dataset.userEdited !== '1') {
          bathroomsInput.value = '';
        }
      }
      updatePpsReadout();
    }

    typeSelect.addEventListener('change', syncVisibility);

    function reset(opts) {
      const keepBasic = Boolean(opts && opts.keepBasicDefaults);
      basisUserEdited = false;
      [bedroomsInput, bathroomsInput, areaInput].forEach(inp => {
        if (inp) delete inp.dataset.userEdited;
      });
      if (!keepBasic && areaInput && areaInput.defaultValue === '') {
        areaInput.value = '';
      }
      [
        'CarpetArea', 'DeveloperName', 'ProjectName', 'FloorNumber', 'TotalFloors',
        'PossessionStatus', 'Facing', 'LiftsCount', 'FurnishingStatus',
        'CarParkingCount', 'CarParkingType',
        'TransactionType', 'Workstations', 'Cabins', 'MeetingRooms', 'AmenitiesOther'
      ].forEach(suffix => {
        const el = document.getElementById(`${prefix}${suffix}`);
        if (el) el.value = '';
      });
      if (basisSelect) {
        basisSelect.value = 'super_builtup';
      }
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
      [bedroomsInput, bathroomsInput, areaInput].forEach(inp => {
        if (inp && inp.value !== '') inp.dataset.userEdited = '1';
      });

      const resolvedSb = (prop.super_builtup_area !== null && prop.super_builtup_area !== undefined && prop.super_builtup_area !== '')
        ? prop.super_builtup_area
        : (!isOfficeProperty(prop) && (prop.carpet_area === null || prop.carpet_area === undefined) ? prop.area_sqft : null);
      if (areaInput) {
        areaInput.value = (resolvedSb !== null && resolvedSb !== undefined) ? String(resolvedSb) : '';
        if (areaInput.value !== '') areaInput.dataset.userEdited = '1';
      }

      const resolvedCarpet = (prop.carpet_area !== null && prop.carpet_area !== undefined && prop.carpet_area !== '')
        ? prop.carpet_area
        : (isOfficeProperty(prop) ? prop.area_sqft : null);

      const setVal = (suffix, val) => {
        const el = document.getElementById(`${prefix}${suffix}`);
        if (el) el.value = (val !== null && val !== undefined) ? String(val) : '';
      };

      setVal('CarpetArea', resolvedCarpet);
      if (basisSelect && prop.area_basis) {
        basisSelect.value = prop.area_basis === 'carpet' ? 'carpet' : 'super_builtup';
        basisUserEdited = true;
      }
      setVal('DeveloperName', prop.developer_name || '');
      setVal('ProjectName', prop.project_name || '');

      let floorNum = prop.floor_number || '';
      let totalFlr = prop.total_floors;
      if (!floorNum && prop.floor_info) {
        const m = String(prop.floor_info).match(/^(.+?)\s*\(\s*out of\s+(\d+)\s*floors?\s*\)$/i);
        if (m) {
          floorNum = m[1].trim();
          totalFlr = parseInt(m[2], 10);
        } else {
          floorNum = prop.floor_info;
        }
      }
      setVal('FloorNumber', floorNum);
      setVal('TotalFloors', totalFlr);

      setVal('PossessionStatus', prop.possession_status || '');
      setVal('Facing', prop.facing || '');
      setVal('LiftsCount', prop.lifts_count);
      setVal('FurnishingStatus', prop.furnishing_status || '');

      let cpCount = prop.car_parking_count;
      let cpType = prop.car_parking_type || '';
      if ((cpCount === null || cpCount === undefined) && !cpType && prop.car_parking) {
        const cpStr = String(prop.car_parking).trim();
        const pm = cpStr.match(/^(\d+)\s*(.*)$/);
        if (pm) {
          cpCount = parseInt(pm[1], 10);
          cpType = pm[2].trim();
        } else {
          cpType = cpStr;
        }
      }
      setVal('CarParkingCount', cpCount);
      setVal('CarParkingType', cpType);

      setVal('TransactionType', prop.transaction_type || '');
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
      const typeUpper = String(typeSelect.value || '').trim().toUpperCase();
      const office = isOfficeType(typeUpper);
      const commercial = typeUpper === 'COMMERCIAL';

      const parseIntOrNull = (el) => {
        const s = el ? String(el.value == null ? '' : el.value).trim() : '';
        if (!s) return null;
        const n = parseInt(s, 10);
        return Number.isFinite(n) && n >= 0 ? n : null;
      };
      const parseFloatOrNull = (el) => {
        const s = el ? String(el.value == null ? '' : el.value).trim() : '';
        if (!s) return null;
        const n = parseFloat(s);
        return Number.isFinite(n) && n > 0 ? n : null;
      };
      const strOrNull = (suffix) => {
        const el = document.getElementById(`${prefix}${suffix}`);
        const s = el ? String(el.value || '').trim() : '';
        return s || null;
      };
      const intFieldOrNull = (suffix) => parseIntOrNull(document.getElementById(`${prefix}${suffix}`));

      const sbArea = parseFloatOrNull(areaInput);
      const caArea = parseFloatOrNull(carpetInput);
      const bathsVal = parseIntOrNull(bathroomsInput);
      const bedsVal = (office || commercial || !bedroomsInput) ? null : parseIntOrNull(bedroomsInput);

      const basisChoice = basisSelect ? basisSelect.value : 'super_builtup';
      const ppsResult = computePricePerSqft(priceInput ? priceInput.value : null, sbArea, caArea, basisChoice);

      const floorNum = strOrNull('FloorNumber');
      const totalFloors = intFieldOrNull('TotalFloors');
      const floorInfo = formatFloorDisplay({ floor_number: floorNum, total_floors: totalFloors }) || null;

      const cpCount = intFieldOrNull('CarParkingCount');
      const cpType = strOrNull('CarParkingType');
      const cpFormatted = formatCarParkingDisplay({ car_parking_count: cpCount, car_parking_type: cpType }) || null;

      let txType = null;
      let workstations = null;
      let cabins = null;
      let meetingRooms = null;
      let officeAmenities = null;

      if (office) {
        txType = strOrNull('TransactionType');
        workstations = intFieldOrNull('Workstations');
        cabins = intFieldOrNull('Cabins');
        meetingRooms = intFieldOrNull('MeetingRooms');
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
        const uniq = Array.from(new Set(selectedAmenities));
        officeAmenities = uniq.length > 0 ? uniq : null;
      }

      return {
        isOffice: office,
        bedrooms: bedsVal,
        bathrooms: bathsVal,
        area_sqft: sbArea || caArea || null,
        super_builtup_area: sbArea,
        carpet_area: caArea,
        area_basis: ppsResult.basis || null,
        price_per_sqft: ppsResult.valid ? ppsResult.pricePerSqft : null,
        developer_name: strOrNull('DeveloperName'),
        project_name: strOrNull('ProjectName'),
        floor_number: floorNum,
        total_floors: totalFloors,
        floor_info: floorInfo,
        possession_status: strOrNull('PossessionStatus'),
        facing: strOrNull('Facing'),
        lifts_count: intFieldOrNull('LiftsCount'),
        furnishing_status: strOrNull('FurnishingStatus'),
        car_parking_count: cpCount,
        car_parking_type: cpType,
        car_parking: cpFormatted,
        transaction_type: txType,
        workstations: workstations,
        cabins: cabins,
        meeting_rooms: meetingRooms,
        office_amenities: officeAmenities
      };
    }

    syncVisibility();
    return {
      isOfficeSelected: () => isOfficeType(typeSelect.value),
      syncVisibility,
      updatePpsReadout,
      reset,
      populate,
      collectPayload
    };
  }

  const api = {
    isOfficeType,
    isOfficeProperty,
    parseAmenities,
    formatFloorDisplay,
    formatCarParkingDisplay,
    computePricePerSqft,
    getEnteredPropertySpecs,
    getEnteredOfficeSpecs: getEnteredPropertySpecs,
    buildDetailsSection,
    buildOfficeExpandableSection: buildDetailsSection,
    togglePanel,
    toggleAreaBasis,
    attachForm
  };

  global.PrimePropertySpecs = api;
  global.PrimeOfficeHelper = api;
})(window);
