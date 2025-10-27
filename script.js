// OS Core Functionality
let windows = [];
let activeWindow = null;
let zIndexCounter = 10;

class App {
    constructor(id, title, icon, content) {
        this.id = id;
        this.title = title;
        this.icon = icon;
        this.content = content;
        this.windowId = null;
    }

    open() {
        if (this.windowId && document.getElementById(this.windowId)) {
            this.bringToFront();
            return;
        }

        const windowId = `window-${Date.now()}`;
        this.windowId = windowId;

        const windowElement = document.createElement('custom-window');
        windowElement.setAttribute('id', windowId);
        windowElement.setAttribute('title', this.title);
        windowElement.setAttribute('icon', this.icon);
        windowElement.innerHTML = this.content;

        document.getElementById('windows-container').appendChild(windowElement);
        windows.push({ id: windowId, appId: this.id });

        this.updateTaskbar();
        this.bringToFront();
    }

    close() {
        const windowElement = document.getElementById(this.windowId);
        if (windowElement) {
            windowElement.remove();
            windows = windows.filter(win => win.id !== this.windowId);
            this.removeFromTaskbar();
        }
    }

    bringToFront() {
        const windowElement = document.getElementById(this.windowId);
        if (windowElement) {
            zIndexCounter++;
            windowElement.style.zIndex = zIndexCounter;
            activeWindow = this.windowId;
            windowElement.classList.add('ring-2', 'ring-blue-400');
            
            // Remove highlight from other windows
            document.querySelectorAll('custom-window').forEach(win => {
                if (win.id !== this.windowId) {
                    win.classList.remove('ring-2', 'ring-blue-400');
                }
            });
        }
    }

    updateTaskbar() {
        const taskbar = document.getElementById('taskbar-apps');
        const existingIcon = document.getElementById(`taskbar-${this.id}`);
        
        if (!existingIcon) {
            const icon = document.createElement('div');
            icon.id = `taskbar-${this.id}`;
            icon.className = 'taskbar-icon bg-gray-700/50 p-2 rounded cursor-pointer';
            icon.innerHTML = `<i data-feather="${this.icon}" class="w-5 h-5"></i>`;
            icon.onclick = () => this.bringToFront();
            
            // Add close button
            const closeBtn = document.createElement('span');
            closeBtn.className = 'ml-1 text-xs opacity-70 hover:opacity-100';
            closeBtn.innerHTML = '×';
            closeBtn.onclick = (e) => {
                e.stopPropagation();
                this.close();
            };
            
            icon.appendChild(closeBtn);
            taskbar.appendChild(icon);
            feather.replace();
        }
    }

    removeFromTaskbar() {
        const icon = document.getElementById(`taskbar-${this.id}`);
        if (icon) {
            icon.remove();
        }
    }
}

// Define apps
const apps = {
    'file-explorer': new App(
        'file-explorer',
        'File Explorer',
        'folder',
        `<div class="p-4 h-full bg-gray-800/50">
            <div class="flex flex-col space-y-2">
                <div class="flex items-center p-2 hover:bg-gray-700/50 rounded cursor-pointer">
                    <i data-feather="hard-drive" class="w-5 h-5 mr-2"></i>
                    <span>Local Disk (C:)</span>
                </div>
                <div class="flex items-center p-2 hover:bg-gray-700/50 rounded cursor-pointer">
                    <i data-feather="download" class="w-5 h-5 mr-2"></i>
                    <span>Downloads</span>
                </div>
                <div class="flex items-center p-2 hover:bg-gray-700/50 rounded cursor-pointer">
                    <i data-feather="image" class="w-5 h-5 mr-2"></i>
                    <span>Pictures</span>
                </div>
            </div>
        </div>`
    ),
    'browser': new App(
        'browser',
        'Web Browser',
        'globe',
        `<iframe src="https://duckduckgo.com/" class="w-full h-full border-none bg-white"></iframe>`
    ),
    'start-menu': new App(
        'start-menu',
        'Start Menu',
        'grid',
        `<div class="p-4 h-full bg-gray-800/50 flex flex-col">
            <div class="grid grid-cols-3 gap-4">
                <div class="flex flex-col items-center p-3 hover:bg-gray-700/50 rounded cursor-pointer" onclick="openApp('file-explorer')">
                    <div class="bg-blue-500/20 p-3 rounded-lg mb-1">
                        <i data-feather="folder" class="w-6 h-6 text-blue-400"></i>
                    </div>
                    <span class="text-xs">Files</span>
                </div>
                <div class="flex flex-col items-center p-3 hover:bg-gray-700/50 rounded cursor-pointer" onclick="openApp('browser')">
                    <div class="bg-purple-500/20 p-3 rounded-lg mb-1">
                        <i data-feather="globe" class="w-6 h-6 text-purple-400"></i>
                    </div>
                    <span class="text-xs">Browser</span>
                </div>
                <div class="flex flex-col items-center p-3 hover:bg-gray-700/50 rounded cursor-pointer">
                    <div class="bg-green-500/20 p-3 rounded-lg mb-1">
                        <i data-feather="settings" class="w-6 h-6 text-green-400"></i>
                    </div>
                    <span class="text-xs">Settings</span>
                </div>
            </div>
        </div>`
    )
};

function openApp(appId) {
    if (apps[appId]) {
        apps[appId].open();
    }
}

// Initialize with a welcome window
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        apps['start-menu'].open();
    }, 500);
});