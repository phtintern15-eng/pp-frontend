// Check Authentication and sync User
        document.addEventListener('DOMContentLoaded', async () => {
            const auth = window.authManager;
            if (!auth || !auth.isAuthenticated()) {
                window.location.href = '/';
                return;
            }

            const currentUser = auth.getUser();
            if (currentUser) {
                const displayName = `${currentUser.first_name || ''} ${currentUser.last_name || ''}`.trim() || currentUser.email || 'Valued Member';
                document.getElementById('userDisplayName').textContent = displayName;
                renderSidebarAvatar(currentUser);

                if (currentUser.is_admin || currentUser.user_type === 'admin') {
                    const adminLink = document.getElementById('adminSwitchLink');
                    if (adminLink) adminLink.style.display = 'flex';
                    document.getElementById('userTierLabel').textContent = 'Administrator';
                }
            }

            await refreshUserDashboardSummary();
            await loadSavedProperties();
        });

        async function refreshUserDashboardSummary() {
            const auth = window.authManager;
            if (!auth || !auth.isAuthenticated()) return;
            try {
                const token = auth.getToken();
                const response = await fetch('/api/user/dashboard-summary', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.ok) {
                    const data = await response.json();
                    renderSummary(data);
                } else {
                    loadFallbackProperties();
                }
            } catch (err) {
                console.error('Error fetching dashboard summary:', err);
                loadFallbackProperties();
            }
        }
        window.refreshUserDashboardSummary = refreshUserDashboardSummary;

        function formatDashboardPrice(price) {
            const num = Number(price || 0);
            if (!Number.isFinite(num) || num <= 0) return 'Price on Request';
            if (num >= 10000000) {
                return `₹${(num / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
            }
            if (num >= 100000) {
                return `₹${(num / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
            }
            return `₹${Math.round(num).toLocaleString('en-IN')}`;
        }

        function buildPropertySpecs(p) {
            const specs = [];
            const typeStr = String(p.property_type || '').toUpperCase();
            const isNonResidential = /OFFICE|COMMERCIAL|RETAIL|WAREHOUSE|PLOT|LAND|SHOWROOM/.test(typeStr);
            const beds = Number(p.bedrooms || 0);
            const baths = Number(p.bathrooms || 0);
            const area = Number(p.square_feet || p.area_sqft || 0);

            if (!isNonResidential && beds > 0) {
                specs.push(`<span><i class="fas fa-bed"></i> ${beds} Beds</span>`);
            }
            if (baths > 0) {
                specs.push(`<span><i class="fas fa-bath"></i> ${baths} Baths</span>`);
            }
            if (area > 0) {
                specs.push(`<span><i class="fas fa-vector-square"></i> ${Math.round(area).toLocaleString('en-IN')} sqft</span>`);
            }
            if (specs.length === 0) {
                specs.push(`<span><i class="fas fa-building"></i> ${p.property_type || 'Prime Listing'}</span>`);
            }
            return specs.join('');
        }

        function renderSummary(data) {
            if (data.stats) {
                document.getElementById('statCuratedCount').textContent = data.stats.available_properties ?? '0';
                document.getElementById('statInquiryCount').textContent = data.stats.active_inquiries ?? '0';
                document.getElementById('statServiceCount').textContent = data.stats.service_requests ?? '0';
                if (data.stats.portfolio_status) {
                    document.getElementById('statClientTier').textContent = data.stats.portfolio_status;
                }
            }

            // Render Curated Listings
            const grid = document.getElementById('curatedListingsGrid');
            if (data.curated_listings && data.curated_listings.length > 0) {
                grid.innerHTML = data.curated_listings.slice(0, 4).map(p => {
                    const thumb = p.featured_image || (p.images && p.images[0] && (p.images[0].image_url || p.images[0].url)) || '/images/hero_luxury_villa.jpg';
                    const locationText = [p.city, p.state].filter(Boolean).join(', ') || 'Prime Location';
                    const safeTitle = String(p.title || 'Luxury Property').replace(/"/g, '&quot;');
                    return `
                    <div class="user-prop-card" style="cursor: pointer;" onclick="window.location.href='/property?id=${encodeURIComponent(p.id)}'">
                        <div class="prop-thumb-frame">
                            <img src="${thumb}" alt="${safeTitle}">
                            <div class="prop-badge">${p.property_type || 'Luxury Estate'}</div>
                        </div>
                        <div class="prop-body">
                            <div class="prop-title" title="${safeTitle}">${p.title || 'Luxury Property'}</div>
                            <div class="prop-loc"><i class="fas fa-map-marker-alt"></i> ${locationText}</div>
                            <div class="prop-price">${formatDashboardPrice(p.price)}</div>
                            <div class="prop-specs">
                                ${buildPropertySpecs(p)}
                            </div>
                        </div>
                    </div>
                `;
                }).join('');
            } else {
                grid.innerHTML = `<div style="grid-column: 1 / -1; padding: 2rem; text-align: center; color: var(--text-muted);">No listings available currently.</div>`;
            }

            // Render Inquiries & Service Requests
            const tableBody = document.getElementById('userInquiriesBody');
            const rows = [];
            if (Array.isArray(data.recent_consultations)) {
                data.recent_consultations.forEach(c => {
                    const st = String(c.status || 'In Review');
                    const badgeCls = st.toLowerCase().includes('active') || st.toLowerCase().includes('review') ? 'active' : 'pending';
                    rows.push(`
                        <tr>
                            <td style="font-weight: 600; color: #D4AF37;">#CS-${c.id}</td>
                            <td>${c.company || 'Private Acquisition'}</td>
                            <td><span class="badge-status ${badgeCls}">${st}</span></td>
                        </tr>
                    `);
                });
            }
            if (Array.isArray(data.recent_service_requests)) {
                data.recent_service_requests.forEach(r => {
                    const st = String(r.status || 'Received');
                    const badgeCls = st.toLowerCase().includes('completed') || st.toLowerCase().includes('active') ? 'active' : 'pending';
                    rows.push(`
                        <tr>
                            <td style="font-weight: 600; color: #D4AF37;">#SR-${r.id}</td>
                            <td>${r.service_type || 'Concierge'}</td>
                            <td><span class="badge-status ${badgeCls}">${st}</span></td>
                        </tr>
                    `);
                });
            }
            if (rows.length > 0) {
                tableBody.innerHTML = rows.join('');
            }
        }

        async function loadFallbackProperties() {
            try {
                const res = await fetch('/api/properties?limit=100');
                if (res.ok) {
                    const props = await res.json();
                    renderSummary({
                        stats: { available_properties: Array.isArray(props) ? props.length : 0, active_inquiries: 0, service_requests: 0 },
                        curated_listings: Array.isArray(props) ? props.slice(0, 4) : []
                    });
                }
            } catch (e) {
                console.error(e);
            }
        }

        function handlePortalLogout() {
            if (window.authManager) {
                window.authManager.logout();
            } else {
                localStorage.removeItem('prime_property_token');
                localStorage.removeItem('prime_property_user');
                window.location.href = '/';
            }
        }

        function openConsultationModal() {
            window.location.href = '/service';
        }

        function getSavedPropertyIds() {
            try {
                const raw = JSON.parse(localStorage.getItem('prime_saved_properties') || '[]');
                return Array.isArray(raw) ? raw.map(id => String(id)) : [];
            } catch (e) {
                return [];
            }
        }

        async function loadSavedProperties() {
            const grid = document.getElementById('savedPropertiesGrid');
            const badge = document.getElementById('savedPortalCountBadge');
            if (!grid) return;

            const savedIds = getSavedPropertyIds();
            if (badge) badge.textContent = `(${savedIds.length})`;

            if (savedIds.length === 0) {
                grid.innerHTML = `<div style="grid-column: 1 / -1; padding: 1.75rem; text-align: center; color: var(--text-muted);">No saved properties yet. Tap the bookmark or heart icon on any listing to save it here.</div>`;
                return;
            }

            try {
                const res = await fetch('/api/properties?limit=100');
                if (!res.ok) throw new Error('Failed to load properties');
                const allProps = await res.json();
                const savedList = (Array.isArray(allProps) ? allProps : []).filter(p => savedIds.includes(String(p.id)));

                if (savedList.length === 0) {
                    grid.innerHTML = `<div style="grid-column: 1 / -1; padding: 1.75rem; text-align: center; color: var(--text-muted);">Saved properties could not be found in active listings.</div>`;
                    return;
                }

                grid.innerHTML = savedList.map(p => {
                    const thumb = p.featured_image || (p.images && p.images[0] && (p.images[0].image_url || p.images[0].url)) || '/images/hero_luxury_villa.jpg';
                    const locationText = [p.city, p.state].filter(Boolean).join(', ') || 'Prime Location';
                    const safeTitle = String(p.title || 'Luxury Property').replace(/"/g, '&quot;');
                    return `
                    <div class="user-prop-card" style="position: relative;">
                        <div class="prop-thumb-frame" style="cursor: pointer;" onclick="window.location.href='/property?id=${encodeURIComponent(p.id)}'">
                            <img src="${thumb}" alt="${safeTitle}">
                            <div class="prop-badge">${p.property_type || 'Luxury Estate'}</div>
                        </div>
                        <div class="prop-body">
                            <div class="prop-title" title="${safeTitle}" style="cursor: pointer;" onclick="window.location.href='/property?id=${encodeURIComponent(p.id)}'">${p.title || 'Luxury Property'}</div>
                            <div class="prop-loc"><i class="fas fa-map-marker-alt"></i> ${locationText}</div>
                            <div class="prop-price">${formatDashboardPrice(p.price)}</div>
                            <div class="prop-specs">${buildPropertySpecs(p)}</div>
                            <div style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
                                <a href="/property?id=${encodeURIComponent(p.id)}" class="gold-pill-btn" style="flex: 1; justify-content: center; padding: 0.45rem 0.75rem; font-size: 0.8rem;">View Details</a>
                                <button type="button" onclick="removeSavedProperty('${p.id}')" style="background: rgba(220, 38, 38, 0.1); border: 1px solid rgba(220, 38, 38, 0.3); color: #DC2626; border-radius: 999px; padding: 0.45rem 0.75rem; font-size: 0.8rem; font-weight: 600; cursor: pointer;">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
                }).join('');
            } catch (e) {
                console.error('Error loading saved properties:', e);
                grid.innerHTML = `<div style="grid-column: 1 / -1; padding: 1.5rem; text-align: center; color: #DC2626;">Unable to load saved properties right now.</div>`;
            }
        }

        function removeSavedProperty(id) {
            const next = getSavedPropertyIds().filter(x => x !== String(id));
            localStorage.setItem('prime_saved_properties', JSON.stringify(next));
            loadSavedProperties();
        }

        function clearAllSavedProperties() {
            localStorage.setItem('prime_saved_properties', JSON.stringify([]));
            loadSavedProperties();
        }

        function renderSidebarAvatar(user) {
            const avEl = document.getElementById('avatarInitial');
            if (!avEl) return;
            const imgUrl = user && user.profile_image ? String(user.profile_image).trim() : '';
            if (imgUrl) {
                avEl.style.overflow = 'hidden';
                avEl.innerHTML = `<img src="${imgUrl.replace(/"/g, '&quot;')}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; object-position: top center; border-radius: 50%; display: block;">`;
            } else {
                avEl.textContent = (user && user.first_name ? user.first_name.charAt(0) : 'U').toUpperCase();
            }
        }

        function updateUserAvatarPreview(url) {
            const img = document.getElementById('upAvatarPreviewImg');
            const ph = document.getElementById('upAvatarPlaceholder');
            const clean = String(url || '').trim();
            if (img && ph) {
                if (clean) {
                    img.src = clean;
                    img.style.display = 'block';
                    ph.style.display = 'none';
                } else {
                    img.src = '';
                    img.style.display = 'none';
                    ph.style.display = 'block';
                }
            }
        }

        function previewSelectedProfileFile(input) {
            if (input && input.files && input.files[0]) {
                input.dataset.uploadedFor = '';
                updateUserAvatarPreview(URL.createObjectURL(input.files[0]));
            }
        }

        async function uploadUserProfileImage() {
            const fileInput = document.getElementById('upProfileImageFile');
            const errBox = document.getElementById('upErrorBox');
            if (!fileInput || !fileInput.files || !fileInput.files.length) {
                if (errBox) { errBox.textContent = 'Please select an image file first.'; errBox.style.display = 'block'; }
                return null;
            }
            const file = fileInput.files[0];
            if (fileInput.dataset.uploadedFor === file.name && document.getElementById('upProfileImage')?.value) {
                return document.getElementById('upProfileImage').value;
            }
            const auth = window.authManager;
            const token = auth ? auth.getToken() : '';
            const fd = new FormData();
            fd.append('file', file);
            try {
                const res = await fetch('/api/properties/upload-media', {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${token}` },
                    body: fd
                });
                if (!res.ok) throw new Error(`Upload failed (${res.status})`);
                const data = await res.json();
                if (data && data.url) {
                    document.getElementById('upProfileImage').value = data.url;
                    fileInput.dataset.uploadedFor = file.name;
                    updateUserAvatarPreview(data.url);
                    if (errBox) errBox.style.display = 'none';
                    return data.url;
                }
            } catch (e) {
                if (errBox) { errBox.textContent = 'Failed to upload profile picture.'; errBox.style.display = 'block'; }
            }
            return null;
        }

        window.renderSidebarAvatar = renderSidebarAvatar;
        window.updateUserAvatarPreview = updateUserAvatarPreview;
        window.previewSelectedProfileFile = previewSelectedProfileFile;
        window.uploadUserProfileImage = uploadUserProfileImage;

        async function openUserProfileModal() {
            const modal = document.getElementById('editUserProfileModal');
            if (!modal) return;
            const errBox = document.getElementById('upErrorBox');
            if (errBox) errBox.style.display = 'none';

            const auth = window.authManager;
            let user = auth ? auth.getUser() : null;
            if (auth && auth.getToken()) {
                try {
                    const res = await fetch('/api/users/me', {
                        headers: { 'Authorization': `Bearer ${auth.getToken()}` }
                    });
                    if (res.ok) user = await res.json();
                } catch (e) {}
            }
            if (user) {
                document.getElementById('upFirstName').value = user.first_name || '';
                document.getElementById('upLastName').value = user.last_name || '';
                document.getElementById('upEmail').value = user.email || '';
                document.getElementById('upPhone').value = user.phone || '';
                document.getElementById('upLocation').value = user.location || '';
                const imgInput = document.getElementById('upProfileImage');
                if (imgInput) imgInput.value = user.profile_image || '';
                updateUserAvatarPreview(user.profile_image || '');
            }
            modal.style.display = 'flex';
        }

        function closeUserProfileModal() {
            const modal = document.getElementById('editUserProfileModal');
            if (modal) modal.style.display = 'none';
        }

        window.openUserProfileModal = openUserProfileModal;
        window.closeUserProfileModal = closeUserProfileModal;

        document.addEventListener('DOMContentLoaded', () => {
            const modal = document.getElementById('editUserProfileModal');
            if (modal) {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) closeUserProfileModal();
                });
            }
            const form = document.getElementById('editUserProfileForm');
            if (form) {
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const errBox = document.getElementById('upErrorBox');
                    const btn = document.getElementById('upSubmitBtn');
                    if (errBox) errBox.style.display = 'none';

                    const auth = window.authManager;
                    const token = auth ? auth.getToken() : '';
                    if (!token) return;

                    const origHtml = btn.innerHTML;
                    btn.disabled = true;
                    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
                    try {
                        const fileInput = document.getElementById('upProfileImageFile');
                        if (fileInput && fileInput.files && fileInput.files.length > 0 && fileInput.dataset.uploadedFor !== fileInput.files[0].name) {
                            const uploadedUrl = await uploadUserProfileImage();
                            if (!uploadedUrl) return;
                        }
                        const payload = {
                            first_name: document.getElementById('upFirstName').value.trim(),
                            last_name: document.getElementById('upLastName').value.trim(),
                            email: document.getElementById('upEmail').value.trim(),
                            phone: document.getElementById('upPhone').value.trim(),
                            location: document.getElementById('upLocation').value.trim(),
                            profile_image: (document.getElementById('upProfileImage')?.value || '').trim() || null
                        };
                        const res = await fetch('/api/users/me', {
                            method: 'PUT',
                            headers: {
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(payload)
                        });
                        if (!res.ok) {
                            let msg = `Failed to update profile (HTTP ${res.status}).`;
                            try {
                                const d = await res.json();
                                if (d && (d.detail || d.message)) msg = d.detail || d.message;
                            } catch (_) {}
                            if (errBox) { errBox.textContent = msg; errBox.style.display = 'block'; }
                            return;
                        }
                        const updated = await res.json();
                        if (auth && auth.setAuthData) {
                            auth.setAuthData(token, updated);
                        }
                        const displayName = `${updated.first_name || ''} ${updated.last_name || ''}`.trim() || updated.email || 'Valued Member';
                        const nameEl = document.getElementById('userDisplayName');
                        if (nameEl) nameEl.textContent = displayName;
                        renderSidebarAvatar(updated);
                        closeUserProfileModal();
                        const toast = document.createElement('div');
                        toast.className = 'nr-toast';
                        toast.innerHTML = '<i class="fas fa-check-circle" style="color: #FFDF73;"></i><span>Profile updated successfully.</span>';
                        document.body.appendChild(toast);
                        setTimeout(() => toast.remove(), 3500);
                    } catch (err) {
                        if (errBox) { errBox.textContent = 'Network error updating profile.'; errBox.style.display = 'block'; }
                    } finally {
                        btn.disabled = false;
                        btn.innerHTML = origHtml;
                    }
                });
            }
        });
