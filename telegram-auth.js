// ===== Telegram WebApp Authentication =====

const TelegramAuth = {
    // Check if running inside Telegram WebApp
    isTelegramWebApp() {
        return window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe;
    },

    // Get Telegram WebApp instance
    getWebApp() {
        return window.Telegram?.WebApp;
    },

    // Get user data from Telegram
    getUserData() {
        if (!this.isTelegramWebApp()) {
            return null;
        }

        const webApp = this.getWebApp();
        const initData = webApp.initDataUnsafe;

        if (!initData || !initData.user) {
            return null;
        }

        const user = initData.user;
        
        return {
            id: user.id,
            name: user.first_name + (user.last_name ? ' ' + user.last_name : ''),
            username: user.username || null,
            avatar: user.photo_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}&backgroundColor=b6e3f4`,
            type: 'telegram',
            telegramId: user.id,
            isBot: user.is_bot || false,
            languageCode: user.language_code || 'ru',
            authDate: initData.auth_date,
            hash: initData.hash
        };
    },

    // Initialize Telegram WebApp
    init() {
        if (!this.isTelegramWebApp()) {
            return false;
        }

        const webApp = this.getWebApp();
        
        // Expand WebApp to full screen
        webApp.expand();
        
        // Set header color to match app
        webApp.setHeaderColor('#0a0a0f');
        webApp.setBackgroundColor('#0a0a0f');
        
        // Enable closing confirmation if needed
        webApp.enableClosingConfirmation();
        
        // Setup MainButton if needed
        if (webApp.MainButton) {
            webApp.MainButton.setParams({
                text: 'СКАЧАТЬ',
                color: '#6366f1',
                textColor: '#ffffff'
            });
        }

        return true;
    },

    // Auto-login user from Telegram
    autoLogin() {
        const userData = this.getUserData();
        
        if (!userData) {
            return null;
        }

        // Add additional data
        const fullUserData = {
            ...userData,
            joinedDate: new Date().toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            downloads: [],
            favorites: [],
            downloadsCount: 0,
            isTelegramUser: true
        };

        // Save to localStorage
        localStorage.setItem('user', JSON.stringify(fullUserData));
        localStorage.setItem('telegramAuth', JSON.stringify({
            timestamp: Date.now(),
            userId: userData.id
        }));

        return fullUserData;
    },

    // Check if user is authenticated via Telegram
    isAuthenticated() {
        const user = localStorage.getItem('user');
        const telegramAuth = localStorage.getItem('telegramAuth');
        
        if (!user || !telegramAuth) {
            return false;
        }

        try {
            const userData = JSON.parse(user);
            const authData = JSON.parse(telegramAuth);
            
            // Check if auth is recent (within 30 days)
            const thirtyDays = 30 * 24 * 60 * 60 * 1000;
            const isRecent = (Date.now() - authData.timestamp) < thirtyDays;
            
            return userData.type === 'telegram' && isRecent;
        } catch {
            return false;
        }
    },

    // Get current user
    getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch {
            return null;
        }
    },

    // Logout
    logout() {
        localStorage.removeItem('user');
        localStorage.removeItem('telegramAuth');
        
        // Close WebApp if in Telegram
        if (this.isTelegramWebApp()) {
            this.getWebApp().close();
        }
    },

    // Show Telegram MainButton
    showMainButton(text, onClick) {
        const webApp = this.getWebApp();
        if (!webApp || !webApp.MainButton) return;

        webApp.MainButton.setText(text || 'ГОТОВО');
        webApp.MainButton.onClick(onClick || (() => webApp.close()));
        webApp.MainButton.show();
    },

    // Hide MainButton
    hideMainButton() {
        const webApp = this.getWebApp();
        if (!webApp || !webApp.MainButton) return;
        webApp.MainButton.hide();
    },

    // Send data back to Telegram bot
    sendData(data) {
        const webApp = this.getWebApp();
        if (!webApp) return;
        
        webApp.sendData(JSON.stringify(data));
    },

    // Show popup
    showPopup(params) {
        const webApp = this.getWebApp();
        if (!webApp) return;
        
        webApp.showPopup({
            title: params.title || 'Project Store',
            message: params.message || '',
            buttons: params.buttons || [{ id: 'ok', text: 'OK', type: 'default' }]
        });
    },

    // Show scan QR popup
    showScanQrPopup(params) {
        const webApp = this.getWebApp();
        if (!webApp) return;
        
        webApp.showScanQrPopup(params);
    },

    // Haptic feedback
    hapticFeedback(type) {
        const webApp = this.getWebApp();
        if (!webApp || !webApp.HapticFeedback) return;
        
        const feedbackType = type || 'light';
        webApp.HapticFeedback.impactOccurred(feedbackType);
    },

    // Cloud storage (key-value storage synced with Telegram)
    cloudStorage: {
        async setItem(key, value) {
            const webApp = TelegramAuth.getWebApp();
            if (!webApp || !webApp.CloudStorage) return false;
            
            return new Promise((resolve) => {
                webApp.CloudStorage.setItem(key, value, (error, success) => {
                    resolve(!error && success);
                });
            });
        },

        async getItem(key) {
            const webApp = TelegramAuth.getWebApp();
            if (!webApp || !webApp.CloudStorage) return null;
            
            return new Promise((resolve) => {
                webApp.CloudStorage.getItem(key, (error, value) => {
                    resolve(error ? null : value);
                });
            });
        },

        async removeItem(key) {
            const webApp = TelegramAuth.getWebApp();
            if (!webApp || !webApp.CloudStorage) return false;
            
            return new Promise((resolve) => {
                webApp.CloudStorage.removeItem(key, (error, success) => {
                    resolve(!error && success);
                });
            });
        }
    }
};

// ===== Non-Telegram Gate Page =====

function showTelegramGate() {
    const gateHTML = `
        <div class="telegram-gate">
            <div class="gate-content glass">
                <div class="gate-icon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                    </svg>
                </div>
                <h1 class="gate-title">Требуется Telegram</h1>
                <p class="gate-text">
                    Это приложение работает только внутри Telegram WebApp.<br>
                    Откройте бота, чтобы получить доступ к витрине проектов.
                </p>
                <a href="https://t.me/your_bot_username" class="gate-btn telegram-gate-btn" target="_blank">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                    </svg>
                    Открыть в Telegram
                </a>
                <button class="gate-btn gate-skip-btn" onclick="skipTelegramGate()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                    Пропустить (Dev Mode)
                </button>
                <div class="gate-features">
                    <div class="gate-feature">
                        <span class="gate-feature-icon">⚡</span>
                        <span>Мгновенная авторизация</span>
                    </div>
                    <div class="gate-feature">
                        <span class="gate-feature-icon">🔒</span>
                        <span>Безопасный вход</span>
                    </div>
                    <div class="gate-feature">
                        <span class="gate-feature-icon">📱</span>
                        <span>Работает на всех устройствах</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Hide main content
    const app = document.querySelector('.app');
    if (app) {
        app.innerHTML = gateHTML;
    } else {
        document.body.innerHTML = gateHTML;
    }

    // Add gate styles
    const style = document.createElement('style');
    style.textContent = `
        .telegram-gate {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            background: var(--bg-primary);
        }

        .gate-content {
            max-width: 420px;
            width: 100%;
            padding: 48px 40px;
            border-radius: var(--radius-xl);
            text-align: center;
            animation: fadeInUp 0.6s ease;
        }

        .gate-icon {
            width: 100px;
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 24px;
            background: linear-gradient(135deg, #229ed9 0%, #1a8bc2 100%);
            border-radius: 50%;
            color: white;
            box-shadow: 0 8px 32px rgba(34, 158, 217, 0.4);
        }

        .gate-title {
            font-family: var(--font-display);
            font-size: 1.75rem;
            font-weight: 700;
            margin-bottom: 12px;
        }

        .gate-text {
            color: var(--text-secondary);
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 32px;
        }

        .gate-btn {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            padding: 16px 32px;
            background: linear-gradient(135deg, #229ed9 0%, #1a8bc2 100%);
            border: none;
            border-radius: var(--radius-md);
            color: white;
            font-family: var(--font-body);
            font-size: 1rem;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 16px rgba(34, 158, 217, 0.4);
            margin-bottom: 32px;
        }

        .gate-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 24px rgba(34, 158, 217, 0.5);
        }

        .gate-features {
            display: flex;
            flex-direction: column;
            gap: 12px;
            text-align: left;
        }

        .gate-feature {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: var(--radius-md);
            color: var(--text-secondary);
            font-size: 0.9375rem;
        }

        .gate-feature-icon {
            font-size: 1.25rem;
        }

        @media (max-width: 480px) {
            .gate-content {
                padding: 32px 24px;
            }

            .gate-title {
                font-size: 1.5rem;
            }

            .gate-icon {
                width: 80px;
                height: 80px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Auto-initialization =====

function initTelegramAuth() {
    // Check if dev mode is active
    const isDevMode = localStorage.getItem('devMode') === 'true';
    const hasUser = localStorage.getItem('user') !== null;
    const hasAdminAccess = sessionStorage.getItem('adminAccess') === 'true';
    
    // If dev mode, has user, or has admin access, skip gate
    if (isDevMode || hasUser || hasAdminAccess) {
        console.log('Skipping Telegram gate:', isDevMode ? 'Dev mode' : hasUser ? 'User exists' : 'Admin access');
        return true;
    }
    
    // Check if we're in Telegram WebApp
    if (TelegramAuth.isTelegramWebApp()) {
        // Initialize Telegram WebApp
        TelegramAuth.init();
        
        // Auto-login user
        const user = TelegramAuth.autoLogin();
        
        if (user) {
            console.log('Telegram user authenticated:', user.name);
            
            // Trigger custom event
            window.dispatchEvent(new CustomEvent('telegramAuth', { 
                detail: { user, isTelegram: true } 
            }));
        }
        
        return true;
    } else {
        // Not in Telegram - show gate
        showTelegramGate();
        return false;
    }
}

// Auto-init on load
document.addEventListener('DOMContentLoaded', () => {
    // Check if this is the login page or main page
    const isLoginPage = window.location.pathname.includes('login');
    const isProfilePage = window.location.pathname.includes('profile');
    
    if (!isLoginPage && !isProfilePage) {
        // For main app pages, check Telegram auth
        initTelegramAuth();
    }
});

// ===== Skip Gate for Development =====

function skipTelegramGate() {
    // Create mock dev user
    const devUser = {
        id: 'dev-' + Date.now(),
        name: 'Dev User',
        username: 'developer',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev&backgroundColor=6366f1',
        type: 'guest',
        isDevMode: true,
        joinedDate: new Date().toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        downloads: [],
        favorites: [],
        downloadsCount: 0
    };

    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(devUser));
    localStorage.setItem('devMode', 'true');

    // Reload page to initialize app
    window.location.reload();
}

// Export for global use
window.TelegramAuth = TelegramAuth;
window.initTelegramAuth = initTelegramAuth;
window.showTelegramGate = showTelegramGate;
window.skipTelegramGate = skipTelegramGate;
