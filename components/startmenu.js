class CustomStartMenu extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    position: fixed;
                    bottom: 50px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 400px;
                    max-width: 90%;
                    background: rgba(30, 41, 59, 0.95);
                    backdrop-filter: blur(10px);
                    border-radius: 0.5rem;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
                    padding: 1rem;
                    z-index: 1000;
                    display: none;
                }

                .search-bar {
                    display: flex;
                    align-items: center;
                    background: rgba(15, 23, 42, 0.6);
                    border-radius: 0.25rem;
                    padding: 0.5rem;
                    margin-bottom: 1rem;
                }

                .search-bar input {
                    flex: 1;
                    background: transparent;
                    border: none;
                    color: white;
                    outline: none;
                }

                .apps-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 0.5rem;
                }

                .app-icon {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 0.75rem;
                    border-radius: 0.25rem;
                    cursor: pointer;
                    transition: background 0.2s;
                }

                .app-icon:hover {
                    background: rgba(255, 255, 255, 0.1);
                }

                .app-icon i {
                    width: 24px;
                    height: 24px;
                    margin-bottom: 0.25rem;
                }

                .app-icon span {
                    font-size: 0.75rem;
                    text-align: center;
                }
            </style>
            <div class="search-bar">
                <i data-feather="search" class="w-4 h-4 mr-2"></i>
                <input type="text" placeholder="Search...">
            </div>
            <div class="apps-grid">
                <div class="app-icon" onclick="openApp('file-explorer')">
                    <i data-feather="folder"></i>
                    <span>Files</span>
                </div>
                <div class="app-icon" onclick="openApp('browser')">
                    <i data-feather="globe"></i>
                    <span>Browser</span>
                </div>
                <div class="app-icon" onclick="openApp('settings')">
                    <i data-feather="settings"></i>
                    <span>Settings</span>
                </div>
            </div>
        `;
        feather.replace();
    }

    show() {
        this.style.display = 'block';
    }

    hide() {
        this.style.display = 'none';
    }
}

customElements.define('custom-startmenu', CustomStartMenu);