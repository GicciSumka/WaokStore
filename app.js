// ===== Projects Data =====
const projects = window.projects = [
    {
        id: 1,
        name: "TaskFlow Pro",
        description: "Мощный менеджер задач с Kanban-доской, тайм-трекингом и командной работой. Увеличьте продуктивность на 300%.",
        version: "v3.2.1",
        size: "45.2 MB",
        downloads: 15432,
        icon: "📋",
        iconBg: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
        badges: ["NEW"],
        category: "productivity",
        downloadUrl: "#download-taskflow",
        features: [
            "Kanban-доска с drag-and-drop",
            "Встроенный тайм-трекинг Pomodoro",
            "Командная работа в реальном времени",
            "Интеграция с Google Calendar",
            "Экспорт в PDF и Excel",
            "Тёмная и светлая темы"
        ],
        screenshots: ["Главный экран", "Kanban-доска", "Отчёты", "Настройки"]
    },
    {
        id: 2,
        name: "CodeStudio IDE",
        description: "Лёгкая и быстрая IDE для веб-разработки с поддержкой 50+ языков и интеллектуальным автодополнением.",
        version: "v2.5.0",
        size: "128.5 MB",
        downloads: 89345,
        icon: "💻",
        iconBg: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
        badges: ["UPDATED"],
        category: "development",
        downloadUrl: "#download-codestudio",
        features: [
            "Поддержка 50+ языков программирования",
            "Интеллектуальное автодополнение AI",
            "Встроенный терминал и Git",
            "Live Preview для HTML/CSS",
            "Расширяемая плагинами архитектура",
            "Встроенный отладчик"
        ],
        screenshots: ["Редактор кода", "Терминал", "Отладка", "Расширения"]
    },
    {
        id: 3,
        name: "SecureVault",
        description: "Военный уровень шифрования для ваших паролей и конфиденциальных данных. Zero-knowledge архитектура.",
        version: "v1.8.3",
        size: "32.1 MB",
        downloads: 45678,
        icon: "🔐",
        iconBg: "linear-gradient(135deg, #22c55e 0%, #10b981 100%)",
        badges: [],
        category: "security",
        downloadUrl: "#download-securevault",
        features: [
            "AES-256 шифрование",
            "Zero-knowledge архитектура",
            "Генератор надёжных паролей",
            "Автозаполнение форм",
            "2FA аутентификация",
 "Синхронизация между устройствами"
        ],
        screenshots: ["Хранилище", "Генератор паролей", "Настройки 2FA", "Синхронизация"]
    },
    {
        id: 4,
        name: "DesignCraft",
        description: "Профессиональный инструмент для UI/UX дизайна с векторным редактором и прототипированием.",
        version: "v4.1.0",
        size: "215.8 MB",
        downloads: 67890,
        icon: "🎨",
        iconBg: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
        badges: ["NEW", "BETA"],
        category: "design",
        downloadUrl: "#download-designcraft",
        features: [
            "Векторный редактор с贝塞尔 кривыми",
            "Прототипирование с анимациями",
            "Компонентная система дизайна",
            "Экспорт в SVG, PNG, PDF",
            "Совместная работа в реальном времени",
            "Плагины сторонних разработчиков"
        ],
        screenshots: ["Интерфейс", "Прототипы", "Компоненты", "Экспорт"]
    },
    {
        id: 5,
        name: "CloudSync",
        description: "Мгновенная синхронизация файлов между всеми устройствами. Работайте офлайн, синхронизируйтесь потом.",
        version: "v2.0.5",
        size: "18.7 MB",
        downloads: 23456,
        icon: "☁️",
        iconBg: "linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)",
        badges: ["UPDATED"],
        category: "utilities",
        downloadUrl: "#download-cloudsync",
        features: [
            "Синхронизация в реальном времени",
            "Работа офлайн с авто-синхронизацией",
            "Версионирование файлов",
            "Шифрование при передаче и хранении",
            "Селективная синхронизация папок",
            "Интеграция с облачными хранилищами"
        ],
        screenshots: ["Статус синхронизации", "Версии файлов", "Настройки", "Логи"]
    },
    {
        id: 6,
        name: "MediaConvert",
        description: "Универсальный конвертер медиафайлов. 200+ форматов, пакетная обработка, GPU-ускорение.",
        version: "v5.3.2",
        size: "89.4 MB",
        downloads: 112233,
        icon: "🎬",
        iconBg: "linear-gradient(135deg, #ec4899 0%, #a855f7 100%)",
        badges: [],
        category: "multimedia",
        downloadUrl: "#download-mediaconvert",
        features: [
            "Поддержка 200+ форматов",
            "Пакетная обработка файлов",
            "GPU-ускорение NVIDIA/AMD",
            "Извлечение аудио из видео",
            "Сжатие без потери качества",
            "Предпросмотр перед конвертацией"
        ],
        screenshots: ["Главный экран", "Настройки конвертации", "Пакетная обработка", "Предпросмотр"]
    },
    {
        id: 7,
        name: "NetGuard",
        description: "Продвинутый файрвол и монитор сетевой активности. Защитите свой ПК от нежелательных соединений.",
        version: "v1.2.0",
        size: "24.6 MB",
        downloads: 34567,
        icon: "🛡️",
        iconBg: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
        badges: ["NEW"],
        category: "security",
        downloadUrl: "#download-netguard",
        features: [
            "Мониторинг сетевой активности в реальном времени",
            "Блокировка входящих/исходящих соединений",
            "Умные правила на основе ИИ",
            "Геолокация IP-адресов",
            "История соединений",
            "Уведомления о подозрительной активности"
        ],
        screenshots: ["Дашборд", "Активность", "Правила", "История"]
    },
    {
        id: 8,
        name: "PhotoEnhancer AI",
        description: "Улучшайте фотографии с помощью нейросетей. Автоматическая ретушь, увеличение резкости, удаление шума.",
        version: "v2.1.5",
        size: "156.3 MB",
        downloads: 78901,
        icon: "📷",
        iconBg: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
        badges: ["UPDATED"],
        category: "multimedia",
        downloadUrl: "#download-photoenhancer",
        features: [
            "AI-увеличение разрешения до 4x",
            "Автоматическая ретушь портретов",
            "Удаление шума и артефактов",
            "Восстановление старых фото",
            "Пакетная обработка",
            "Фильтры и эффекты"
        ],
        screenshots: ["Редактор", "AI-улучшение", "Сравнение", "Фильтры"]
    },
    {
        id: 9,
        name: "DevDocs Offline",
        description: "Документация по популярным технологиям в офлайн-режиме. 100+ фреймворков и библиотек.",
        version: "v3.0.0",
        size: "512.0 MB",
        downloads: 56789,
        icon: "📚",
        iconBg: "linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)",
        badges: [],
        category: "development",
        downloadUrl: "#download-devdocs",
        features: [
            "100+ технологий и фреймворков",
            "Полнотекстовый поиск",
            "Закладки и история",
            "Тёмная тема для чтения",
            "Экспорт в PDF",
            "Регулярные обновления данных"
        ],
        screenshots: ["Главная", "Документация", "Поиск", "Закладки"]
    }
];

// ===== Merge User Approved Projects =====
function getAllProjects() {
    const approved = JSON.parse(localStorage.getItem('approvedProjects') || '[]');
    
    // Add approved user projects to the list
    if (approved.length > 0) {
        // Filter out any projects that might have been added before
        const existingIds = new Set(projects.map(p => p.id));
        const newApproved = approved.filter(p => !existingIds.has(p.id));
        
        // Assign sequential IDs if needed
        newApproved.forEach((p, i) => {
            if (!p.id || existingIds.has(p.id)) {
                p.id = 1000 + i; // Start user projects from ID 1000
            }
        });
        
        return [...projects, ...newApproved];
    }
    
    return projects;
}

// ===== State =====
let currentSort = 'newest';
let currentProject = null;

// ===== DOM Elements =====
const projectsGrid = document.getElementById('projectsGrid');
const projectsList = document.getElementById('projectsList');
const projectDetail = document.getElementById('projectDetail');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');
const downloadOverlay = document.getElementById('downloadOverlay');
const totalProjectsEl = document.getElementById('totalProjects');
const totalDownloadsEl = document.getElementById('totalDownloads');
const navLinks = document.querySelectorAll('.nav-link');
const logo = document.querySelector('.logo');

// ===== Utility Functions =====
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
}

function getTotalDownloads() {
    return getAllProjects().reduce((sum, p) => sum + (p.downloads || 0), 0);
}

function sortProjects(sortType) {
    const allProjects = getAllProjects();
    const sorted = [...allProjects];
    if (sortType === 'newest') {
        return sorted.sort((a, b) => {
            const aNew = a.badges?.includes('NEW') || false;
            const bNew = b.badges?.includes('NEW') || false;
            if (aNew && !bNew) return -1;
            if (!aNew && bNew) return 1;
            return b.id - a.id;
        });
    } else if (sortType === 'popular') {
        return sorted.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    }
    return sorted;
}

// ===== Render Functions =====
function renderProjects() {
    const sorted = sortProjects(currentSort);
    
    projectsGrid.innerHTML = sorted.map((project, index) => {
        // Safe defaults for user-submitted projects
        const badges = project.badges || [];
        const iconBg = project.iconBg || 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)';
        const icon = project.icon || '📦';
        const version = project.version || 'v1.0.0';
        const size = project.size || 'Неизвестно';
        const downloads = project.downloads || 0;
        
        return `
        <article class="project-card" data-id="${project.id}" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both">
            <div class="card-header">
                <div class="card-icon" style="background: ${iconBg}">
                    ${icon}
                </div>
                <div class="card-info">
                    <h3 class="card-title">${project.name}</h3>
                    <span class="card-version">${version}</span>
                </div>
                <div class="card-badges">
                    ${badges.map(badge => `<span class="badge badge-${badge.toLowerCase()}">${badge}</span>`).join('')}
                </div>
            </div>
            <p class="card-description">${project.description}</p>
            <div class="card-footer">
                <div class="card-meta">
                    <span class="meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 7V4h3M4 17v3h3M20 7V4h-3M20 17v3h-3M9 9h6v6H9z"/>
                        </svg>
                        ${size}
                    </span>
                    <span class="meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                        </svg>
                        ${formatNumber(downloads)}
                    </span>
                </div>
                <button class="favorite-btn" data-id="${project.id}" title="Добавить в избранное">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                </button>
                <button class="download-btn" data-id="${project.id}" data-url="${project.downloadUrl}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                    </svg>
                    Скачать
                </button>
            </div>
        </article>
    `}).join('');

    // Add click handlers
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.download-btn')) {
                const id = parseInt(card.dataset.id);
                openProjectDetail(id);
            }
        });
    });

    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const url = btn.dataset.url;
            startDownload(url, id);
        });
    });

    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const isFav = toggleFavorite(id);
            btn.classList.toggle('active', isFav);
        });
    });

    // Update favorite buttons state
    updateFavoriteButtons();
}

function renderProjectDetail(project) {
    currentProject = project;
    
    // Safe defaults for user-submitted projects
    const badges = project.badges || [];
    const category = project.category || 'PROJECT';
    const features = project.features || ['Готов к использованию', 'Проверен на безопасность'];
    const screenshots = project.screenshots || ['Скриншот 1', 'Скриншот 2'];
    
    detailContent.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon" style="background: ${project.iconBg || 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'}">
                ${project.icon || '📦'}
            </div>
            <div class="detail-info">
                <h1 class="detail-title">${project.name}</h1>
                <div class="detail-badges">
                    ${badges.map(badge => `<span class="badge badge-${badge.toLowerCase()}">${badge}</span>`).join('')}
                    <span class="badge" style="background: ${project.iconBg || 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'}">${category}</span>
                </div>
                <div class="detail-meta">
                    <span class="detail-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 7V4h3M4 17v3h3M20 7V4h-3M20 17v3h-3M9 9h6v6H9z"/>
                        </svg>
                        ${project.size || 'Неизвестно'}
                    </span>
                    <span class="detail-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                        </svg>
                        ${formatNumber(project.downloads || 0)} скачиваний
                    </span>
                    <span class="detail-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 6v6l4 2"/>
                        </svg>
                        ${project.version || 'v1.0.0'}
                    </span>
                </div>
                <div class="detail-stats">
                    <div class="detail-stat">
                        <span class="detail-stat-value">${formatNumber(project.downloads || 0)}</span>
                        <span class="detail-stat-label">Скачиваний</span>
                    </div>
                    <div class="detail-stat">
                        <span class="detail-stat-value">${features.length}</span>
                        <span class="detail-stat-label">Функций</span>
                    </div>
                    <div class="detail-stat">
                        <span class="detail-stat-value">4.9</span>
                        <span class="detail-stat-label">Рейтинг</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h2 class="detail-section-title">Описание</h2>
            <p class="detail-description">${project.description}</p>
        </div>

        <div class="detail-section">
            <h2 class="detail-section-title">Возможности</h2>
            <div class="features-list">
                ${features.map((feature, i) => `
                    <div class="feature-item" style="animation: fadeInUp 0.3s ease ${i * 0.1}s both">
                        <div class="feature-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <path d="M5 13l4 4L19 7"/>
                            </svg>
                        </div>
                        <span class="feature-text">${feature}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="detail-section">
            <h2 class="detail-section-title">Скриншоты</h2>
            <div class="screenshots-grid">
                ${screenshots.map((shot, i) => `
                    <div class="screenshot-placeholder" style="animation: fadeInUp 0.3s ease ${i * 0.1}s both">
                        📸 ${shot}
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="detail-actions">
            <button class="detail-download-btn" data-url="${project.downloadUrl}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Скачать ${project.name} ${project.version}
            </button>
            <button class="detail-secondary-btn detail-favorite-btn ${isFavorite && isFavorite(project.id) ? 'active' : ''}" data-id="${project.id}">
                <svg viewBox="0 0 24 24" fill="${isFavorite && isFavorite(project.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                ${isFavorite && isFavorite(project.id) ? 'В избранном' : 'В избранное'}
            </button>
            <button class="detail-secondary-btn" id="shareBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="18" cy="5" r="3"/>
                    <circle cx="6" cy="12" r="3"/>
                    <circle cx="18" cy="19" r="3"/>
                    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
                </svg>
                Поделиться
            </button>
        </div>
    `;

    // Add handlers for detail page buttons
    detailContent.querySelector('.detail-download-btn').addEventListener('click', () => {
        startDownload(project.downloadUrl, project.id);
    });

    // Favorite button in detail page
    const favBtn = detailContent.querySelector('.detail-favorite-btn');
    if (favBtn) {
        favBtn.addEventListener('click', () => {
            const isFav = toggleFavorite(project.id);
            favBtn.classList.toggle('active', isFav);
            favBtn.innerHTML = isFav 
                ? `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>В избранном`
                : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>В избранное`;
        });
    }

    detailContent.querySelector('#shareBtn').addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: project.name,
                text: project.description,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            showToast('Ссылка скопирована в буфер обмена');
        }
    });
}

// ===== Navigation Functions =====
function openProjectDetail(id) {
    const project = getAllProjects().find(p => p.id === id);
    if (!project) return;

    renderProjectDetail(project);
    
    projectsList.style.display = 'none';
    projectDetail.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Update URL without reloading
    history.pushState({ projectId: id }, project.name, `#project-${id}`);
}

function closeProjectDetail() {
    projectsList.style.display = 'block';
    projectDetail.classList.remove('active');
    document.body.style.overflow = '';
    currentProject = null;
    
    history.pushState(null, '', window.location.pathname);
}

// ===== Download Function =====
function startDownload(url, projectId) {
    // Show loading overlay
    downloadOverlay.classList.add('active');
    
    // Simulate download process
    setTimeout(() => {
        downloadOverlay.classList.remove('active');
        
        // Track download for logged in user
        if (projectId && typeof trackDownload === 'function') {
            trackDownload(projectId);
        }
        
        // In real scenario, this would trigger actual download
        // For demo, we'll just show a message
        showToast('Загрузка началась!');
        
        // Simulate actual download link opening
        // window.open(url, '_blank');
    }, 2000);
}

// ===== Favorite Button State =====
function updateFavoriteButtons() {
    if (typeof isFavorite !== 'function') return;
    
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const id = parseInt(btn.dataset.id);
        btn.classList.toggle('active', isFavorite(id));
    });
}

// ===== Toast Notification =====
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        padding: 16px 32px;
        border-radius: var(--radius-md);
        color: var(--text-primary);
        font-weight: 500;
        z-index: 300;
        animation: toastIn 0.3s ease forwards;
    `;
    toast.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes toastIn {
            to { transform: translateX(-50%) translateY(0); }
        }
        @keyframes toastOut {
            to { transform: translateX(-50%) translateY(100px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Event Handlers =====
backBtn.addEventListener('click', closeProjectDetail);

logo.addEventListener('click', () => {
    closeProjectDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        currentSort = link.dataset.sort;
        renderProjects();
    });
});

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
    if (e.state && e.state.projectId) {
        openProjectDetail(e.state.projectId);
    } else {
        closeProjectDetail();
    }
});

// Check URL hash on load
window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (hash.startsWith('#project-')) {
        const id = parseInt(hash.replace('#project-', ''));
        if (!isNaN(id)) {
            openProjectDetail(id);
        }
    }
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== Initialize =====
function init() {
    totalProjectsEl.textContent = projects.length;
    totalDownloadsEl.textContent = formatNumber(getTotalDownloads());
    renderProjects();
}

init();
