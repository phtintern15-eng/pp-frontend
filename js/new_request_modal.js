(function () {
    'use strict';

    const MODAL_ID = 'newRequestModal';

    function getAuthToken() {
        if (window.authManager && typeof window.authManager.getToken === 'function') {
            return window.authManager.getToken();
        }
        return localStorage.getItem('access_token') || localStorage.getItem('token') || '';
    }

    function injectStyles() {
        if (document.getElementById('newRequestModalStyles')) return;
        const style = document.createElement('style');
        style.id = 'newRequestModalStyles';
        style.textContent = `
            #${MODAL_ID} {
                position: fixed;
                inset: 0;
                z-index: 9999;
                display: none;
                align-items: center;
                justify-content: center;
                background: rgba(4, 10, 8, 0.78);
                backdrop-filter: blur(8px);
                padding: 1rem;
            }
            #${MODAL_ID}.active {
                display: flex !important;
            }
            #${MODAL_ID} .nr-dialog {
                width: 100%;
                max-width: 560px;
                background: linear-gradient(160deg, #0F211B 0%, #091511 100%) !important;
                border: 1px solid rgba(212, 175, 55, 0.45) !important;
                border-radius: 18px;
                box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
                overflow: hidden;
                color: #F8FAFC !important;
                font-family: 'Plus Jakarta Sans', sans-serif;
            }
            #${MODAL_ID} .nr-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 1.25rem 1.5rem;
                border-bottom: 1px solid rgba(212, 175, 55, 0.22);
                background: rgba(212, 175, 55, 0.08) !important;
            }
            #${MODAL_ID} .nr-title,
            #${MODAL_ID} h3.nr-title {
                margin: 0;
                font-size: 1.25rem;
                font-weight: 700;
                color: #FFDF73 !important;
                display: flex;
                align-items: center;
                gap: 0.6rem;
            }
            #${MODAL_ID} .nr-title i {
                color: #FFDF73 !important;
            }
            #${MODAL_ID} .nr-close {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: 1px solid rgba(212, 175, 55, 0.35);
                background: rgba(255, 255, 255, 0.06);
                color: #F8FAFC;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
            }
            #${MODAL_ID} .nr-close:hover {
                background: rgba(212, 175, 55, 0.22);
                color: #FFDF73;
            }
            #${MODAL_ID} .nr-body {
                padding: 1.5rem;
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            #${MODAL_ID} .nr-row {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 1rem;
            }
            @media (max-width: 560px) {
                #${MODAL_ID} .nr-row {
                    grid-template-columns: 1fr;
                }
            }
            #${MODAL_ID} .nr-field {
                display: flex;
                flex-direction: column;
                gap: 0.4rem;
            }
            #${MODAL_ID} .nr-label,
            #${MODAL_ID} label.nr-label {
                font-size: 0.8rem;
                font-weight: 600;
                letter-spacing: 0.04em;
                color: #E2E8F0 !important;
                text-transform: uppercase;
            }
            #${MODAL_ID} .nr-input,
            #${MODAL_ID} .nr-select,
            #${MODAL_ID} .nr-textarea {
                width: 100%;
                box-sizing: border-box;
                background: #0B1914 !important;
                background-color: #0B1914 !important;
                border: 1px solid rgba(212, 175, 55, 0.38) !important;
                border-radius: 10px;
                padding: 0.7rem 0.85rem;
                color: #F8FAFC !important;
                font-size: 0.92rem;
                font-family: inherit;
                outline: none;
                color-scheme: dark;
                transition: border-color 0.2s ease, box-shadow 0.2s ease;
            }
            #${MODAL_ID} .nr-select option {
                background: #0B1914 !important;
                color: #F8FAFC !important;
            }
            #${MODAL_ID} .nr-input::placeholder,
            #${MODAL_ID} .nr-textarea::placeholder {
                color: #94A3B8 !important;
            }
            #${MODAL_ID} .nr-input:focus,
            #${MODAL_ID} .nr-select:focus,
            #${MODAL_ID} .nr-textarea:focus {
                border-color: #D4AF37;
                box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.16);
            }
            #${MODAL_ID} .nr-textarea {
                min-height: 96px;
                resize: vertical;
            }
            #${MODAL_ID} .nr-error {
                display: none;
                padding: 0.7rem 0.9rem;
                border-radius: 10px;
                background: rgba(231, 76, 60, 0.16);
                border: 1px solid rgba(231, 76, 60, 0.45);
                color: #FECACA;
                font-size: 0.88rem;
            }
            #${MODAL_ID} .nr-footer {
                display: flex;
                justify-content: flex-end;
                gap: 0.75rem;
                padding: 1rem 1.5rem 1.35rem;
                border-top: 1px solid rgba(212, 175, 55, 0.16);
            }
            #${MODAL_ID} .nr-btn-cancel {
                padding: 0.65rem 1.2rem;
                border-radius: 10px;
                border: 1px solid rgba(203, 213, 225, 0.35) !important;
                background: rgba(255, 255, 255, 0.06) !important;
                color: #F8FAFC !important;
                font-weight: 600;
                cursor: pointer;
            }
            #${MODAL_ID} .nr-btn-submit {
                padding: 0.65rem 1.35rem;
                border-radius: 10px;
                border: none !important;
                background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%) !important;
                color: #08120E !important;
                font-weight: 700;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
            }
            #${MODAL_ID} .nr-btn-submit:disabled {
                opacity: 0.65;
                cursor: not-allowed;
            }
            .nr-toast {
                position: fixed;
                bottom: 24px;
                right: 24px;
                z-index: 10000;
                background: #0F241D;
                color: #F8FAFC;
                border: 1px solid #D4AF37;
                border-radius: 12px;
                padding: 0.85rem 1.2rem;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
                font-family: 'Plus Jakarta Sans', sans-serif;
                font-size: 0.92rem;
                display: flex;
                align-items: center;
                gap: 0.6rem;
            }
        `;
        document.head.appendChild(style);
    }

    function ensureModal() {
        injectStyles();
        let modal = document.getElementById(MODAL_ID);
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = MODAL_ID;
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
            <div class="nr-dialog">
                <div class="nr-header">
                    <h3 class="nr-title" style="color: #FFDF73 !important;"><i class="fas fa-plus-circle" style="color: #FFDF73 !important;"></i> <span style="color: #FFDF73 !important;">New Service Request</span></h3>
                    <button type="button" class="nr-close" id="nrCloseBtn" aria-label="Close modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <form id="newRequestForm">
                    <div class="nr-body">
                        <div class="nr-error" id="nrErrorBox"></div>
                        <div class="nr-row">
                            <div class="nr-field">
                                <label class="nr-label" for="nrServiceType" style="color: #E2E8F0 !important;">Service Type *</label>
                                <select id="nrServiceType" class="nr-select" required style="background: #0B1914 !important; background-color: #0B1914 !important; color: #F8FAFC !important; border: 1px solid rgba(212, 175, 55, 0.4) !important;">
                                    <option value="plumbing">Plumbing</option>
                                    <option value="electrical">Electrical</option>
                                    <option value="hvac">HVAC &amp; Cooling</option>
                                    <option value="cleaning">Cleaning &amp; Housekeeping</option>
                                    <option value="security">Security &amp; Access</option>
                                    <option value="carpentry">Carpentry &amp; Civil</option>
                                    <option value="landscaping">Landscaping &amp; Pool</option>
                                    <option value="pest_control">Pest Control</option>
                                    <option value="concierge">Concierge &amp; Advisory</option>
                                    <option value="general">General Maintenance</option>
                                </select>
                            </div>
                            <div class="nr-field">
                                <label class="nr-label" for="nrUrgency" style="color: #E2E8F0 !important;">Urgency</label>
                                <select id="nrUrgency" class="nr-select" style="background: #0B1914 !important; background-color: #0B1914 !important; color: #F8FAFC !important; border: 1px solid rgba(212, 175, 55, 0.4) !important;">
                                    <option value="low">Low</option>
                                    <option value="medium" selected>Medium</option>
                                    <option value="high">High</option>
                                    <option value="emergency">Emergency</option>
                                </select>
                            </div>
                        </div>
                        <div class="nr-row">
                            <div class="nr-field">
                                <label class="nr-label" for="nrPropertyId" style="color: #E2E8F0 !important;">Property (Optional)</label>
                                <select id="nrPropertyId" class="nr-select" style="background: #0B1914 !important; background-color: #0B1914 !important; color: #F8FAFC !important; border: 1px solid rgba(212, 175, 55, 0.4) !important;">
                                    <option value="">-- No specific property --</option>
                                </select>
                            </div>
                            <div class="nr-field">
                                <label class="nr-label" for="nrScheduledDate" style="color: #E2E8F0 !important;">Scheduled Date (Optional)</label>
                                <input type="datetime-local" id="nrScheduledDate" class="nr-input" style="background: #0B1914 !important; background-color: #0B1914 !important; color: #F8FAFC !important; border: 1px solid rgba(212, 175, 55, 0.4) !important;" />
                            </div>
                        </div>
                        <div class="nr-field">
                            <label class="nr-label" for="nrDescription" style="color: #E2E8F0 !important;">Description *</label>
                            <textarea id="nrDescription" class="nr-textarea" placeholder="Describe the service or maintenance requirement..." required style="background: #0B1914 !important; background-color: #0B1914 !important; color: #F8FAFC !important; border: 1px solid rgba(212, 175, 55, 0.4) !important;"></textarea>
                        </div>
                    </div>
                    <div class="nr-footer">
                        <button type="button" class="nr-btn-cancel" id="nrCancelBtn">Cancel</button>
                        <button type="submit" class="nr-btn-submit" id="nrSubmitBtn">
                            <i class="fas fa-paper-plane"></i> Create Request
                        </button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('nrCloseBtn').addEventListener('click', closeModal);
        document.getElementById('nrCancelBtn').addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
        document.getElementById('newRequestForm').addEventListener('submit', handleSubmit);

        return modal;
    }

    async function loadPropertyOptions() {
        const select = document.getElementById('nrPropertyId');
        if (!select || select.dataset.loaded === 'true') return;
        try {
            const resp = await fetch('/api/properties?limit=100');
            if (!resp.ok) return;
            const props = await resp.json();
            if (!Array.isArray(props)) return;
            props.forEach(p => {
                if (!p || !p.id) return;
                const opt = document.createElement('option');
                opt.value = String(p.id);
                const loc = [p.city, p.state].filter(Boolean).join(', ');
                opt.textContent = loc ? `${p.title || 'Property #' + p.id} (${loc})` : (p.title || `Property #${p.id}`);
                select.appendChild(opt);
            });
            select.dataset.loaded = 'true';
        } catch (err) {
            console.warn('Could not load properties for service request modal:', err);
        }
    }

    function showError(msg) {
        const box = document.getElementById('nrErrorBox');
        if (!box) return;
        box.textContent = msg;
        box.style.display = msg ? 'block' : 'none';
    }

    function showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'nr-toast';
        toast.innerHTML = `<i class="fas fa-check-circle" style="color: #FFDF73;"></i><span>${msg}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    }

    function openModal() {
        const modal = ensureModal();
        showError('');
        modal.classList.add('active');
        loadPropertyOptions();
        const desc = document.getElementById('nrDescription');
        if (desc) setTimeout(() => desc.focus(), 50);
    }

    function closeModal() {
        const modal = document.getElementById(MODAL_ID);
        if (modal) modal.classList.remove('active');
    }

    async function handleSubmit(e) {
        e.preventDefault();
        showError('');

        const token = getAuthToken();
        if (!token) {
            showError('You must be signed in to create a request.');
            return;
        }

        const serviceType = document.getElementById('nrServiceType').value.trim();
        const urgency = document.getElementById('nrUrgency').value.trim() || 'medium';
        const propertyRaw = document.getElementById('nrPropertyId').value.trim();
        const scheduledRaw = document.getElementById('nrScheduledDate').value.trim();
        const description = document.getElementById('nrDescription').value.trim();

        if (!serviceType) {
            showError('Please select a service type.');
            return;
        }
        if (!description) {
            showError('Please enter a description.');
            return;
        }

        const payload = {
            service_type: serviceType,
            urgency: urgency,
            property_id: propertyRaw ? Number(propertyRaw) : null,
            scheduled_date: scheduledRaw ? new Date(scheduledRaw).toISOString() : null,
            description: description
        };

        const submitBtn = document.getElementById('nrSubmitBtn');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';

        try {
            const resp = await fetch('/api/services', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!resp.ok) {
                let errMsg = `Failed to create request (HTTP ${resp.status}).`;
                try {
                    const errData = await resp.json();
                    if (errData && (errData.detail || errData.message)) {
                        errMsg = errData.detail || errData.message;
                    }
                } catch (_) {}
                showError(errMsg);
                return;
            }

            document.getElementById('newRequestForm').reset();
            closeModal();
            showToast('New request created successfully.');

            if (typeof window.loadServiceRequests === 'function') {
                window.loadServiceRequests();
            }
            if (typeof window.loadMaintenanceRequests === 'function') {
                window.loadMaintenanceRequests();
            }
            if (typeof window.refreshUserDashboardSummary === 'function') {
                window.refreshUserDashboardSummary();
            }
        } catch (err) {
            console.error('Error creating service request:', err);
            showError('Network error while creating request. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        }
    }

    function bindNewRequestButtons() {
        const byId = document.getElementById('newRequestBtn');
        if (byId && !byId.dataset.nrBound) {
            byId.dataset.nrBound = 'true';
            byId.addEventListener('click', openModal);
        }
        const sidebarLink = document.getElementById('sidebarServiceRequestLink');
        if (sidebarLink && !sidebarLink.dataset.nrBound) {
            sidebarLink.dataset.nrBound = 'true';
            sidebarLink.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                openModal();
            });
        }
        document.querySelectorAll('button.action-btn.btn-primary').forEach(btn => {
            if (!btn.dataset.nrBound && /new\s+request/i.test(btn.textContent || '')) {
                btn.dataset.nrBound = 'true';
                btn.addEventListener('click', openModal);
            }
        });
    }

    window.openNewRequestModal = openModal;
    window.closeNewRequestModal = closeModal;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindNewRequestButtons);
    } else {
        bindNewRequestButtons();
    }
})();
