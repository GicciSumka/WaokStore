// ===== Device Detection =====

const DeviceCheck = {
    // Check if device is mobile
    isMobile() {
        const userAgent = navigator.userAgent || navigator.vendor || window.opera;
        
        // Check for mobile devices
        const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;
        
        // Check for touch devices with small screens
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const isSmallScreen = window.innerWidth <= 768;
        
        return mobileRegex.test(userAgent) || (isTouchDevice && isSmallScreen);
    },

    // Check if device is tablet
    isTablet() {
        const userAgent = navigator.userAgent || navigator.vendor || window.opera;
        const tabletRegex = /iPad|Android(?!.*Mobile)|Tablet|Kindle|Silk/i;
        return tabletRegex.test(userAgent);
    },

    // Show desktop only warning
    showDesktopOnlyWarning() {
        const warningHTML = `
            <div class="desktop-only-overlay">
                <div class="desktop-only-card">
                    <div class="desktop-only-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                            <line x1="8" y1="21" x2="16" y2="21"/>
                            <line x1="12" y1="17" x2="12" y2="21"/>
                        </svg>
                    </div>
                    <h1 class="desktop-only-title">Приложение пока доступно только на ПК</h1>
                    <p class="desktop-only-text">
                        Для корректной работы откройте это приложение на компьютере.
                    </p>
                    <div class="desktop-only-buttons">
                        <button class="desktop-only-btn desktop-only-btn-primary" onclick="DeviceCheck.closeWarning()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                            </svg>
                            Понятно
                        </button>
                    </div>
                    <div class="desktop-only-note">
                        <span>💡</span>
                        <span>Скопируйте ссылку и откройте на компьютере</span>
                    </div>
                </div>
            </div>
        `;

        // Insert overlay
        document.body.insertAdjacentHTML('beforeend', warningHTML);
        document.body.style.overflow = 'hidden';

        // Add styles if not already added
        if (!document.getElementById('device-check-styles')) {
            const style = document.createElement('style');
            style.id = 'device-check-styles';
            style.textContent = `
                .desktop-only-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(15, 23, 42, 0.95);
                    backdrop-filter: blur(10px);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    animation: fadeIn 0.3s ease;
                }

                .desktop-only-card {
                    background: var(--glass-bg, rgba(30, 41, 59, 0.7));
                    border: 1px solid var(--glass-border, rgba(148, 163, 184, 0.1));
                    border-radius: 24px;
                    padding: 40px 32px;
                    max-width: 400px;
                    width: 100%;
                    text-align: center;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    animation: slideUp 0.4s ease;
                }

                .desktop-only-icon {
                    width: 100px;
                    height: 100px;
                    margin: 0 auto 24px;
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    box-shadow: 0 10px 40px rgba(99, 102, 241, 0.4);
                }

                .desktop-only-title {
                    font-family: var(--font-display, 'Space Grotesk', sans-serif);
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--text-primary, #f8fafc);
                    margin: 0 0 12px;
                    line-height: 1.3;
                }

                .desktop-only-text {
                    font-size: 1rem;
                    color: var(--text-secondary, #94a3b8);
                    margin: 0 0 28px;
                    line-height: 1.5;
                }

                .desktop-only-buttons {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                    margin-bottom: 20px;
                }

                .desktop-only-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 14px 24px;
                    border-radius: 12px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    border: none;
                }

                .desktop-only-btn-primary {
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                    color: white;
                    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
                }

                .desktop-only-btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
                }

                .desktop-only-btn-secondary {
                    background: transparent;
                    color: var(--text-secondary, #94a3b8);
                    border: 1px solid var(--glass-border, rgba(148, 163, 184, 0.2));
                }

                .desktop-only-btn-secondary:hover {
                    border-color: var(--accent-primary, #6366f1);
                    color: var(--text-primary, #f8fafc);
                }

                .desktop-only-note {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    font-size: 0.875rem;
                    color: var(--text-muted, #64748b);
                    padding: 12px;
                    background: rgba(99, 102, 241, 0.1);
                    border-radius: 8px;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    },

    // Close warning
    closeWarning() {
        const overlay = document.querySelector('.desktop-only-overlay');
        if (overlay) {
            overlay.style.animation = 'fadeIn 0.3s ease reverse';
            setTimeout(() => {
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
        }
    },

    // Initialize check
    init() {
        // Don't show on login page (let users login first)
        const isLoginPage = window.location.pathname.includes('login');
        if (isLoginPage) return;

        // Check device
        if (this.isMobile()) {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => {
                    this.showDesktopOnlyWarning();
                });
            } else {
                this.showDesktopOnlyWarning();
            }
        }
    }
};

// Auto-init on load
document.addEventListener('DOMContentLoaded', () => {
    DeviceCheck.init();
});

// Export for global use
window.DeviceCheck = DeviceCheck;
