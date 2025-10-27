class CustomWindow extends HTMLElement {
    constructor() {
        super();
        this.isDragging = false;
        this.offsetX = 0;
        this.offsetY = 0;
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        const title = this.getAttribute('title') || 'Window';
        const icon = this.getAttribute('icon') || 'circle';
        
        this.shadowRoot.innerHTML = `
            <style>
                .window {
                    position: absolute;
                    top: 50px;
                    left: 50px;
                    width: 500px;
                    height: 300px;
                    display: flex;
                    flex-direction: column;
                    background: rgba(30, 41, 59, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 0.5rem;
                    overflow: hidden;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
                    transition: all 0.2s ease;
                    z-index: 10;
                }

                .window-titlebar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0.5rem 1rem;
                    background: rgba(15, 23, 42, 0.7);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    cursor: move;
                }

                .window-title {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.875rem;
                    font-weight: 500;
                }

                .window-actions {
                    display: flex;
                    gap: 0.5rem;
                }

                .window-btn {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.6rem;
                    cursor: pointer;
                }

                .window-content {
                    flex: 1;
                    overflow: auto;
                }

                .close-btn { background: #ef4444; }
                .minimize-btn { background: #f59e0b; }
                .maximize-btn { background: #10b981; }
            </style>
            <div class="window">
                <div class="window-titlebar">
                    <div class="window-title">
                        <i data-feather="${icon}" class="w-3 h-3"></i>
                        <span>${title}</span>
                    </div>
                    <div class="window-actions">
                        <div class="window-btn minimize-btn" title="Minimize">−</div>
                        <div class="window-btn maximize-btn" title="Maximize">□</div>
                        <div class="window-btn close-btn" title="Close">×</div>
                    </div>
                </div>
                <div class="window-content">
                    <slot></slot>
                </div>
            </div>
        `;

        // Initialize feather icons
        feather.replace();

        // Setup drag functionality
        const titlebar = this.shadowRoot.querySelector('.window-titlebar');
        titlebar.addEventListener('mousedown', this.startDrag.bind(this));
        document.addEventListener('mousemove', this.handleDrag.bind(this));
        document.addEventListener('mouseup', this.stopDrag.bind(this));

        // Setup window controls
        this.shadowRoot.querySelector('.close-btn').addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('window-close', { bubbles: true }));
        });

        this.shadowRoot.querySelector('.minimize-btn').addEventListener('click', () => {
            this.style.transform = 'translateY(calc(100vh - 40px))';
            this.style.opacity = '0.5';
        });
    }

    startDrag(e) {
        this.isDragging = true;
        const rect = this.getBoundingClientRect();
        this.offsetX = e.clientX - rect.left;
        this.offsetY = e.clientY - rect.top;
        this.style.cursor = 'grabbing';
    }

    handleDrag(e) {
        if (!this.isDragging) return;
        this.style.left = `${e.clientX - this.offsetX}px`;
        this.style.top = `${e.clientY - this.offsetY}px`;
    }

    stopDrag() {
        this.isDragging = false;
        this.style.cursor = '';
    }
}

customElements.define('custom-window', CustomWindow);