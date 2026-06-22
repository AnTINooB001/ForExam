// CLIPY Web Application Logic
document.addEventListener('DOMContentLoaded', () => {

    // --- USERS DATABASE & AUTH ---
    let users = [];
    try {
        const storedUsers = localStorage.getItem('clipy_users');
        if (storedUsers) {
            users = JSON.parse(storedUsers);
        }
    } catch (e) {
        console.error('Error loading users from localStorage', e);
    }

    const defaultProfile = {
        name: "Вершинин Тимофей Олегович",
        birthday: "16.05.2006",
        age: "20 лет",
        lang: "русский",
        bio: "Программист, экономист, дизайнер и просто профессионал всех возможных дел",
        id: "123456789"
    };

    if (!users || users.length === 0) {
        users = [
            {
                email: "tvershinin375@gmail.com",
                role: "clipper",
                name: "Вершинин Тимофей Олегович",
                birthday: "16.05.2006",
                gender: "Мужской",
                balance: 999.91,
                acceptedVideos: 6767,
                bio: "Программист, экономист, дизайнер и просто профессионал всех возможных дел",
                id: "123456789"
            },
            {
                email: "tvershinin375@gmail.com",
                role: "advertiser",
                name: "Вершинин Тимофей Олегович",
                companyName: "Белтелеком",
                companyDesc: "Крупнейший телекоммуникационный провайдер, обеспечивающий телефонную связь, интернет, интерактивное телевидение ZALA и умные домашние экосистемы.",
                budget: 1500.00,
                bio: "Крупнейший телекоммуникационный провайдер, обеспечивающий телефонную связь, интернет, интерактивное телевидение ZALA и умные домашние экосистемы.",
                id: "123456790"
            }
        ];
        localStorage.setItem('clipy_users', JSON.stringify(users));
    }

    function saveUsers() {
        localStorage.setItem('clipy_users', JSON.stringify(users));
    }

    // Default Clipper Task Listings (briefs/orders)
    const defaultTasks = [
        {
            id: 1,
            title: "Снять рекламу для смартфона Huawei P30 Lite",
            company: "Huawei Бел",
            pay: 1.00,
            targetViews: 10000,
            minViews: 1000,
            tags: ["18+", "Камера", "Мужчина"],
            description: "Снимите вертикальный клип с распаковкой или обзором ключевых функций Huawei P30 Lite. Расскажите про тройную камеру и стильный дизайн. Оплата начисляется за каждые 10 000 просмотров."
        },
        {
            id: 2,
            title: "Прорекламировать сеть на аудиторию 60+ лет",
            company: "Белтелеком",
            pay: 2.50,
            targetViews: 1000,
            minViews: 100000,
            tags: ["18+", "Камера", "Мужчина"],
            description: "Расскажите в формате короткой истории о новом тарифе для пенсионеров. Подчеркните простоту подключения и стабильную связь. Видео должно быть ориентировано на пожилых людей."
        },
        {
            id: 3,
            title: "Снять обзор новой точки продаж техники",
            company: "А1",
            pay: 1.25,
            targetViews: 1000,
            minViews: 10000,
            tags: ["Камера", "18+"],
            description: "Посетите наш новый салон связи в Минске, снимите эстетичный обзор интерьера, ассортимента аксессуаров и процесса покупки кофе. Видео в стиле эстетичного блога."
        },
        {
            id: 4,
            title: "Креативный ролик про быстрый интернет дома",
            company: "Деловая сеть",
            pay: 3.00,
            targetViews: 5000,
            minViews: 5000,
            tags: ["Камера"],
            description: "Покажите с юмором, как быстро скачиваются большие файлы с нашим гигабитным интернетом. Пример: скачивание игры за секунду во время заваривания чая."
        },
        {
            id: 5,
            title: "Телефоны без первого взноса в рассрочку",
            company: "А1",
            pay: 1.50,
            targetViews: 10000,
            minViews: 2000,
            tags: ["Мужчина", "Камера"],
            description: "Презентуйте акцию: покупка флагманского смартфона с нулевым первым платежом. Акцент на выгоду и прозрачность условий."
        },
        {
            id: 6,
            title: "Реклама тарифа Ясна от Белтелеком",
            company: "Белтелеком",
            pay: 2.00,
            targetViews: 5000,
            minViews: 3000,
            tags: ["18+", "Камера"],
            description: "Информативный клип про пакет услуг 'Ясна 200 Smart'. Интернет + ТВ + Телефон в одном флаконе за выгодную цену."
        },
        {
            id: 7,
            title: "Обзор беспроводных наушников премиум-класса",
            company: "Huawei Бел",
            pay: 3.20,
            targetViews: 10000,
            minViews: 15000,
            tags: ["Камера"],
            description: "Видео-демонстрация активного шумоподавления наушников в шумном месте (метро или оживленная улица). Сравнение звука с включенным и выключенным ANC."
        },
        {
            id: 8,
            title: "Презентация корпоративного облачного хранилища",
            company: "Деловая сеть",
            pay: 0.80,
            targetViews: 1000,
            minViews: 1200,
            tags: ["Мужчина"],
            description: "Серьезный ролик для B2B-сегмента. Почему облачные решения безопаснее физических серверов для бизнеса."
        }
    ];

    // Default Advertiser Campaigns list
    const defaultCampaigns = [
        {
            id: 1,
            name: "А1",
            desc: "Данная компания занимается телефонами и сетями для людей, предлагая передовые мобильные услуги, высокоскоростной интернет и инновационные цифровые сервисы на территории всей страны.",
            avgPay: 1.25,
            avgTargetViews: 1000,
            minViews: 10000
        },
        {
            id: 2,
            name: "Белтелеком",
            desc: "Крупнейший телекоммуникационный провайдер, обеспечивающий телефонную связь, интернет, интерактивное телевидение ZALA и умные домашние экосистемы.",
            avgPay: 2.25,
            avgTargetViews: 3000,
            minViews: 50000
        },
        {
            id: 3,
            name: "Деловая сеть",
            desc: "Альтернативный оператор связи, специализирующийся на качественных интернет-каналах для бизнеса, оптоволоконных сетях и защищенной передаче данных.",
            avgPay: 1.90,
            avgTargetViews: 3000,
            minViews: 3100
        }
    ];

    // Load from localStorage or use defaults
    let tasks = [];
    try {
        const storedTasks = localStorage.getItem('clipy_tasks');
        tasks = storedTasks ? JSON.parse(storedTasks) : defaultTasks;
    } catch (e) {
        tasks = defaultTasks;
    }

    let campaigns = [];
    try {
        const storedCampaigns = localStorage.getItem('clipy_campaigns');
        campaigns = storedCampaigns ? JSON.parse(storedCampaigns) : defaultCampaigns;
    } catch (e) {
        campaigns = defaultCampaigns;
    }

    // --- APPLICATION STATE ---
    const state = {
        isLoggedIn: false,
        currentUser: null,
        activeRole: 'clipper', // 'clipper' or 'advertiser'
        selectedCompany: 'Белтелеком', // Default selected advertiser company
        viewingCompany: null,  // The company currently being browsed in company-briefs-mode
        balance: 999.91,
        acceptedVideos: 6767,
        tasks: tasks,
        campaigns: campaigns
    };

    function saveTasksAndCampaigns() {
        localStorage.setItem('clipy_tasks', JSON.stringify(state.tasks));
        localStorage.setItem('clipy_campaigns', JSON.stringify(state.campaigns));
    }

    function saveCurrentUserState() {
        if (state.isLoggedIn && state.currentUser) {
            const userIndex = users.findIndex(u => u.email.toLowerCase() === state.currentUser.email.toLowerCase() && u.role === state.currentUser.role);
            if (userIndex !== -1) {
                if (state.selectedCompany) {
                    users[userIndex].companyName = state.selectedCompany;
                    users[userIndex].company = state.selectedCompany;
                }
                if (state.currentUser.companyDesc) {
                    users[userIndex].companyDesc = state.currentUser.companyDesc;
                }
                if (state.currentUser.role === 'clipper') {
                    users[userIndex].balance = state.balance;
                    users[userIndex].acceptedVideos = state.acceptedVideos;
                } else if (state.currentUser.role === 'advertiser') {
                    users[userIndex].companyName = state.selectedCompany;
                }
                saveUsers();
            }
            localStorage.setItem('clipy_current_user', JSON.stringify(state.currentUser));
        }
    }

    function findCampaignByName(name) {
        if (!name) return null;
        return state.campaigns.find(c => c.name.toLowerCase() === name.toLowerCase()) || null;
    }

    function showCompanyBriefsOrCompanies(companyName = state.selectedCompany) {
        showView('clipperDashboard');

        const company = companyName ? findCampaignByName(companyName) : null;
        if (company) {
            viewCompany(company);
        } else {
            backToCompanies();
        }
    }

    // Render company lists dynamically in filters
    function renderCompanyFilterChecklists() {
        const sidebarList = document.querySelector('#advertiser-dashboard-view .sidebar-panel .filter-checkbox-list');
        const horizontalList = document.querySelector('#adv-horizontal-filters div[style*="display: flex"]');
        
        if (sidebarList) {
            sidebarList.innerHTML = state.campaigns.map(c => `
                <label class="checkbox-container">
                    <input type="checkbox" class="company-checkbox" value="${c.name}">
                    <span class="checkbox-checkmark"></span>
                    <span class="checkbox-label">${c.name}</span>
                </label>
            `).join('');
        }
        
        if (horizontalList) {
            horizontalList.innerHTML = state.campaigns.map(c => `
                <label class="checkbox-container">
                    <input type="checkbox" class="adv-h-company-checkbox" value="${c.name}">
                    <span class="checkbox-checkmark"></span>
                    <span class="checkbox-label">${c.name}</span>
                </label>
            `).join('');
        }
    }

    function populateCompanyDropdowns() {
        const dropdowns = [
            document.getElementById('auth-company-select'),
            document.getElementById('contact-company-select'),
            document.getElementById('contact-us-company-select'),
            document.getElementById('profile-company-select')
        ];
        
        const optionsHtml = state.campaigns.map(c => `<option value="${c.name}">${c.name}</option>`).join('') + 
            `<option value="__create_new__" style="color: var(--color-primary); font-weight: 600;">+ Создать свою компанию...</option>`;
            
        dropdowns.forEach(dd => {
            if (dd) {
                const previousValue = dd.value;
                dd.innerHTML = optionsHtml;
                if (dd.id === 'profile-company-select' && state.selectedCompany) {
                    dd.value = state.selectedCompany;
                } else if (previousValue && Array.from(dd.options).some(option => option.value === previousValue)) {
                    dd.value = previousValue;
                }

                if (dd.id !== 'profile-company-select') {
                    dd.dispatchEvent(new Event('change'));
                }
            }
        });

        // Also set the correct selected company in profile selector if logged in
        if (state.isLoggedIn && state.selectedCompany) {
            const profileSelect = document.getElementById('profile-company-select');
            if (profileSelect) {
                profileSelect.value = state.selectedCompany;
            }
        }
    }

    // Wire up company selects to show/hide custom inputs when registration role is advertiser
    ['auth', 'contact', 'contact-us'].forEach(prefix => {
        const select = document.getElementById(`${prefix}-company-select`);
        const prefixId = prefix === 'contact-us' ? 'contact-us' : prefix;
        const nameGroup = document.getElementById(`${prefixId}-company-name-group`);
        const descGroup = document.getElementById(`${prefixId}-company-desc-group`);
        if (select) {
            select.addEventListener('change', () => {
                const roleSelect = document.getElementById(`${prefixId}-role`);
                const tabReg = document.getElementById(`${prefixId}-tab-reg`) || document.getElementById('auth-toggle-reg');
                const isReg = tabReg && tabReg.classList.contains('active');
                
                if (isReg && roleSelect && roleSelect.value === 'advertiser' && select.value === '__create_new__') {
                    if (nameGroup) nameGroup.style.display = 'block';
                    if (descGroup) descGroup.style.display = 'block';
                } else {
                    if (nameGroup) nameGroup.style.display = 'none';
                    if (descGroup) descGroup.style.display = 'none';
                }
            });
        }
    });

    // Profile Company Selector and Creation Logic
    const profileCompanySelect = document.getElementById('profile-company-select');
    const profileCompanyCreateFields = document.getElementById('profile-company-create-fields');
    const profileNewCompanyName = document.getElementById('profile-new-company-name');
    const profileNewCompanyDesc = document.getElementById('profile-new-company-desc');
    const profileCompanyCreateBtn = document.getElementById('profile-company-create-btn');

    if (profileCompanySelect) {
        profileCompanySelect.addEventListener('change', () => {
            if (profileCompanySelect.value === '__create_new__') {
                if (profileCompanyCreateFields) profileCompanyCreateFields.style.display = 'block';
            } else {
                if (profileCompanyCreateFields) profileCompanyCreateFields.style.display = 'none';
                if (state.isLoggedIn) {
                    state.selectedCompany = profileCompanySelect.value;
                    if (state.currentUser) {
                        state.currentUser.companyName = state.selectedCompany;
                        state.currentUser.company = state.selectedCompany;
                        saveCurrentUserState();
                    }
                    updateAuthStateUI();
                    showToast(`Выбрана компания: ${state.selectedCompany}`);
                }
            }
        });
    }

    if (profileCompanyCreateBtn && profileNewCompanyName && profileNewCompanyDesc) {
        profileCompanyCreateBtn.addEventListener('click', () => {
            const name = profileNewCompanyName.value.trim();
            const desc = profileNewCompanyDesc.value.trim() || 'Описание компании рекламодателя.';
            
            if (!name) {
                showToast('Пожалуйста, введите название компании', 'error');
                return;
            }
            
            const exists = state.campaigns.some(c => c.name.toLowerCase() === name.toLowerCase());
            if (exists) {
                showToast('Компания с таким названием уже существует', 'error');
                return;
            }
            
            // Add new campaign
            state.campaigns.push({
                id: state.campaigns.length + 1,
                name: name,
                desc: desc,
                avgPay: 1.00,
                avgTargetViews: 10000,
                minViews: 1000
            });
            saveTasksAndCampaigns();
            renderCompanyFilterChecklists();
            
            // Populate dropdowns to include the new company
            populateCompanyDropdowns();
            
            // Select the newly created company
            state.selectedCompany = name;
            if (state.currentUser) {
                state.currentUser.companyName = name;
                state.currentUser.companyDesc = desc;
                state.currentUser.company = name;
                saveCurrentUserState();
            }
            
            if (profileCompanySelect) profileCompanySelect.value = name;
            if (profileCompanyCreateFields) profileCompanyCreateFields.style.display = 'none';
            profileNewCompanyName.value = '';
            profileNewCompanyDesc.value = '';
            
            updateAuthStateUI();
            showToast(`Компания "${name}" успешно создана и выбрана!`);
        });
    }

    // --- DOM ELEMENT REFERENCES ---
    const views = {
        landing: document.getElementById('landing-view'),
        auth: document.getElementById('auth-view'),
        clipperDashboard: document.getElementById('clipper-dashboard-view'),
        advertiserDashboard: document.getElementById('advertiser-dashboard-view'),
        createBrief: document.getElementById('create-brief-view'),
        profile: document.getElementById('profile-view'),
        contactUs: document.getElementById('contact-us-view')
    };

    const headerNav = document.getElementById('header-nav');
    const toastContainer = document.getElementById('toast-container');

    // --- VIEW ROUTER ---
    function showView(viewId) {
        // Deactivate all views
        Object.values(views).forEach(view => view.classList.remove('active'));
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Activate target view
        if (views[viewId]) {
            views[viewId].classList.add('active');
        } else {
            console.error(`View ${viewId} not found.`);
            views.landing.classList.add('active'); // fallback
        }

        // Update brief breadcrumbs with current company name
        const briefBreadcrumbCompany = document.querySelector('#create-brief-view .breadcrumbs a[data-target="advertiser-dashboard"]');
        if (briefBreadcrumbCompany) {
            briefBreadcrumbCompany.innerText = state.selectedCompany || 'Компании';
        }

        // Highlight header active states
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('data-target') === viewId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // --- TOAST NOTIFICATIONS ---
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
        
        // Add svg icon based on type
        const iconSvg = type === 'error' 
            ? `<svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: #ef4444;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`
            : `<svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: #5EBD3E;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
            
        toast.innerHTML = `${iconSvg} <span>${message}</span>`;
        toastContainer.appendChild(toast);
        
        // Trigger reflow & show
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Hide and remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }

    // --- RENDER DYNAMIC CARD LISTS ---
    
    // 1. Render Clipper Dashboard Tasks Grid (respects viewingCompany filter)
    function renderClipperTasks(filteredTasks = null) {
        const grid = document.getElementById('clipper-tasks-grid');
        grid.innerHTML = '';

        // Start with provided subset or all tasks
        let tasksToRender = filteredTasks !== null ? filteredTasks : state.tasks;

        // If currently viewing a specific company, only show its tasks
        if (state.viewingCompany) {
            tasksToRender = tasksToRender.filter(t => t.company.toLowerCase() === state.viewingCompany.name.toLowerCase());
        }

        if (tasksToRender.length === 0) {
            const isOwner = state.viewingCompany && state.selectedCompany &&
                            state.viewingCompany.name.toLowerCase() === state.selectedCompany.toLowerCase();
            const msg = (state.viewingCompany && isOwner)
                ? 'У вашей компании пока нет объявлений. Нажмите «Создать объявление»!'
                : 'Нет объявлений, соответствующих выбранным фильтрам';
            grid.innerHTML = `<div style="grid-column: 1/-1; padding: 3rem; text-align: center; color: var(--color-text-muted);">${msg}</div>`;
            return;
        }

        tasksToRender.forEach(task => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.setAttribute('data-id', task.id);
            
            // Build tags html
            const tagsHtml = task.tags.map(tag => `<span class="task-tag">${tag}</span>`).join('');
            
            card.innerHTML = `
                <div>
                    <span class="task-card-company">${task.company}</span>
                    <h3 class="task-card-title">${task.title}</h3>
                </div>
                <div>
                    <div class="task-card-stats">
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v6z" style="display:none;"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                            <span>${task.pay.toFixed(2)}$ / ${task.targetViews.toLocaleString()}</span>
                        </div>
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                            <span>минимум: ${task.minViews.toLocaleString()}</span>
                        </div>
                    </div>
                    <div class="task-card-tags">
                        ${tagsHtml}
                    </div>
                </div>
            `;

            // Click listener to show modal details
            card.addEventListener('click', () => openTaskDetailsModal(task));
            grid.appendChild(card);
        });
    }

    // 2. Render Advertiser Dashboard Campaigns Grid
    function renderAdvertiserCampaigns(filteredCampaigns = state.campaigns) {
        const grid = document.getElementById('advertiser-campaigns-grid');
        grid.innerHTML = '';

        if (filteredCampaigns.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; padding: 3rem; text-align: center; color: var(--color-text-muted);">
                Нет компаний, соответствующих выбранным фильтрам
            </div>`;
            return;
        }

        filteredCampaigns.forEach(campaign => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.style.cursor = 'default';
            
            card.innerHTML = `
                <div>
                    <span class="task-card-company" style="font-size:1rem; padding: 4px 10px;">${campaign.name}</span>
                    <p class="advertiser-card-desc" style="margin-top: 1rem;">${campaign.desc}</p>
                </div>
                <div>
                    <div class="task-card-stats" style="margin-top:1.5rem; border-top: 1px solid var(--border-color); padding-top:1rem;">
                        <div style="font-size:0.8rem; text-transform:uppercase; color:var(--color-text-muted); font-weight:600; margin-bottom:0.25rem;">Средняя статистика:</div>
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                            <span>${campaign.avgPay.toFixed(2)}$ / ${campaign.avgTargetViews.toLocaleString()}</span>
                        </div>
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                            <span>минимум: ${campaign.minViews.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // 3. Render Companies Grid in companies-mode (main companies browser)
    function renderCompaniesMainGrid() {
        const grid = document.getElementById('companies-main-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const campaigns = state.campaigns;

        if (campaigns.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; padding: 3rem; text-align: center; color: var(--color-text-muted);">
                Компаний пока нет. Станьте первым рекламодателем!
            </div>`;
            return;
        }

        campaigns.forEach(campaign => {
            const isMyCompany = state.selectedCompany &&
                                campaign.name.toLowerCase() === state.selectedCompany.toLowerCase();
            const briefCount = state.tasks.filter(t => t.company.toLowerCase() === campaign.name.toLowerCase()).length;
            const briefWord = briefCount === 1 ? 'объявление' :
                             briefCount >= 2 && briefCount <= 4 ? 'объявления' : 'объявлений';
            const shortDesc = campaign.desc.length > 105 ? `${campaign.desc.slice(0, 105).trim()}...` : campaign.desc;

            const card = document.createElement('div');
            card.className = 'task-card company-card';
            card.style.width = '425px';
            card.style.height = '300px';
            card.style.minHeight = '0';
            card.style.overflow = 'hidden';

            card.innerHTML = `
                <div>
                    <div class="company-card-badges">
                        <span class="task-card-company">Компания</span>
                        ${isMyCompany ? `<span class="task-tag">Моя</span>` : ''}
                    </div>
                    <h3 class="task-card-title">${campaign.name}</h3>
                    <p class="company-card-desc">${shortDesc}</p>
                </div>
                <div>
                    <div class="task-card-stats">
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/></svg>
                            <span>${briefCount} ${briefWord}</span>
                        </div>
                        <div class="task-stat-item">
                            <svg viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
                            <span>Средняя: ${campaign.avgPay.toFixed(2)}$</span>
                        </div>
                    </div>
                    <div class="task-card-tags">
                        <span class="task-tag">${isMyCompany ? 'Управлять' : 'Смотреть объявления'}</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => viewCompany(campaign));
            grid.appendChild(card);
        });
    }

    // Switch to company-briefs mode — show selected company's announcements
    function viewCompany(company) {
        state.viewingCompany = company;

        const companiesMode = document.getElementById('companies-mode');
        const companyBriefsMode = document.getElementById('company-briefs-mode');
        const sidebar = document.getElementById('clipper-sidebar');
        const hFilters = document.getElementById('horizontal-filters');
        const dashboardLayout = document.querySelector('#clipper-dashboard-view .dashboard-layout');

        if (companiesMode) companiesMode.style.display = 'none';
        if (companyBriefsMode) companyBriefsMode.style.display = 'block';
        if (sidebar) sidebar.style.display = '';
        if (hFilters) hFilters.style.display = '';
        if (dashboardLayout) dashboardLayout.classList.remove('companies-list-layout');

        // Update header
        const nameHeader = document.getElementById('viewing-company-name-header');
        if (nameHeader) nameHeader.innerText = company.name;

        const infoBar = document.getElementById('viewing-company-info-bar');
        if (infoBar) infoBar.innerText = company.desc;

        // Show/hide "Create Brief" button for company owner only
        const createBriefBtn = document.getElementById('create-brief-for-company-btn');
        if (createBriefBtn) {
            const isOwner = state.selectedCompany &&
                            company.name.toLowerCase() === state.selectedCompany.toLowerCase();
            createBriefBtn.style.display = isOwner ? 'inline-block' : 'none';
        }

        // Update breadcrumbs
        const sep = document.getElementById('breadcrumb-company-sep');
        const companySpan = document.getElementById('clipper-breadcrumb-company');
        if (sep) sep.style.display = '';
        if (companySpan) {
            companySpan.style.display = '';
            companySpan.innerText = company.name;
        }

        // Show the my-company filter controls only in briefs mode
        document.querySelectorAll('.my-company-only-filter').forEach(el => el.style.display = 'block');

        renderClipperTasks();
    }

    // Return to the companies list
    function backToCompanies() {
        state.viewingCompany = null;

        const companiesMode = document.getElementById('companies-mode');
        const companyBriefsMode = document.getElementById('company-briefs-mode');
        const sidebar = document.getElementById('clipper-sidebar');
        const hFilters = document.getElementById('horizontal-filters');
        const dashboardLayout = document.querySelector('#clipper-dashboard-view .dashboard-layout');

        if (companiesMode) companiesMode.style.display = 'block';
        if (companyBriefsMode) companyBriefsMode.style.display = 'none';
        if (sidebar) sidebar.style.display = 'none';
        if (hFilters) hFilters.style.display = 'none';
        if (dashboardLayout) dashboardLayout.classList.add('companies-list-layout');

        // Reset breadcrumbs
        const sep = document.getElementById('breadcrumb-company-sep');
        const companySpan = document.getElementById('clipper-breadcrumb-company');
        if (sep) sep.style.display = 'none';
        if (companySpan) companySpan.style.display = 'none';

        renderCompaniesMainGrid();
    }

    // --- NAVIGATION LINK WIRE-UP ---
    document.querySelectorAll('[data-target]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            
            if (target === 'landing') {
                showView('landing');
            } else if (target === 'auth') {
                showView('auth');
            } else if (target === 'dashboard' || target === 'advertiser-dashboard' || target === 'clipper-dashboard') {
                if (state.isLoggedIn) {
                    showDashboardByRole();
                } else {
                    showToast('Пожалуйста, сначала авторизуйтесь', 'error');
                    showView('auth');
                }
            } else if (target === 'profile') {
                if (state.isLoggedIn) {
                    showView('profile');
                } else {
                    showToast('Пожалуйста, сначала авторизуйтесь', 'error');
                    showView('auth');
                }
            } else if (target === 'contact-us') {
                showView('contactUs');
            } else if (target === 'about-modal' || target === 'contacts-modal' || target === 'privacy-modal' || target === 'coop-modal' || target === 'terms-modal') {
                openInfoModal(target);
            }
        });
    });

    // --- AUTH STATE SYNCHRONIZATION ---
    function updateAuthStateUI() {
        if (state.isLoggedIn) {
            headerNav.innerHTML = `
                <a href="#" class="nav-link" id="nav-home-btn" data-target="dashboard">Главная</a>
                <a href="#" class="nav-link" id="nav-profile-btn" data-target="profile">Аккаунт</a>
                <a href="#" class="nav-link" id="nav-logout-btn">Выйти</a>
            `;

            // Wire up new links
            document.getElementById('nav-home-btn').addEventListener('click', (e) => {
                e.preventDefault();
                showDashboardByRole();
            });
            document.getElementById('nav-profile-btn').addEventListener('click', (e) => {
                e.preventDefault();
                showView('profile');
            });
            document.getElementById('nav-logout-btn').addEventListener('click', (e) => {
                e.preventDefault();
                logoutUser();
            });

            // Update Landing page inputs
            const contactNameInput = document.getElementById('contact-name');
            const contactEmailInput = document.getElementById('contact-email');
            const contactBirthdayInput = document.getElementById('contact-birthday');
            if (contactNameInput) contactNameInput.value = state.currentUser.name;
            if (contactEmailInput) contactEmailInput.value = state.currentUser.email;
            if (contactBirthdayInput) contactBirthdayInput.value = state.currentUser.birthday || '';
            
            // Hide birthday field on contact form toggle inside card when logged in since it's already filled
            const birthdayGroup = document.getElementById('contact-birthday-group');
            if (birthdayGroup) birthdayGroup.style.display = 'none';

            // Synchronize balance and company badge on dashboards
            const clipperBalanceEl = document.getElementById('clipper-balance');
            if (clipperBalanceEl) {
                clipperBalanceEl.innerText = state.balance.toFixed(2) + '$';
            }
            const companyBadge = document.getElementById('user-company-badge');
            if (companyBadge) {
                if (state.selectedCompany) {
                    companyBadge.innerText = state.selectedCompany;
                } else {
                    companyBadge.innerText = 'Выбрать компанию';
                }
                
                if (!companyBadge.dataset.hasListener) {
                    companyBadge.dataset.hasListener = "true";
                    companyBadge.addEventListener('click', () => {
                        showCompanyBriefsOrCompanies(state.selectedCompany);
                    });
                }
            }

            // Toggle my-company-only filters display
            const hasCompany = !!state.selectedCompany;
            document.querySelectorAll('.my-company-only-filter').forEach(el => {
                el.style.display = hasCompany ? 'block' : 'none';
            });

            // Sync company select in profile view
            const profileCompanySelect = document.getElementById('profile-company-select');
            if (profileCompanySelect && state.selectedCompany) {
                profileCompanySelect.value = state.selectedCompany;
            }

            // Profile info update
            document.getElementById('profile-user-name').innerText = state.currentUser.name;
            document.getElementById('profile-user-id').innerText = `id: ${state.currentUser.id || defaultProfile.id}`;
            
            if (state.currentUser.role === 'advertiser') {
                document.getElementById('profile-user-age').innerText = 'Роль: Рекламодатель';
                document.getElementById('profile-user-lang').innerText = `Компания: ${state.selectedCompany}`;
                
                const currentCampaign = findCampaignByName(state.selectedCompany);
                document.getElementById('profile-user-bio').innerText = currentCampaign ? currentCampaign.desc : 'Компания рекламодателя.';
                
                // Customize stats display for advertiser
                const statsBox = document.querySelector('.profile-stats-box');
                if (statsBox) {
                    statsBox.innerHTML = `
                        <h3 class="profile-stats-title">Статистика компании:</h3>
                        <div class="profile-stat-row">
                            Выделено бюджета: <span>1,500.00$</span>
                        </div>
                        <div class="profile-stat-row">
                            Выложено ТЗ: <span id="profile-videos">${state.tasks.filter(t => t.company === state.selectedCompany).length}</span>
                        </div>
                    `;
                }
            } else {
                document.getElementById('profile-user-age').innerText = calculateAge(state.currentUser.birthday);
                document.getElementById('profile-user-lang').innerText = `Язык: ${defaultProfile.lang}`;
                document.getElementById('profile-user-bio').innerText = state.currentUser.bio || defaultProfile.bio;
                
                const statsBox = document.querySelector('.profile-stats-box');
                if (statsBox) {
                    statsBox.innerHTML = `
                        <h3 class="profile-stats-title">Общая статистика:</h3>
                        <div class="profile-stat-row">
                            Заработано: <span id="profile-earned">${state.balance.toFixed(2)}$</span>
                        </div>
                        <div class="profile-stat-row">
                            Принято видео: <span id="profile-videos">${state.acceptedVideos}</span>
                        </div>
                    `;
                }
            }
            
            // Adjust landing page start button
            document.getElementById('hero-start-btn').innerText = 'Перейти в кабинет';
        } else {
            document.querySelectorAll('.my-company-only-filter').forEach(el => {
                el.style.display = 'none';
            });

            headerNav.innerHTML = `
                <a href="#" class="nav-link active" id="nav-auth-btn" data-target="auth">Регистрация/Вход</a>
            `;
            document.getElementById('nav-auth-btn').addEventListener('click', (e) => {
                e.preventDefault();
                showView('auth');
            });

            // Adjust landing page start button
            document.getElementById('hero-start-btn').innerText = 'Начать сейчас!';
        }
    }

    function calculateAge(birthdayStr) {
        if (!birthdayStr) return '20 лет';
        const parts = birthdayStr.split('.');
        if (parts.length !== 3) return birthdayStr;
        const birthYear = parseInt(parts[2]);
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        // Simple russian pluralization for "лет / года"
        const lastDigit = age % 10;
        const lastTwoDigits = age % 100;
        if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
            return `${age} лет`;
        }
        if (lastDigit === 1) {
            return `${age} год`;
        }
        if (lastDigit >= 2 && lastDigit <= 4) {
            return `${age} года`;
        }
        return `${age} лет`;
    }

    function loginUser(email, role, showWelcomeToast = true) {
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
        if (!user) {
            showToast('Аккаунт с такой почтой и ролью не найден! Пожалуйста, зарегистрируйтесь.', 'error');
            return false;
        }

        state.isLoggedIn = true;
        state.activeRole = role;
        state.currentUser = user;

        if (role === 'advertiser') {
            state.selectedCompany = user.companyName || 'Новая Компания';
            state.currentUser.company = state.selectedCompany;
            
            // Register company in campaigns list if not present
            const exists = state.campaigns.some(c => c.name.toLowerCase() === state.selectedCompany.toLowerCase());
            if (!exists) {
                state.campaigns.push({
                    id: state.campaigns.length + 1,
                    name: state.selectedCompany,
                    desc: user.companyDesc || user.bio || 'Описание компании рекламодателя.',
                    avgPay: 1.00,
                    avgTargetViews: 10000,
                    minViews: 1000
                });
                saveTasksAndCampaigns();
                renderCompanyFilterChecklists();
            }
            
            // Update UI widgets
            const companyBadge = document.getElementById('user-company-badge');
            if (companyBadge) companyBadge.innerText = state.selectedCompany;
        } else {
            // Restore clipper state
            state.balance = typeof user.balance === 'number' ? user.balance : 999.91;
            state.acceptedVideos = typeof user.acceptedVideos === 'number' ? user.acceptedVideos : 6767;
            
            // Restore or find company for Clipper
            state.selectedCompany = user.companyName || null;
            if (!state.selectedCompany) {
                const advUser = users.find(u => u.email.toLowerCase() === user.email.toLowerCase() && u.role === 'advertiser');
                if (advUser) {
                    state.selectedCompany = advUser.companyName;
                }
            }
        }

        localStorage.setItem('clipy_current_user', JSON.stringify(state.currentUser));
        if (showWelcomeToast) {
            showToast(`Добро пожаловать в CLIPY, ${state.currentUser.name}!`);
        }
        updateAuthStateUI();
        showDashboardByRole();
        return true;
    }

    function registerUser(email, name, birthday, gender, role, companyName = '', companyDesc = '') {
        const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
        if (exists) {
            showToast('Пользователь с такой почтой и ролью уже зарегистрирован!', 'error');
            return false;
        }

        const normalizedCompanyName = companyName.trim();
        const normalizedCompanyDesc = companyDesc.trim();
        if (role === 'advertiser' && !normalizedCompanyName) {
            showToast('Выберите компанию или создайте новую', 'error');
            return false;
        }

        const newUser = {
            email: email,
            role: role,
            name: name || defaultProfile.name,
            bio: role === 'advertiser' ? (normalizedCompanyDesc || 'Описание компании рекламодателя.') : defaultProfile.bio,
            id: String(Date.now())
        };

        if (role === 'advertiser') {
            newUser.companyName = normalizedCompanyName;
            newUser.companyDesc = normalizedCompanyDesc || 'Описание компании рекламодателя.';
            newUser.budget = 1500.00;
        } else {
            newUser.birthday = birthday || defaultProfile.birthday;
            newUser.gender = gender || 'Мужской';
            newUser.balance = 999.91;
            newUser.acceptedVideos = 6767;
        }

        users.push(newUser);
        saveUsers();

        // Perform login
        return loginUser(email, role);
    }

    function logoutUser() {
        state.isLoggedIn = false;
        state.currentUser = null;
        state.selectedCompany = null;
        localStorage.removeItem('clipy_current_user');
        showToast('Вы вышли из системы');
        updateAuthStateUI();
        showView('landing');
    }

    function showDashboardByRole() {
        // Always start in companies list mode — both clippers and advertisers see the company grid
        state.viewingCompany = null;

        const companiesMode = document.getElementById('companies-mode');
        const companyBriefsMode = document.getElementById('company-briefs-mode');
        const sidebar = document.getElementById('clipper-sidebar');
        const hFilters = document.getElementById('horizontal-filters');
        const dashboardLayout = document.querySelector('#clipper-dashboard-view .dashboard-layout');

        if (companiesMode) companiesMode.style.display = 'block';
        if (companyBriefsMode) companyBriefsMode.style.display = 'none';
        if (sidebar) sidebar.style.display = 'none';
        if (hFilters) hFilters.style.display = 'none';
        if (dashboardLayout) dashboardLayout.classList.add('companies-list-layout');

        // Reset breadcrumbs
        const sep = document.getElementById('breadcrumb-company-sep');
        const companySpan = document.getElementById('clipper-breadcrumb-company');
        if (sep) sep.style.display = 'none';
        if (companySpan) companySpan.style.display = 'none';

        // Update role switcher active state in companies-mode
        const advBtn = document.getElementById('dashboard-to-advertiser-btn');
        const clipBtn = document.getElementById('dashboard-clipper-role-btn');
        if (advBtn && clipBtn) {
            if (state.activeRole === 'advertiser') {
                advBtn.classList.add('active');
                clipBtn.classList.remove('active');
            } else {
                clipBtn.classList.add('active');
                advBtn.classList.remove('active');
            }
        }

        // Update company badge visibility (my company chip in header)
        const companyBadge = document.getElementById('user-company-badge');
        if (companyBadge) {
            if (state.selectedCompany) {
                companyBadge.innerText = state.selectedCompany;
                companyBadge.style.display = 'inline-block';
            } else {
                companyBadge.style.display = 'none';
            }
        }

        renderCompaniesMainGrid();
        showView('clipperDashboard');
    }

    // --- LANDING VIEW LOGIC ---
    
    // Switch Roles (Я рекламодатель / Я клипер)
    const switcherAdv = document.getElementById('switcher-advertiser');
    const switcherClip = document.getElementById('switcher-clipper');
    const landingHeadline = document.getElementById('landing-headline');

    switcherAdv.addEventListener('click', () => {
        switcherClip.classList.remove('active');
        switcherAdv.classList.add('active');
        state.activeRole = 'advertiser';
        landingHeadline.innerHTML = 'Начните развивать свой <span>Бренд</span> на клипах прямо сейчас!';
    });

    switcherClip.addEventListener('click', () => {
        switcherAdv.classList.remove('active');
        switcherClip.classList.add('active');
        state.activeRole = 'clipper';
        landingHeadline.innerHTML = 'Начните <span>Зарабатывать</span> на клипах прямо сейчас!';
    });

    // Start Button in Hero
    document.getElementById('hero-start-btn').addEventListener('click', () => {
        if (state.isLoggedIn) {
            showDashboardByRole();
        } else {
            showView('auth');
        }
    });

    // Landing feedback form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('contact-email').value;
        const name = document.getElementById('contact-name').value;
        const questionInput = document.getElementById('contact-question');
        const question = questionInput.value.trim();

        if (!question) {
            showToast('Введите вопрос перед отправкой', 'error');
            return;
        }

        showToast(`Вопрос отправлен! Мы свяжемся с вами по адресу ${email}`);
        questionInput.value = '';
    });

    document.getElementById('contact-back-btn').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- AUTH VIEW LOGIC (STANDALONE PAGE) ---
    const authTabLogin = document.getElementById('auth-toggle-login');
    const authTabReg = document.getElementById('auth-toggle-reg');
    const authNameGroup = document.getElementById('auth-name-group');
    const authBirthdayGroup = document.getElementById('auth-birthday-group');
    const authGenderGroup = document.getElementById('auth-gender-group');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const authTitle = document.getElementById('auth-title');

    const authRole = document.getElementById('auth-role');
    const authCompanyNameGroup = document.getElementById('auth-company-name-group');
    const authCompanyDescGroup = document.getElementById('auth-company-desc-group');

    authRole.addEventListener('change', () => {
        const val = authRole.value;
        const isReg = authTabReg.classList.contains('active');
        const companySelectGroup = document.getElementById('auth-company-select-group');
        const companySelect = document.getElementById('auth-company-select');
        
        if (val === 'advertiser' && isReg) {
            if (companySelectGroup) companySelectGroup.style.display = 'block';
            authBirthdayGroup.style.display = 'none';
            authGenderGroup.style.display = 'none';
            if (companySelect) companySelect.dispatchEvent(new Event('change'));
        } else {
            if (companySelectGroup) companySelectGroup.style.display = 'none';
            authCompanyNameGroup.style.display = 'none';
            authCompanyDescGroup.style.display = 'none';
            if (isReg) {
                authBirthdayGroup.style.display = 'block';
                authGenderGroup.style.display = 'block';
            }
        }
    });

    authTabLogin.addEventListener('click', () => {
        authTabReg.classList.remove('active');
        authTabLogin.classList.add('active');
        authNameGroup.style.display = 'none';
        authBirthdayGroup.style.display = 'none';
        authGenderGroup.style.display = 'none';
        const companySelectGroup = document.getElementById('auth-company-select-group');
        if (companySelectGroup) companySelectGroup.style.display = 'none';
        authCompanyNameGroup.style.display = 'none';
        authCompanyDescGroup.style.display = 'none';
        authSubmitBtn.innerText = 'Войти';
        authTitle.innerHTML = 'С возвращением в <span>CLIPY!</span>';
    });

    authTabReg.addEventListener('click', () => {
        authTabLogin.classList.remove('active');
        authTabReg.classList.add('active');
        const role = authRole.value;
        const companySelectGroup = document.getElementById('auth-company-select-group');
        const companySelect = document.getElementById('auth-company-select');
        
        if (role === 'advertiser') {
            if (companySelectGroup) companySelectGroup.style.display = 'block';
            authBirthdayGroup.style.display = 'none';
            authGenderGroup.style.display = 'none';
            if (companySelect) companySelect.dispatchEvent(new Event('change'));
        } else {
            if (companySelectGroup) companySelectGroup.style.display = 'none';
            authCompanyNameGroup.style.display = 'none';
            authCompanyDescGroup.style.display = 'none';
            authBirthdayGroup.style.display = 'block';
            authGenderGroup.style.display = 'block';
        }
        authNameGroup.style.display = 'block';
        authSubmitBtn.innerText = 'Зарегистрироваться';
        authTitle.innerHTML = 'Добро пожаловать в <span>CLIPY!</span>';
    });

    document.getElementById('auth-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const isLogin = authTabLogin.classList.contains('active');
        const email = document.getElementById('auth-email').value;
        const name = document.getElementById('auth-name').value;
        const birthday = document.getElementById('auth-birthday').value;
        const gender = document.getElementById('auth-gender').value;
        const role = authRole.value;
        const compSelect = document.getElementById('auth-company-select');
        let compName = '';
        let compDesc = '';

        if (role === 'advertiser' && compSelect) {
            if (compSelect.value === '__create_new__') {
                compName = document.getElementById('auth-company-name').value.trim();
                compDesc = document.getElementById('auth-company-desc').value.trim();
            } else {
                compName = compSelect.value;
                const chosenCamp = state.campaigns.find(c => c.name === compName);
                compDesc = chosenCamp ? chosenCamp.desc : '';
            }
        }

        if (isLogin) {
            loginUser(email, role);
        } else {
            registerUser(email, name, birthday, gender, role, compName, compDesc);
        }
    });

    document.getElementById('auth-back-btn').addEventListener('click', () => {
        showView('landing');
    });


    // --- CLIPPER DASHBOARD FILTERS & LOGIC ---
    
    // Switch dashboards manually inside header dashboard toggle
    const dashboardToAdvertiserBtn = document.getElementById('dashboard-to-advertiser-btn');
    if (dashboardToAdvertiserBtn) {
        dashboardToAdvertiserBtn.addEventListener('click', () => {
            state.activeRole = 'advertiser';
            showDashboardByRole();
        });
    }

    // "Create Company" button in companies-mode header
    document.getElementById('create-company-dash-btn').addEventListener('click', () => {
        const modal = document.getElementById('create-company-modal');
        if (modal) {
            document.getElementById('new-company-modal-name').value = '';
            document.getElementById('new-company-modal-desc').value = '';
            document.getElementById('new-company-modal-pay').value = '0.50';
            modal.classList.add('active');
        }
    });

    // Create company modal close
    document.getElementById('create-company-modal-close').addEventListener('click', () => {
        document.getElementById('create-company-modal').classList.remove('active');
    });
    document.getElementById('create-company-modal-cancel').addEventListener('click', () => {
        document.getElementById('create-company-modal').classList.remove('active');
    });
    document.getElementById('create-company-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('create-company-modal')) {
            document.getElementById('create-company-modal').classList.remove('active');
        }
    });

    // Create company modal confirm
    document.getElementById('create-company-modal-confirm').addEventListener('click', () => {
        const name = document.getElementById('new-company-modal-name').value.trim();
        const desc = document.getElementById('new-company-modal-desc').value.trim() || 'Новая компания на CLIPY.';
        const avgPay = parseFloat(document.getElementById('new-company-modal-pay').value) || 0.50;

        if (!name) {
            showToast('Введите название компании!', 'error');
            return;
        }
        const alreadyExists = state.campaigns.some(c => c.name.toLowerCase() === name.toLowerCase());
        if (alreadyExists) {
            showToast('Компания с таким названием уже есть!', 'error');
            return;
        }

        // Register new company
        state.campaigns.push({
            id: Date.now(),
            name: name,
            desc: desc,
            avgPay: avgPay,
            avgTargetViews: 10000,
            minViews: 1000
        });
        state.selectedCompany = name;
        if (state.currentUser) {
            state.currentUser.companyName = name;
            state.currentUser.companyDesc = desc;
            state.currentUser.company = name;
            state.activeRole = 'advertiser';
            saveCurrentUserState();
        }
        saveTasksAndCampaigns();
        renderCompanyFilterChecklists();
        populateCompanyDropdowns();

        document.getElementById('create-company-modal').classList.remove('active');
        showToast(`Компания «${name}» создана! Теперь можете создавать объявления.`);

        // Update company badge and re-render
        const companyBadge = document.getElementById('user-company-badge');
        if (companyBadge) {
            companyBadge.innerText = name;
            companyBadge.style.display = 'inline-block';
        }
        renderCompaniesMainGrid();
    });

    // Back to companies list button (inside company-briefs-mode)
    document.getElementById('back-to-companies-btn').addEventListener('click', () => {
        backToCompanies();
    });

    // Breadcrumb "Компании" link also goes back
    document.getElementById('breadcrumb-companies-link').addEventListener('click', (e) => {
        e.preventDefault();
        if (state.viewingCompany) {
            backToCompanies();
        }
    });

    // "Create Brief" button inside company-briefs-mode (owner only)
    document.getElementById('create-brief-for-company-btn').addEventListener('click', () => {
        state.editingTaskId = null;

        document.getElementById('brief-title').value = 'Снять рекламу для смартфона Huawei P30 Lite';
        document.getElementById('brief-pay').value = '1.00';
        document.getElementById('brief-target-views').value = '10000';
        document.getElementById('brief-min-views').value = '1000';

        const briefTagsList = document.getElementById('brief-tags-list');
        if (briefTagsList) {
            briefTagsList.innerHTML = `
                <span class="tag-interactive-badge" data-value="18+">18+</span>
                <span class="tag-interactive-badge" data-value="Мужчина">Мужчина</span>
                <span class="tag-interactive-badge" data-value="Камера">Камера</span>
            `;
            briefTagsList.querySelectorAll('.tag-interactive-badge').forEach(badge => {
                badge.addEventListener('click', () => { badge.remove(); showToast('Требование удалено'); });
            });
        }

        const titleHeading = document.querySelector('#create-brief-view h1');
        if (titleHeading) titleHeading.innerText = 'Создать объявление';
        const publishBtn = document.getElementById('brief-publish-btn');
        if (publishBtn) publishBtn.innerText = 'Выложить';

        showView('createBrief');
    });

    function applyClipperFilters(minPay, maxPay, requiredTags, minViews, maxViews, myCompanyOnly = false) {
        const filtered = state.tasks.filter(task => {
            // My Company only filter
            if (myCompanyOnly && state.isLoggedIn && state.currentUser && state.selectedCompany) {
                if (task.company.toLowerCase() !== state.selectedCompany.toLowerCase()) return false;
            }
            
            // Price range filter
            if (task.pay < minPay || task.pay > maxPay) return false;
            
            // Views range filter
            if (task.minViews < minViews || task.minViews > maxViews) return false;
            
            // Check box requirements tags filter (AND match)
            if (requiredTags.length > 0) {
                const hasAllTags = requiredTags.every(tag => task.tags.includes(tag));
                if (!hasAllTags) return false;
            }
            return true;
        });
        renderClipperTasks(filtered);
    }

    // Sidebar filters apply
    document.getElementById('apply-filters-btn').addEventListener('click', () => {
        const minPay = parseFloat(document.getElementById('filter-pay-min').value) || 0;
        const maxPay = parseFloat(document.getElementById('filter-pay-max').value) || 9999;
        const minViews = parseInt(document.getElementById('filter-views-min').value) || 0;
        const maxViews = parseInt(document.getElementById('filter-views-max').value) || 99999999;
        
        const checkedTags = Array.from(document.querySelectorAll('.filter-checkbox:checked')).map(cb => cb.value);
        const myCompanyOnly = document.getElementById('filter-my-company').checked;
        
        applyClipperFilters(minPay, maxPay, checkedTags, minViews, maxViews, myCompanyOnly);
        showToast('Фильтры применены');
    });

    // Horizontal filters apply (Responsive view)
    document.getElementById('h-apply-filters-btn').addEventListener('click', () => {
        const minPay = parseFloat(document.getElementById('h-filter-pay-min').value) || 0;
        const maxPay = parseFloat(document.getElementById('h-filter-pay-max').value) || 9999;
        const minViews = parseInt(document.getElementById('h-filter-views-min').value) || 0;
        const maxViews = parseInt(document.getElementById('h-filter-views-max').value) || 99999999;
        
        const checkedTags = Array.from(document.querySelectorAll('.h-filter-checkbox:checked')).map(cb => cb.value);
        const myCompanyOnly = document.getElementById('h-filter-my-company').checked;
        
        applyClipperFilters(minPay, maxPay, checkedTags, minViews, maxViews, myCompanyOnly);
        showToast('Фильтры применены');
    });


    // --- ADVERTISER DASHBOARD FILTERS & LOGIC ---
    
    document.getElementById('dashboard-to-clipper-btn').addEventListener('click', () => {
        state.activeRole = 'clipper';
        showDashboardByRole();
    });

    function applyAdvertiserFilters(minPay, maxPay, selectedCompanies, myCompanyOnly = false) {
        const filtered = state.campaigns.filter(camp => {
            if (myCompanyOnly && state.isLoggedIn && state.selectedCompany) {
                if (camp.name.toLowerCase() !== state.selectedCompany.toLowerCase()) return false;
            }
            if (camp.avgPay < minPay || camp.avgPay > maxPay) return false;
            if (selectedCompanies.length > 0 && !selectedCompanies.includes(camp.name)) return false;
            return true;
        });
        renderAdvertiserCampaigns(filtered);
    }

    // Sidebar filter
    document.getElementById('adv-apply-filters-btn').addEventListener('click', () => {
        const minPay = parseFloat(document.getElementById('adv-filter-pay-min').value) || 0;
        const maxPay = parseFloat(document.getElementById('adv-filter-pay-max').value) || 9999;
        const checkedCompanies = Array.from(document.querySelectorAll('.company-checkbox:checked')).map(cb => cb.value);
        const myCompanyOnly = document.getElementById('adv-filter-my-company').checked;
        applyAdvertiserFilters(minPay, maxPay, checkedCompanies, myCompanyOnly);
        showToast('Фильтры компаний применены');
    });

    // Horizontal filter
    document.getElementById('adv-h-apply-filters-btn').addEventListener('click', () => {
        const minPay = parseFloat(document.getElementById('adv-h-filter-pay-min').value) || 0;
        const maxPay = parseFloat(document.getElementById('adv-h-filter-pay-max').value) || 9999;
        const checkedCompanies = Array.from(document.querySelectorAll('.adv-h-company-checkbox:checked')).map(cb => cb.value);
        const myCompanyOnly = document.getElementById('adv-h-filter-my-company').checked;
        applyAdvertiserFilters(minPay, maxPay, checkedCompanies, myCompanyOnly);
        showToast('Фильтры компаний применены');
    });

    // Redirect to create announcement brief
    document.getElementById('create-brief-btn').addEventListener('click', () => {
        if (!state.selectedCompany) {
            showToast('Сначала выберите или создайте компанию', 'error');
            showDashboardByRole();
            return;
        }

        const selectedCampaign = findCampaignByName(state.selectedCompany);
        if (selectedCampaign) {
            state.viewingCompany = selectedCampaign;
        }

        state.editingTaskId = null;
        
        // Reset form to defaults
        document.getElementById('brief-title').value = "Снять рекламу для смартфона Huawei P30 Lite";
        document.getElementById('brief-pay').value = "1.00";
        document.getElementById('brief-target-views').value = "10000";
        document.getElementById('brief-min-views').value = "1000";

        const briefTagsList = document.getElementById('brief-tags-list');
        if (briefTagsList) {
            briefTagsList.innerHTML = `
                <span class="tag-interactive-badge" data-value="18+">18+</span>
                <span class="tag-interactive-badge" data-value="Мужчина">Мужчина</span>
                <span class="tag-interactive-badge" data-value="Камера">Камера</span>
            `;
            briefTagsList.querySelectorAll('.tag-interactive-badge').forEach(badge => {
                badge.addEventListener('click', () => {
                    badge.remove();
                    showToast('Требование удалено');
                });
            });
        }

        const titleHeading = document.querySelector('#create-brief-view h1');
        if (titleHeading) titleHeading.innerText = 'Создать объявление';
        
        const publishBtn = document.getElementById('brief-publish-btn');
        if (publishBtn) publishBtn.innerText = 'Выложить';

        showView('createBrief');
    });


    // --- CREATE BRIEF ANNOUNCEMENT LOGIC ---
    
    const briefTagsList = document.getElementById('brief-tags-list');
    const addTagTrigger = document.getElementById('add-tag-trigger');
    const tagCreateModal = document.getElementById('tag-create-modal');
    const newTagInput = document.getElementById('new-tag-input');

    // Make initial tags clickable for deletion
    document.querySelectorAll('.tag-interactive-badge').forEach(badge => {
        badge.addEventListener('click', () => {
            badge.remove();
            showToast('Требование удалено');
        });
    });

    // Open tag creation dialog modal
    addTagTrigger.addEventListener('click', () => {
        newTagInput.value = '';
        tagCreateModal.classList.add('active');
        newTagInput.focus();
    });

    document.getElementById('tag-modal-close-btn').addEventListener('click', () => {
        tagCreateModal.classList.remove('active');
    });

    document.getElementById('tag-modal-cancel-btn').addEventListener('click', () => {
        tagCreateModal.classList.remove('active');
    });

    // Confirm adding custom tag badge
    document.getElementById('tag-modal-add-btn').addEventListener('click', () => {
        const tagText = newTagInput.value.trim();
        if (tagText) {
            const badge = document.createElement('span');
            badge.className = 'tag-interactive-badge';
            badge.setAttribute('data-value', tagText);
            badge.innerText = tagText;
            
            badge.addEventListener('click', () => {
                badge.remove();
                showToast('Требование удалено');
            });

            briefTagsList.appendChild(badge);
            tagCreateModal.classList.remove('active');
            showToast(`Требование "${tagText}" добавлено`);
        } else {
            showToast('Введите текст требования', 'error');
        }
    });

    // Save Brief Draft
    document.getElementById('brief-save-btn').addEventListener('click', () => {
        showToast('Черновик объявления сохранен');
        showCompanyBriefsOrCompanies(state.viewingCompany ? state.viewingCompany.name : state.selectedCompany);
    });

    // Publish Brief Submit Action
    document.getElementById('create-brief-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('brief-title').value;
        const pay = parseFloat(document.getElementById('brief-pay').value) || 1.00;
        const targetViews = parseInt(document.getElementById('brief-target-views').value) || 10000;
        const minViews = parseInt(document.getElementById('brief-min-views').value) || 1000;
        const targetCompany = state.viewingCompany ? state.viewingCompany.name : state.selectedCompany;
        if (!targetCompany) {
            showToast('Сначала выберите или создайте компанию', 'error');
            showDashboardByRole();
            return;
        }
        
        // Grab tags from DOM
        const tags = Array.from(briefTagsList.querySelectorAll('.tag-interactive-badge')).map(badge => badge.getAttribute('data-value'));

        if (state.editingTaskId) {
            // EDITING EXISTING TASK
            const taskIndex = state.tasks.findIndex(t => t.id === state.editingTaskId);
            if (taskIndex !== -1) {
                state.tasks[taskIndex].title = title;
                state.tasks[taskIndex].pay = pay;
                state.tasks[taskIndex].targetViews = targetViews;
                state.tasks[taskIndex].minViews = minViews;
                state.tasks[taskIndex].tags = tags;
                state.tasks[taskIndex].description = `Техническое задание от компании ${state.tasks[taskIndex].company}. Снимите короткое рекламное видео в соответствии с требованиями. Название: ${title}. Лимит просмотров: ${minViews}.`;
            }
            state.editingTaskId = null;
            showToast('Объявление успешно обновлено!');
        } else {
            // Construct new task
            const newTask = {
                id: state.tasks.length + 1,
                title: title,
                company: targetCompany,
                pay: pay,
                targetViews: targetViews,
                minViews: minViews,
                tags: tags,
                description: `Техническое задание от компании ${targetCompany}. Снимите короткое рекламное видео в соответствии с требованиями. Название: ${title}. Лимит просмотров: ${minViews}.`
            };

            // Append to state lists
            state.tasks.unshift(newTask);
            showToast('Объявление успешно выложено!');
        }

        saveTasksAndCampaigns();
        
        // Rerender task grids and redirect
        renderClipperTasks();
        showCompanyBriefsOrCompanies(targetCompany);
    });

    document.getElementById('brief-back-btn').addEventListener('click', () => {
        if (state.viewingCompany) {
            // Re-show the company briefs we came from
            showView('clipperDashboard');
            document.getElementById('companies-mode').style.display = 'none';
            document.getElementById('company-briefs-mode').style.display = 'block';
            const sidebar = document.getElementById('clipper-sidebar');
            const hFilters = document.getElementById('horizontal-filters');
            if (sidebar) sidebar.style.display = '';
            if (hFilters) hFilters.style.display = '';
        } else {
            showDashboardByRole();
        }
    });


    // --- CONTACT US VIEW (DETAILED PAGE) ---
    const contactUsForm = document.getElementById('contact-us-form');
    if (contactUsForm) contactUsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('contact-us-email').value;
        const agree = document.getElementById('contact-us-agree-chk').checked;
        const questionInput = document.getElementById('contact-us-question');
        const question = questionInput.value.trim();

        if (!agree) {
            showToast('Пожалуйста, подтвердите согласие', 'error');
            return;
        }

        if (!question) {
            showToast('Введите вопрос перед отправкой', 'error');
            return;
        }

        showToast(`Сообщение отправлено! Мы свяжемся с вами по адресу ${email}`);
        questionInput.value = '';
        showView('landing');
    });

    document.getElementById('contact-us-back-btn').addEventListener('click', () => {
        showView('landing');
    });


    // --- DETAILS MODAL DIALOGS ---
    const taskDetailModal = document.getElementById('task-detail-modal');
    let activeDetailTask = null;

    function openTaskDetailsModal(task) {
        activeDetailTask = task;
        document.getElementById('modal-task-title').innerText = task.title;
        document.getElementById('modal-task-company').innerText = task.company;
        document.getElementById('modal-task-desc').innerText = task.description;
        document.getElementById('modal-task-payout').innerText = `${task.pay.toFixed(2)}$ за каждые ${task.targetViews.toLocaleString()} просмотров`;
        document.getElementById('modal-task-min-views').innerText = `${task.minViews.toLocaleString()} просмотров`;
        
        const tagsContainer = document.getElementById('modal-task-tags');
        tagsContainer.innerHTML = task.tags.map(tag => `<span class="task-tag">${tag}</span>`).join('');

        // Determine ownership:
        // Is this task created by the user's company?
        const isOwner = state.isLoggedIn && state.selectedCompany && (task.company.toLowerCase() === state.selectedCompany.toLowerCase());
        
        const editBtn = document.getElementById('modal-task-edit-btn');
        const acceptBtn = document.getElementById('modal-task-accept-btn');
        const submitSection = document.getElementById('modal-submit-link-section');
        const submissionsSection = document.getElementById('modal-submissions-section');
        const submissionsList = document.getElementById('modal-submissions-list');

        if (isOwner) {
            // Show Edit, hide Accept
            if (editBtn) editBtn.style.display = 'inline-block';
            if (acceptBtn) acceptBtn.style.display = 'none';
            // Show Submissions, hide Submit Section
            if (submissionsSection) submissionsSection.style.display = 'block';
            if (submitSection) submitSection.style.display = 'none';

            // Populate submissions list
            if (submissionsList) {
                const subs = task.submissions || [];
                if (subs.length > 0) {
                    submissionsList.innerHTML = subs.map(sub => `
                        <div style="padding: 0.5rem; background: rgba(255,255,255,0.05); border-radius: 4px; border: 1px solid var(--border-color); font-size: 0.85rem; margin-bottom: 0.5rem;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                <span style="font-weight: 600; color: var(--color-primary);">${sub.userName} (${sub.userEmail})</span>
                                <span style="color: var(--color-text-muted); font-size: 0.75rem;">${sub.date}</span>
                            </div>
                            <a href="${sub.link}" target="_blank" style="color: #60a5fa; text-decoration: underline; word-break: break-all;">${sub.link}</a>
                        </div>
                    `).join('');
                } else {
                    submissionsList.innerHTML = `<div style="color: var(--color-text-muted); font-size: 0.85rem; padding: 0.5rem;">Отчетов пока нет</div>`;
                }
            }
        } else {
            // Hide Edit, show Accept
            if (editBtn) editBtn.style.display = 'none';
            // Show Accept
            if (acceptBtn) acceptBtn.style.display = 'inline-block';
            // Hide Submissions, show Submit Section
            if (submissionsSection) submissionsSection.style.display = 'none';
            if (submitSection) submitSection.style.display = 'block';
            
            // Clear previous link input
            const linkInput = document.getElementById('modal-submit-link-input');
            if (linkInput) linkInput.value = '';
        }

        taskDetailModal.classList.add('active');
    }

    document.getElementById('task-modal-close-btn').addEventListener('click', () => {
        taskDetailModal.classList.remove('active');
        activeDetailTask = null;
    });

    document.getElementById('modal-task-back-btn').addEventListener('click', () => {
        taskDetailModal.classList.remove('active');
        activeDetailTask = null;
    });

    // Accept brief simulation
    document.getElementById('modal-task-accept-btn').addEventListener('click', () => {
        if (!state.isLoggedIn) {
            taskDetailModal.classList.remove('active');
            showToast('Пожалуйста, войдите в аккаунт, чтобы брать задания', 'error');
            showView('auth');
            return;
        }

        if (activeDetailTask) {
            state.acceptedVideos += 1;
            state.balance += activeDetailTask.pay * 10; // simulate some immediate views/earnings
            
            saveCurrentUserState();
            showToast(`Задание "${activeDetailTask.title}" успешно взято в работу!`);
            
            // Update profile displays
            updateAuthStateUI();
            
            taskDetailModal.classList.remove('active');
            activeDetailTask = null;
        }
    });

    // Submit report link
    const submitLinkBtn = document.getElementById('modal-task-submit-link-btn');
    if (submitLinkBtn) {
        submitLinkBtn.addEventListener('click', () => {
            if (!state.isLoggedIn) {
                taskDetailModal.classList.remove('active');
                showToast('Пожалуйста, войдите в аккаунт, чтобы отправлять отчеты', 'error');
                showView('auth');
                return;
            }

            const linkInput = document.getElementById('modal-submit-link-input');
            const linkVal = linkInput ? linkInput.value.trim() : '';

            if (!linkVal) {
                showToast('Пожалуйста, введите ссылку на выполненный клип', 'error');
                return;
            }

            if (!linkVal.startsWith('http://') && !linkVal.startsWith('https://')) {
                showToast('Ссылка должна начинаться с http:// или https://', 'error');
                return;
            }

            if (activeDetailTask) {
                // Initialize submissions if not present
                if (!activeDetailTask.submissions) {
                    activeDetailTask.submissions = [];
                }

                // Add submission to task
                activeDetailTask.submissions.push({
                    userEmail: state.currentUser.email,
                    userName: state.currentUser.name,
                    link: linkVal,
                    date: new Date().toLocaleDateString('ru-RU') + ' ' + new Date().toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'})
                });

                // Update in task list
                const taskIndex = state.tasks.findIndex(t => t.id === activeDetailTask.id);
                if (taskIndex !== -1) {
                    state.tasks[taskIndex] = activeDetailTask;
                }

                saveTasksAndCampaigns();
                showToast('Ссылка успешно отправлена владельцу компании!');
                if (linkInput) linkInput.value = '';
                taskDetailModal.classList.remove('active');
                activeDetailTask = null;
            }
        });
    }

    // Edit brief from modal
    const editTaskBtn = document.getElementById('modal-task-edit-btn');
    if (editTaskBtn) {
        editTaskBtn.addEventListener('click', () => {
            if (activeDetailTask) {
                state.editingTaskId = activeDetailTask.id;
                
                // Pre-fill creation form with task details
                document.getElementById('brief-title').value = activeDetailTask.title;
                document.getElementById('brief-pay').value = activeDetailTask.pay;
                document.getElementById('brief-target-views').value = activeDetailTask.targetViews;
                document.getElementById('brief-min-views').value = activeDetailTask.minViews;

                const briefTagsList = document.getElementById('brief-tags-list');
                if (briefTagsList) {
                    briefTagsList.innerHTML = activeDetailTask.tags.map(tag => `
                        <span class="tag-interactive-badge" data-value="${tag}">${tag}</span>
                    `).join('');
                    
                    // Re-bind click event to delete tags
                    briefTagsList.querySelectorAll('.tag-interactive-badge').forEach(badge => {
                        badge.addEventListener('click', () => {
                            badge.remove();
                            showToast('Требование удалено');
                        });
                    });
                }

                // Update Heading text to indicate editing
                const titleHeading = document.querySelector('#create-brief-view h1');
                if (titleHeading) titleHeading.innerText = 'Редактировать объявление';
                
                const publishBtn = document.getElementById('brief-publish-btn');
                if (publishBtn) publishBtn.innerText = 'Сохранить изменения';

                // Close modal and show create/edit brief view
                taskDetailModal.classList.remove('active');
                activeDetailTask = null;
                showView('createBrief');
            }
        });
    }


    // --- INFORMATIONAL MODALS (FOOTER LINKS) ---
    const infoModal = document.getElementById('info-modal');
    const infoModalTitle = document.getElementById('info-modal-title');
    const infoModalContent = document.getElementById('info-modal-content');

    const infoContent = {
        'about-modal': {
            title: 'О нас',
            html: `<p><strong>CLIPY!</strong> — это инновационная биржа рекламы в вертикальных видео клипах (TikTok, Reels, Shorts).</p>
                   <p>Мы объединяем креативных клипмейкеров (клиперов) с брендами и рекламодателями напрямую. Рекламодатели создают технические задания (объявления), указывают условия оплаты за просмотры и целевые требования, а клиперы снимают яркий вирусный контент, зарабатывая реальные деньги на просмотрах.</p>
                   <p>Наша цель — сделать продвижение через инфлюенсеров прозрачным, автоматизированным и прибыльным для обеих сторон.</p>`
        },
        'contacts-modal': {
            title: 'Контакты',
            html: `<p>Свяжитесь со службой поддержки или отделом сотрудничества:</p>
                   <ul style="margin-left: 1.5rem; margin-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
                       <li><strong>Email:</strong> support@clipy.io</li>
                       <li><strong>Telegram:</strong> @clipy_support</li>
                       <li><strong>Офис:</strong> Минск, пр. Независимости, д. 95 (Бизнес-центр)</li>
                       <li><strong>Время работы:</strong> Пн-Пт: 09:00 - 18:00 (МСК)</li>
                   </ul>`
        },
        'privacy-modal': {
            title: 'Политика конфиденциальности',
            html: `<p>Мы заботимся о безопасности ваших персональных данных.</p>
                   <p>CLIPY собирает данные о ФИО, возрасте, адресе электронной почты и реквизитах исключительно для обеспечения работоспособности платформы, выплат гонораров и ответов на обращения в техническую поддержку.</p>
                   <p>Все переданные данные шифруются по протоколу SSL и никогда не передаются третьим лицам без вашего явного согласия.</p>`
        },
        'coop-modal': {
            title: 'Сотрудничество',
            html: `<p>Вы крупный бренд, медиа-агентство или сеть блогеров?</p>
                   <p>Мы предлагаем персональные тарифы на размещение, интеграцию по API, аналитику рекламных кампаний под ключ и услуги персонального контент-менеджера.</p>
                   <p>Напишите нам на почту: <strong>agency@clipy.io</strong> с пометкой "Сотрудничество".</p>`
        },
        'terms-modal': {
            title: 'Условия пользования',
            html: `<p>Пользуясь платформой CLIPY, вы соглашаетесь со следующими правилами:</p>
                   <ul style="margin-left: 1.5rem; margin-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
                       <li>Клипер обязуется создавать только оригинальный контент, не нарушающий авторские права третьих лиц.</li>
                       <li>Запрещается накрутка просмотров на опубликованных роликах. Все просмотры проходят многоуровневую верификацию.</li>
                       <li>Рекламодатель обязуется своевременно оплачивать выполненные условия ТЗ.</li>
                       <li>И конечно же, мы все здесь красавчики!</li>
                   </ul>`
        }
    };

    function openInfoModal(type) {
        const data = infoContent[type];
        if (data) {
            infoModalTitle.innerText = data.title;
            infoModalContent.innerHTML = data.html;
            infoModal.classList.add('active');
        }
    }

    document.getElementById('info-modal-close-btn').addEventListener('click', () => {
        infoModal.classList.remove('active');
    });

    document.getElementById('info-modal-ok-btn').addEventListener('click', () => {
        infoModal.classList.remove('active');
    });

    // Close modals on clicking overlay background
    window.addEventListener('click', (e) => {
        if (e.target === taskDetailModal) taskDetailModal.classList.remove('active');
        if (e.target === infoModal) infoModal.classList.remove('active');
        if (e.target === tagCreateModal) tagCreateModal.classList.remove('active');
    });

    // Sync checkboxes
    const filterMyCompany = document.getElementById('filter-my-company');
    const hFilterMyCompany = document.getElementById('h-filter-my-company');
    if (filterMyCompany && hFilterMyCompany) {
        filterMyCompany.addEventListener('change', () => {
            hFilterMyCompany.checked = filterMyCompany.checked;
        });
        hFilterMyCompany.addEventListener('change', () => {
            filterMyCompany.checked = hFilterMyCompany.checked;
        });
    }

    const advFilterMyCompany = document.getElementById('adv-filter-my-company');
    const advHFilterMyCompany = document.getElementById('adv-h-filter-my-company');
    if (advFilterMyCompany && advHFilterMyCompany) {
        advFilterMyCompany.addEventListener('change', () => {
            advHFilterMyCompany.checked = advFilterMyCompany.checked;
        });
        advHFilterMyCompany.addEventListener('change', () => {
            advFilterMyCompany.checked = advHFilterMyCompany.checked;
        });
    }

    // --- INITIALIZE APPLICATION STATE ---
    renderCompanyFilterChecklists();
    populateCompanyDropdowns();

    const savedCurrentUser = localStorage.getItem('clipy_current_user');
    if (savedCurrentUser) {
        try {
            const parsedUser = JSON.parse(savedCurrentUser);
            loginUser(parsedUser.email, parsedUser.role, false);
        } catch (e) {
            console.error('Error auto-logging in user', e);
            updateAuthStateUI();
        }
    } else {
        updateAuthStateUI();
    }
    renderClipperTasks();
    renderAdvertiserCampaigns();

});
