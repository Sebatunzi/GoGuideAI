/**
 * GoGuide AI - Global Controller
 * Developed by Anda Rwanda 🇷🇼
 * Professional Adaptive Layout & UI Master
 */

import * as ChatModule from './modules/chat.js';
import * as VoiceModule from './modules/voice.js';
import * as VisionModule from './modules/vision.js';
import * as TrendsModule from './modules/trends.js';
import * as TourModule from './modules/tour.js';

const App = {
    init() {
        // 1. Hook into the permanent elements from index.html
        this.dynamicSpace = document.getElementById('dynamicContent');
        this.navBtns = document.querySelectorAll('.nav-btn');
        this.appContent = document.getElementById('appContent');
        
        // 2. Setup the Global Navigation Listeners
        this.setupNavigation();
        
        // 3. Start with Chat mode by default
        this.loadModule('chat');
        
        // 4. Handle Window Resize to update UI dynamically
        window.onresize = () => this.handleAdaptiveLayout(this.getCurrentMode());
    },

    getCurrentMode() {
        const activeBtn = document.querySelector('.nav-btn.active');
        return activeBtn ? activeBtn.dataset.mode : 'chat';
    },

    setupNavigation() {
        this.navBtns.forEach(btn => {
            btn.onclick = () => {
                const mode = btn.dataset.mode;
                
                // Update UI: Set the "active" blue glow state
                this.navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                this.loadModule(mode);
            };
        });
    },

    handleAdaptiveLayout(mode) {
        const isMobile = window.innerWidth < 1024;

        // UI PRIORITY LOGIC:
        // On Mobile: We hide top images for 'trends' to give the zigzag timeline 100% space.
        // On PC: We keep images visible to frame the content professionally.
        if (mode === 'trends') {
            if (isMobile) {
                this.appContent.classList.add('hide-images');
            } else {
                this.appContent.classList.remove('hide-images');
            }
        } else {
            // For Chat/Vision/Audio, we typically keep the hospitality images visible 
            // to maintain the premium Rwanda aesthetic.
            this.appContent.classList.remove('hide-images');
        }
    },

    loadModule(mode) {
        // Clear only the internal content area
        this.dynamicSpace.innerHTML = '';

        // Apply professional layout adjustments
        this.handleAdaptiveLayout(mode);

        // --- MODULE ROUTING ---
        switch(mode) {
            case 'chat': 
                ChatModule.render(this.dynamicSpace); 
                break;
            case 'audio': 
                VoiceModule.render(this.dynamicSpace); 
                break;
            case 'vision': 
                VisionModule.render(this.dynamicSpace); 
                break;
            case 'trends': 
                TrendsModule.render(this.dynamicSpace); 
                break;
            case 'tour': 
                if (TourModule.render) {
                    TourModule.render(this.dynamicSpace);
                } else {
                    this.renderPlaceholder('Tour');
                }
                break;
            default:
                this.renderPlaceholder(mode);
        }

        // Refresh Lucide icons for any newly injected HTML
        if (window.lucide) {
            window.lucide.createIcons();
        }
    },

    renderPlaceholder(name) {
        this.dynamicSpace.innerHTML = `
            <div class="flex-grow flex flex-col items-center justify-center text-slate-600 animate-in fade-in duration-700">
                <div class="w-20 h-20 rounded-full bg-slate-800/30 border border-white/5 flex items-center justify-center mb-6 animate-pulse">
                    <i data-lucide="construction" class="w-10 h-10 text-blue-500"></i>
                </div>
                <p class="font-black uppercase tracking-[0.4em] text-[10px] text-white">${name} Mode Coming Soon</p>
                <p class="text-[10px] mt-2 opacity-40 italic font-medium">Anda Rwanda Hospitality</p>
            </div>
        `;
    }
};

// Initialize the app when the DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
