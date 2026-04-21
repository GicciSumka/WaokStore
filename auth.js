// ===== Authentication System =====

const AUTH_KEY = 'user';

// ===== User Management =====

function getCurrentUser() {
    try {
        const data = localStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

function saveUserData(user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function clearUserData() {
    localStorage.removeItem(AUTH_KEY);
}

function isAuthenticated() {
    return !!getCurrentUser();
}

// ===== Download Tracking =====

function trackDownload(projectId) {
    const user = getCurrentUser();
    if (!user) return;

    const project = window.projects?.find(p => p.id === projectId);
    if (!project) return;

    // Initialize arrays if needed
    if (!user.downloads) user.downloads = [];
    if (!user.downloadsCount) user.downloadsCount = 0;

    // Add to downloads with timestamp
    const existingIndex = user.downloads.findIndex(d => d.id === projectId);
    const downloadInfo = {
        id: projectId,
        name: project.name,
        date: new Date().toLocaleDateString('ru-RU'),
        timestamp: Date.now()
    };

    if (existingIndex >= 0) {
        // Update existing
        user.downloads[existingIndex] = downloadInfo;
    } else {
        // Add new
        user.downloads.unshift(downloadInfo);
        user.downloadsCount++;
    }

    // Keep only last 20 downloads
    if (user.downloads.length > 20) {
        user.downloads = user.downloads.slice(0, 20);
    }

    saveUserData(user);
    updateProfileUI();
}

// ===== Favorites Management =====

function toggleFavorite(projectId) {
    const user = getCurrentUser();
    if (!user) {
        showAuthPrompt();
        return false;
    }

    if (!user.favorites) user.favorites = [];

    const index = user.favorites.indexOf(projectId);
    let isFavorite;

    if (index >= 0) {
        user.favorites.splice(index, 1);
        isFavorite = false;
        showToast('Удалено из избранного');
    } else {
        user.favorites.push(projectId);
        isFavorite = true;
        showToast('Добавлено в избранное');
    }

    saveUserData(user);
    updateProfileUI();
    return isFavorite;
}

function isFavorite(projectId) {
    const user = getCurrentUser();
    return user?.favorites?.includes(projectId) || false;
}

// ===== UI Updates =====

function updateProfileUI() {
    // Update header profile button
    const headerNav = document.querySelector('.nav');
    if (headerNav) {
        const user = getCurrentUser();
        
        // Check if profile button exists
        let profileBtn = headerNav.querySelector('.profile-btn');
        
        if (user) {
            // User is logged in - show profile avatar
            if (!profileBtn) {
                profileBtn = document.createElement('a');
                profileBtn.className = 'profile-btn';
                profileBtn.href = 'profile.html';
                headerNav.appendChild(profileBtn);
            }
            
            profileBtn.innerHTML = `
                <img src="${user.avatar}" alt="${user.name}" class="profile-avatar-mini">
            `;
            profileBtn.style.cssText = `
                display: flex;
                align-items: center;
                padding: 4px;
                border-radius: 50%;
                border: 2px solid var(--glass-border);
                transition: all 0.2s ease;
            `;
            
            // Add mini avatar styles if not present
            if (!document.getElementById('profile-avatar-style')) {
                const style = document.createElement('style');
                style.id = 'profile-avatar-style';
                style.textContent = `
                    .profile-avatar-mini {
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        object-fit: cover;
                    }
                    .profile-btn:hover {
                        border-color: var(--accent-primary) !important;
                        box-shadow: 0 0 12px var(--accent-glow);
                    }
                `;
                document.head.appendChild(style);
            }
        } else {
            // User not logged in - show login button
            if (!profileBtn) {
                profileBtn = document.createElement('a');
                profileBtn.className = 'profile-btn login-link';
                profileBtn.href = 'login.html';
                headerNav.appendChild(profileBtn);
            }
            
            profileBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
                <span>Войти</span>
            `;
            profileBtn.className = 'nav-link login-link';
        }
    }
}

function showAuthPrompt() {
    // Create modal for auth prompt
    const modal = document.createElement('div');
    modal.className = 'auth-modal';
    modal.innerHTML = `
        <div class="auth-modal-backdrop"></div>
        <div class="auth-modal-content glass">
            <div class="auth-modal-icon">🔒</div>
            <h3 class="auth-modal-title">Требуется авторизация</h3>
            <p class="auth-modal-text">Войдите, чтобы добавлять проекты в избранное</p>
            <div class="auth-modal-actions">
                <button class="auth-modal-btn secondary" onclick="closeAuthModal()">Отмена</button>
                <button class="auth-modal-btn primary" onclick="window.location.href='login.html'">Войти</button>
            </div>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .auth-modal {
            position: fixed;
            inset: 0;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        .auth-modal-backdrop {
            position: absolute;
            inset: 0;
            background: rgba(10, 10, 15, 0.8);
            backdrop-filter: blur(8px);
        }
        .auth-modal-content {
            position: relative;
            max-width: 360px;
            width: 90%;
            padding: 40px 32px;
            border-radius: var(--radius-xl);
            text-align: center;
            animation: slideUp 0.3s ease;
        }
        .auth-modal-icon {
            width: 64px;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 50%;
            font-size: 2rem;
        }
        .auth-modal-title {
            font-family: var(--font-display);
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 8px;
        }
        .auth-modal-text {
            color: var(--text-secondary);
            font-size: 0.9375rem;
            margin-bottom: 24px;
        }
        .auth-modal-actions {
            display: flex;
            gap: 12px;
        }
        .auth-modal-btn {
            flex: 1;
            padding: 12px 20px;
            border-radius: var(--radius-md);
            font-family: var(--font-body);
            font-size: 0.9375rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .auth-modal-btn.secondary {
            background: transparent;
            border: 1px solid var(--glass-border);
            color: var(--text-secondary);
        }
        .auth-modal-btn.secondary:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: var(--glass-highlight);
        }
        .auth-modal-btn.primary {
            background: var(--accent-gradient);
            border: none;
            color: white;
            box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
        }
        .auth-modal-btn.primary:hover {
            transform: scale(1.02);
            box-shadow: 0 6px 16px rgba(99, 102, 241, 0.5);
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(20px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close on backdrop click
    modal.querySelector('.auth-modal-backdrop').addEventListener('click', closeAuthModal);
}

function closeAuthModal() {
    const modal = document.querySelector('.auth-modal');
    if (modal) {
        modal.style.animation = 'fadeIn 0.2s ease reverse';
        setTimeout(() => modal.remove(), 200);
    }
}

function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        padding: 14px 28px;
        border-radius: var(--radius-md);
        color: var(--text-primary);
        font-weight: 500;
        z-index: 300;
        animation: toastSlideIn 0.3s ease forwards;
        box-shadow: var(--shadow-lg);
    `;
    
    // Add animation styles if not present
    if (!document.getElementById('toast-style')) {
        const style = document.createElement('style');
        style.id = 'toast-style';
        style.textContent = `
            @keyframes toastSlideIn {
                to { transform: translateX(-50%) translateY(0); }
            }
            @keyframes toastSlideOut {
                to { transform: translateX(-50%) translateY(100px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastSlideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    updateProfileUI();
});

// Export for use in other modules
window.getCurrentUser = getCurrentUser;
window.saveUserData = saveUserData;
window.clearUserData = clearUserData;
window.isAuthenticated = isAuthenticated;
window.trackDownload = trackDownload;
window.toggleFavorite = toggleFavorite;
window.isFavorite = isFavorite;
window.updateProfileUI = updateProfileUI;
window.showAuthPrompt = showAuthPrompt;
window.closeAuthModal = closeAuthModal;
window.showToast = showToast;
