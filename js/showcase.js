/* =================================================================
   js/showcase.js — Interactive Before & After Showcase
   Varxo Solutions · Production Release
   ================================================================= */

(function () {
    'use strict';

    /* ------------------------------------------------------------------
       INLINE SVG ICONS (Zero external CDN dependency)
    ------------------------------------------------------------------ */
    const ICONS = {
        'shopping-bag': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
        'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><polyline points="20 6 9 17 4 12"/></svg>',
        'plus': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
        'send': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
        'lock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        'unlock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
        'home': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        'bar-chart-2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/></svg>',
        'credit-card': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
        'sparkles': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
        'arrow-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
        'layers': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.5-8.58 3.91a2 2 0 0 1-1.66 0L2.6 12.5"/><path d="m22 17.5-8.58 3.91a2 2 0 0 1-1.66 0L2.6 17.5"/></svg>',
        'zap': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        'play': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
        'webhook': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06l3.19 5.84c.52.95 1.54 1.56 2.63 1.58A4 4 0 0 1 20 19"/></svg>',
        'refresh-cw': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
        'check-circle-2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="CLASS"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>'
    };

    function getIcon(name, cls) {
        const tpl = ICONS[name] || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="CLASS"><circle cx="12" cy="12" r="10"/></svg>';
        return tpl.replace('CLASS', cls || '');
    }

    /* ------------------------------------------------------------------
       HTML / ATTRIBUTE ESCAPING UTILITIES (XSS Mitigation)
    ------------------------------------------------------------------ */
    function escapeHtml(str) {
        if (str == null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* ------------------------------------------------------------------
       CONSOLIDATED 5 CATEGORIES WITH SUB-VIEWS
    ------------------------------------------------------------------ */
    const CATEGORIES = [
        {
            id: 'website',
            num: '01',
            label: 'Website & Web App',
            infoText: '<strong>Website & Web App Development</strong> &mdash; From high-conversion e-commerce storefronts to multi-tenant cloud SaaS analytics platforms, we engineer responsive web experiences with sub-second performance.',
            subViews: [
                { id: 'web', label: 'E-Commerce Storefront' },
                { id: 'webapp', label: 'SaaS Analytics Portal' }
            ]
        },
        {
            id: 'mobile',
            num: '02',
            label: 'Mobile Apps',
            infoText: '<strong>Mobile App Development</strong> &mdash; Standout FinTech & digital banking mobile application (NovaPay Vault). Features real-time balance operations, instant card freeze, and tabbed analytics.',
            subViews: [
                { id: 'mobile', label: 'NovaPay Vault Experience' }
            ]
        },
        {
            id: 'ai',
            num: '03',
            label: 'AI & Automation',
            infoText: '<strong>AI & Intelligent Automation</strong> &mdash; Enterprise NLP classification, sentiment analysis, and 3-step automated orchestration pipelines connecting Webhooks, CRM, and Cloud services.',
            subViews: [
                { id: 'ai', label: 'AI Model Inference' },
                { id: 'automation', label: 'Workflow Automation Engine' }
            ]
        },
        {
            id: 'software',
            num: '04',
            label: 'Custom Software',
            infoText: '<strong>Custom Software & Backend Systems</strong> &mdash; Cloud ERP operations suite, high-throughput microservice API gateways with live latency testing, and relational SQL database engines.',
            subViews: [
                { id: 'custom', label: 'Operations ERP Suite' },
                { id: 'backend', label: 'API Gateway & Endpoints' },
                { id: 'database', label: 'Database Query Engine' }
            ]
        },
        {
            id: 'uiux',
            num: '05',
            label: 'UI/UX Design',
            infoText: '<strong>UI/UX & Product Design</strong> &mdash; Interactive Design System Token Studio. Adjust brand accent palettes, corner radius tokens, and density scales to see real-time component inheritance.',
            subViews: [
                { id: 'uiux', label: 'Design System Token Studio' }
            ]
        }
    ];

    /* ------------------------------------------------------------------
       STATE STORES FOR ALL 9 THEMES
    ------------------------------------------------------------------ */
    const webState = {
        selectedColor: 'violet',
        cartCount: 1,
        activeTab: 'overview',
        addedFeedback: false
    };

    const webAppState = {
        timeframe: '30d',
        liveNodes: true,
        selectedRegion: 'US-East'
    };

    const mobileState = {
        activeNav: 'home',
        balance: 14820.50,
        cardFrozen: false,
        lastToast: ''
    };

    const aiState = {
        promptText: 'Enterprise client wants to migrate 40 microservices to AWS before Q4 with zero downtime.',
        intent: 'Cloud Migration',
        intentScore: 96,
        sentiment: 'Urgent / High-Value',
        sentimentScore: 89,
        entities: ['AWS', '40 microservices', 'Q4', 'Zero Downtime']
    };

    const customState = {
        filter: 'all',
        orders: [
            { id: 'ORD-882', client: 'Kinetix Robotics', stage: 'In Production', value: '$84,000' },
            { id: 'ORD-885', client: 'Vanguard Freight', stage: 'QA Approval', value: '$41,500' },
            { id: 'ORD-889', client: 'Helios Energy', stage: 'Dispatched', value: '$112,000' }
        ]
    };

    const uiuxState = {
        accent: '#8B5CF6',
        radius: '12px',
        density: 'comfortable'
    };

    const backendState = {
        method: 'GET',
        endpoint: '/v2/workspaces/metrics',
        status: '200 OK',
        latency: '18ms',
        authEnabled: true
    };

    const dbState = {
        selectedQuery: 'high_risk',
        executionTime: '1.4 ms',
        searchFilter: ''
    };

    const autoState = {
        running: false,
        activeStep: 3,
        runsCount: 1428,
        logs: [
            '[19:14:02] Webhook received: stripe.invoice.paid',
            '[19:14:02] Enriched CRM record via HubSpot API',
            '[19:14:03] Provisioned tenant workspace & Slack alert'
        ]
    };

    /* ------------------------------------------------------------------
       RENDER FUNCTIONS (BLUEPRINT & LIVE)
    ------------------------------------------------------------------ */
    function renderWebBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="border border-dashed border-violet-500/40 bg-[#0E0E14]/90 rounded-md px-4 py-2.5 flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <span class="w-3 h-3 border border-violet-400"></span>
                            <span class="text-[11px] font-semibold text-zinc-200">BRAND_LOGO [120x24]</span>
                        </div>
                        <div class="hidden sm:flex items-center gap-4 text-[10px] text-zinc-500">
                            <span>[NAV_01]</span><span>[NAV_02]</span><span>[NAV_03]</span>
                        </div>
                        <div class="border border-dashed border-violet-500/50 px-2.5 py-1 text-[10px] text-violet-300">
                            CART_STATE (N)
                        </div>
                    </div>

                    <div class="flex items-center justify-between text-[10px] text-violet-400/70 px-1">
                        <span>&larr; 12-COL RESPONSIVE GRID (MAX-W: 1280PX) &rarr;</span>
                        <span>SSR_HYDRATION: EDGE</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 flex-1 my-2">
                        <div class="sm:col-span-6 border border-dashed border-violet-500/45 rounded-lg wireframe-hatch flex flex-col items-center justify-center p-4 relative">
                            <span class="absolute top-2.5 left-2.5 text-[9px] bg-[#0B0B10] px-1.5 py-0.5 border border-violet-500/30 text-violet-300">ASPECT 4:3</span>
                            <svg class="w-20 h-20 text-violet-400/70 mb-2" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3">
                                <circle cx="40" cy="40" r="26" />
                                <rect x="14" y="34" width="8" height="18" rx="3" />
                                <rect x="58" y="34" width="8" height="18" rx="3" />
                                <line x1="10" y1="10" x2="70" y2="70" />
                                <line x1="70" y1="10" x2="10" y2="70" />
                            </svg>
                            <span class="text-[11px] font-semibold text-zinc-200">[PRODUCT_CANVAS_SVG]</span>
                            <span class="text-[9px] text-zinc-500 mt-1">DYNAMIC_SWATCH_BINDING</span>
                        </div>

                        <div class="sm:col-span-6 flex flex-col justify-between py-1">
                            <div>
                                <div class="inline-block border border-dashed border-violet-500/40 px-2 py-0.5 text-[9px] text-violet-300 mb-2">
                                    TAG: FLAGSHIP_SERIES
                                </div>
                                <div class="border border-dashed border-zinc-700 bg-[#0E0E14] p-2.5 mb-2">
                                    <div class="text-sm font-bold text-zinc-200">HERO_HEADLINE_H1</div>
                                    <div class="text-[10px] text-zinc-500">TYPE: INTER_BOLD / 28PX</div>
                                </div>
                                <div class="space-y-1.5 mb-3">
                                    <div class="h-2.5 w-full border border-dashed border-zinc-800 bg-[#0E0E14]"></div>
                                    <div class="h-2.5 w-5/6 border border-dashed border-zinc-800 bg-[#0E0E14]"></div>
                                </div>
                            </div>

                            <div class="space-y-3">
                                <div class="flex items-center gap-2">
                                    <span class="text-[10px]">SWATCH_STATE:</span>
                                    <span class="w-5 h-5 rounded-full border-2 border-dashed border-violet-400"></span>
                                    <span class="w-5 h-5 rounded-full border border-dashed border-zinc-600"></span>
                                    <span class="w-5 h-5 rounded-full border border-dashed border-zinc-600"></span>
                                </div>
                                <div class="grid grid-cols-2 gap-2">
                                    <div class="border border-dashed border-violet-500/50 py-2 text-center text-[10px] text-violet-300">[TAB_OVERVIEW]</div>
                                    <div class="border border-dashed border-zinc-700 py-2 text-center text-[10px] text-zinc-500">[TAB_SPECS]</div>
                                </div>
                                <div class="border border-dashed border-violet-400 bg-violet-500/10 py-2.5 text-center text-[11px] font-bold text-violet-300">
                                    [CTA_BTN: ADD_TO_CART()]
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>COMMERCE_ENGINE: HEADLESS_CHECKOUT</span>
                        <span>LIGHTHOUSE_SCORE: 100/100</span>
                    </div>
                </div>
            `;
        }

    function renderWebLive() {
            const variants = {
                violet: {
                    name: 'Electric Violet',
                    price: '$349',
                    shell: '#1E1B2E',
                    pad: '#2E294E',
                    accent: '#8B5CF6',
                    glow: 'from-violet-950/60 via-[#12121A] to-[#0B0B10]'
                },
                obsidian: {
                    name: 'Stealth Obsidian',
                    price: '$349',
                    shell: '#18181B',
                    pad: '#27272A',
                    accent: '#A1A1AA',
                    glow: 'from-zinc-900 via-[#12121A] to-[#0B0B10]'
                },
                emerald: {
                    name: 'Cyber Emerald',
                    price: '$379',
                    shell: '#064E3B',
                    pad: '#065F46',
                    accent: '#10B981',
                    glow: 'from-emerald-950/50 via-[#12121A] to-[#0B0B10]'
                }
            };
            const current = variants[webState.selectedColor];

            return `
                <div class="w-full h-full pt-14 px-6 pb-6 bg-[#0B0B10] flex flex-col justify-between text-white">
                    <header class="border-b border-zinc-800/90 pb-3 flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_#8B5CF6]"></span>
                            <span class="font-semibold tracking-tight text-sm">AURA ACOUSTICS</span>
                        </div>
                        <nav class="hidden sm:flex items-center gap-5 text-xs text-zinc-400">
                            <span class="text-white font-medium">Studio Pro</span>
                            <span>Wireless</span>
                            <span>Engineering</span>
                        </nav>
                        <div class="flex items-center gap-2 bg-violet-600/20 border border-violet-500/40 text-violet-200 px-3 py-1.5 rounded-full text-xs font-medium">
                            ${getIcon('shopping-bag', 'w-3.5 h-3.5 text-violet-400')}
                            <span>Bag (${webState.cartCount})</span>
                        </div>
                    </header>

                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center flex-1 my-3">
                        <div class="sm:col-span-6 h-full min-h-[210px] rounded-2xl bg-gradient-to-br ${current.glow} border border-zinc-800 flex flex-col items-center justify-center p-5 relative overflow-hidden">
                            <span class="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 border border-zinc-800 text-zinc-300">
                                ${current.name}
                            </span>

                            <svg class="w-36 h-36 drop-shadow-[0_14px_24px_rgba(0,0,0,0.8)] transition-all duration-300" viewBox="0 0 160 160" fill="none">
                                <path d="M34 86C34 52 54 30 80 30C106 30 126 52 126 86" stroke="${current.shell}" stroke-width="10" stroke-linecap="round"/>
                                <path d="M44 74C44 48 60 34 80 34C100 34 116 48 116 74" stroke="${current.accent}" stroke-width="3" stroke-linecap="round"/>
                                <rect x="22" y="76" width="22" height="44" rx="11" fill="${current.shell}" stroke="${current.accent}" stroke-width="1"/>
                                <rect x="38" y="80" width="9" height="36" rx="4.5" fill="${current.pad}"/>
                                <rect x="116" y="76" width="22" height="44" rx="11" fill="${current.shell}" stroke="${current.accent}" stroke-width="1"/>
                                <rect x="113" y="80" width="9" height="36" rx="4.5" fill="${current.pad}"/>
                            </svg>

                            <span class="text-[11px] text-zinc-400 mt-1">Lossless Spatial ANC • 48h</span>
                        </div>

                        <div class="sm:col-span-6 flex flex-col justify-between h-full py-1">
                            <div>
                                <div class="flex items-center justify-between mb-1">
                                    <span class="text-[10px] font-mono uppercase tracking-widest text-violet-400">Flagship Edition</span>
                                    <span class="text-lg font-bold text-white">${current.price}</span>
                                </div>
                                <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
                                    Aura One Wireless
                                </h2>

                                <div class="inline-flex p-0.5 rounded-lg bg-zinc-900 border border-zinc-800 mb-3">
                                    <button type="button" data-web-tab="overview" class="px-3 py-1 rounded-md text-xs font-medium transition-all ${webState.activeTab === 'overview' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'}">
                                        Overview
                                    </button>
                                    <button type="button" data-web-tab="specs" class="px-3 py-1 rounded-md text-xs font-medium transition-all ${webState.activeTab === 'specs' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'}">
                                        Tech Specs
                                    </button>
                                </div>

                                ${webState.activeTab === 'overview' ? `
                                    <p class="text-xs text-zinc-400 leading-relaxed mb-3">
                                        CNC-milled acoustic chambers paired with 40mm beryllium drivers and real-time adaptive noise cancellation.
                                    </p>
                                ` : `
                                    <ul class="text-[11px] text-zinc-400 space-y-1 mb-3 font-mono">
                                        <li>• Drivers: 40mm Custom Beryllium</li>
                                        <li>• Codec: Lossless AptX + USB-C DAC</li>
                                        <li>• Weight: 254g Anodized Alloy</li>
                                    </ul>
                                `}
                            </div>

                            <div class="space-y-3">
                                <div class="flex items-center justify-between">
                                    <span class="text-xs text-zinc-400">Finish: <strong class="text-white font-medium">${current.name}</strong></span>
                                    <div class="flex items-center gap-2">
                                        <button type="button" data-swatch="violet" aria-label="Electric Violet" class="w-6 h-6 rounded-full bg-[#8B5CF6] transition-transform ${webState.selectedColor === 'violet' ? 'ring-2 ring-offset-2 ring-offset-[#0B0B10] ring-violet-400 scale-110' : 'opacity-70 hover:opacity-100'}"></button>
                                        <button type="button" data-swatch="obsidian" aria-label="Stealth Obsidian" class="w-6 h-6 rounded-full bg-[#27272A] border border-zinc-600 transition-transform ${webState.selectedColor === 'obsidian' ? 'ring-2 ring-offset-2 ring-offset-[#0B0B10] ring-zinc-400 scale-110' : 'opacity-70 hover:opacity-100'}"></button>
                                        <button type="button" data-swatch="emerald" aria-label="Cyber Emerald" class="w-6 h-6 rounded-full bg-[#10B981] transition-transform ${webState.selectedColor === 'emerald' ? 'ring-2 ring-offset-2 ring-offset-[#0B0B10] ring-emerald-400 scale-110' : 'opacity-70 hover:opacity-100'}"></button>
                                    </div>
                                </div>

                                <button type="button" id="web-add-cart-btn" class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2 ${webState.addedFeedback ? 'bg-emerald-600 text-white' : 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_20px_-4px_rgba(139,92,246,0.7)]'}">
                                    ${getIcon(webState.addedFeedback ? "check" : "plus", "w-4 h-4")}
                                    <span>${webState.addedFeedback ? 'Added to Bag!' : `Add to Cart — ${current.price}`}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-zinc-800/80 pt-2 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>Click swatches, tabs, or Add to Cart to test live UI</span>
                        <span class="text-emerald-400 font-mono">● In Stock • Edge Checkout</span>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 02. WEB APPLICATION (SAAS CLOUD ANALYTICS PORTAL)
        // =========================================================================

    function renderWebAppBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>SAAS_PORTAL_ARCH // NEXT.JS + WEBSOCKETS</span>
                        <span>RBAC_TENANT_ISOLATION: TRUE</span>
                    </div>

                    <div class="grid grid-cols-12 gap-3 flex-1 my-3">
                        <!-- Sidebar Wireframe -->
                        <div class="col-span-3 border border-dashed border-zinc-700 bg-[#0E0E14] rounded p-2.5 flex flex-col justify-between text-[9px]">
                            <div class="space-y-2">
                                <div class="border border-dashed border-violet-500/40 p-1.5 text-violet-300">[NAV_METRICS]</div>
                                <div class="border border-dashed border-zinc-800 p-1.5">[CLUSTERS]</div>
                                <div class="border border-dashed border-zinc-800 p-1.5">[BILLING]</div>
                            </div>
                            <div class="border border-dashed border-zinc-800 p-1.5 text-zinc-500">ORG_ID: 94A</div>
                        </div>

                        <!-- Main Workspace Wireframe -->
                        <div class="col-span-9 flex flex-col justify-between gap-3">
                            <div class="grid grid-cols-3 gap-2">
                                <div class="border border-dashed border-violet-500/40 bg-[#0E0E14] p-2.5 rounded">
                                    <div class="text-[9px]">KPI_MRR</div>
                                    <div class="text-xs font-bold text-zinc-200 mt-1">$XXX,XXX</div>
                                </div>
                                <div class="border border-dashed border-zinc-700 bg-[#0E0E14] p-2.5 rounded">
                                    <div class="text-[9px]">ACTIVE_USERS</div>
                                    <div class="text-xs font-bold text-zinc-200 mt-1">XX,XXX</div>
                                </div>
                                <div class="border border-dashed border-zinc-700 bg-[#0E0E14] p-2.5 rounded">
                                    <div class="text-[9px]">UPTIME_SLA</div>
                                    <div class="text-xs font-bold text-zinc-200 mt-1">99.99%</div>
                                </div>
                            </div>

                            <div class="flex-1 border border-dashed border-violet-500/40 rounded wireframe-hatch p-3 flex flex-col justify-between">
                                <div class="flex justify-between text-[9px]">
                                    <span>[TIME_SERIES_STREAM_CHART]</span>
                                    <span>FILTER: 7D | 30D | 90D</span>
                                </div>
                                <svg class="w-full h-24 text-violet-400/60" viewBox="0 0 300 80" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3">
                                    <polyline points="0,65 50,52 100,58 150,32 200,38 250,15 300,20" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>STATE: TANSTACK_QUERY + ZUSTAND</span>
                        <span>MULTI-REGION TELEMETRY</span>
                    </div>
                </div>
            `;
        }

    function renderWebAppLive() {
            const metricsByRange = {
                '7d': { mrr: '$142,800', users: '18,420', delta: '+8.4%', bars: [42, 55, 48, 70, 64, 85, 92] },
                '30d': { mrr: '$584,200', users: '64,910', delta: '+24.1%', bars: [35, 50, 62, 58, 76, 88, 96] },
                '90d': { mrr: '$1,720,400', users: '192,300', delta: '+61.8%', bars: [28, 40, 52, 68, 74, 89, 100] }
            };
            const data = metricsByRange[webAppState.timeframe];

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-white flex flex-col justify-between">
                    <!-- SaaS Top Bar -->
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/90 pb-3">
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 rounded bg-violet-600/20 border border-violet-500/40 text-violet-300 font-mono text-[10px]">PRO CLOUD</span>
                            <span class="text-sm font-semibold">Nexus SaaS Workspace</span>
                        </div>
                        <div class="flex items-center gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                            ${['7d', '30d', '90d'].map(tf => `
                                <button type="button" data-wa-tf="${tf}" class="px-2.5 py-1 rounded text-[11px] font-mono uppercase transition-all ${webAppState.timeframe === tf ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'}">
                                    ${tf}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <!-- KPI Cards -->
                    <div class="grid grid-cols-3 gap-3 my-3">
                        <div class="p-3 rounded-xl bg-[#121219] border border-zinc-800/90">
                            <div class="text-[10px] text-zinc-400 uppercase font-mono">Net Revenue</div>
                            <div class="text-base sm:text-lg font-bold text-white mt-0.5">${data.mrr}</div>
                            <div class="text-[10px] text-emerald-400 font-mono mt-0.5">${data.delta} vs prior</div>
                        </div>
                        <div class="p-3 rounded-xl bg-[#121219] border border-zinc-800/90">
                            <div class="text-[10px] text-zinc-400 uppercase font-mono">Active Tenants</div>
                            <div class="text-base sm:text-lg font-bold text-white mt-0.5">${data.users}</div>
                            <div class="text-[10px] text-violet-400 font-mono mt-0.5">● Real-time sync</div>
                        </div>
                        <div class="p-3 rounded-xl bg-[#121219] border border-zinc-800/90 flex flex-col justify-between">
                            <div class="text-[10px] text-zinc-400 uppercase font-mono">Edge Nodes</div>
                            <button type="button" id="wa-toggle-nodes" class="mt-1 py-1 px-2 rounded-lg text-[11px] font-mono border transition-all ${webAppState.liveNodes ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}">
                                ${webAppState.liveNodes ? '● 12/12 Online' : '○ Standby Mode'}
                            </button>
                        </div>
                    </div>

                    <!-- Interactive Throughput Bar Chart -->
                    <div class="flex-1 rounded-xl bg-[#101017] border border-zinc-800/90 p-3.5 flex flex-col justify-between">
                        <div class="flex items-center justify-between text-xs mb-2">
                            <span class="text-zinc-300 font-medium">API &amp; Workspace Throughput (${webAppState.selectedRegion})</span>
                            <div class="flex gap-1.5">
                                ${['US-East', 'EU-Central', 'AP-South'].map(reg => `
                                    <button type="button" data-wa-region="${reg}" class="px-2 py-0.5 rounded text-[10px] font-mono ${webAppState.selectedRegion === reg ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40' : 'text-zinc-500 hover:text-zinc-300'}">
                                        ${reg}
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="flex items-end justify-between gap-2.5 h-28 pt-3 px-2">
                            ${data.bars.map((val, i) => `
                                <div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                                    <div class="w-full rounded-t-md transition-all duration-300 ${i === data.bars.length - 1 ? 'bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.6)]' : 'bg-violet-500/35 hover:bg-violet-500/60'}" style="height: ${val}%"></div>
                                    <span class="text-[9px] font-mono text-zinc-500">D${i + 1}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 03. MOBILE APPLICATION
        // =========================================================================

    function renderMobileBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex items-center justify-center font-mono text-zinc-400 relative">
                    <div class="hidden sm:flex flex-col justify-between h-[370px] pr-6 text-[10px] text-right text-zinc-500">
                        <div class="border-r border-dashed border-violet-500/50 pr-3 py-1">
                            <div class="font-bold text-zinc-200">01. BIOMETRIC_AUTH</div>
                            <div>KEYCHAIN_ENCLAVE</div>
                        </div>
                        <div class="border-r border-dashed border-violet-500/50 pr-3 py-1">
                            <div class="font-bold text-zinc-200">02. LEDGER_STREAM</div>
                            <div>WEBSOCKET_DELTA</div>
                        </div>
                        <div class="border-r border-dashed border-violet-500/50 pr-3 py-1">
                            <div class="font-bold text-zinc-200">03. GESTURE_ROUTER</div>
                            <div>NATIVE_60FPS_TABS</div>
                        </div>
                    </div>

                    <div class="w-[248px] h-[412px] rounded-[34px] border border-dashed border-violet-400/60 bg-[#0E0E14]/95 p-3.5 flex flex-col justify-between relative">
                        <div class="w-20 h-3.5 mx-auto border border-dashed border-zinc-700 rounded-full"></div>
                        <div class="flex items-center justify-between mt-2">
                            <div class="w-24 h-3 border border-dashed border-zinc-700"></div>
                            <div class="w-6 h-6 rounded-full border border-dashed border-violet-400/50"></div>
                        </div>
                        <div class="h-28 rounded-xl border border-dashed border-violet-500/50 wireframe-hatch p-3 flex flex-col justify-between">
                            <span class="text-[9px] text-violet-300">[VAULT_BALANCE]</span>
                            <span class="text-sm font-bold text-zinc-200">$XX,XXX.XX</span>
                            <span class="text-[9px] text-zinc-500">STATUS: ACTIVE | FROZEN</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div class="border border-dashed border-violet-400/60 py-2 text-center text-[9px] text-violet-300">[+ SEND_FUNDS]</div>
                            <div class="border border-dashed border-zinc-600 py-2 text-center text-[9px]">[LOCK_CARD]</div>
                        </div>
                        <div class="space-y-1.5">
                            <div class="h-6 border border-dashed border-zinc-800 px-2 flex items-center text-[9px]">TXN_RECORD_01</div>
                            <div class="h-6 border border-dashed border-zinc-800 px-2 flex items-center text-[9px]">TXN_RECORD_02</div>
                        </div>
                        <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-around text-[9px] text-violet-300">
                            <span>[HOME]</span><span>[STATS]</span><span>[CARD]</span>
                        </div>
                    </div>

                    <div class="hidden sm:flex flex-col justify-center h-[370px] pl-6 text-[10px] text-zinc-500 space-y-6">
                        <div class="border-l border-dashed border-violet-500/50 pl-3 py-1">
                            <div class="font-bold text-zinc-200">CROSS-PLATFORM</div>
                            <div>IOS + ANDROID BUILD</div>
                        </div>
                        <div class="border-l border-dashed border-violet-500/50 pl-3 py-1">
                            <div class="font-bold text-zinc-200">OFFLINE-FIRST</div>
                            <div>ENCRYPTED SQLITE</div>
                        </div>
                    </div>
                </div>
            `;
        }

    function renderMobileLive() {
            const formattedBalance = mobileState.balance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            return `
                <div class="w-full h-full pt-14 px-6 pb-6 bg-[#0B0B10] flex items-center justify-center relative">
                    <div class="hidden sm:block max-w-[155px] pr-6 text-right">
                        <div class="text-[11px] font-mono uppercase tracking-wider text-violet-400 mb-1">Interactive App</div>
                        <p class="text-xs text-zinc-400 leading-relaxed">Tap <strong>Send $250</strong>, freeze the virtual card, or switch tabs inside the phone.</p>
                    </div>

                    <div class="w-[254px] h-[418px] rounded-[36px] bg-[#16161F] p-2.5 shadow-[0_25px_55px_-12px_rgba(0,0,0,0.9)] border border-zinc-700/70 flex flex-col">
                        <div class="w-full h-full rounded-[28px] bg-[#09090D] text-white p-3.5 flex flex-col justify-between overflow-hidden relative">
                            <div class="w-20 h-4 mx-auto bg-black rounded-full border border-zinc-800 mb-1"></div>

                            ${mobileState.lastToast ? `
                                <div class="px-2.5 py-1 rounded-lg bg-violet-500/20 border border-violet-500/40 text-violet-200 text-[10px] font-mono text-center">
                                    ${mobileState.lastToast}
                                </div>
                            ` : ''}

                            ${mobileState.activeNav === 'home' ? `
                                <div class="flex items-center justify-between">
                                    <div>
                                        <div class="text-[10px] text-zinc-400">Welcome back</div>
                                        <div class="text-xs font-semibold">NovaPay Vault</div>
                                    </div>
                                    <span class="w-7 h-7 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-[10px] font-bold">NV</span>
                                </div>

                                <div class="rounded-2xl p-3.5 transition-all duration-300 ${mobileState.cardFrozen ? 'bg-zinc-900 border border-sky-400/40' : 'bg-gradient-to-br from-[#231942] via-[#17132B] to-[#0F0E17] border border-violet-500/35'}">
                                    <div class="flex items-center justify-between text-[10px] text-zinc-400 mb-1">
                                        <span>Available Balance</span>
                                        <span class="${mobileState.cardFrozen ? 'text-sky-400' : 'text-emerald-400'} font-mono">
                                            ${mobileState.cardFrozen ? '❄ FROZEN' : '● ACTIVE'}
                                        </span>
                                    </div>
                                    <div class="text-xl font-bold tracking-tight mb-2">$${formattedBalance}</div>
                                    <div class="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                                        <span>•••• 4829</span>
                                        <span>METAL CARD</span>
                                    </div>
                                </div>

                                <div class="grid grid-cols-2 gap-2">
                                    <button type="button" id="mobile-send-btn" class="py-2 px-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors">
                                        ${getIcon('send', 'w-3 h-3')}
                                        <span>Send $250</span>
                                    </button>
                                    <button type="button" id="mobile-freeze-btn" class="py-2 px-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-medium flex items-center justify-center gap-1 transition-colors">
                                        ${getIcon(mobileState.cardFrozen ? "unlock" : "lock", "w-3 h-3")}
                                        <span>${mobileState.cardFrozen ? 'Unfreeze' : 'Freeze'}</span>
                                    </button>
                                </div>

                                <div class="space-y-1.5">
                                    <div class="text-[10px] text-zinc-500 uppercase tracking-wider">Recent Activity</div>
                                    <div class="flex items-center justify-between text-[11px] bg-zinc-900/90 px-2.5 py-1.5 rounded-lg">
                                        <span class="text-zinc-300">AWS Cloud Infra</span>
                                        <span class="font-mono text-zinc-400">-$142.00</span>
                                    </div>
                                    <div class="flex items-center justify-between text-[11px] bg-zinc-900/90 px-2.5 py-1.5 rounded-lg">
                                        <span class="text-zinc-300">Client Retainer</span>
                                        <span class="font-mono text-emerald-400">+$4,500.00</span>
                                    </div>
                                </div>
                            ` : mobileState.activeNav === 'stats' ? `
                                <div class="flex-1 flex flex-col justify-between py-2">
                                    <div>
                                        <div class="text-xs font-semibold mb-0.5">Cashflow Analytics</div>
                                        <div class="text-[10px] text-zinc-400">Weekly Treasury Volume</div>
                                    </div>
                                    <div class="bg-zinc-900/90 rounded-xl p-3 border border-zinc-800">
                                        <div class="flex items-end justify-between h-28 gap-2 pt-4">
                                            <div class="w-full bg-zinc-700 rounded-t h-[45%]"></div>
                                            <div class="w-full bg-zinc-700 rounded-t h-[65%]"></div>
                                            <div class="w-full bg-violet-500 rounded-t h-[92%]"></div>
                                            <div class="w-full bg-emerald-500 rounded-t h-[78%]"></div>
                                        </div>
                                        <div class="flex justify-between text-[9px] font-mono text-zinc-500 mt-2">
                                            <span>W1</span><span>W2</span><span>W3</span><span>W4</span>
                                        </div>
                                    </div>
                                    <div class="p-2.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-[11px] text-violet-200">
                                        +28.4% net margin growth this month
                                    </div>
                                </div>
                            ` : `
                                <div class="flex-1 flex flex-col justify-between py-2">
                                    <div>
                                        <div class="text-xs font-semibold mb-0.5">Security &amp; Limits</div>
                                        <div class="text-[10px] text-zinc-400">Instant card controls</div>
                                    </div>
                                    <div class="space-y-2 text-[11px]">
                                        <div class="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex justify-between items-center">
                                            <span>Online Payments</span>
                                            <span class="text-emerald-400 font-mono">ENABLED</span>
                                        </div>
                                        <div class="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex justify-between items-center">
                                            <span>Monthly Limit</span>
                                            <span class="font-mono text-zinc-300">$25,000</span>
                                        </div>
                                        <div class="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex justify-between items-center">
                                            <span>Card Status</span>
                                            <span class="font-mono ${mobileState.cardFrozen ? 'text-sky-400' : 'text-emerald-400'}">${mobileState.cardFrozen ? 'FROZEN' : 'ACTIVE'}</span>
                                        </div>
                                    </div>
                                    <button type="button" id="mobile-freeze-btn-2" class="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-medium">
                                        ${mobileState.cardFrozen ? 'Unfreeze Virtual Card' : 'Freeze Virtual Card'}
                                    </button>
                                </div>
                            `}

                            <nav class="border-t border-zinc-800/90 pt-2 flex items-center justify-around">
                                <button type="button" data-mobile-nav="home" class="flex flex-col items-center gap-0.5 text-[10px] ${mobileState.activeNav === 'home' ? 'text-violet-400 font-semibold' : 'text-zinc-500 hover:text-zinc-300'}">
                                    ${getIcon('home', 'w-3.5 h-3.5')}<span>Home</span>
                                </button>
                                <button type="button" data-mobile-nav="stats" class="flex flex-col items-center gap-0.5 text-[10px] ${mobileState.activeNav === 'stats' ? 'text-violet-400 font-semibold' : 'text-zinc-500 hover:text-zinc-300'}">
                                    ${getIcon('bar-chart-2', 'w-3.5 h-3.5')}<span>Analytics</span>
                                </button>
                                <button type="button" data-mobile-nav="card" class="flex flex-col items-center gap-0.5 text-[10px] ${mobileState.activeNav === 'card' ? 'text-violet-400 font-semibold' : 'text-zinc-500 hover:text-zinc-300'}">
                                    ${getIcon('credit-card', 'w-3.5 h-3.5')}<span>Card</span>
                                </button>
                            </nav>
                        </div>
                    </div>

                    <div class="hidden sm:block max-w-[155px] pl-6">
                        <div class="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-1">● Live Sync</div>
                        <p class="text-xs text-zinc-400 leading-relaxed">Native iOS &amp; Android builds with offline persistence.</p>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 04. AI & MACHINE LEARNING
        // =========================================================================

    function renderAiBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>MODEL_ARCH: TRANSFORMER_CLASSIFIER_V3</span>
                        <span>LATENCY_SLA: &lt; 100MS</span>
                    </div>

                    <div class="my-auto py-3 flex flex-col items-center justify-center">
                        <svg class="w-full max-w-[440px] h-[190px]" viewBox="0 0 440 190" fill="none">
                            <g stroke="#8B5CF6" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 3">
                                <line x1="70" y1="40" x2="210" y2="30" />
                                <line x1="70" y1="40" x2="210" y2="95" />
                                <line x1="70" y1="40" x2="210" y2="160" />
                                <line x1="70" y1="95" x2="210" y2="30" />
                                <line x1="70" y1="95" x2="210" y2="95" />
                                <line x1="70" y1="95" x2="210" y2="160" />
                                <line x1="70" y1="150" x2="210" y2="30" />
                                <line x1="70" y1="150" x2="210" y2="95" />
                                <line x1="70" y1="150" x2="210" y2="160" />
                                <line x1="210" y1="30" x2="360" y2="60" />
                                <line x1="210" y1="95" x2="360" y2="60" />
                                <line x1="210" y1="160" x2="360" y2="60" />
                                <line x1="210" y1="30" x2="360" y2="130" />
                                <line x1="210" y1="95" x2="360" y2="130" />
                                <line x1="210" y1="160" x2="360" y2="130" />
                            </g>

                            <circle cx="70" cy="40" r="16" fill="#0E0E14" stroke="#8B5CF6" stroke-width="1.2" stroke-dasharray="3 2" />
                            <text x="70" y="43" text-anchor="middle" font-size="8" fill="#E5E7EB">TOK_1</text>
                            <circle cx="70" cy="95" r="16" fill="#0E0E14" stroke="#8B5CF6" stroke-width="1.2" stroke-dasharray="3 2" />
                            <text x="70" y="98" text-anchor="middle" font-size="8" fill="#E5E7EB">TOK_2</text>
                            <circle cx="70" cy="150" r="16" fill="#0E0E14" stroke="#8B5CF6" stroke-width="1.2" stroke-dasharray="3 2" />
                            <text x="70" y="153" text-anchor="middle" font-size="8" fill="#E5E7EB">TOK_N</text>

                            <circle cx="210" cy="30" r="18" fill="#14141F" stroke="#A78BFA" stroke-width="1.4" stroke-dasharray="4 2" />
                            <text x="210" y="33" text-anchor="middle" font-size="8" fill="#C4B5FD">ATTN_1</text>
                            <circle cx="210" cy="95" r="18" fill="#14141F" stroke="#A78BFA" stroke-width="1.4" stroke-dasharray="4 2" />
                            <text x="210" y="98" text-anchor="middle" font-size="8" fill="#C4B5FD">ATTN_2</text>
                            <circle cx="210" cy="160" r="18" fill="#14141F" stroke="#A78BFA" stroke-width="1.4" stroke-dasharray="4 2" />
                            <text x="210" y="163" text-anchor="middle" font-size="8" fill="#C4B5FD">NER_3</text>

                            <rect x="325" y="44" width="76" height="30" rx="6" fill="#0E0E14" stroke="#8B5CF6" stroke-width="1.4" stroke-dasharray="4 2" />
                            <text x="363" y="62" text-anchor="middle" font-size="8" font-weight="bold" fill="#FFFFFF">INTENT_P(y)</text>

                            <rect x="325" y="114" width="76" height="30" rx="6" fill="#0E0E14" stroke="#8B5CF6" stroke-width="1.4" stroke-dasharray="4 2" />
                            <text x="363" y="132" text-anchor="middle" font-size="8" font-weight="bold" fill="#FFFFFF">ENTITY_JSON</text>
                        </svg>
                    </div>

                    <div class="border border-dashed border-zinc-800 bg-[#0E0E14] p-3 rounded text-[10px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div><span class="font-bold text-violet-300">SOFTMAX:</span> σ(z)ᵢ = e^(zᵢ) / Σ e^(zⱼ)</div>
                        <span class="text-zinc-500">RUNTIME: ONNX_FP16_GPU</span>
                    </div>
                </div>
            `;
        }

    function renderAiLive() {
            const presets = [
                { label: 'Cloud Migration Lead', text: 'Enterprise client wants to migrate 40 microservices to AWS before Q4 with zero downtime.' },
                { label: 'Urgent SRE Ticket', text: 'Checkout API latency spiked to 1800ms in EU-West after the payment webhook deploy.' },
                { label: 'Vision ML Request', text: 'Looking to train a custom vision model for automated warehouse defect inspection.' }
            ];

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-zinc-100 flex flex-col justify-between font-sans">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mr-1">Presets:</span>
                        ${presets.map((p, idx) => `
                            <button type="button" data-ai-preset="${idx}" class="px-2.5 py-1 rounded-full text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-violet-500 hover:text-white transition-colors">
                                ${p.label}
                            </button>
                        `).join('')}
                    </div>

                    <div class="my-2.5">
                        <label for="ai-prompt-input" class="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                            Live Inference Input (Edit text &amp; click Analyze)
                        </label>
                        <div class="flex flex-col sm:flex-row gap-2">
                            <input id="ai-prompt-input" type="text" value="${escapeHtml(aiState.promptText)}" class="flex-1 bg-[#12121A] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-violet-500" />
                            <button type="button" id="ai-analyze-btn" class="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 shrink-0 transition-all shadow-[0_0_20px_-4px_rgba(139,92,246,0.65)]">
                                ${getIcon('sparkles', 'w-3.5 h-3.5')}
                                <span>Analyze</span>
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
                        <div class="p-3.5 rounded-xl bg-[#121219] border border-zinc-800">
                            <div class="flex items-center justify-between text-xs mb-1.5">
                                <span class="text-zinc-400">Detected Intent</span>
                                <span class="font-mono font-semibold text-emerald-400">${aiState.intentScore}%</span>
                            </div>
                            <div class="text-sm font-bold text-white mb-2">${escapeHtml(aiState.intent)}</div>
                            <div class="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                                <div class="h-full bg-emerald-400 rounded-full transition-all duration-500" style="width: ${aiState.intentScore}%"></div>
                            </div>
                        </div>

                        <div class="p-3.5 rounded-xl bg-[#121219] border border-zinc-800">
                            <div class="flex items-center justify-between text-xs mb-1.5">
                                <span class="text-zinc-400">Priority Classification</span>
                                <span class="font-mono font-semibold text-violet-400">${aiState.sentimentScore}%</span>
                            </div>
                            <div class="text-sm font-bold text-white mb-2">${escapeHtml(aiState.sentiment)}</div>
                            <div class="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                                <div class="h-full bg-violet-500 rounded-full transition-all duration-500" style="width: ${aiState.sentimentScore}%"></div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-2.5 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-mono uppercase text-zinc-500">Entities:</span>
                            ${aiState.entities.map(ent => `
                                <span class="px-2 py-0.5 rounded bg-violet-500/10 text-violet-200 font-mono text-[10px] border border-violet-500/30">
                                    ${escapeHtml(ent)}
                                </span>
                            `).join('')}
                        </div>
                        <span class="text-[10px] font-mono text-emerald-400">● 84ms inference</span>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 05. CUSTOM SOFTWARE DEVELOPMENT (BESPOKE ENTERPRISE ERP)
        // =========================================================================

    function renderCustomBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>ERP_WORKFLOW_SPEC // DOMAIN-DRIVEN DESIGN</span>
                        <span>AUDIT_COMPLIANCE: SOC2</span>
                    </div>

                    <!-- State Machine Flowchart -->
                    <div class="grid grid-cols-3 gap-3 my-3 items-center text-center text-[10px]">
                        <div class="border border-dashed border-violet-500/50 bg-[#0E0E14] p-3 rounded">
                            <div class="text-violet-300 font-bold">STATE_01</div>
                            <div class="mt-1">IN_PRODUCTION</div>
                        </div>
                        <div class="border border-dashed border-zinc-600 bg-[#0E0E14] p-3 rounded">
                            <div class="text-zinc-200 font-bold">STATE_02</div>
                            <div class="mt-1">QA_APPROVAL</div>
                        </div>
                        <div class="border border-dashed border-emerald-500/40 bg-[#0E0E14] p-3 rounded">
                            <div class="text-emerald-300 font-bold">STATE_03</div>
                            <div class="mt-1">DISPATCHED</div>
                        </div>
                    </div>

                    <div class="border border-dashed border-zinc-700 rounded p-3 space-y-2 bg-[#0E0E14]/80 text-[10px]">
                        <div class="text-zinc-200 font-bold">[ENTERPRISE_DISPATCH_TABLE]</div>
                        <div class="border border-dashed border-zinc-800 p-2 flex justify-between">
                            <span>ORDER_ID | CLIENT_ENTITY</span>
                            <span>[ADVANCE_STAGE()]</span>
                        </div>
                        <div class="border border-dashed border-zinc-800 p-2 flex justify-between">
                            <span>ORDER_ID | CLIENT_ENTITY</span>
                            <span>[ADVANCE_STAGE()]</span>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>INTEGRATIONS: SAP + SALESFORCE + NETSUITE</span>
                        <span>EVENT_SOURCED_LEDGER</span>
                    </div>
                </div>
            `;
        }

    function renderCustomLive() {
            const stages = ['In Production', 'QA Approval', 'Dispatched'];
            const badgeColors = {
                'In Production': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
                'QA Approval': 'bg-violet-500/15 text-violet-300 border-violet-500/30',
                'Dispatched': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
            };

            const visibleOrders = customState.filter === 'all'
                ? customState.orders
                : customState.orders.filter(o => o.stage === customState.filter);

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-white flex flex-col justify-between">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/90 pb-3">
                        <div>
                            <div class="text-[10px] font-mono uppercase text-violet-400">Bespoke Enterprise ERP</div>
                            <div class="text-sm font-semibold">Fulfillment &amp; Operations Control</div>
                        </div>
                        <div class="flex items-center gap-1">
                            ${['all', ...stages].map(f => `
                                <button type="button" data-erp-filter="${f}" class="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase transition-all ${customState.filter === f ? 'bg-violet-600 text-white' : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'}">
                                    ${f === 'all' ? 'All (3)' : f.split(' ')[0]}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="my-auto space-y-2.5 py-2">
                        ${visibleOrders.map((order, idx) => `
                            <div class="p-3.5 rounded-xl bg-[#121219] border border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <span class="font-mono text-xs text-violet-400 font-semibold">${order.id}</span>
                                        <span class="text-sm font-semibold text-white">${order.client}</span>
                                    </div>
                                    <div class="text-xs text-zinc-400 font-mono mt-0.5">Contract Value: <span class="text-zinc-200">${order.value}</span></div>
                                </div>

                                <div class="flex items-center gap-2.5">
                                    <span class="px-2.5 py-1 rounded-full text-[10px] font-mono border ${badgeColors[order.stage]}">
                                        ${order.stage}
                                    </span>
                                    <button type="button" data-erp-advance="${order.id}" class="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-violet-600 text-xs font-medium text-white transition-colors flex items-center gap-1">
                                        <span>Advance</span>
                                        ${getIcon('arrow-right', 'w-3 h-3')}
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="border-t border-zinc-800/80 pt-2 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>Click <strong>Advance</strong> on any work order to transition pipeline stage</span>
                        <span class="font-mono text-emerald-400">● ERP Sync Active</span>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 06. UI/UX DESIGN (INTERACTIVE DESIGN SYSTEM & TOKEN STUDIO)
        // =========================================================================

    function renderUiuxBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>FIGMA_DESIGN_TOKENS // ATOMIC_SYSTEM_V4</span>
                        <span>WCAG_AAA_CONTRAST: PASS</span>
                    </div>

                    <div class="grid grid-cols-12 gap-4 my-auto py-3">
                        <div class="col-span-5 border border-dashed border-zinc-700 bg-[#0E0E14] p-3 rounded space-y-2.5 text-[10px]">
                            <div class="text-violet-300 font-bold">TOKEN_CONTROLS</div>
                            <div class="border border-dashed border-zinc-800 p-2">--color-primary</div>
                            <div class="border border-dashed border-zinc-800 p-2">--radius-card</div>
                            <div class="border border-dashed border-zinc-800 p-2">--spacing-density</div>
                        </div>

                        <div class="col-span-7 border border-dashed border-violet-500/50 wireframe-hatch p-4 rounded flex flex-col justify-between">
                            <div class="text-[9px] text-violet-300">COMPONENT_SPEC: ELEVATED_CARD</div>
                            <div class="my-3 space-y-2">
                                <div class="w-10 h-10 rounded-full border border-dashed border-violet-400"></div>
                                <div class="h-3 w-3/4 border border-dashed border-zinc-600"></div>
                                <div class="h-2.5 w-full border border-dashed border-zinc-700"></div>
                            </div>
                            <div class="border border-dashed border-violet-400 py-1.5 text-center text-[10px] text-violet-300">
                                [PRIMARY_ACTION_BUTTON]
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>AUTO-LAYOUT + VARIABLE MODES</span>
                        <span>STORYBOOK_EXPORT: READY</span>
                    </div>
                </div>
            `;
        }

    function renderUiuxLive() {
            const swatches = [
                { name: 'Violet', hex: '#8B5CF6' },
                { name: 'Emerald', hex: '#10B981' },
                { name: 'Sky', hex: '#0EA5E9' },
                { name: 'Amber', hex: '#F59E0B' }
            ];

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-white flex flex-col justify-between">
                    <div class="flex items-center justify-between border-b border-zinc-800/90 pb-3">
                        <div>
                            <div class="text-[10px] font-mono uppercase text-violet-400">Interactive Design System</div>
                            <div class="text-sm font-semibold">Live Component &amp; Token Customizer</div>
                        </div>
                        <span class="text-[11px] font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800">WCAG AAA</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 my-auto py-2 items-center">
                        <!-- Left Controls -->
                        <div class="sm:col-span-5 space-y-3 bg-[#121219] p-3.5 rounded-xl border border-zinc-800/90">
                            <div>
                                <div class="text-[10px] font-mono uppercase text-zinc-400 mb-1.5">Brand Accent Token</div>
                                <div class="flex items-center gap-2">
                                    ${swatches.map(s => `
                                        <button type="button" data-uiux-accent="${s.hex}" class="w-6 h-6 rounded-full transition-transform ${uiuxState.accent === s.hex ? 'ring-2 ring-offset-2 ring-offset-[#121219] ring-white scale-110' : 'opacity-75 hover:opacity-100'}" style="background-color: ${s.hex};" title="${s.name}"></button>
                                    `).join('')}
                                </div>
                            </div>

                            <div>
                                <div class="text-[10px] font-mono uppercase text-zinc-400 mb-1.5">Border Radius</div>
                                <div class="grid grid-cols-3 gap-1">
                                    ${['4px', '12px', '24px'].map(r => `
                                        <button type="button" data-uiux-radius="${r}" class="py-1 rounded text-[10px] font-mono border ${uiuxState.radius === r ? 'bg-white text-black border-white font-semibold' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}">
                                            ${r}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>

                            <div>
                                <div class="text-[10px] font-mono uppercase text-zinc-400 mb-1.5">Layout Density</div>
                                <div class="grid grid-cols-2 gap-1">
                                    ${['compact', 'comfortable'].map(d => `
                                        <button type="button" data-uiux-density="${d}" class="py-1 rounded text-[10px] font-mono capitalize border ${uiuxState.density === d ? 'bg-white text-black border-white font-semibold' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}">
                                            ${d}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- Right Live Component Preview -->
                        <div class="sm:col-span-7 flex items-center justify-center">
                            <div class="w-full bg-[#13131C] border border-zinc-800 shadow-2xl transition-all duration-200 ${uiuxState.density === 'compact' ? 'p-4 space-y-2.5' : 'p-6 space-y-4'}" style="border-radius: ${uiuxState.radius};">
                                <div class="flex items-center justify-between">
                                    <div class="w-10 h-10 flex items-center justify-center text-white font-bold shadow-lg" style="background-color: ${uiuxState.accent}; border-radius: ${uiuxState.radius};">
                                        ${getIcon('layers', 'w-5 h-5')}
                                    </div>
                                    <span class="px-2.5 py-0.5 text-[10px] font-mono rounded-full border" style="color: ${uiuxState.accent}; border-color: ${uiuxState.accent}55; background-color: ${uiuxState.accent}18;">
                                        v4.2 Token Sync
                                    </span>
                                </div>
                                <div>
                                    <h3 class="text-base font-bold text-white">Adaptive Design System</h3>
                                    <p class="text-xs text-zinc-400 mt-1 leading-relaxed">
                                        Every Figma variable maps 1:1 to production CSS tokens for effortless scaling across web and mobile.
                                    </p>
                                </div>
                                <button type="button" class="w-full py-2.5 px-4 text-xs font-semibold text-white transition-all shadow-lg" style="background-color: ${uiuxState.accent}; border-radius: ${uiuxState.radius};">
                                    Interactive Component CTA
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-zinc-800/80 pt-2 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>Modify accent, radius, or density to see live token updates</span>
                        <span class="font-mono text-zinc-400">${uiuxState.accent} • ${uiuxState.radius}</span>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 07. BACKEND & API DEVELOPMENT
        // =========================================================================

    function renderBackendBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>API_GATEWAY_TOPOLOGY // REST + GRAPHQL</span>
                        <span>RATE_LIMIT: 10K_REQ/S</span>
                    </div>

                    <!-- Microservice Sequence Diagram -->
                    <div class="my-auto py-3 space-y-3 text-[10px]">
                        <div class="flex items-center justify-between gap-2">
                            <div class="border border-dashed border-zinc-600 bg-[#0E0E14] px-3 py-2 rounded">[CLIENT_REQ]</div>
                            <span class="text-violet-400">&mdash; JWT / OAUTH2 &rarr;</span>
                            <div class="border border-dashed border-violet-500/60 bg-[#0E0E14] px-3 py-2 rounded text-violet-300">[EDGE_GATEWAY]</div>
                            <span class="text-violet-400">&mdash; gRPC &rarr;</span>
                            <div class="border border-dashed border-emerald-500/50 bg-[#0E0E14] px-3 py-2 rounded text-emerald-300">[REDIS + DB]</div>
                        </div>

                        <div class="border border-dashed border-zinc-700 bg-[#0E0E14]/90 p-3 rounded space-y-1.5">
                            <div class="text-zinc-200 font-bold">OPENAPI_3.1_CONTRACT:</div>
                            <div>• ENDPOINT: /v2/workspaces/metrics</div>
                            <div>• CACHE_CONTROL: stale-while-revalidate=30</div>
                            <div>• PAYLOAD_SCHEMA: Application/JSON (GZIP)</div>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>NODE.JS / GO MICROSERVICES</span>
                        <span>P99_LATENCY: &lt; 25MS</span>
                    </div>
                </div>
            `;
        }

    function renderBackendLive() {
            const payloads = {
                '/v2/workspaces/metrics': {
                    GET: `{
  "status": "success",
  "region": "us-east-1",
  "throughput_rps": 8420,
  "p99_latency_ms": 18.4,
  "cache_hit_ratio": 0.994
}`,
                    POST: `{
  "event_id": "evt_9948201a",
  "ingested": true,
  "queue_partition": 3,
  "ack_timestamp": "2026-11-21T19:18:04Z"
}`
                },
                '/v2/auth/oauth-token': {
                    GET: `{
  "provider": "OAuth2 / OIDC",
  "jwks_status": "valid",
  "active_sessions": 14290,
  "mfa_enforced": true
}`,
                    POST: `{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "read:metrics write:webhooks"
}`
                }
            };

            const currentJson = payloads[backendState.endpoint][backendState.method];

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-zinc-200 flex flex-col justify-between font-sans">
                    <!-- Interactive Endpoint Request Bar -->
                    <div class="flex flex-wrap items-center gap-2 border-b border-zinc-800/90 pb-3">
                        <div class="inline-flex rounded-lg bg-zinc-900 border border-zinc-800 p-0.5 font-mono text-xs">
                            ${['GET', 'POST'].map(m => `
                                <button type="button" data-api-method="${m}" class="px-2.5 py-1 rounded-md font-semibold transition-all ${backendState.method === m ? (m === 'GET' ? 'bg-emerald-600 text-white' : 'bg-violet-600 text-white') : 'text-zinc-400 hover:text-white'}">
                                    ${m}
                                </button>
                            `).join('')}
                        </div>

                        <div class="flex-1 flex items-center gap-1.5 bg-[#12121A] border border-zinc-800 rounded-lg px-2.5 py-1.5 font-mono text-xs overflow-x-auto">
                            ${Object.keys(payloads).map(ep => `
                                <button type="button" data-api-ep="${ep}" class="px-2 py-0.5 rounded whitespace-nowrap transition-colors ${backendState.endpoint === ep ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40' : 'text-zinc-400 hover:text-white'}">
                                    ${ep}
                                </button>
                            `).join('')}
                        </div>

                        <button type="button" id="api-send-btn" class="px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition-all">
                            ${getIcon('zap', 'w-3.5 h-3.5')}
                            <span>Send</span>
                        </button>
                    </div>

                    <!-- Status Telemetry Strip -->
                    <div class="flex items-center justify-between text-[11px] font-mono my-2">
                        <div class="flex items-center gap-3">
                            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">${backendState.status}</span>
                            <span class="text-zinc-400">Latency: <strong class="text-white">${backendState.latency}</strong></span>
                        </div>
                        <button type="button" id="api-auth-toggle" class="text-xs font-mono ${backendState.authEnabled ? 'text-violet-400' : 'text-zinc-500'}">
                            ${backendState.authEnabled ? '🔒 Bearer Token: Attached' : '🔓 Public Scope'}
                        </button>
                    </div>

                    <!-- Live JSON Response Body -->
                    <div class="flex-1 rounded-xl bg-[#070709] border border-zinc-800 p-4 font-mono text-xs text-emerald-300 overflow-auto leading-relaxed">
                        <pre class="whitespace-pre-wrap">${currentJson}</pre>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 08. DATABASE SOLUTIONS
        // =========================================================================

    function renderDatabaseBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>ER_SCHEMA_V2.4 // POSTGRESQL 16 + SUPABASE</span>
                        <span>NORMALIZATION: 3NF + PARTITIONED</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-auto py-3 items-center">
                        <div class="border border-dashed border-zinc-600 bg-[#0E0E14] rounded p-3">
                            <div class="border-b border-dashed border-zinc-700 pb-1.5 mb-2 font-bold text-xs text-zinc-200 flex justify-between">
                                <span>users</span><span class="text-[9px] text-zinc-500">TBL_01</span>
                            </div>
                            <ul class="space-y-1 text-[10px]">
                                <li><strong class="text-violet-400">PK</strong> id : uuid</li>
                                <li>&nbsp;&nbsp;&nbsp;org_name : text</li>
                                <li>&nbsp;&nbsp;&nbsp;tier : enum</li>
                                <li><strong class="text-zinc-500">IX</strong> email : varchar</li>
                            </ul>
                        </div>

                        <div class="border border-dashed border-violet-500/60 bg-[#13131D] rounded p-3">
                            <div class="border-b border-dashed border-violet-500/40 pb-1.5 mb-2 font-bold text-xs text-white flex justify-between">
                                <span>transactions</span><span class="text-[9px] text-violet-300">1:N &rarr;</span>
                            </div>
                            <ul class="space-y-1 text-[10px]">
                                <li><strong class="text-violet-400">PK</strong> txn_id : bigserial</li>
                                <li><strong class="text-emerald-400">FK</strong> user_id : uuid</li>
                                <li>&nbsp;&nbsp;&nbsp;amount_usd : numeric</li>
                                <li><strong class="text-zinc-500">IX</strong> risk_score : int</li>
                            </ul>
                        </div>

                        <div class="border border-dashed border-zinc-600 bg-[#0E0E14] rounded p-3">
                            <div class="border-b border-dashed border-zinc-700 pb-1.5 mb-2 font-bold text-xs text-zinc-200 flex justify-between">
                                <span>audit_logs</span><span class="text-[9px] text-zinc-500">APPEND</span>
                            </div>
                            <ul class="space-y-1 text-[10px]">
                                <li><strong class="text-violet-400">PK</strong> log_id : uuid</li>
                                <li><strong class="text-emerald-400">FK</strong> txn_id : bigint</li>
                                <li>&nbsp;&nbsp;&nbsp;payload : jsonb</li>
                                <li>&nbsp;&nbsp;&nbsp;created_at : timestamptz</li>
                            </ul>
                        </div>
                    </div>

                    <div class="border border-dashed border-zinc-800 bg-[#0E0E14] p-3 rounded text-[10px] space-y-1">
                        <div class="font-bold text-violet-300">INDEXING &amp; REPLICATION STRATEGY:</div>
                        <div>• CREATE INDEX CONCURRENTLY idx_txn_risk ON transactions (risk_score DESC);</div>
                        <div>• MULTI-REGION READ REPLICAS + AUTOMATED POINT-IN-TIME RECOVERY</div>
                    </div>
                </div>
            `;
        }

    const DB_QUERIES = {
        high_risk: {
            label: 'High-Risk Txns',
            sql: `SELECT t.txn_id, u.org_name, t.amount_usd, t.risk_score FROM transactions t JOIN users u ON t.user_id = u.id WHERE t.risk_score >= 80 ORDER BY t.risk_score DESC;`,
            rows: [
                { id: 'TXN-9041', org: 'Vanguard Logistics', amount: '$48,200.00', status: 'Flagged' },
                { id: 'TXN-9038', org: 'Apex Cloud Corp', amount: '$19,750.00', status: 'Review' },
                { id: 'TXN-9022', org: 'Kinetix Robotics', amount: '$62,000.00', status: 'Verified' }
            ]
        },
        balances: {
            label: 'Enterprise Balances',
            sql: `SELECT u.org_name, COUNT(t.txn_id) AS total_txns, SUM(t.amount_usd) AS volume FROM users u LEFT JOIN transactions t ON u.id = t.user_id GROUP BY u.id;`,
            rows: [
                { id: 'USR-101', org: 'Kinetix Robotics', amount: '$412,900.00', status: 'Enterprise' },
                { id: 'USR-104', org: 'Vanguard Logistics', amount: '$289,450.00', status: 'Enterprise' },
                { id: 'USR-109', org: 'Meridian Health', amount: '$154,100.00', status: 'Scale' }
            ]
        },
        explain: {
            label: 'EXPLAIN ANALYZE',
            sql: `EXPLAIN ANALYZE SELECT * FROM transactions WHERE risk_score > 75; -- Index Scan using idx_txn_risk (cost=0.29..8.31 rows=3)`,
            rows: [
                { id: 'PLAN-01', org: 'Index Scan (idx_txn_risk)', amount: 'Buffers: shared hit=4', status: 'Optimal' },
                { id: 'PLAN-02', org: 'Hash Join (users.id)', amount: 'Rows Removed: 0', status: 'Optimal' },
                { id: 'PLAN-03', org: 'Execution Time', amount: '0.612 ms total', status: '99.9% Fast' }
            ]
        }
    };

    function renderDbRowsHtml(rows) {
        if (!rows || rows.length === 0) {
            return `<tr><td colspan="4" class="py-6 px-3 text-center text-zinc-500 font-mono text-xs">No matching records found</td></tr>`;
        }
        return rows.map(row => `
            <tr class="hover:bg-zinc-900/60 transition-colors">
                <td class="py-2.5 px-3 text-zinc-400">${escapeHtml(row.id)}</td>
                <td class="py-2.5 px-3 text-white font-sans font-medium">${escapeHtml(row.org)}</td>
                <td class="py-2.5 px-3 text-violet-300">${escapeHtml(row.amount)}</td>
                <td class="py-2.5 px-3 text-right">
                    <span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ${escapeHtml(row.status)}
                    </span>
                </td>
            </tr>
        `).join('');
    }

    function renderDatabaseLive() {
        const activeQ = DB_QUERIES[dbState.selectedQuery] || DB_QUERIES.high_risk;
        const qFilter = (dbState.searchFilter || '').toLowerCase();
        const filteredRows = activeQ.rows.filter(r =>
            r.org.toLowerCase().includes(qFilter) ||
            r.id.toLowerCase().includes(qFilter)
        );

        return `
            <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-zinc-200 flex flex-col justify-between font-sans">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                    <div class="flex items-center gap-1.5">
                        ${Object.entries(DB_QUERIES).map(([key, q]) => `
                            <button type="button" data-db-query="${key}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-all ${dbState.selectedQuery === key ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40' : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'}">
                                ${q.label}
                            </button>
                        `).join('')}
                    </div>
                    <button type="button" id="db-run-btn" class="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-[11px] font-mono font-semibold flex items-center gap-1.5 transition-colors">
                        ${getIcon('play', 'w-3 h-3')}
                        <span>Run Query</span>
                    </button>
                </div>

                <div class="my-2.5 p-3 rounded-xl bg-[#070709] border border-zinc-800 font-mono text-[11px] text-violet-300 leading-relaxed">
                    ${activeQ.sql}
                </div>

                <div class="flex items-center justify-between gap-3 mb-2">
                    <input type="text" id="db-filter-input" value="${escapeHtml(dbState.searchFilter)}" placeholder="Filter result rows..." class="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-violet-500 w-48" />
                    <div class="text-[11px] font-mono text-zinc-400">
                        Execution: <span id="db-exec-time" class="text-emerald-400 font-semibold">${escapeHtml(dbState.executionTime)}</span> • <span id="db-row-count">${filteredRows.length}</span> rows
                    </div>
                </div>

                <div class="flex-1 overflow-auto rounded-xl border border-zinc-800 bg-[#09090D]">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-zinc-800 bg-zinc-900/80 text-[10px] font-mono uppercase text-zinc-400">
                                <th class="py-2 px-3">Identifier</th>
                                <th class="py-2 px-3">Entity / Plan</th>
                                <th class="py-2 px-3">Value / Metric</th>
                                <th class="py-2 px-3 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody id="db-rows-body" class="divide-y divide-zinc-800/70 font-mono text-[11px]">
                            ${renderDbRowsHtml(filteredRows)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

        // =========================================================================
        // 09. AUTOMATION SOLUTIONS (WORKFLOW & CI/CD ORCHESTRATOR)
        // =========================================================================

    function renderAutomationBlueprint() {
            return `
                <div class="w-full h-full pt-14 px-6 pb-6 flex flex-col justify-between font-mono text-zinc-400">
                    <div class="flex items-center justify-between text-[10px] text-violet-400/80 border-b border-dashed border-zinc-800 pb-2">
                        <span>EVENT_PIPELINE_DAG // ZERO-TOUCH OPS</span>
                        <span>RETRY_POLICY: EXPONENTIAL_BACKOFF</span>
                    </div>

                    <div class="my-auto py-3 flex flex-col items-center gap-3 text-[10px]">
                        <div class="w-full grid grid-cols-3 gap-3 text-center">
                            <div class="border border-dashed border-violet-500/50 bg-[#0E0E14] p-3 rounded">
                                <div class="text-violet-300 font-bold">01. TRIGGER</div>
                                <div class="mt-1">WEBHOOK_EVENT</div>
                            </div>
                            <div class="border border-dashed border-zinc-600 bg-[#0E0E14] p-3 rounded">
                                <div class="text-zinc-200 font-bold">02. ENRICH</div>
                                <div class="mt-1">CRM + AI_PARSE</div>
                            </div>
                            <div class="border border-dashed border-emerald-500/50 bg-[#0E0E14] p-3 rounded">
                                <div class="text-emerald-300 font-bold">03. DISPATCH</div>
                                <div class="mt-1">PROVISION + SLACK</div>
                            </div>
                        </div>

                        <div class="w-full border border-dashed border-zinc-800 bg-[#0E0E14] p-3 rounded space-y-1">
                            <div class="text-zinc-200 font-bold">EXECUTION_STREAM_BUFFER:</div>
                            <div>&gt; STDOUT: [TIMESTAMP] WORKFLOW_NODE_COMPLETED (200)</div>
                            <div>&gt; IDEMPOTENCY_KEY: SHA256(EVENT_ID)</div>
                        </div>
                    </div>

                    <div class="border-t border-dashed border-zinc-800 pt-2 flex justify-between text-[9px] text-zinc-500">
                        <span>CI/CD + CUSTOM WEBHOOK PIPELINES</span>
                        <span>HOURS_SAVED: 120+/MO</span>
                    </div>
                </div>
            `;
        }

    function renderAutomationLive() {
            const nodes = [
                { step: 1, title: 'Stripe Webhook', sub: 'invoice.paid trigger', icon: 'webhook' },
                { step: 2, title: 'CRM & Billing Sync', sub: 'HubSpot + Ledger API', icon: 'refresh-cw' },
                { step: 3, title: 'Cloud Provisioning', sub: 'Tenant + Slack Alert', icon: 'check-circle-2' }
            ];

            return `
                <div class="w-full h-full pt-14 px-5 pb-5 bg-[#0B0B10] text-white flex flex-col justify-between font-sans">
                    <div class="flex items-center justify-between border-b border-zinc-800/90 pb-3">
                        <div>
                            <div class="text-[10px] font-mono uppercase text-violet-400">Workflow Orchestrator</div>
                            <div class="text-sm font-semibold">Automated Client Onboarding Pipeline</div>
                        </div>
                        <button type="button" id="auto-trigger-btn" class="px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition-all shadow-[0_0_20px_-4px_rgba(139,92,246,0.65)]">
                            ${getIcon('play', 'w-3.5 h-3.5')}
                            <span>${autoState.running ? 'Executing...' : 'Trigger Workflow'}</span>
                        </button>
                    </div>

                    <!-- Connected Workflow Nodes -->
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
                        ${nodes.map(n => {
                            const isDone = autoState.activeStep >= n.step;
                            const isCurrent = autoState.running && autoState.activeStep === n.step;
                            return `
                                <div class="p-3.5 rounded-xl border transition-all duration-300 ${isCurrent ? 'bg-violet-600/20 border-violet-400 shadow-[0_0_20px_-4px_rgba(139,92,246,0.5)]' : isDone ? 'bg-[#12121A] border-emerald-500/40' : 'bg-[#0E0E14] border-zinc-800 opacity-60'}">
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="text-[10px] font-mono text-zinc-400">NODE 0${n.step}</span>
                                        ${getIcon(n.icon, "w-4 h-4 " + (isCurrent ? "text-violet-400 animate-spin" : isDone ? "text-emerald-400" : "text-zinc-600"))}
                                    </div>
                                    <div class="text-xs font-bold text-white">${n.title}</div>
                                    <div class="text-[11px] text-zinc-400 mt-0.5">${n.sub}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- Live Execution Console Log -->
                    <div class="flex-1 rounded-xl bg-[#070709] border border-zinc-800 p-3.5 flex flex-col justify-between font-mono text-[11px]">
                        <div class="space-y-1.5 overflow-auto">
                            ${autoState.logs.map(line => `
                                <div class="text-emerald-300">${line}</div>
                            `).join('')}
                        </div>
                        <div class="border-t border-zinc-800/80 pt-2 mt-2 flex items-center justify-between text-[10px] text-zinc-500">
                            <span>Total Automated Runs: <strong class="text-white">${autoState.runsCount.toLocaleString()}</strong></span>
                            <span class="text-emerald-400">● 0 Failed Jobs</span>
                        </div>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // RENDER ORCHESTRATOR & EVENT BINDINGS FOR ALL 9 LIVE BUILDS
        // =========================================================================

    /* ------------------------------------------------------------------
       EVENT BINDINGS
    ------------------------------------------------------------------ */
    function bindWebEvents(root, rerender) {
        root.querySelectorAll('[data-swatch]').forEach(btn => {
            btn.addEventListener('click', () => {
                webState.selectedColor = btn.dataset.swatch;
                rerender();
            });
        });
        root.querySelectorAll('[data-web-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                webState.activeTab = btn.dataset.webTab;
                rerender();
            });
        });
        const addBtn = root.querySelector('#web-add-cart-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                webState.cartCount += 1;
                webState.addedFeedback = true;
                rerender();
                setTimeout(() => {
                    webState.addedFeedback = false;
                    rerender();
                }, 900);
            });
        }
    }

    function bindWebAppEvents(root, rerender) {
        root.querySelectorAll('[data-wa-tf]').forEach(btn => {
            btn.addEventListener('click', () => {
                webAppState.timeframe = btn.dataset.waTf;
                rerender();
            });
        });
        root.querySelectorAll('[data-wa-region]').forEach(btn => {
            btn.addEventListener('click', () => {
                webAppState.selectedRegion = btn.dataset.waRegion;
                rerender();
            });
        });
        const nodesBtn = root.querySelector('#wa-toggle-nodes');
        if (nodesBtn) {
            nodesBtn.addEventListener('click', () => {
                webAppState.liveNodes = !webAppState.liveNodes;
                rerender();
            });
        }
    }

    function bindMobileEvents(root, rerender) {
        root.querySelectorAll('[data-mobile-nav]').forEach(btn => {
            btn.addEventListener('click', () => {
                mobileState.activeNav = btn.dataset.mobileNav;
                mobileState.lastToast = '';
                rerender();
            });
        });
        const sendBtn = root.querySelector('#mobile-send-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                if (mobileState.cardFrozen) {
                    mobileState.lastToast = 'Unfreeze card to send funds';
                } else {
                    mobileState.balance = Math.max(0, mobileState.balance - 250);
                    mobileState.lastToast = '✓ Sent $250.00 instantly';
                }
                rerender();
            });
        }
        [root.querySelector('#mobile-freeze-btn'), root.querySelector('#mobile-freeze-btn-2')].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    mobileState.cardFrozen = !mobileState.cardFrozen;
                    mobileState.lastToast = mobileState.cardFrozen ? '❄ Virtual card locked' : '● Virtual card unlocked';
                    rerender();
                });
            }
        });
    }

    function runAiClassification(text, rerender) {
        const lower = text.toLowerCase();
        if (lower.includes('latency') || lower.includes('spiked') || lower.includes('bug') || lower.includes('error')) {
            aiState.intent = 'Incident Triage / SRE';
            aiState.intentScore = 98;
            aiState.sentiment = 'Critical / Immediate';
            aiState.sentimentScore = 95;
            aiState.entities = ['1800ms Latency', 'EU-West', 'Payment Webhook'];
        } else if (lower.includes('vision') || lower.includes('model') || lower.includes('train') || lower.includes('defect')) {
            aiState.intent = 'Custom ML Pipeline';
            aiState.intentScore = 94;
            aiState.sentiment = 'R&D Scoping / Positive';
            aiState.sentimentScore = 88;
            aiState.entities = ['Computer Vision', 'Defect Inspection', 'Warehouse'];
        } else {
            const words = text.split(/\s+/).filter(w => w.length > 4).slice(0, 3);
            aiState.intent = lower.includes('aws') || lower.includes('migrate') ? 'Cloud Migration' : 'Enterprise Discovery';
            aiState.intentScore = Math.min(99, 86 + (text.length % 12));
            aiState.sentiment = 'High-Value Opportunity';
            aiState.sentimentScore = Math.min(97, 82 + (text.length % 14));
            aiState.entities = words.length ? words.map(w => w.replace(/[^a-zA-Z0-9-]/g, '')) : ['Custom Input'];
        }
        rerender();
    }

    function bindAiEvents(root, rerender) {
        const presetTexts = [
            'Enterprise client wants to migrate 40 microservices to AWS before Q4 with zero downtime.',
            'Checkout API latency spiked to 1800ms in EU-West after the payment webhook deploy.',
            'Looking to train a custom vision model for automated warehouse defect inspection.'
        ];
        root.querySelectorAll('[data-ai-preset]').forEach(btn => {
            btn.addEventListener('click', () => {
                aiState.promptText = presetTexts[parseInt(btn.dataset.aiPreset, 10)];
                runAiClassification(aiState.promptText, rerender);
            });
        });
        const inputEl = root.querySelector('#ai-prompt-input');
        if (inputEl) {
            inputEl.value = aiState.promptText;
            inputEl.addEventListener('input', (e) => { aiState.promptText = e.target.value; });
            inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') runAiClassification(aiState.promptText, rerender); });
        }
        const analyzeBtn = root.querySelector('#ai-analyze-btn');
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => runAiClassification(aiState.promptText, rerender));
        }
    }

    function bindCustomEvents(root, rerender) {
        const cycle = ['In Production', 'QA Approval', 'Dispatched'];
        root.querySelectorAll('[data-erp-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                customState.filter = btn.dataset.erpFilter;
                rerender();
            });
        });
        root.querySelectorAll('[data-erp-advance]').forEach(btn => {
            btn.addEventListener('click', () => {
                const order = customState.orders.find(o => o.id === btn.dataset.erpAdvance);
                if (order) {
                    const nextIdx = (cycle.indexOf(order.stage) + 1) % cycle.length;
                    order.stage = cycle[nextIdx];
                    rerender();
                }
            });
        });
    }

    function bindUiuxEvents(root, rerender) {
        root.querySelectorAll('[data-uiux-accent]').forEach(btn => {
            btn.addEventListener('click', () => {
                uiuxState.accent = btn.dataset.uiuxAccent;
                rerender();
            });
        });
        root.querySelectorAll('[data-uiux-radius]').forEach(btn => {
            btn.addEventListener('click', () => {
                uiuxState.radius = btn.dataset.uiuxRadius;
                rerender();
            });
        });
        root.querySelectorAll('[data-uiux-density]').forEach(btn => {
            btn.addEventListener('click', () => {
                uiuxState.density = btn.dataset.uiuxDensity;
                rerender();
            });
        });
    }

    function bindBackendEvents(root, rerender) {
        root.querySelectorAll('[data-api-method]').forEach(btn => {
            btn.addEventListener('click', () => {
                backendState.method = btn.dataset.apiMethod;
                backendState.status = backendState.method === 'POST' ? '201 Created' : '200 OK';
                backendState.latency = Math.floor(Math.random() * 14 + 11) + 'ms';
                rerender();
            });
        });
        root.querySelectorAll('[data-api-ep]').forEach(btn => {
            btn.addEventListener('click', () => {
                backendState.endpoint = btn.dataset.apiEp;
                backendState.latency = Math.floor(Math.random() * 14 + 11) + 'ms';
                rerender();
            });
        });
        const sendBtn = root.querySelector('#api-send-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                backendState.latency = Math.floor(Math.random() * 12 + 9) + 'ms';
                rerender();
            });
        }
        const authBtn = root.querySelector('#api-auth-toggle');
        if (authBtn) {
            authBtn.addEventListener('click', () => {
                backendState.authEnabled = !backendState.authEnabled;
                rerender();
            });
        }
    }

    function bindDatabaseEvents(root, rerender) {
        root.querySelectorAll('[data-db-query]').forEach(btn => {
            btn.addEventListener('click', () => {
                dbState.selectedQuery = btn.dataset.dbQuery;
                dbState.searchFilter = '';
                dbState.executionTime = (Math.random() * 1.4 + 0.5).toFixed(1) + ' ms';
                rerender();
            });
        });
        const runBtn = root.querySelector('#db-run-btn');
        if (runBtn) {
            runBtn.addEventListener('click', () => {
                dbState.executionTime = (Math.random() * 1.2 + 0.4).toFixed(1) + ' ms';
                const timeEl = root.querySelector('#db-exec-time');
                if (timeEl) {
                    timeEl.textContent = dbState.executionTime;
                } else {
                    rerender();
                }
            });
        }
        const filterInput = root.querySelector('#db-filter-input');
        if (filterInput) {
            filterInput.value = dbState.searchFilter;
            filterInput.addEventListener('input', (e) => {
                dbState.searchFilter = e.target.value;
                const activeQ = DB_QUERIES[dbState.selectedQuery] || DB_QUERIES.high_risk;
                const q = dbState.searchFilter.toLowerCase();
                const filtered = activeQ.rows.filter(r =>
                    r.org.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)
                );
                const tbody = root.querySelector('#db-rows-body');
                if (tbody) {
                    tbody.innerHTML = renderDbRowsHtml(filtered);
                }
                const countEl = root.querySelector('#db-row-count');
                if (countEl) {
                    countEl.textContent = String(filtered.length);
                }
            });
        }
    }

    function bindAutomationEvents(root, rerender) {
        const triggerBtn = root.querySelector('#auto-trigger-btn');
        if (triggerBtn && !autoState.running) {
            triggerBtn.addEventListener('click', () => {
                autoState.running = true;
                autoState.activeStep = 1;
                const now = new Date().toTimeString().split(' ')[0];
                autoState.logs = [`[${now}] Webhook received: stripe.invoice.paid`];
                rerender();

                setTimeout(() => {
                    autoState.activeStep = 2;
                    autoState.logs.push(`[${now}] Enriched CRM record via HubSpot API`);
                    rerender();
                }, 420);

                setTimeout(() => {
                    autoState.activeStep = 3;
                    autoState.running = false;
                    autoState.runsCount += 1;
                    autoState.logs.push(`[${now}] Provisioned tenant workspace & Slack alert`);
                    rerender();
                }, 880);
            });
        }
    }

    /* ------------------------------------------------------------------
       SHOWCASE CONTROLLER INITIALIZATION
    ------------------------------------------------------------------ */
    function initShowcase(root) {
        if (!root) return;

        let activeCatId = 'website';
        let activeSubId = 'web';
        let currentSplit = 50;
        let isDragging = false;

        const tabsContainer = root.querySelector('#vxTabs');
        let subTabsContainer = root.querySelector('#vxSubTabs');
        if (!subTabsContainer) {
            subTabsContainer = document.createElement('div');
            subTabsContainer.id = 'vxSubTabs';
            subTabsContainer.className = 'vx-subtabs';
            tabsContainer.parentNode.insertBefore(subTabsContainer, tabsContainer.nextSibling);
        }

        const stage = root.querySelector('#vxPanels') || root.querySelector('.comparison-stage');
        const beforeLayer = root.querySelector('#vxPanelBefore') || root.querySelector('.before-blueprint-layer');
        const afterLayer = root.querySelector('#vxPanelAfter') || root.querySelector('.after-live-layer');
        const dividerLine = root.querySelector('#vxDivider') || root.querySelector('.divider-line');
        const handleEl = root.querySelector('#vxHandle') || root.querySelector('.divider-hit-area');
        if (!stage || !beforeLayer || !afterLayer || !dividerLine || !handleEl) return;

        function setSliderPosition(pct) {
            const clamped = Math.max(0, Math.min(100, pct));
            currentSplit = clamped;
            beforeLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
            dividerLine.style.left = `${clamped}%`;
            handleEl.style.left = `${clamped}%`;
            handleEl.setAttribute('aria-valuenow', Math.round(clamped));
        }

        function animateSliderTo(targetPct) {
            const start = currentSplit;
            const duration = 280;
            const startTime = performance.now();

            function step(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                setSliderPosition(start + (targetPct - start) * ease);
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        function updateFromClientX(clientX) {
            const rect = stage.getBoundingClientRect();
            if (rect.width <= 0) return;
            const pct = ((clientX - rect.left) / rect.width) * 100;
            setSliderPosition(pct);
        }

        function renderSubTabs() {
            const cat = CATEGORIES.find(c => c.id === activeCatId);
            if (!cat || cat.subViews.length <= 1) {
                subTabsContainer.style.display = 'none';
                subTabsContainer.innerHTML = '';
                return;
            }

            subTabsContainer.style.display = 'flex';
            subTabsContainer.innerHTML = cat.subViews.map(sub => `
                <button type="button" data-subview="${sub.id}" class="vx-subtab ${sub.id === activeSubId ? 'active' : ''}">
                    <span>${sub.label}</span>
                </button>
            `).join('');

            subTabsContainer.querySelectorAll('[data-subview]').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeSubId = btn.dataset.subview;
                    renderStage();
                    animateSliderTo(50);
                });
            });
        }

        function renderCategoryTabs() {
            if (!tabsContainer) return;
            tabsContainer.innerHTML = CATEGORIES.map(cat => `
                <button type="button" data-category="${cat.id}" class="service-tab vx-tab-btn ${cat.id === activeCatId ? 'active' : ''}">
                    <span class="tab-num">${cat.num}</span>
                    <span>${cat.label}</span>
                </button>
            `).join('');

            tabsContainer.querySelectorAll('[data-category]').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeCatId = btn.dataset.category;
                    const cat = CATEGORIES.find(c => c.id === activeCatId);
                    if (cat && cat.subViews.length) {
                        activeSubId = cat.subViews[0].id;
                    }
                    renderCategoryTabs();
                    renderSubTabs();
                    renderStage();
                    animateSliderTo(50);
                });
            });
        }

        function renderStage() {
            const cat = CATEGORIES.find(c => c.id === activeCatId);
            switch (activeSubId) {
                case 'web':
                    beforeLayer.innerHTML = renderWebBlueprint();
                    afterLayer.innerHTML = renderWebLive();
                    bindWebEvents(afterLayer, renderStage);
                    break;
                case 'webapp':
                    beforeLayer.innerHTML = renderWebAppBlueprint();
                    afterLayer.innerHTML = renderWebAppLive();
                    bindWebAppEvents(afterLayer, renderStage);
                    break;
                case 'mobile':
                    beforeLayer.innerHTML = renderMobileBlueprint();
                    afterLayer.innerHTML = renderMobileLive();
                    bindMobileEvents(afterLayer, renderStage);
                    break;
                case 'ai':
                    beforeLayer.innerHTML = renderAiBlueprint();
                    afterLayer.innerHTML = renderAiLive();
                    bindAiEvents(afterLayer, renderStage);
                    break;
                case 'automation':
                    beforeLayer.innerHTML = renderAutomationBlueprint();
                    afterLayer.innerHTML = renderAutomationLive();
                    bindAutomationEvents(afterLayer, renderStage);
                    break;
                case 'custom':
                    beforeLayer.innerHTML = renderCustomBlueprint();
                    afterLayer.innerHTML = renderCustomLive();
                    bindCustomEvents(afterLayer, renderStage);
                    break;
                case 'backend':
                    beforeLayer.innerHTML = renderBackendBlueprint();
                    afterLayer.innerHTML = renderBackendLive();
                    bindBackendEvents(afterLayer, renderStage);
                    break;
                case 'database':
                    beforeLayer.innerHTML = renderDatabaseBlueprint();
                    afterLayer.innerHTML = renderDatabaseLive();
                    bindDatabaseEvents(afterLayer, renderStage);
                    break;
                case 'uiux':
                    beforeLayer.innerHTML = renderUiuxBlueprint();
                    afterLayer.innerHTML = renderUiuxLive();
                    bindUiuxEvents(afterLayer, renderStage);
                    break;
            }

            setSliderPosition(currentSplit);
        }

        /* --------------------------------------------------------------
           SLIDER DRAGGING — STRICTLY ON HANDLE ONLY
        -------------------------------------------------------------- */
        handleEl.addEventListener('pointerdown', (e) => {
            isDragging = true;
            stage.classList.add('is-dragging');
            if (handleEl.setPointerCapture) {
                handleEl.setPointerCapture(e.pointerId);
            }
            e.preventDefault();
        });

        window.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            updateFromClientX(e.clientX);
        });

        window.addEventListener('pointerup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            stage.classList.remove('is-dragging');
            if (handleEl.releasePointerCapture && e.pointerId !== undefined) {
                try { handleEl.releasePointerCapture(e.pointerId); } catch (_) {}
            }
        });

        window.addEventListener('pointercancel', () => {
            isDragging = false;
            stage.classList.remove('is-dragging');
        });

        handleEl.addEventListener('keydown', (e) => {
            const step = e.shiftKey ? 10 : 2;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                setSliderPosition(currentSplit - step);
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                setSliderPosition(currentSplit + step);
            } else if (e.key === 'Home') {
                e.preventDefault();
                setSliderPosition(0);
            } else if (e.key === 'End') {
                e.preventDefault();
                setSliderPosition(100);
            }
        });

        handleEl.addEventListener('dblclick', () => {
            animateSliderTo(50);
        });

        // Initialize display
        renderCategoryTabs();
        renderSubTabs();
        renderStage();
        setSliderPosition(50);
    }

    /* ------------------------------------------------------------------
       AUTO-INIT ON DOM LOAD
    ------------------------------------------------------------------ */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.vx-showcase').forEach(initShowcase);
        });
    } else {
        document.querySelectorAll('.vx-showcase').forEach(initShowcase);
    }
})();
