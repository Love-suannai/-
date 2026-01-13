// perfect-touch-optimizer.js
// 完美触控优化
// 仅保留视觉优化功能，不修改页面结构，不影响下拉刷新

(function() {
    'use strict';
    
    console.log('启动...');
    
    /**
     * 完美触控优化器类
     */
    class PerfectTouchOptimizer {
        constructor(config = {}) {
            this.defaultConfig = {
                removeFocusStyles: true,
                removeTapHighlight: true, 
                preventTextSelection: true, 
                
                preventPullToRefresh: false,  
                disableZoom: false,          
                maintainNormalTouch: true,   
                useContainerStructure: false, 
                
                allowTextSelectSelectors: ['input', 'textarea', 'select'] 
            };
            
            this.config = { ...this.defaultConfig, ...config };
            this.initialized = false;
            this.styleInjected = false;
            
            console.log('配置:', this.config);
        }
        
        /**
         * 初始化视觉优化
         */
        init() {
            if (this.initialized) {
                console.warn('已经初始化过了');
                return this;
            }
            
            console.log('正在应用...');
            
            try {
                this.injectStyles();
                
                if (this.config.preventTextSelection) {
                    this.setupTextSelectionControl();
                }
                
                document.body.classList.add('pto-optimized');
                
                this.initialized = true;
                console.log('完成');
                
            } catch (error) {
                console.error('失败:', error);
            }
            
            return this;
        }
        
        injectStyles() {
            if (this.styleInjected) return;
            
            const style = document.createElement('style');
            style.id = 'perfect-touch-optimizer-styles';
            style.textContent = `
                .pto-optimized * {
                    -webkit-tap-highlight-color: rgba(0, 0, 0, 0) !important;
                    tap-highlight-color: transparent !important;
                }
              
                .pto-optimized button:focus,
                .pto-optimized input:focus,
                .pto-optimized select:focus,
                .pto-optimized textarea:focus,
                .pto-optimized a:focus,
                .pto-optimized div:focus,
                .pto-optimized *:focus {
                    outline: none !important;
                    box-shadow: none !important;
                    border-color: inherit !important;
                }
                
                .pto-optimized button:active,
                .pto-optimized input:active,
                .pto-optimized select:active,
                .pto-optimized textarea:active,
                .pto-optimized a:active,
                .pto-optimized div:active,
                .pto-optimized *:active {
                    outline: none !important;
                    box-shadow: none !important;
                    border-color: inherit !important;
                }
               
                .pto-optimized button::-moz-focus-inner {
                    border: 0 !important;
                    padding: 0 !important;
                }
              
                .pto-optimized {
                    user-select: none !important;
                    -webkit-user-select: none !important;
                    -moz-user-select: none !important;
                    -ms-user-select: none !important;
                }
                
                .pto-optimized input,
                .pto-optimized textarea,
                .pto-optimized select,
                .pto-optimized [contenteditable="true"],
                .pto-allow-text-select {
                    user-select: text !important;
                    -webkit-user-select: text !important;
                    -moz-user-select: text !important;
                    -ms-user-select: text !important;
                }
                
                .pto-optimized a {
                    text-decoration: none !important;
                    color: inherit !important;
                }
               
                .pto-optimized * {
                    touch-action: auto !important;
                }
                
                .pto-optimized button,
                .pto-optimized input,
                .pto-optimized select,
                .pto-optimized textarea {
                    font-family: inherit;
                }
                
                .pto-optimized img {
                    -webkit-user-drag: none !important;
                    user-drag: none !important;
                }
            `;
            
            document.head.appendChild(style);
            this.styleInjected = true;
            console.log('已注入');
        }
        
        setupTextSelectionControl() {
            document.addEventListener('selectstart', (e) => {
                const isAllowed = e.target.matches('input, textarea, select, [contenteditable="true"], .pto-allow-text-select');
                if (!isAllowed) {
                    e.preventDefault();
                }
            });
            
            document.addEventListener('dragstart', (e) => {
                const isAllowed = e.target.matches('input, textarea, select, [contenteditable="true"], .pto-allow-text-select');
                if (!isAllowed) {
                    e.preventDefault();
                }
            });
            
            console.log('已设置');
        }
        
        setupElementConfigs() {
            if (this.config.allowTextSelectSelectors && this.config.allowTextSelectSelectors.length > 0) {
                const selectors = this.config.allowTextSelectSelectors.join(', ');
                document.querySelectorAll(selectors).forEach(el => {
                    el.classList.add('pto-allow-text-select');
                });
                console.log('已添加');
            }
        }
     
        allowTextSelect(selector) {
            document.querySelectorAll(selector).forEach(el => {
                el.classList.add('pto-allow-text-select');
            });
            
            console.log(`权限已添加到: ${selector}`);
            return this;
        }
        
        /**
         * 恢复原始状态（调试用）
         */
        restore() {
            // 移除样式
            const style = document.getElementById('perfect-touch-optimizer-styles');
            if (style) style.remove();
            
            // 移除body类
            document.body.classList.remove('pto-optimized');
            
            // 移除所有pto相关类
            document.querySelectorAll('.pto-allow-text-select').forEach(el => {
                el.classList.remove('pto-allow-text-select');
            });
            
            this.initialized = false;
            this.styleInjected = false;
            
            console.log('已恢复原始状态');
            return this;
        }
        
        /**
         * 获取当前状态
         */
        getStatus() {
            return {
                initialized: this.initialized,
                config: { ...this.config },
                bodyHasClass: document.body.classList.contains('pto-optimized'),
                styleInjected: this.styleInjected
            };
        }
        
        /**
         * 更新配置
         */
        updateConfig(newConfig) {
            this.config = { ...this.config, ...newConfig };
            console.log('配置已更新:', this.config);
            
            // 如果已经初始化，重新应用样式
            if (this.initialized && this.styleInjected) {
                const style = document.getElementById('perfect-touch-optimizer-styles');
                if (style) style.remove();
                this.styleInjected = false;
                this.injectStyles();
            }
            
            return this;
        }
    }
    
    /**
     * 全局安装函数
     */
    function installPerfectTouchOptimizer(config = {}) {
        // 防止重复安装
        if (window.PerfectTouchOptimizer && window.perfectTouchOptimizer) {
            console.warn('完美触控优化器已经安装过了');
            return window.perfectTouchOptimizer;
        }
        
        // 创建优化器实例
        const optimizer = new PerfectTouchOptimizer(config);
        
        // 保存到全局
        window.PerfectTouchOptimizer = PerfectTouchOptimizer;
        window.perfectTouchOptimizer = optimizer;
        
        // 自动初始化
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => optimizer.init(), 100);
            });
        } else {
            setTimeout(() => optimizer.init(), 100);
        }
        
        return optimizer;
    }
    
    /**
     * 快捷初始化函数
     */
    function initPerfectTouchOptimizer(config = {}) {
        if (!window.perfectTouchOptimizer) {
            installPerfectTouchOptimizer(config);
        } else {
            window.perfectTouchOptimizer.init();
        }
        return window.perfectTouchOptimizer;
    }
    
    /**
     * 快速优化（使用默认配置）
     */
    function quickOptimize() {
        return installPerfectTouchOptimizer({
            removeFocusStyles: true,
            removeTapHighlight: true,
            preventTextSelection: true,
            maintainNormalTouch: true
        });
    }
    
    // 导出到全局
    window.PerfectTouchOptimizer = {
        // 类引用
        Class: PerfectTouchOptimizer,
        
        // 初始化方法
        install: installPerfectTouchOptimizer,
        init: initPerfectTouchOptimizer,
        quickOptimize: quickOptimize,
        
        // 实例访问
        getInstance: () => window.perfectTouchOptimizer,
        
        // 版本信息
        version: '1.0.0',
        description: '酸奶被次掉le'
    };
    
    // 自动安装（可选）
    if (window.autoInstallPerfectTouchOptimizer !== false) {
        setTimeout(() => {
            if (!window.perfectTouchOptimizer) {
                console.log('自动安装...');
                quickOptimize();
            }
        }, 100);
    }
    
    console.log(' 完美触控优化已加载完成');
    console.log('使用方法:');
    console.log('  1. PerfectTouchOptimizer.quickOptimize() - 快速优化');
    console.log('  2. PerfectTouchOptimizer.init(config) - 自定义配置');
    console.log('  3. PerfectTouchOptimizer.getInstance() - 获取实例');
})();