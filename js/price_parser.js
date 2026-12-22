/**
 * Shared Price Parser, Formatter & Live Preview Helper for Prime Property
 * Supports numeric values as well as Indian shorthand words:
 *   Lakh, Lakhs, Lac, Lacs (10^5)
 *   Cr, Crore, Crores (10^7)
 * Case-insensitive, decimal-safe, and preserves dark/gold luxury styling.
 */
(function (global) {
  'use strict';

  const UNIT_EXPONENTS = {
    lakh: 5,
    lakhs: 5,
    lac: 5,
    lacs: 5,
    cr: 7,
    crore: 7,
    crores: 7
  };

  const IN_PROGRESS_UNIT_PREFIXES = new Set(['l', 'la', 'lak', 'c', 'cro', 'cror']);
  const MAX_ALLOWED_PRICE = 1e15;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Shift a decimal string left/right by `power` places without IEEE-754 precision loss.
   */
  function scaleDecimalString(numStr, power) {
    if (power === 0) {
      return Number(numStr);
    }
    const parts = numStr.split('.');
    const intPart = parts[0] || '0';
    const fracPart = parts[1] || '';
    const paddedFrac = fracPart.padEnd(power, '0');
    const shiftedInt = intPart + paddedFrac.slice(0, power);
    const remainingFrac = paddedFrac.slice(power);
    const combined = remainingFrac ? `${shiftedInt}.${remainingFrac}` : shiftedInt;
    return Number(combined);
  }

  /**
   * Deterministically format a number in Indian numbering system (e.g. ₹50,00,000).
   */
  function formatINR(amount) {
    if (typeof amount !== 'number' || !Number.isFinite(amount)) return '';
    const rounded = Math.round(amount * 100) / 100;
    const str = String(rounded);
    const dotIdx = str.indexOf('.');
    const intRaw = dotIdx >= 0 ? str.slice(0, dotIdx) : str;
    const decRaw = dotIdx >= 0 ? str.slice(dotIdx + 1) : '';
    const lastThree = intRaw.slice(-3);
    const rest = intRaw.slice(0, -3);
    const grouped = rest
      ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
      : lastThree;
    return '₹' + (decRaw ? `${grouped}.${decRaw}` : grouped);
  }

  /**
   * Parse and validate a property price string or number.
   * @param {string|number} rawInput
   * @returns {{valid: boolean, value: number|null, formatted: string, unit: string|null, inProgress: boolean, error: string}}
   */
  function parsePrice(rawInput) {
    const emptyResult = {
      valid: false,
      value: null,
      formatted: '',
      unit: null,
      inProgress: false,
      error: 'Price is required. Enter an amount like 50 Lakh, 1.5 Cr, or 4850000.'
    };

    if (rawInput === null || rawInput === undefined) {
      return emptyResult;
    }

    if (typeof rawInput === 'number') {
      if (!Number.isFinite(rawInput) || rawInput <= 0) {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: false,
          error: 'Price must be greater than ₹0.'
        };
      }
      if (rawInput > MAX_ALLOWED_PRICE) {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: false,
          error: 'Entered price is too large. Please verify the amount.'
        };
      }
      const rounded = Math.round(rawInput * 100) / 100;
      return {
        valid: true,
        value: rounded,
        formatted: formatINR(rounded),
        unit: null,
        inProgress: false,
        error: ''
      };
    }

    let text = String(rawInput).trim();
    if (text.startsWith('₹')) {
      text = text.slice(1).trim();
    }

    if (!text) {
      return emptyResult;
    }

    if (text.includes('-')) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: false,
        error: 'Price cannot be negative. Enter a positive amount like 50 Lakh or 1.5 Cr.'
      };
    }

    if (/[^0-9a-zA-Z.\s,]/.test(text)) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: false,
        error: 'Invalid characters in price. Use numbers, decimal points, spaces, and units (Lakh, Lac, Cr, Crore).'
      };
    }

    const match = text.match(/^([0-9.,]+)(?:\s*([a-zA-Z]+))?$/);
    if (!match) {
      if (/^[a-zA-Z]/.test(text)) {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: false,
          error: 'Please enter a number before the unit (e.g. 50 Lakh or 1.5 Cr).'
        };
      }
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: false,
        error: 'Invalid price format. Enter a single amount like 50 Lakh, 1.5 Cr, or 4850000.'
      };
    }

    const numRaw = match[1];
    const unitRaw = match[2] || '';

    if (numRaw.includes(',')) {
      const indianGrouping = /^\d{1,2}(?:,\d{2})*,\d{3}(?:\.\d+)?$/;
      const intlGrouping = /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/;
      if (!indianGrouping.test(numRaw) && !intlGrouping.test(numRaw)) {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: false,
          error: 'Invalid number format. Use a decimal point for fractions (e.g. 1.5 Cr) or plain digits.'
        };
      }
    }

    const cleanNum = numRaw.replace(/,/g, '');
    const dotCount = (cleanNum.match(/\./g) || []).length;
    if (dotCount > 1) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: false,
        error: 'Invalid price format. Use only one decimal point (e.g. 1.5 Cr).'
      };
    }

    if (cleanNum === '.' || cleanNum.endsWith('.')) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: !unitRaw && /^\d*\.$/.test(cleanNum),
        error: 'Please enter digits after the decimal point (e.g. 1.5 Cr).'
      };
    }

    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(cleanNum)) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: null,
        inProgress: false,
        error: 'Invalid numeric value in price. Enter an amount like 50 Lakh, 1.5 Cr, or 4850000.'
      };
    }

    let power = 0;
    let normalizedUnit = null;
    if (unitRaw) {
      const uLower = unitRaw.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(UNIT_EXPONENTS, uLower)) {
        power = UNIT_EXPONENTS[uLower];
        normalizedUnit = uLower;
      } else if (IN_PROGRESS_UNIT_PREFIXES.has(uLower)) {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: true,
          error: `Incomplete unit "${unitRaw}". Use Lakh, Lakhs, Lac, Lacs, Cr, Crore, or Crores.`
        };
      } else {
        return {
          valid: false,
          value: null,
          formatted: '',
          unit: null,
          inProgress: false,
          error: `Unsupported unit "${unitRaw}". Use Lakh, Lakhs, Lac, Lacs, Cr, Crore, Crores, or a plain number.`
        };
      }
    }

    const scaled = scaleDecimalString(cleanNum, power);
    if (!Number.isFinite(scaled) || scaled <= 0) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: normalizedUnit,
        inProgress: false,
        error: 'Price must be greater than ₹0.'
      };
    }

    if (scaled > MAX_ALLOWED_PRICE) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: normalizedUnit,
        inProgress: false,
        error: 'Entered price is too large. Please verify the amount.'
      };
    }

    const finalValue = Math.round(scaled * 100) / 100;
    if (finalValue <= 0) {
      return {
        valid: false,
        value: null,
        formatted: '',
        unit: normalizedUnit,
        inProgress: false,
        error: 'Price must be greater than ₹0.'
      };
    }

    return {
      valid: true,
      value: finalValue,
      formatted: formatINR(finalValue),
      unit: normalizedUnit,
      inProgress: false,
      error: ''
    };
  }

  function ensureStylesInjected() {
    if (document.getElementById('prime-price-feedback-styles')) return;
    const style = document.createElement('style');
    style.id = 'prime-price-feedback-styles';
    style.textContent = `
      .price-input-feedback {
        margin-top: 0.48rem;
        min-height: 1.25rem;
        font-size: 0.82rem;
        line-height: 1.35;
        display: none;
        align-items: center;
        gap: 0.45rem;
        padding: 0.45rem 0.75rem;
        border-radius: 8px;
      }
      .price-input-feedback.is-visible {
        display: flex;
      }
      .price-input-feedback.is-valid {
        color: #CBD5E1;
        background: rgba(212, 175, 55, 0.1);
        border: 1px solid rgba(212, 175, 55, 0.35);
      }
      .price-input-feedback.is-valid i {
        color: #4ADE80;
        flex-shrink: 0;
      }
      .price-input-feedback.is-valid strong {
        color: #FFDF73;
        font-weight: 700;
        letter-spacing: 0.2px;
      }
      .price-input-feedback.is-hint {
        color: #CBD5E1;
        background: rgba(15, 23, 42, 0.75);
        border: 1px solid rgba(212, 175, 55, 0.22);
      }
      .price-input-feedback.is-hint i {
        color: #D4AF37;
        flex-shrink: 0;
      }
      .price-input-feedback.is-error {
        color: #FCA5A5;
        background: rgba(239, 68, 68, 0.12);
        border: 1px solid rgba(248, 113, 113, 0.48);
      }
      .price-input-feedback.is-error i {
        color: #F87171;
        flex-shrink: 0;
      }
      input.price-input-invalid,
      input.price-input-invalid:focus,
      #addPropertyModal input.price-input-invalid,
      #addPropertyModal input.price-input-invalid:focus,
      #editPropertyModal input.price-input-invalid,
      #editPropertyModal input.price-input-invalid:focus,
      #adminAddPropertyModal input.price-input-invalid,
      #adminAddPropertyModal input.price-input-invalid:focus {
        border-color: rgba(248, 113, 113, 0.85) !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25), 0 4px 15px rgba(0, 0, 0, 0.5) !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Bind live preview and validation to a price input + feedback container.
   * @param {{ inputId: string, feedbackId: string, formId?: string }} config
   */
  function attach(config) {
    ensureStylesInjected();
    const input = document.getElementById(config.inputId);
    const feedback = document.getElementById(config.feedbackId);
    const form = config.formId ? document.getElementById(config.formId) : (input ? input.closest('form') : null);

    if (!input) {
      return null;
    }

    function setFeedbackState(mode, html) {
      if (!feedback) return;
      feedback.classList.remove('is-visible', 'is-valid', 'is-hint', 'is-error');
      if (!mode) {
        feedback.innerHTML = '';
        return;
      }
      feedback.innerHTML = html;
      feedback.classList.add('is-visible', `is-${mode}`);
    }

    function renderState(strict) {
      const raw = input.value;
      const trimmed = raw.trim();

      if (!trimmed && !strict) {
        input.classList.remove('price-input-invalid');
        input.removeAttribute('aria-invalid');
        input.setCustomValidity('');
        setFeedbackState(null, '');
        return { valid: false, value: null };
      }

      const result = parsePrice(raw);
      if (result.valid) {
        input.classList.remove('price-input-invalid');
        input.removeAttribute('aria-invalid');
        input.setCustomValidity('');
        setFeedbackState(
          'valid',
          `<i class="fas fa-check-circle"></i><span>Actual price: <strong>${escapeHtml(result.formatted)}</strong></span>`
        );
        return result;
      }

      if (!strict && result.inProgress) {
        input.classList.remove('price-input-invalid');
        input.removeAttribute('aria-invalid');
        input.setCustomValidity(result.error);
        const hintMsg = trimmed.endsWith('.')
          ? 'Enter digits after the decimal point (e.g. 1.5 Cr)...'
          : 'Keep typing unit (Lakh, Lakhs, Lac, Lacs, Cr, Crore, Crores)...';
        setFeedbackState(
          'hint',
          `<i class="fas fa-coins"></i><span>${hintMsg}</span>`
        );
        return result;
      }

      input.classList.add('price-input-invalid');
      input.setAttribute('aria-invalid', 'true');
      input.setCustomValidity(result.error);
      setFeedbackState(
        'error',
        `<i class="fas fa-exclamation-circle"></i><span>${escapeHtml(result.error)}</span>`
      );
      return result;
    }

    function resetFeedback() {
      input.classList.remove('price-input-invalid');
      input.removeAttribute('aria-invalid');
      input.setCustomValidity('');
      setFeedbackState(null, '');
    }

    function validateStrict() {
      const res = renderState(true);
      if (!res.valid) {
        input.focus();
        return null;
      }
      return res.value;
    }

    if (!input.dataset.priceParserBound) {
      input.dataset.priceParserBound = 'true';
      input.addEventListener('input', function () {
        renderState(false);
      });
      input.addEventListener('blur', function () {
        if (input.value.trim()) {
          renderState(true);
        }
      });
      input.addEventListener('invalid', function (e) {
        e.preventDefault();
        renderState(true);
        input.focus();
      });
      if (form) {
        form.addEventListener('reset', function () {
          setTimeout(resetFeedback, 0);
        });
      }
    }

    return {
      input,
      feedback,
      refreshPreview: function () {
        return renderState(false);
      },
      resetFeedback,
      validateAndGetValue: validateStrict
    };
  }

  global.PrimePriceParser = {
    parsePrice,
    formatINR,
    attach
  };
})(window);
