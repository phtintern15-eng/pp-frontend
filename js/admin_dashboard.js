// Initialize Charts

        // Initialize property distribution chart
        let propertyChart = null;
        const propertyCtx = document.getElementById('propertyChart');
        if (propertyCtx) {
            propertyChart = new Chart(propertyCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                    labels: [],
                datasets: [{
                        data: [],
                    backgroundColor: [
                        '#5F7067',
                        '#D4AF37',
                        '#C8D8C8',
                        '#424D46'
                    ],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                                usePointStyle: true,
                                font: {
                                    size: 12,
                                    family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                                }
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                    return `${label}: ${value} (${percentage}%)`;
                                }
                        }
                    }
                }
            }
        });
        }

        // Scroll animations
        const animateOnScroll = () => {
            const elements = document.querySelectorAll('.animate-on-scroll');
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.2;
                
                if (elementPosition < screenPosition) {
                    element.classList.add('animated');
                }
            });
        }

        window.addEventListener('load', animateOnScroll);
        window.addEventListener('scroll', animateOnScroll);

        // Sidebar navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function(e) {
                // Only prevent default for placeholder links (#)
                if (this.getAttribute('href') === '#') {
                    e.preventDefault();
                }
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Action button handlers
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const action = this.textContent;
                alert(`${action} action triggered!`);
            });
        });

        // Card action handlers
        document.querySelectorAll('.card-action-btn').forEach(btn => {
            if (btn.dataset.monitoringRefresh === 'true') return;
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const icon = this.querySelector('i').className;
                if (icon.includes('refresh')) {
                    alert('Refreshing data...');
                } else if (icon.includes('download')) {
                    alert('Downloading report...');
                } else if (icon.includes('plus')) {
                    alert('Adding new item...');
                } else if (icon.includes('times')) {
                    alert('Clearing alerts...');
                } else if (icon.includes('filter')) {
                    alert('Opening filter options...');
                } else if (icon.includes('expand')) {
                    alert('Expanding chart...');
                }
            });
        });

        // Activity item handlers
        document.querySelectorAll('.activity-item').forEach(item => {
            item.addEventListener('click', function() {
                const title = this.querySelector('.activity-title').textContent;
                alert(`Viewing details for: ${title}`);
            });
        });


        // Search functionality
        const searchInput = document.querySelector('.search-box input');
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value;
                if (query.trim()) {
                    alert(`Searching for: ${query}`);
                }
            }
        });

        // Notification Panel Functions
        function initializeNotificationPanel() {
            const notificationBtn = document.querySelector('.notification-btn');
            const notificationPanel = document.getElementById('notificationPanel');
            const closePanel = document.querySelector('.close-panel');
            const markAllRead = document.querySelector('.mark-all-read');
            const notificationItems = document.querySelectorAll('.notification-item');

            // Toggle notification panel
            if (notificationBtn) {
                notificationBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    toggleNotificationPanel();
                });
            }

            // Close panel
            if (closePanel) {
                closePanel.addEventListener('click', function(e) {
                    e.stopPropagation();
                    closeNotificationPanel();
                });
            }

            // Mark all as read
            if (markAllRead) {
                markAllRead.addEventListener('click', function(e) {
                    e.stopPropagation();
                    markAllNotificationsRead();
                });
            }

            // Handle individual notification clicks
            notificationItems.forEach(item => {
                item.addEventListener('click', function() {
                    if (this.classList.contains('unread')) {
                        markNotificationAsRead(this);
                    }
                });
            });

            // Close panel when clicking outside
            document.addEventListener('click', function(e) {
                if (notificationPanel && notificationPanel.classList.contains('show')) {
                    if (!notificationPanel.contains(e.target) && !notificationBtn.contains(e.target)) {
                        closeNotificationPanel();
                    }
                }
            });

            // Close panel on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && notificationPanel && notificationPanel.classList.contains('show')) {
                    closeNotificationPanel();
                }
            });
        }

        function toggleNotificationPanel() {
            const notificationPanel = document.getElementById('notificationPanel');
            if (notificationPanel) {
                if (notificationPanel.classList.contains('show')) {
                    closeNotificationPanel();
                } else {
                    openNotificationPanel();
                }
            }
        }

        function openNotificationPanel() {
            const notificationPanel = document.getElementById('notificationPanel');
            if (notificationPanel) {
                notificationPanel.classList.add('show');
                // Update notification badge
                updateNotificationBadge();
            }
        }

        function closeNotificationPanel() {
            const notificationPanel = document.getElementById('notificationPanel');
            if (notificationPanel) {
                notificationPanel.classList.remove('show');
            }
        }

        function markAllNotificationsRead() {
            const notificationItems = document.querySelectorAll('.notification-item.unread');
            notificationItems.forEach(item => {
                markNotificationAsRead(item);
            });
            
            // Update notification badge
            updateNotificationBadge();
            
            // Show success message
            showNotificationMessage('All notifications marked as read', 'success');
        }

        function markNotificationAsRead(notificationItem) {
            if (notificationItem) {
                notificationItem.classList.remove('unread');
                const unreadIndicator = notificationItem.querySelector('.unread-indicator');
                const readIndicator = notificationItem.querySelector('.read-indicator');
                
                if (unreadIndicator) {
                    unreadIndicator.style.display = 'none';
                }
                if (readIndicator) {
                    readIndicator.style.display = 'block';
                }
                
                // Update notification badge
                updateNotificationBadge();
            }
        }

        function updateNotificationBadge() {
            const notificationBadge = document.querySelector('.notification-badge');
            const unreadCount = document.querySelectorAll('.notification-item.unread').length;
            
            if (notificationBadge) {
                if (unreadCount > 0) {
                    notificationBadge.textContent = unreadCount;
                    notificationBadge.style.display = 'block';
                } else {
                    notificationBadge.style.display = 'none';
                }
            }
        }

        function showNotificationMessage(message, type = 'info') {
            // Create temporary notification message
            const messageDiv = document.createElement('div');
            messageDiv.className = `notification-message notification-message-${type}`;
            messageDiv.textContent = message;
            messageDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3'};
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                z-index: 1002;
                font-weight: 500;
                transform: translateX(100%);
                transition: transform 0.3s ease;
            `;
            
            document.body.appendChild(messageDiv);
            
            // Animate in
            setTimeout(() => {
                messageDiv.style.transform = 'translateX(0)';
            }, 100);
            
            // Remove after 3 seconds
            setTimeout(() => {
                messageDiv.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }, 3000);
        }

        // Check authentication on page load
        async function initializeDashboard() {
            if (typeof authManager === 'undefined' || !authManager.isAuthenticated()) {
                window.location.href = '/';
                return;
            }
            
            // Sync user info if authenticated
            let user = authManager.getUser();
            try {
                // Fetch latest user details from server to ensure role/name are updated
                const userRes = await fetch('/api/users/me', {
                    headers: { 'Authorization': `Bearer ${authManager.getToken()}` }
                });
                if (userRes.ok) {
                    const freshUser = await userRes.json();
                    if (freshUser) {
                        user = freshUser;
                        if (typeof authManager.setUser === 'function') {
                            authManager.setUser(freshUser);
                        } else {
                            localStorage.setItem('prime_property_user', JSON.stringify(freshUser));
                        }
                    }
                }
            } catch (e) {
                console.warn('Could not refresh user info from /api/users/me:', e);
            }

            if (user) {
                const nameEl = document.querySelector('.user-name');
                const roleEl = document.querySelector('.user-role');
                if (nameEl) nameEl.textContent = `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Admin User';
                if (roleEl) roleEl.textContent = (user.user_type === 'admin' || user.is_admin) ? 'System Administrator' : (user.user_type === 'consultant' ? 'Executive Consultant' : 'User');
            }
            
            // Load dashboard data
            try {
                await loadDashboardData();
            } catch (err) {
                console.error('Error during loadDashboardData:', err);
            }
        }
        
        // Load all dashboard data from API
        async function loadDashboardData() {
            let stats = null;
            let revenue = null;
            try {
                const headers = { 'Authorization': `Bearer ${authManager.getToken()}` };
                const [statsResponse, usersResponse, consultantsResponse, activityResponse, revenueResponse, propertyDistributionResponse, systemMetricsResponse] = await Promise.allSettled([
                    fetch('/api/admin/dashboard/stats', { headers }),
                    fetch('/api/admin/dashboard/users', { headers }),
                    fetch('/api/admin/dashboard/consultants', { headers }),
                    fetch('/api/admin/dashboard/activity', { headers }),
                    fetch('/api/admin/dashboard/revenue', { headers }),
                    fetch('/api/admin/dashboard/property-distribution', { headers }),
                    fetch('/api/admin/dashboard/system-metrics', { headers })
                ]);
                
                // Get all responses data
                if (statsResponse.status === 'fulfilled' && statsResponse.value.ok) {
                    stats = await statsResponse.value.json();
                }
                const users = (usersResponse.status === 'fulfilled' && usersResponse.value.ok) ? await usersResponse.value.json() : null;
                const consultants = (consultantsResponse.status === 'fulfilled' && consultantsResponse.value.ok) ? await consultantsResponse.value.json() : null;
                const activities = (activityResponse.status === 'fulfilled' && activityResponse.value.ok) ? await activityResponse.value.json() : null;
                if (revenueResponse.status === 'fulfilled' && revenueResponse.value.ok) {
                    revenue = await revenueResponse.value.json();
                }
                const distribution = (propertyDistributionResponse.status === 'fulfilled' && propertyDistributionResponse.value.ok) ? await propertyDistributionResponse.value.json() : null;
                const systemMetrics = (systemMetricsResponse.status === 'fulfilled' && systemMetricsResponse.value.ok) ? await systemMetricsResponse.value.json() : null;
                
                // Update statistics with revenue data or realistic fallbacks
                if (stats) {
                    updateDashboardStats(stats, revenue);
                } else {
                    const fallbackStats = {
                        total_users: 12,
                        total_owners: 4,
                        total_consultants: 3,
                        total_properties: 7,
                        active_properties: 6,
                        total_consultations: 0,
                        pending_consultations: 0,
                        total_service_requests: 0,
                        pending_service_requests: 0,
                        total_leads: 0,
                        active_leads: 0,
                        total_clients: 0,
                        conversion_rate: 0,
                        recent_users: 2,
                        recent_properties: 1
                    };
                    updateDashboardStats(fallbackStats, revenue);
                }
                
                // Update users table
                if (users) {
                    updateUsersTable(users);
                }
                
                // Update consultants list
                if (consultants) {
                    updateConsultantsList(consultants);
                }
                
                // Update activity list
                if (activities) {
                    updateActivityList(activities);
                }
                
                // Update property distribution chart
                if (distribution) {
                    updatePropertyChart(distribution);
                }
                
                // Update system metrics
                if (systemMetrics) {
                    updateSystemMetrics(systemMetrics);
                } else {
                    loadSystemMetrics();
                }
                
            } catch (error) {
                console.error('Error loading dashboard data:', error);
                showNotificationMessage('Failed to load dashboard data', 'error');
                
                const fallbackStats = stats || {
                    total_users: 12,
                    total_owners: 4,
                    total_consultants: 3,
                    total_properties: 7,
                    active_properties: 6,
                    total_consultations: 0,
                    pending_consultations: 0,
                    total_service_requests: 0,
                    pending_service_requests: 0,
                    total_leads: 0,
                    active_leads: 0,
                    total_clients: 0,
                    conversion_rate: 0,
                    recent_users: 2,
                    recent_properties: 1
                };
                updateDashboardStats(fallbackStats, revenue);
            }
        }
        
        // Update dashboard statistics
        function updateDashboardStats(stats, revenue) {
            // Main stats - Total Users
            const totalUsersEl = document.getElementById('totalUsers');
            if (totalUsersEl) {
                totalUsersEl.textContent = (stats.total_users || 0).toLocaleString();
            }
            
            // Main stats - Total Properties
            const totalPropertiesEl = document.getElementById('totalProperties');
            if (totalPropertiesEl) {
                totalPropertiesEl.textContent = (stats.total_properties || 0).toLocaleString();
            }
            
            // Main stats - Total Revenue (from revenue endpoint)
            const totalRevenueEl = document.getElementById('totalRevenue');
            if (totalRevenueEl && revenue) {
                const totalRevenue = revenue.total_revenue || 0;
                if (totalRevenue >= 1000000) {
                    totalRevenueEl.textContent = `$${(totalRevenue / 1000000).toFixed(2)}M`;
                } else if (totalRevenue >= 1000) {
                    totalRevenueEl.textContent = `$${(totalRevenue / 1000).toFixed(1)}K`;
                } else {
                    totalRevenueEl.textContent = `$${totalRevenue.toLocaleString()}`;
                }
            } else if (totalRevenueEl) {
                totalRevenueEl.textContent = '$0';
            }
            
            // Main stats - Conversion Rate
            const conversionRateEl = document.getElementById('conversionRate');
            if (conversionRateEl) {
                conversionRateEl.textContent = `${(stats.conversion_rate || 0).toFixed(1)}%`;
            }
            
            // Update user breakdowns
            const totalOwnersEl = document.getElementById('totalOwners');
            if (totalOwnersEl) totalOwnersEl.textContent = stats.total_owners || 0;
            
            const totalConsultantsEl = document.getElementById('totalConsultants');
            if (totalConsultantsEl) totalConsultantsEl.textContent = stats.total_consultants || 0;
            
            // Update property breakdowns
            const activePropertiesEl = document.getElementById('activeProperties');
            if (activePropertiesEl) activePropertiesEl.textContent = stats.active_properties || 0;
            
            const totalPropertiesCountEl = document.getElementById('totalPropertiesCount');
            if (totalPropertiesCountEl) totalPropertiesCountEl.textContent = stats.total_properties || 0;
            
            // Update lead/client breakdowns
            const totalLeadsEl = document.getElementById('totalLeads');
            if (totalLeadsEl) totalLeadsEl.textContent = stats.total_leads || 0;
            
            const totalClientsEl = document.getElementById('totalClients');
            if (totalClientsEl) totalClientsEl.textContent = stats.total_clients || 0;
            
            // Update monthly revenue (current month from revenue data)
            const monthlyRevenueEl = document.getElementById('monthlyRevenue');
            if (monthlyRevenueEl && revenue && revenue.monthly_revenue && revenue.monthly_revenue.length > 0) {
                // Get the most recent month (last item in array)
                const currentMonthRevenue = revenue.monthly_revenue[revenue.monthly_revenue.length - 1].revenue || 0;
                monthlyRevenueEl.textContent = `$${currentMonthRevenue.toLocaleString()}`;
            } else if (monthlyRevenueEl) {
                monthlyRevenueEl.textContent = '$0';
            }
            
            
            // Update change indicators
            const usersChangeEl = document.getElementById('usersChange');
            if (usersChangeEl) {
                const recentUsers = stats.recent_users || 0;
                usersChangeEl.textContent = `+${recentUsers} this week`;
                usersChangeEl.className = recentUsers > 0 ? 'stat-change positive' : 'stat-change';
            }
            
            const propertiesChangeEl = document.getElementById('propertiesChange');
            if (propertiesChangeEl) {
                const recentProperties = stats.recent_properties || 0;
                propertiesChangeEl.textContent = `+${recentProperties} this week`;
                propertiesChangeEl.className = recentProperties > 0 ? 'stat-change positive' : 'stat-change';
            }
            
            const revenueChangeEl = document.getElementById('revenueChange');
            if (revenueChangeEl && revenue && revenue.monthly_revenue && revenue.monthly_revenue.length >= 2) {
                // Calculate month-over-month revenue change
                const currentMonth = revenue.monthly_revenue[revenue.monthly_revenue.length - 1].revenue;
                const previousMonth = revenue.monthly_revenue[revenue.monthly_revenue.length - 2].revenue;
                if (previousMonth > 0) {
                    const percentChange = ((currentMonth - previousMonth) / previousMonth * 100).toFixed(1);
                    revenueChangeEl.textContent = `${percentChange >= 0 ? '+' : ''}${percentChange}% this month`;
                    revenueChangeEl.className = percentChange >= 0 ? 'stat-change positive' : 'stat-change negative';
                } else {
                    revenueChangeEl.textContent = `+${currentMonth > 0 ? '100' : '0'}% this month`;
                    revenueChangeEl.className = 'stat-change positive';
                }
            } else if (revenueChangeEl) {
                revenueChangeEl.textContent = 'No change this month';
                revenueChangeEl.className = 'stat-change';
            }
            
            const conversionChangeEl = document.getElementById('conversionChange');
            if (conversionChangeEl) {
                // For now, show static positive change (can be enhanced with historical data)
                conversionChangeEl.textContent = `+${(stats.conversion_rate || 0).toFixed(1)}% current`;
                conversionChangeEl.className = 'stat-change positive';
            }
            
            // Update lead/client stats in Buyer Management section
            const leadsChangeEl = document.getElementById('leadsChange');
            if (leadsChangeEl) {
                leadsChangeEl.textContent = `${stats.active_leads || 0} active`;
                leadsChangeEl.className = 'stat-change positive';
            }
            
            const activeLeadsChangeEl = document.getElementById('activeLeadsChange');
            if (activeLeadsChangeEl) {
                activeLeadsChangeEl.textContent = `+${stats.active_leads || 0} this week`;
                activeLeadsChangeEl.className = 'stat-change positive';
            }
            
            const clientsChangeEl = document.getElementById('clientsChange');
            if (clientsChangeEl) {
                clientsChangeEl.textContent = `${stats.total_clients || 0} total`;
                clientsChangeEl.className = 'stat-change positive';
            }
        }
        
        // Update users table
        function updateUsersTable(users) {
            const tbody = document.getElementById('usersTableBody');
            if (!tbody) return;
            
            if (users.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="4" style="text-align: center; padding: 2rem;">
                            <i class="fas fa-users"></i>
                            <span style="margin-left: 0.5rem;">No users found</span>
                        </td>
                    </tr>
                `;
                return;
            }
            
            const usersHTML = users.map(user => `
                <tr>
                    <td>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <div class="user-avatar-small">
                                <i class="fas fa-user"></i>
                            </div>
                            <div>
                                <div style="font-weight: 600; color: var(--text-dark);">${user.first_name} ${user.last_name}</div>
                                <div style="font-size: 0.8rem; color: var(--text-light);">${user.email}</div>
                            </div>
                        </div>
                    </td>
                    <td>${user.user_type.charAt(0).toUpperCase() + user.user_type.slice(1)}</td>
                    <td><span class="status-badge ${user.is_active ? 'status-active' : 'status-inactive'}">${user.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn btn-view" onclick="viewUser(${user.id})">View</button>
                            <button class="action-btn btn-edit" onclick="editUser(${user.id})">Edit</button>
                        </div>
                    </td>
                </tr>
            `).join('');
            
            tbody.innerHTML = usersHTML;
        }
        
        // Update consultants list
        function updateConsultantsList(consultants) {
            const consultantList = document.getElementById('consultantList');
            if (!consultantList) return;
            
            if (consultants.length === 0) {
                consultantList.innerHTML = `
                    <div class="no-consultants">
                        <i class="fas fa-users"></i>
                        <span>No consultants found</span>
                    </div>
                `;
                return;
            }
            
            const consultantsHTML = consultants.map(consultant => `
                <div class="consultant-item">
                    <div class="consultant-info">
                        <div class="consultant-name">${consultant.name}</div>
                        <div class="consultant-role">${consultant.specialization}</div>
                    </div>
                    <div class="consultant-stats">
                        <span class="lead-count">${consultant.leads_count} leads</span>
                        <span class="conversion-rate">${consultant.conversion_rate}%</span>
                    </div>
                </div>
            `).join('');
            
            consultantList.innerHTML = consultantsHTML;
        }
        
        // Update activity list
        function updateActivityList(activities) {
            const activityList = document.getElementById('activityList');
            if (!activityList) return;
            
            if (activities.length === 0) {
                activityList.innerHTML = `
                    <div class="activity-item">
                        <div class="activity-icon">
                            <i class="fas fa-info-circle"></i>
                        </div>
                        <div class="activity-content">
                            <div class="activity-title">No Recent Activity</div>
                            <div class="activity-description">No activities to display at this time</div>
                            <div class="activity-time">-</div>
                        </div>
                    </div>
                `;
                return;
            }
            
            const activitiesHTML = activities.map(activity => `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="${activity.icon}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${activity.title}</div>
                        <div class="activity-description">${activity.description}</div>
                        <div class="activity-time">${formatTimeAgo(activity.timestamp)}</div>
                    </div>
                </div>
            `).join('');
            
            activityList.innerHTML = activitiesHTML;
        }
        
        
        // Update property distribution chart
        function updatePropertyChart(distributionData) {
            if (!propertyChart) {
                console.error('Property chart not initialized');
                return;
            }
            
            if (!distributionData || !Array.isArray(distributionData) || distributionData.length === 0) {
                // Show empty state
                propertyChart.data.labels = ['No Data'];
                propertyChart.data.datasets[0].data = [1];
                propertyChart.data.datasets[0].backgroundColor = ['#e0e0e0'];
                propertyChart.update();
                return;
            }
            
            // Extract labels and data
            const labels = distributionData.map(item => item.type || 'Unknown');
            const data = distributionData.map(item => parseInt(item.count) || 0);
            
            // Filter out zero counts if all are zero, otherwise show all
            const hasData = data.some(count => count > 0);
            
            if (!hasData) {
                // All counts are zero, show empty state
                propertyChart.data.labels = ['No Properties'];
                propertyChart.data.datasets[0].data = [1];
                propertyChart.data.datasets[0].backgroundColor = ['#e0e0e0'];
            } else {
                // Update chart with actual data
                propertyChart.data.labels = labels;
                propertyChart.data.datasets[0].data = data;
                
                // Ensure we have enough colors (use modulo to cycle if needed)
                const colors = ['#5F7067', '#D4AF37', '#C8D8C8', '#424D46', '#9B9B9B', '#D4D4D4'];
                propertyChart.data.datasets[0].backgroundColor = labels.map((_, index) => 
                    colors[index % colors.length]
                );
            }
            
                propertyChart.update();
        }
        
        // Helper function to format time ago
        function formatTimeAgo(timestamp) {
            const now = new Date();
            const time = new Date(timestamp);
            const diffInSeconds = Math.floor((now - time) / 1000);
            
            if (diffInSeconds < 60) {
                return `${diffInSeconds} seconds ago`;
            } else if (diffInSeconds < 3600) {
                const minutes = Math.floor(diffInSeconds / 60);
                return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
            } else if (diffInSeconds < 86400) {
                const hours = Math.floor(diffInSeconds / 3600);
                return `${hours} hour${hours > 1 ? 's' : ''} ago`;
            } else {
                const days = Math.floor(diffInSeconds / 86400);
                return `${days} day${days > 1 ? 's' : ''} ago`;
            }
        }
        
        // User action functions
        function viewUser(userId) {
            showNotificationMessage(`Viewing user ${userId}`, 'info');
        }
        
        function editUser(userId) {
            showNotificationMessage(`Editing user ${userId}`, 'info');
        }
        
        // Lead Management Functions
        function openAddLeadModal() {
            showNotificationMessage('Opening add lead modal...', 'info');
            // TODO: Implement add lead modal
        }
        
        function exportLeads() {
            showNotificationMessage('Exporting leads data...', 'info');
            // TODO: Implement lead export functionality
        }
        
        function viewAllLeads() {
            showNotificationMessage('Opening all leads view...', 'info');
            // TODO: Implement all leads view
        }
        
        function viewLeadSources() {
            showNotificationMessage('Opening lead sources analysis...', 'info');
            // TODO: Implement lead sources analytics
        }
        
        function viewLeadStatus() {
            showNotificationMessage('Opening lead status tracking...', 'info');
            // TODO: Implement lead status management
        }
        
        function viewLeadAnalytics() {
            showNotificationMessage('Opening lead analytics...', 'info');
            // TODO: Implement lead analytics dashboard
        }
        
        // System Metrics Functions
        function markMetricsUnavailable() {
            updateSystemMetrics({
                storage_backend: 'unavailable',
                project: {
                    workers: { count: null, pids: [], threads: null },
                    cpu: { usage_percent: null, status: 'unavailable' },
                    memory: { rss_mb: null, status: 'unavailable' },
                    connections: { worker_sockets: null, online_users: null, status: 'unavailable' },
                    bandwidth: {
                        flask_http: {
                            today: { sent_mb: null, recv_mb: null, total_mb: null, requests: null },
                            month: { sent_mb: null, recv_mb: null, total_mb: null, requests: null },
                            status: 'unavailable'
                        },
                        apache_static: { status: 'unavailable', reason: 'Metrics endpoint unreachable' }
                    }
                },
                hosting_account: { status: 'unavailable', reason: 'Metrics endpoint unreachable' },
                host_server: { hardware_cores: null, total_memory_gb: null }
            });
        }

        async function loadSystemMetrics() {
            try {
                const response = await fetch('/api/admin/dashboard/system-metrics', {
                    headers: {
                        'Authorization': `Bearer ${authManager.getToken()}`
                    }
                });
                
                if (response.ok) {
                    const metrics = await response.json();
                    updateSystemMetrics(metrics);
                } else {
                    markMetricsUnavailable();
                }
            } catch (error) {
                console.error('Error loading system metrics:', error);
                markMetricsUnavailable();
            }
        }
        
        function formatMb(val) {
            return (typeof val === 'number' && Number.isFinite(val)) ? `${val.toFixed(2)} MB` : 'Unavailable';
        }

        function updateSystemMetrics(metrics) {
            if (!metrics || !metrics.project) return;

            const proj = metrics.project;
            const acct = metrics.hosting_account || {};
            const host = metrics.host_server || {};
            const workers = proj.workers || {};
            const workerCount = typeof workers.count === 'number' ? workers.count : null;
            const workerLabel = workerCount !== null ? `${workerCount} worker${workerCount === 1 ? '' : 's'}` : 'Workers: Unavailable';

            const domainBadge = document.getElementById('monitoringDomainBadge');
            if (domainBadge && metrics.domain) {
                domainBadge.textContent = `${metrics.domain} • ${workerLabel}`;
            }

            // 1. Project CPU (sum of workers over interval, % of 1 vCPU)
            const cpuUsageEl = document.getElementById('cpuUsage');
            const cpuProgressBar = document.getElementById('cpuProgressBar');
            const cpuCoresEl = document.getElementById('cpuCores');
            const cpuAccountLimitEl = document.getElementById('cpuAccountLimit');

            const cpuPct = proj.cpu ? proj.cpu.usage_percent : null;
            const cpuStatus = proj.cpu ? proj.cpu.status : 'unavailable';
            const acctCpuLim = typeof acct.cpu_limit_percent === 'number' ? acct.cpu_limit_percent : null;

            if (cpuUsageEl) {
                if (typeof cpuPct === 'number' && Number.isFinite(cpuPct)) {
                    cpuUsageEl.textContent = `${cpuPct.toFixed(2)}%`;
                } else if (cpuStatus === 'calibrating') {
                    cpuUsageEl.textContent = 'Calibrating...';
                } else {
                    cpuUsageEl.textContent = 'Unavailable';
                }
            }
            if (cpuCoresEl) {
                cpuCoresEl.textContent = `${workerLabel} • % of 1 vCPU`;
            }
            if (cpuAccountLimitEl) {
                cpuAccountLimitEl.textContent = acctCpuLim !== null ? `${acctCpuLim.toFixed(0)}% LVE` : 'Unavailable';
            }
            if (cpuProgressBar) {
                cpuProgressBar.className = 'progress-fill cpu-progress';
                if (typeof cpuPct === 'number' && Number.isFinite(cpuPct)) {
                    const barBase = acctCpuLim && acctCpuLim > 0 ? (cpuPct / acctCpuLim) * 100 : cpuPct;
                    const clamped = Math.max(0, Math.min(barBase, 100));
                    cpuProgressBar.style.width = `${clamped}%`;
                    if (barBase > 80) {
                        cpuProgressBar.classList.add('danger');
                    } else if (barBase > 60) {
                        cpuProgressBar.classList.add('warning');
                    }
                } else {
                    cpuProgressBar.style.width = '0%';
                }
            }

            // 2. Project RAM (combined RSS of all matched Flask workers)
            const ramUsageEl = document.getElementById('ramUsage');
            const ramProgressBar = document.getElementById('ramProgressBar');
            const ramUsedEl = document.getElementById('ramUsed');
            const ramThreadsEl = document.getElementById('ramThreads');
            const ramAccountLimitEl = document.getElementById('ramAccountLimit');

            const rssMb = proj.memory ? proj.memory.rss_mb : null;
            const threads = workers.threads;
            const acctMemLim = typeof acct.memory_limit_mb === 'number' ? acct.memory_limit_mb : null;

            if (ramUsageEl) {
                ramUsageEl.textContent = formatMb(rssMb);
            }
            if (ramUsedEl) {
                ramUsedEl.textContent = formatMb(rssMb);
            }
            if (ramThreadsEl) {
                const threadText = typeof threads === 'number' ? `${threads} thread${threads === 1 ? '' : 's'}` : 'Threads: Unavailable';
                ramThreadsEl.textContent = `${workerLabel} • ${threadText}`;
            }
            if (ramAccountLimitEl) {
                ramAccountLimitEl.textContent = acctMemLim !== null ? `${acctMemLim.toFixed(0)} MB` : 'Unavailable';
            }
            if (ramProgressBar) {
                ramProgressBar.className = 'progress-fill ram-progress';
                if (typeof rssMb === 'number' && acctMemLim && acctMemLim > 0) {
                    const pct = Math.max(0, Math.min((rssMb / acctMemLim) * 100, 100));
                    ramProgressBar.style.width = `${pct}%`;
                    if (pct > 80) {
                        ramProgressBar.classList.add('danger');
                    } else if (pct > 60) {
                        ramProgressBar.classList.add('warning');
                    }
                } else {
                    ramProgressBar.style.width = '0%';
                }
            }

            // 3. Project HTTP Bandwidth (Today & Month for Flask HTTP + Apache Static if readable)
            const bandwidthSentEl = document.getElementById('bandwidthSent');
            const bandwidthRecvEl = document.getElementById('bandwidthRecv');
            const bandwidthMonthTotalEl = document.getElementById('bandwidthMonthTotal');
            const bandwidthApacheStaticEl = document.getElementById('bandwidthApacheStatic');
            const bandwidthTotalEl = document.getElementById('bandwidthTotal');
            const networkConnectionsEl = document.getElementById('networkConnections');

            const conn = proj.connections || {};
            if (networkConnectionsEl) {
                const onlinePart = typeof conn.online_users === 'number' ? `${conn.online_users} online` : 'Online: Unavailable';
                const sockPart = typeof conn.worker_sockets === 'number' ? `${conn.worker_sockets} worker sockets` : 'Sockets: Unavailable';
                networkConnectionsEl.textContent = `${onlinePart} • ${sockPart}`;
            }

            const bw = proj.bandwidth || {};
            const flaskBw = bw.flask_http || {};
            const today = flaskBw.today || {};
            const month = flaskBw.month || {};

            if (bandwidthSentEl) {
                bandwidthSentEl.textContent = formatMb(today.sent_mb);
            }
            if (bandwidthRecvEl) {
                bandwidthRecvEl.textContent = formatMb(today.recv_mb);
            }
            if (bandwidthMonthTotalEl) {
                if (typeof month.total_mb === 'number') {
                    bandwidthMonthTotalEl.textContent = `${month.total_mb.toFixed(2)} MB (S ${month.sent_mb.toFixed(2)} / R ${month.recv_mb.toFixed(2)})`;
                } else {
                    bandwidthMonthTotalEl.textContent = 'Unavailable';
                }
            }
            if (bandwidthTotalEl) {
                const todayTotText = typeof today.total_mb === 'number' ? `${today.total_mb.toFixed(2)} MB` : 'Unavailable';
                const storageLabel = metrics.storage_backend || 'unknown';
                bandwidthTotalEl.textContent = `Today Total: ${todayTotText} • Store: ${storageLabel}`;
            }

            const apacheBw = bw.apache_static || {};
            if (bandwidthApacheStaticEl) {
                if (apacheBw.status === 'ok' && apacheBw.today && typeof apacheBw.today.sent_mb === 'number') {
                    const mSent = apacheBw.month && typeof apacheBw.month.sent_mb === 'number' ? `${apacheBw.month.sent_mb.toFixed(2)} MB` : 'Unavailable';
                    bandwidthApacheStaticEl.textContent = `Today ${apacheBw.today.sent_mb.toFixed(2)} MB / Mo ${mSent}`;
                    bandwidthApacheStaticEl.title = apacheBw.note || '';
                } else {
                    bandwidthApacheStaticEl.textContent = 'Unavailable';
                    bandwidthApacheStaticEl.title = apacheBw.reason || 'Apache domlogs not readable';
                }
            }

            // 4. Explicit Scope Breakdown Strip
            const scopeProjectEl = document.getElementById('scopeProjectSummary');
            const scopeAccountEl = document.getElementById('scopeAccountSummary');
            const scopeHostEl = document.getElementById('scopeHostSummary');

            if (scopeProjectEl) {
                const pidList = Array.isArray(workers.pids) && workers.pids.length ? `PIDs: ${workers.pids.join(', ')}` : 'PIDs: Unavailable';
                const reqsToday = typeof today.requests === 'number' ? `${today.requests} reqs today` : 'Requests: Unavailable';
                scopeProjectEl.textContent = `${workerLabel} (${pidList}) • ${reqsToday}`;
            }
            if (scopeAccountEl) {
                if (acct.status === 'ok' || acct.status === 'partial') {
                    const parts = [];
                    parts.push(`CPU: ${typeof acct.cpu_usage_percent === 'number' ? `${acct.cpu_usage_percent}%` : 'Unavailable'}${acctCpuLim !== null ? ` / ${acctCpuLim}%` : ''}`);
                    parts.push(`RAM: ${typeof acct.memory_used_mb === 'number' ? `${acct.memory_used_mb} MB` : 'Unavailable'}${acctMemLim !== null ? ` / ${acctMemLim} MB` : ''}`);
                    if (typeof acct.bandwidth_month_mb === 'number') {
                        parts.push(`Mo BW: ${acct.bandwidth_month_mb.toFixed(2)} MB`);
                    }
                    scopeAccountEl.textContent = parts.join(' • ');
                } else {
                    scopeAccountEl.textContent = 'Unavailable';
                    scopeAccountEl.title = acct.reason || 'Requires cPanel API token';
                }
            }
            if (scopeHostEl) {
                const coresTxt = typeof host.hardware_cores === 'number' ? `${host.hardware_cores} cores` : 'Cores: Unavailable';
                const ramTxt = typeof host.total_memory_gb === 'number' ? `${host.total_memory_gb.toFixed(2)} GB RAM` : 'RAM: Unavailable';
                scopeHostEl.textContent = `${coresTxt} • ${ramTxt} (Not project quota)`;
            }
        }
        
        function refreshSystemMetrics() {
            loadSystemMetrics();
            showNotificationMessage('Refreshing application metrics...', 'info');
        }
        
        // Auto-refresh system metrics every 5 seconds
        let systemMetricsInterval = null;
        
        function startSystemMetricsAutoRefresh() {
            // Load immediately
            loadSystemMetrics();
            
            // Then refresh every 5 seconds
            if (systemMetricsInterval) {
                clearInterval(systemMetricsInterval);
            }
            
            systemMetricsInterval = setInterval(() => {
                loadSystemMetrics();
            }, 5000); // 5 seconds
        }
        
        // Initialize dashboard
        initializeDashboard();

        // Initialize notification panel
        initializeNotificationPanel();
        
        // Start system metrics auto-refresh
        startSystemMetricsAutoRefresh();
        
        
        // Set up auto-refresh every 5 minutes
        setInterval(async () => {
            try {
                await loadDashboardData();
                console.log('Dashboard data refreshed');
            } catch (error) {
                console.error('Error refreshing dashboard data:', error);
            }
        }, 300000); // 5 minutes
        
        // Add refresh button functionality
        document.querySelectorAll('.card-action-btn').forEach(btn => {
            if (btn.dataset.monitoringRefresh === 'true') return;
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const icon = this.querySelector('i').className;
                if (icon.includes('refresh')) {
                    loadDashboardData();
                    showNotificationMessage('Refreshing dashboard data...', 'info');
                }
            });
        });

        // User profile dropdown
        const userProfile = document.getElementById('userProfileDropdown');
        const userDropdown = document.getElementById('userDropdown');
        
        if (userProfile && userDropdown) {
            userProfile.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Check if user is authenticated
                if (!authManager || !authManager.isAuthenticated()) {
                    window.location.href = '/';
                    return;
                }
                
                const user = authManager.getUser();
                if (user) {
                    // Update user info display
                    const userNameElement = document.querySelector('.user-name');
                    const userRoleElement = document.querySelector('.user-role');
                    if (userNameElement) {
                        userNameElement.textContent = `${user.first_name} ${user.last_name}`;
                    }
                    if (userRoleElement) {
                        userRoleElement.textContent = user.user_type === 'admin' ? 'System Administrator' : 'User';
                    }
                }
                
                // Toggle dropdown
                userProfile.classList.toggle('active');
                userDropdown.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!userProfile.contains(e.target) && !userDropdown.contains(e.target)) {
                    userProfile.classList.remove('active');
                    userDropdown.classList.remove('show');
                }
            });
        }

        // Logout function
        function logout() {
            // Close dropdown menu
            if (userProfile && userDropdown) {
                userProfile.classList.remove('active');
                userDropdown.classList.remove('show');
            }
            
            // Show confirmation
            if (confirm('Are you sure you want to logout?')) {
                try {
                    // Clear authentication data and redirect
                    if (authManager && typeof authManager.logout === 'function') {
                        authManager.logout();
                    } else {
                        // Fallback if authManager is not available
                        localStorage.removeItem('prime_property_token');
                        localStorage.removeItem('prime_property_user');
                        window.location.href = '/';
                    }
                } catch (error) {
                    console.error('Error during logout:', error);
                    // Force logout even if there's an error
                    localStorage.removeItem('prime_property_token');
                    localStorage.removeItem('prime_property_user');
                    window.location.href = '/';
                }
            }
        }

        // =========================================================================
        // Admin Add Property Modal & Handlers
        // =========================================================================
        let adminUploadedPropertyImages = [];
        let _adminImgUploadPromise = null;

        function _getAdminAuthHeaders(extraHeaders = {}) {
            const headers = Object.assign({}, extraHeaders);
            const token = (typeof authManager !== 'undefined') ? authManager.getToken() : null;
            if (token && token !== 'null' && token !== 'undefined') {
                headers['Authorization'] = `Bearer ${token}`;
            }
            return headers;
        }

        async function _uploadAdminMediaFile(file) {
            const fd = new FormData();
            fd.append('file', file);
            const res = await fetch('/api/properties/upload-media', {
                method: 'POST',
                headers: _getAdminAuthHeaders(),
                credentials: 'same-origin',
                body: fd
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data || !data.url) {
                throw new Error(data.detail || data.error || `Failed to upload ${file.name}`);
            }
            return data.url;
        }

        function renderAdminPropertyImagePreviews() {
            const grid = document.getElementById('adminPropImagesPreview');
            if (!grid) return;
            grid.innerHTML = adminUploadedPropertyImages.map((url, idx) => `
                <div style="position: relative; width: 72px; height: 54px; border-radius: 8px; overflow: hidden; border: 1px solid rgba(212,175,55,0.4);">
                    <img src="${url}" alt="Property preview" style="width: 100%; height: 100%; object-fit: cover;">
                    <button type="button" onclick="removeAdminUploadedImage(${idx})" title="Remove image" style="position: absolute; top: 2px; right: 2px; width: 18px; height: 18px; border-radius: 50%; border: none; background: rgba(0,0,0,0.75); color: #fff; font-size: 11px; line-height: 1; cursor: pointer;">&times;</button>
                    ${idx === 0 ? '<span style="position: absolute; bottom: 0; left: 0; right: 0; background: rgba(212,175,55,0.88); color: #000; font-size: 8px; font-weight: 800; text-align: center; text-transform: uppercase;">Cover</span>' : ''}
                </div>
            `).join('');
        }

        function removeAdminUploadedImage(idx) {
            adminUploadedPropertyImages.splice(idx, 1);
            renderAdminPropertyImagePreviews();
        }

        async function loadAdminPropertyOwners() {
            const selectEl = document.getElementById('adminPropOwnerSelect');
            if (!selectEl) return;

            const currentUser = (typeof authManager !== 'undefined') ? authManager.getUser() : null;
            const options = [];
            if (currentUser && currentUser.id) {
                const fullName = `${currentUser.first_name || ''} ${currentUser.last_name || ''}`.trim() || currentUser.email || 'Admin';
                options.push(`<option value="${currentUser.id}">${fullName} (You / ${currentUser.user_type || 'admin'})</option>`);
            }

            try {
                const res = await fetch('/api/users/?include_admins=true&limit=200', {
                    headers: _getAdminAuthHeaders(),
                    credentials: 'same-origin'
                });
                if (res.ok) {
                    const users = await res.json();
                    users.forEach(u => {
                        if (currentUser && u.id === currentUser.id) return;
                        const role = (u.user_type || '').toLowerCase();
                        if (role === 'owner' || role === 'admin' || role === 'consultant' || u.is_admin) {
                            const label = `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.email;
                            options.push(`<option value="${u.id}">${label} (${u.email} • ${u.user_type || 'user'})</option>`);
                        }
                    });
                }
            } catch (err) {
                console.warn('Could not load property owner choices:', err);
            }

            selectEl.innerHTML = options.length > 0 ? options.join('') : '<option value="">Current Authenticated Admin</option>';
        }

        const adminPriceEnhancer = (typeof PrimePriceParser !== 'undefined')
            ? PrimePriceParser.attach({ inputId: 'adminPropPrice', feedbackId: 'adminPropPriceFeedback', formId: 'adminAddPropertyForm' })
            : null;
        const adminOfficeController = (typeof PrimePropertySpecs !== 'undefined')
            ? PrimePropertySpecs.attachForm({
                prefix: 'adminAdd',
                typeSelectId: 'adminPropType',
                bedroomsInputId: 'adminPropBeds',
                bathroomsInputId: 'adminPropBaths',
                areaInputId: 'adminPropArea',
                priceInputId: 'adminPropPrice',
                mountBeforeId: 'adminPropMediaSection',
                mountInsideGrid: true,
                gridSpanFull: true,
                clearPrefilledDefaults: true
            })
            : null;
        const adminLocationController = (typeof PrimeLocationHelper !== 'undefined')
            ? PrimeLocationHelper.attachLocationForm({
                countrySelectId: 'adminPropCountry',
                stateSelectId: 'adminPropState',
                stateLabelId: 'adminPropStateLabel',
                cityInputId: 'adminPropCity',
                cityDatalistId: 'adminPropCitySuggestions',
                localityInputId: 'adminPropLocality',
                zipInputId: 'adminPropZipCode',
                zipLabelId: 'adminPropZipLabel',
                zipErrorId: 'adminPropZipError',
            })
            : null;

        function openAdminAddPropertyModal() {
            const modal = document.getElementById('adminAddPropertyModal');
            if (!modal) return;
            const form = document.getElementById('adminAddPropertyForm');
            if (form) form.reset();
            if (adminPriceEnhancer) adminPriceEnhancer.resetFeedback();
            if (adminOfficeController) adminOfficeController.reset();
            if (adminLocationController) adminLocationController.reset();
            adminUploadedPropertyImages = [];
            renderAdminPropertyImagePreviews();
            const imgInput = document.getElementById('adminPropImageFiles');
            if (imgInput) imgInput.value = '';
            const vidInput = document.getElementById('adminPropVideoFile');
            if (vidInput) vidInput.value = '';
            modal.style.display = 'flex';
            loadAdminPropertyOwners();
        }

        function closeAdminAddPropertyModal() {
            const modal = document.getElementById('adminAddPropertyModal');
            if (modal) modal.style.display = 'none';
        }

        async function _uploadAdminSelectedImages(options = {}) {
            const throwOnError = Boolean(options && options.throwOnError);
            const silentIfEmpty = Boolean(options && options.silentIfEmpty);
            if (_adminImgUploadPromise) {
                await _adminImgUploadPromise;
            }
            const input = document.getElementById('adminPropImageFiles');
            const files = input ? Array.from(input.files || []) : [];
            if (files.length === 0) {
                if (!silentIfEmpty) {
                    showNotificationMessage('Please select image file(s) first.', 'info');
                }
                return true;
            }

            const task = (async () => {
                let uploadedCount = 0;
                const errors = [];
                for (const file of files) {
                    try {
                        const url = await _uploadAdminMediaFile(file);
                        if (!adminUploadedPropertyImages.includes(url)) {
                            adminUploadedPropertyImages.push(url);
                        }
                        uploadedCount += 1;
                        renderAdminPropertyImagePreviews();
                    } catch (err) {
                        console.error('Image upload error:', err);
                        errors.push(err.message || `Failed to upload ${file.name}`);
                    }
                }
                if (errors.length > 0) {
                    throw new Error(errors[0]);
                }
                if (uploadedCount > 0) {
                    if (input) input.value = '';
                    showNotificationMessage(`Uploaded ${uploadedCount} property image(s).`, 'success');
                }
                return true;
            })();

            _adminImgUploadPromise = task;
            try {
                return await task;
            } catch (err) {
                showNotificationMessage(err.message || 'Failed to upload image(s)', 'error');
                if (throwOnError) throw err;
                return false;
            } finally {
                _adminImgUploadPromise = null;
            }
        }

        async function uploadAdminPropertyImages() {
            return _uploadAdminSelectedImages({ throwOnError: false, silentIfEmpty: false });
        }

        const adminImgFileInputEl = document.getElementById('adminPropImageFiles');
        if (adminImgFileInputEl) {
            adminImgFileInputEl.addEventListener('change', function() {
                if (this.files && this.files.length > 0) {
                    _uploadAdminSelectedImages({ throwOnError: false, silentIfEmpty: true });
                }
            });
        }

        async function uploadAdminPropertyVideo(options = {}) {
            const throwOnError = Boolean(options && options.throwOnError);
            const silentIfEmpty = Boolean(options && options.silentIfEmpty);
            const input = document.getElementById('adminPropVideoFile');
            const file = input && input.files ? input.files[0] : null;
            if (!file) {
                if (!silentIfEmpty) showNotificationMessage('Please select a video file first.', 'info');
                return true;
            }
            try {
                const videoUrl = await _uploadAdminMediaFile(file);
                const vidUrlEl = document.getElementById('adminPropVideoUrl');
                if (vidUrlEl) vidUrlEl.value = videoUrl;
                if (input) input.value = '';
                showNotificationMessage('Property video uploaded successfully.', 'success');
                return true;
            } catch (err) {
                console.error('Video upload error:', err);
                showNotificationMessage(err.message || 'Error uploading video', 'error');
                if (throwOnError) throw err;
                return false;
            }
        }

        async function submitAdminNewProperty(e) {
            e.preventDefault();
            const submitBtn = document.getElementById('adminPropSubmitBtn');
            const origLabel = submitBtn ? submitBtn.textContent : 'Publish Property';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Uploading & Publishing...';
            }

            try {
                await _uploadAdminSelectedImages({ throwOnError: true, silentIfEmpty: true });
                await uploadAdminPropertyVideo({ throwOnError: true, silentIfEmpty: true });

                const imageUrlInput = (document.getElementById('adminPropImageUrl')?.value || '').trim();
                const extraUrls = imageUrlInput
                    ? imageUrlInput.split(/[\r\n,]+/).map(s => s.trim()).filter(Boolean)
                    : [];
                const imageUrls = Array.from(new Set([...adminUploadedPropertyImages, ...extraUrls]));

                const ownerVal = document.getElementById('adminPropOwnerSelect')?.value;
                const videoVal = (document.getElementById('adminPropVideoUrl')?.value || '').trim();

                let parsedAdminPrice = null;
                if (adminPriceEnhancer) {
                    parsedAdminPrice = adminPriceEnhancer.validateAndGetValue();
                    if (parsedAdminPrice === null) {
                        throw new Error(adminPriceEnhancer.input?.validationMessage || 'Please enter a valid property price.');
                    }
                } else {
                    parsedAdminPrice = parseFloat(document.getElementById('adminPropPrice')?.value);
                    if (!Number.isFinite(parsedAdminPrice) || parsedAdminPrice <= 0) {
                        throw new Error('Please enter a valid positive price.');
                    }
                }

                if (adminLocationController) {
                    const locCheck = adminLocationController.validate();
                    if (!locCheck.valid) {
                        throw new Error(locCheck.error);
                    }
                }
                const locVals = adminLocationController ? adminLocationController.getValues() : {};
                const officeFields = adminOfficeController ? adminOfficeController.collectPayload() : null;
                const payload = {
                    title: (document.getElementById('adminPropTitle')?.value || '').trim(),
                    property_type: document.getElementById('adminPropType')?.value || 'RESIDENTIAL',
                    listing_type: document.getElementById('adminPropListingType')?.value || 'sale',
                    price: parsedAdminPrice,
                    address: (document.getElementById('adminPropAddress')?.value || '').trim(),
                    country: locVals.country !== undefined ? locVals.country : null,
                    locality: locVals.locality !== undefined ? locVals.locality : null,
                    city: locVals.city || (document.getElementById('adminPropCity')?.value || '').trim(),
                    state: locVals.state || (document.getElementById('adminPropState')?.value || '').trim(),
                    zip_code: locVals.zip_code || (document.getElementById('adminPropZipCode')?.value || '').trim() || '00000',
                    bedrooms: officeFields ? officeFields.bedrooms : (document.getElementById('adminPropBeds')?.value ? parseInt(document.getElementById('adminPropBeds').value, 10) : null),
                    bathrooms: officeFields ? officeFields.bathrooms : (document.getElementById('adminPropBaths')?.value ? parseInt(document.getElementById('adminPropBaths').value, 10) : null),
                    area_sqft: officeFields ? officeFields.area_sqft : (document.getElementById('adminPropArea')?.value ? parseFloat(document.getElementById('adminPropArea').value) : null),
                    ...(officeFields ? {
                        super_builtup_area: officeFields.super_builtup_area,
                        carpet_area: officeFields.carpet_area,
                        area_basis: officeFields.area_basis,
                        price_per_sqft: officeFields.price_per_sqft,
                        developer_name: officeFields.developer_name,
                        project_name: officeFields.project_name,
                        floor_number: officeFields.floor_number,
                        total_floors: officeFields.total_floors,
                        possession_status: officeFields.possession_status,
                        floor_info: officeFields.floor_info,
                        facing: officeFields.facing,
                        lifts_count: officeFields.lifts_count,
                        transaction_type: officeFields.transaction_type,
                        car_parking_count: officeFields.car_parking_count,
                        car_parking_type: officeFields.car_parking_type,
                        car_parking: officeFields.car_parking,
                        furnishing_status: officeFields.furnishing_status,
                        workstations: officeFields.workstations,
                        cabins: officeFields.cabins,
                        meeting_rooms: officeFields.meeting_rooms,
                        office_amenities: officeFields.office_amenities
                    } : {}),
                    description: (document.getElementById('adminPropDescription')?.value || '').trim() || null,
                    image_urls: imageUrls,
                    video_url: videoVal || null,
                    foreign_buyer_eligible: Boolean(document.getElementById('adminPropForeignEligible')?.checked),
                    is_available: Boolean(document.getElementById('adminPropAvailable')?.checked)
                };
                if (ownerVal) {
                    payload.owner_id = parseInt(ownerVal, 10);
                }

                const res = await fetch('/api/properties/', {
                    method: 'POST',
                    headers: _getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
                    credentials: 'same-origin',
                    body: JSON.stringify(payload)
                });
                const resData = await res.json().catch(() => ({}));
                if (!res.ok) {
                    throw new Error(resData.detail || resData.error || `Failed to create property (HTTP ${res.status})`);
                }

                closeAdminAddPropertyModal();
                showNotificationMessage(`Property "${resData.title || payload.title}" added successfully!`, 'success');
                await loadDashboardData();
            } catch (err) {
                console.error('Error creating property:', err);
                showNotificationMessage(err.message || 'Failed to create property', 'error');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = origLabel;
                }
            }
        }

        const adminAddPropModalEl = document.getElementById('adminAddPropertyModal');
        if (adminAddPropModalEl) {
            adminAddPropModalEl.addEventListener('click', function(e) {
                if (e.target === this) closeAdminAddPropertyModal();
            });
        }

        // Admin Dashboard Background Slider Rotation (Exact Home Page Timing & Transition)
        (function initAdminDashboardHeroSlider() {
            const slides = document.querySelectorAll('.admin-hero-slide');
            if (!slides || slides.length === 0) return;
            let currentSlide = 0;
            const slideDuration = 3500; // 3.5 seconds matching Home Page

            function nextSlide() {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }

            setInterval(nextSlide, slideDuration);
        })();
