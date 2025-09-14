// Advanced Logging System for RPA Testing Website

document.addEventListener('DOMContentLoaded', function () {
    // Log Management System
    class LogManager {
        constructor() {
            this.logs = [];
            this.filteredLogs = [];
            this.currentFilter = 'all';
            this.searchTerm = '';
            this.initializeElements();
            this.bindEvents();
            this.updateStats();
        }

        initializeElements() {
            this.logsContainer = document.getElementById('logs-content');
            this.searchInput = document.getElementById('log-search');
            this.filterSelect = document.getElementById('log-filter');
            this.totalCount = document.getElementById('total-logs');
            this.successCount = document.getElementById('success-count');
            this.errorCount = document.getElementById('error-count');
            this.warningCount = document.getElementById('warning-count');
        }

        bindEvents() {
            // Search functionality
            this.searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value.toLowerCase();
                this.updateDisplay();
            });

            // Filter functionality
            this.filterSelect.addEventListener('change', (e) => {
                this.currentFilter = e.target.value;
                this.updateDisplay();
            });

            // Export button
            document.getElementById('export-logs').addEventListener('click', () => {
                this.exportLogs();
            });

            // Clear buttons
            document.getElementById('clear-success').addEventListener('click', () => {
                this.clearLogsByType('SUCCESS');
            });

            document.getElementById('clear-errors').addEventListener('click', () => {
                this.clearLogsByType('ERROR');
            });

            document.getElementById('clear-warnings').addEventListener('click', () => {
                this.clearLogsByType('WARNING');
            });

            document.getElementById('clear-all').addEventListener('click', () => {
                this.clearAllLogs();
            });

            // Log entry click to expand/collapse
            this.logsContainer.addEventListener('click', (e) => {
                if (e.target.closest('.log-entry')) {
                    e.target.closest('.log-entry').classList.toggle('expanded');
                }
            });
        }

        addLog(action, details = '', status = 'SUCCESS', type = 'general') {
            const timestamp = new Date().toLocaleString();
            const id = Date.now() + Math.random();

            const logEntry = {
                id,
                timestamp,
                action,
                details,
                status,
                type,
                userAgent: navigator.userAgent,
                url: window.location.href,
                sessionId: this.getSessionId()
            };

            this.logs.unshift(logEntry); // Add to beginning for newest first
            this.updateDisplay();
            this.updateStats();

            // Auto-scroll to top for new logs
            this.logsContainer.scrollTop = 0;

            return logEntry;
        }

        getSessionId() {
            if (!sessionStorage.getItem('rpa-session-id')) {
                sessionStorage.setItem('rpa-session-id', Date.now().toString());
            }
            return sessionStorage.getItem('rpa-session-id');
        }

        updateDisplay() {
            this.filteredLogs = this.logs.filter(log => this.matchesFilter(log));
            this.renderLogs();
        }

        matchesFilter(log) {
            // Search filter
            if (this.searchTerm) {
                const searchText = `${log.action} ${log.details} ${log.type}`.toLowerCase();
                if (!searchText.includes(this.searchTerm)) {
                    return false;
                }
            }

            // Type filter
            if (this.currentFilter !== 'all') {
                if (this.currentFilter === 'success' && log.status !== 'SUCCESS') return false;
                if (this.currentFilter === 'error' && log.status !== 'ERROR') return false;
                if (this.currentFilter === 'warning' && log.status !== 'WARNING') return false;
                if (this.currentFilter === 'button' && !log.action.includes('Button') && !log.action.includes('button')) return false;
                if (this.currentFilter === 'input' && !log.action.includes('Input') && !log.action.includes('input')) return false;
                if (this.currentFilter === 'navigation' && !log.action.includes('Navigation') && !log.action.includes('navigation')) return false;
                if (this.currentFilter === 'checkbox' && !log.action.includes('Checkbox') && !log.action.includes('checkbox')) return false;
                if (this.currentFilter === 'slider' && !log.action.includes('Slider') && !log.action.includes('slider')) return false;
                if (this.currentFilter === 'radio' && !log.action.includes('Radio') && !log.action.includes('radio')) return false;
                if (this.currentFilter === 'color' && !log.action.includes('Color') && !log.action.includes('color')) return false;
                if (this.currentFilter === 'toggle' && !log.action.includes('Toggle') && !log.action.includes('toggle')) return false;
            }

            return true;
        }

        renderLogs() {
            if (this.filteredLogs.length === 0) {
                this.logsContainer.innerHTML = `
                    <div class="empty-logs">
                        ${this.logs.length === 0 ? 'Activity logs will appear here...<br>Start interacting with elements to see real-time logging!' : 'No logs match your current search/filter criteria.'}
                    </div>
                `;
                return;
            }

            // Group logs by type for better organization
            const groupedLogs = this.groupLogsByType(this.filteredLogs);
            let logHTML = '';

            for (const [groupType, logs] of Object.entries(groupedLogs)) {
                // Add group header
                logHTML += `
                    <div class="log-group-header">
                        <span class="group-icon">${this.getGroupIcon(groupType)}</span>
                        <span class="group-title">${this.getGroupTitle(groupType)}</span>
                        <span class="group-count">${logs.length}</span>
                    </div>
                `;

                // Add logs in this group
                logs.forEach(log => {
                    logHTML += `
                        <div class="log-entry ${log.status.toLowerCase()}" data-log-id="${log.id}">
                            <span class="log-timestamp">${log.timestamp.split(' ')[1] || log.timestamp}</span>
                            <span class="log-type">${this.getTypeIcon(log.type)}</span>
                            <span class="log-message">
                                <strong>${log.action}</strong>${log.details ? ': ' + log.details : ''}
                            </span>
                            <span class="log-expand">▼</span>
                            <div class="log-details">
                                <div><strong>Status:</strong> <span>${log.status}</span></div>
                                <div><strong>Type:</strong> <span>${log.type}</span></div>
                                <div><strong>Session ID:</strong> <span>${log.sessionId}</span></div>
                                <div><strong>URL:</strong> <span>${log.url}</span></div>
                                <div><strong>User Agent:</strong> <span>${log.userAgent.substring(0, 60)}...</span></div>
                                <div><strong>Full Timestamp:</strong> <span>${log.timestamp}</span></div>
                            </div>
                        </div>
                    `;
                });
            }

            this.logsContainer.innerHTML = logHTML;
        }

        groupLogsByType(logs) {
            const groups = {
                'user-interactions': [],
                'navigation': [],
                'system': [],
                'errors': []
            };

            logs.forEach(log => {
                if (log.type === 'navigation') {
                    groups['navigation'].push(log);
                } else if (log.status === 'ERROR') {
                    groups['errors'].push(log);
                } else if (log.type === 'system') {
                    groups['system'].push(log);
                } else {
                    groups['user-interactions'].push(log);
                }
            });

            // Remove empty groups
            return Object.fromEntries(
                Object.entries(groups).filter(([key, value]) => value.length > 0)
            );
        }

        getGroupIcon(groupType) {
            const icons = {
                'user-interactions': '🎮',
                'navigation': '🧭',
                'system': '⚙️',
                'errors': '🚨'
            };
            return icons[groupType] || '📝';
        }

        getGroupTitle(groupType) {
            const titles = {
                'user-interactions': 'USER INTERACTIONS',
                'navigation': 'NAVIGATION',
                'system': 'SYSTEM',
                'errors': 'ERRORS & WARNINGS'
            };
            return titles[groupType] || groupType.toUpperCase();
        }

        getTypeIcon(type) {
            const icons = {
                'button': '🔘',
                'input': '📝',
                'navigation': '🧭',
                'checkbox': '☑️',
                'slider': '🎚️',
                'radio': '🔘',
                'color': '🎨',
                'toggle': '🔄',
                'link': '🔗',
                'general': '📝'
            };
            return icons[type] || '📝';
        }

        updateStats() {
            const total = this.logs.length;
            const success = this.logs.filter(log => log.status === 'SUCCESS').length;
            const error = this.logs.filter(log => log.status === 'ERROR').length;
            const warning = this.logs.filter(log => log.status === 'WARNING').length;

            this.totalCount.textContent = total;
            this.successCount.textContent = success;
            this.errorCount.textContent = error;
            this.warningCount.textContent = warning;
        }

        clearLogsByType(status) {
            this.logs = this.logs.filter(log => log.status !== status);
            this.updateDisplay();
            this.updateStats();
            this.addLog('System', `Cleared all ${status.toLowerCase()} logs`, 'SUCCESS', 'system');
        }

        clearAllLogs() {
            this.logs = [];
            this.updateDisplay();
            this.updateStats();
            this.addLog('System', 'All logs cleared', 'SUCCESS', 'system');
        }

        exportLogs() {
            if (this.logs.length === 0) {
                alert('No logs to export!');
                return;
            }

            // Create CSV headers
            const headers = [
                'Timestamp',
                'Status',
                'Type',
                'Action',
                'Details',
                'Session ID',
                'URL',
                'User Agent'
            ];

            // Convert logs to CSV format
            const csvData = this.logs.map(log => [
                `"${log.timestamp}"`,
                `"${log.status}"`,
                `"${log.type}"`,
                `"${log.action.replace(/"/g, '""')}"`, // Escape quotes in CSV
                `"${(log.details || '').replace(/"/g, '""')}"`, // Escape quotes in CSV
                `"${log.sessionId}"`,
                `"${log.url}"`,
                `"${log.userAgent.replace(/"/g, '""')}"` // Escape quotes in CSV
            ]);

            // Combine headers and data
            const csvContent = [headers, ...csvData]
                .map(row => row.join(','))
                .join('\n');

            // Create CSV blob and download
            const csvBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const csvUri = URL.createObjectURL(csvBlob);

            const exportFileDefaultName = `rpa-test-logs-${new Date().toISOString().split('T')[0]}.csv`;

            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', csvUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();

            // Clean up the object URL
            setTimeout(() => URL.revokeObjectURL(csvUri), 100);

            // Log the export action
            this.addLog('System', `Exported ${this.logs.length} logs to CSV`, 'SUCCESS', 'system');
        }
    }

    // Initialize the log manager
    const logManager = new LogManager();

    // Function to log actions (now uses the log manager)
    function logAction(action, details = '', status = 'SUCCESS', type = 'general') {
        return logManager.addLog(action, details, status, type);
    }

    // Navigation links
    document.getElementById('home-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Navigation', 'Home link clicked', 'SUCCESS', 'navigation');
    });

    document.getElementById('login-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Navigation', 'Login link clicked', 'SUCCESS', 'navigation');
    });

    document.getElementById('register-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Navigation', 'Register link clicked', 'SUCCESS', 'navigation');
    });

    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    searchButton.addEventListener('click', function () {
        const query = searchInput.value.trim();
        if (query) {
            logAction('Search', `Query: "${query}"`, 'SUCCESS', 'input');
        } else {
            logAction('Search', 'Empty search attempted', 'WARNING', 'input');
        }
    });

    // Enter key support for search
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });

    // Action buttons
    document.getElementById('craft-button').addEventListener('click', function () {
        logAction('Button Click', 'Craft Item button pressed', 'SUCCESS', 'button');
    });

    document.getElementById('mine-button').addEventListener('click', function () {
        logAction('Button Click', 'Mine Block button pressed', 'SUCCESS', 'button');
    });

    document.getElementById('build-button').addEventListener('click', function () {
        logAction('Button Click', 'Build Structure button pressed', 'SUCCESS', 'button');
    });

    document.getElementById('explore-button').addEventListener('click', function () {
        logAction('Button Click', 'Explore World button pressed', 'SUCCESS', 'button');
    });

    // Checkboxes
    const checkboxes = ['creative-mode', 'hardcore-mode', 'peaceful-mode'];

    checkboxes.forEach(id => {
        const checkbox = document.getElementById(id);
        checkbox.addEventListener('change', function () {
            const label = this.parentElement.textContent.trim();
            const status = this.checked ? 'checked' : 'unchecked';
            logAction('Checkbox', `${label} ${status}`, 'SUCCESS', 'checkbox');
        });
    });

    // Dropdown
    const worldSelect = document.getElementById('world-type');

    worldSelect.addEventListener('change', function () {
        const selectedValue = this.value;
        if (selectedValue) {
            logAction('Dropdown', `World type selected: ${selectedValue}`, 'SUCCESS', 'input');
        } else {
            logAction('Dropdown', 'No world type selected', 'WARNING', 'input');
        }
    });

    // Text input and submit
    const playerNameInput = document.getElementById('player-name');
    const submitNameButton = document.getElementById('submit-name');

    submitNameButton.addEventListener('click', function () {
        const playerName = playerNameInput.value.trim();
        if (playerName) {
            logAction('Text Input', `Player name submitted: ${playerName}`, 'SUCCESS', 'input');
        } else {
            logAction('Text Input', 'Empty name submission attempted', 'WARNING', 'input');
        }
    });

    // Enter key support for player name
    playerNameInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            submitNameButton.click();
        }
    });

    // Action links
    document.getElementById('inventory-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Link Click', 'Inventory link clicked', 'SUCCESS', 'link');
    });

    document.getElementById('crafting-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Link Click', 'Crafting Table link clicked', 'SUCCESS', 'link');
    });

    document.getElementById('settings-link').addEventListener('click', function (e) {
        e.preventDefault();
        logAction('Link Click', 'Settings link clicked', 'SUCCESS', 'link');
    });

    // Sliders
    const volumeSlider = document.getElementById('volume-slider');
    const volumeValue = document.getElementById('volume-value');

    volumeSlider.addEventListener('input', function () {
        volumeValue.textContent = this.value;
        logAction('Slider', `Volume changed to ${this.value}`, 'SUCCESS', 'slider');
    });

    const brightnessSlider = document.getElementById('brightness-slider');
    const brightnessValue = document.getElementById('brightness-value');

    brightnessSlider.addEventListener('input', function () {
        brightnessValue.textContent = this.value;
        logAction('Slider', `Brightness changed to ${this.value}`, 'SUCCESS', 'slider');
    });

    // Radio buttons
    const radioButtons = document.querySelectorAll('input[name="difficulty"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function () {
            if (this.checked) {
                logAction('Radio Button', `Difficulty selected: ${this.value}`, 'SUCCESS', 'radio');
            }
        });
    });

    // Color picker
    const colorPicker = document.getElementById('block-color');
    const colorDisplay = document.getElementById('color-display');

    colorPicker.addEventListener('input', function () {
        colorDisplay.style.backgroundColor = this.value;
        logAction('Color Picker', `Color changed to ${this.value}`, 'SUCCESS', 'color');
    });

    // Toggles
    const toggles = ['sound-toggle', 'music-toggle', 'particles-toggle'];
    toggles.forEach(id => {
        const toggle = document.getElementById(id);
        toggle.addEventListener('change', function () {
            const label = this.parentElement.textContent.trim();
            const status = this.checked ? 'enabled' : 'disabled';
            logAction('Toggle', `${label} ${status}`, 'SUCCESS', 'toggle');
        });
    });

    // BROKEN ELEMENTS - These should show error messages
    const brokenElements = [
        'broken-search-button', 'broken-craft-button', 'broken-mine-button',
        'broken-build-button', 'broken-explore-button', 'broken-submit-name',
        'broken-inventory-link', 'broken-crafting-link', 'broken-settings-link'
    ];

    // Broken sliders (disabled, no events needed)
    // Broken radio buttons (disabled, no events needed)
    // Broken color picker (disabled, no events needed)
    // Broken progress bars (static, no events needed)
    // Broken toggles (disabled, no events needed)

    brokenElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('click', function (e) {
                e.preventDefault();
                const elementName = this.textContent || this.id.replace('broken-', '').replace('-', ' ');
                logAction('BROKEN ELEMENT', `${elementName} - This element is intentionally broken`, 'ERROR', 'general');
            });
        }
    });

    // Broken checkboxes
    const brokenCheckboxes = ['broken-checkbox-1', 'broken-checkbox-2', 'broken-checkbox-3'];
    brokenCheckboxes.forEach(id => {
        const checkbox = document.getElementById(id);
        if (checkbox) {
            checkbox.addEventListener('change', function () {
                const label = this.parentElement.textContent.trim();
                logAction('BROKEN CHECKBOX', `${label} - This checkbox is intentionally broken`, 'ERROR', 'checkbox');
                // Reset the checkbox since it's broken
                setTimeout(() => {
                    this.checked = false;
                }, 100);
            });
        }
    });

    // Broken dropdown
    const brokenWorldSelect = document.getElementById('broken-world-type');
    if (brokenWorldSelect) {
        brokenWorldSelect.addEventListener('change', function () {
            logAction('BROKEN DROPDOWN', 'This dropdown is intentionally broken', 'ERROR', 'input');
            // Reset to default
            setTimeout(() => {
                this.value = '';
            }, 100);
        });
    }

    // Broken text input
    const brokenPlayerNameInput = document.getElementById('broken-player-name');
    if (brokenPlayerNameInput) {
        brokenPlayerNameInput.addEventListener('input', function () {
            logAction('BROKEN INPUT', 'This input field is intentionally broken', 'ERROR', 'input');
            // Clear the input since it's broken
            setTimeout(() => {
                this.value = '';
            }, 100);
        });
    }

    // Initial log
    logAction('Page Load', '🎮 Minecraft RPA Test World loaded successfully! Created by Om Kharche 22BRS1163 & Robin Roy 22BRS1114 for UI Path testing. Working elements: 🟢 | Broken elements: 🔴', 'SUCCESS', 'system');
});
