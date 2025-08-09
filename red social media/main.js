document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('app-root');
    let currentPage = 'feed';
    let isChatOpen = false;
    let selectedChat = null;

    // --- Mock Data ---
    const userProfile = {
        name: 'Jane Doe',
        username: '@janedoe',
        avatar: 'https://placehold.co/100x100/A31621/ffffff?text=JD',
        posts: 120,
        followers: '1.2M',
        following: 540,
        bio: 'Innovator, Creator, Explorer. Sharing my journey one post at a time. #REDlife',
    };

    const mockPosts = [
        {
            id: 1,
            user: 'Traveler_Mike',
            avatar: 'https://placehold.co/50x50/333333/ffffff?text=TM',
            imageUrl: 'https://images.unsplash.com/photo-1506197603052-3be91e3dc29f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop',
            caption: 'Hiking through the majestic mountains. Feeling on top of the world! #hiking #adventure',
            likes: 215,
            comments: 12,
        },
        {
            id: 2,
            user: 'Foodie_Lena',
            avatar: 'https://placehold.co/50x50/7895B2/ffffff?text=FL',
            imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop',
            caption: 'Sunday brunch goals. Delicious waffles and coffee! #brunch #foodie',
            likes: 543,
            comments: 45,
        },
        {
            id: 3,
            user: 'Coder_Sam',
            avatar: 'https://placehold.co/50x50/193B4E/ffffff?text=CS',
            imageUrl: 'https://images.unsplash.com/photo-1510511459019-5173935a82e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop',
            caption: 'Late night coding session. Building the future one line at a time. #coding #developer',
            likes: 98,
            comments: 7,
        },
    ];

    const mockChats = [
        { id: 1, name: 'Alice', avatar: 'https://placehold.co/50x50/E63946/ffffff?text=A' },
        { id: 2, name: 'Bob', avatar: 'https://placehold.co/50x50/F4A261/ffffff?text=B' },
        { id: 3, name: 'Charlie', avatar: 'https://placehold.co/50x50/2A9D8F/ffffff?text=C' },
        { id: 4, name: 'Diana', avatar: 'https://placehold.co/50x50/E76F51/ffffff?text=D' },
    ];

    const mockMessages = {
        1: [
            { sender: 'Alice', text: 'Hey, how are you?', timestamp: '10:00 AM' },
            { sender: 'You', text: 'I\'m doing great, thanks! You?', timestamp: '10:01 AM' },
            { sender: 'Alice', text: 'I\'m good too. Just finished a project.', timestamp: '10:05 AM' },
        ],
        2: [
            { sender: 'Bob', text: 'Did you see the new post?', timestamp: 'Yesterday' },
        ],
    };

    // --- Helper Functions ---
    const addNavEventListeners = (nav) => {
        nav.querySelectorAll('[data-page]').forEach(button => {
            button.addEventListener('click', () => {
                currentPage = button.dataset.page;
                renderApp();
            });
        });
        nav.querySelector('[data-action="open-chat"]').addEventListener('click', () => {
            isChatOpen = true;
            renderApp();
        });
        nav.querySelector('[data-page="profile"]').addEventListener('click', () => {
            currentPage = 'profile';
            renderApp();
        });
    };
    
    // --- Page Rendering Functions ---
    const renderSidebar = () => {
        const nav = document.createElement('nav');
        nav.className = 'bg-white p-4 md:p-6 shadow-lg md:w-64 fixed bottom-0 md:static w-full z-50 md:flex md:flex-col justify-between rounded-t-2xl md:rounded-r-2xl';
        nav.innerHTML = `
            <div class="flex md:flex-col md:space-y-4 justify-between items-center w-full">
                <!-- Logo - visible on desktop -->
                <div class="hidden md:block mb-8 text-center">
                    <span class="font-playfair text-4xl font-bold text-red-600">RED</span>
                </div>
                <!-- Main nav links -->
                <div class="flex md:flex-col justify-around md:justify-start w-full md:space-y-2">
                    <button data-page="feed" class="flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors ${currentPage === 'feed' ? 'bg-red-100 text-red-600' : ''}">
                        <i data-lucide="home" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Feed</span>
                    </button>
                    <button data-page="explore" class="flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors ${currentPage === 'explore' ? 'bg-red-100 text-red-600' : ''}">
                        <i data-lucide="compass" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Explore</span>
                    </button>
                    <button data-page="create" class="flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors ${currentPage === 'create' ? 'bg-red-100 text-red-600' : ''}">
                        <i data-lucide="plus-square" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Create</span>
                    </button>
                    <button data-action="open-chat" class="relative flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors">
                        <i data-lucide="message-circle" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Chat</span>
                        <span class="absolute top-2 right-2 md:right-1 md:top-2 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <button data-page="notifications" class="flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors ${currentPage === 'notifications' ? 'bg-red-100 text-red-600' : ''}">
                        <i data-lucide="bell" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Notifications</span>
                    </button>
                </div>
                <!-- User profile link at the bottom of the sidebar -->
                <div class="flex md:flex-col justify-around md:justify-start w-full md:space-y-2 mt-4 md:mt-auto">
                    <button data-page="profile" class="flex items-center space-x-4 p-3 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors ${currentPage === 'profile' ? 'bg-red-100 text-red-600' : ''}">
                        <i data-lucide="user" class="w-6 h-6"></i>
                        <span class="hidden md:inline">Profile</span>
                    </button>
                </div>
            </div>
        `;
        addNavEventListeners(nav);
        return nav;
    };

    const renderPostCard = (post) => {
        const postCard = document.createElement('div');
        postCard.className = 'bg-white rounded-xl shadow-xl overflow-hidden max-w-2xl mx-auto';
        postCard.innerHTML = `
            <div class="p-4 flex items-center space-x-3 border-b border-gray-200">
                <img src="${post.avatar}" alt="${post.user}" class="w-10 h-10 rounded-full" />
                <span class="font-semibold">${post.user}</span>
            </div>
            <img
                src="${post.imageUrl}"
                alt="Post"
                class="w-full object-cover aspect-[4/3]"
                onerror="this.onerror=null;this.src='https://placehold.co/800x600/1E2328/ffffff?text=Image+Unavailable';"
            />
            <div class="p-4">
                <div class="flex items-center space-x-4 text-gray-600 mb-3">
                    <button class="flex items-center space-x-1 hover:text-red-600 transition-colors">
                        <i data-lucide="heart" class="w-5 h-5"></i>
                        <span>${post.likes}</span>
                    </button>
                    <button class="flex items-center space-x-1 hover:text-red-600 transition-colors">
                        <i data-lucide="message-square" class="w-5 h-5"></i>
                        <span>${post.comments}</span>
                    </button>
                    <button class="hover:text-red-600 transition-colors">
                        <i data-lucide="share" class="w-5 h-5"></i>
                    </button>
                </div>
                <p class="text-sm">
                    <span class="font-semibold">${post.user}</span> ${post.caption}
                </p>
            </div>
        `;
        return postCard;
    };

    const renderFeedPage = () => {
        const feedDiv = document.createElement('div');
        feedDiv.className = 'space-y-6';
        feedDiv.innerHTML = `<h1 class="text-3xl font-bold font-playfair mb-8">Feed</h1>`;
        mockPosts.forEach(post => {
            feedDiv.appendChild(renderPostCard(post));
        });
        return feedDiv;
    };

    const renderProfilePage = () => {
        const profileDiv = document.createElement('div');
        profileDiv.className = 'bg-white rounded-xl shadow-xl p-8';
        profileDiv.innerHTML = `
            <div class="flex items-center space-x-8 mb-8">
                <img src="${userProfile.avatar}" alt="${userProfile.name}" class="w-24 h-24 rounded-full border-4 border-red-600" />
                <div>
                    <h2 class="text-3xl font-bold font-playfair">${userProfile.name}</h2>
                    <p class="text-gray-500">${userProfile.username}</p>
                    <div class="flex space-x-6 mt-4 text-gray-700">
                        <div>
                            <span class="font-bold">${userProfile.posts}</span> posts
                        </div>
                        <div>
                            <span class="font-bold">${userProfile.followers}</span> followers
                        </div>
                        <div>
                            <span class="font-bold">${userProfile.following}</span> following
                        </div>
                    </div>
                </div>
            </div>
            <p class="mb-8">${userProfile.bio}</p>
            <div class="grid grid-cols-3 gap-1">
                ${mockPosts.map(post => `
                    <img
                        src="${post.imageUrl}"
                        alt="Post"
                        class="w-full h-32 object-cover cursor-pointer"
                        onerror="this.onerror=null;this.src='https://placehold.co/200x200/1E2328/ffffff?text=No+Image';"
                    />
                `).join('')}
            </div>
        `;
        return profileDiv;
    };

    const renderExplorePage = () => {
        const exploreDiv = document.createElement('div');
        exploreDiv.innerHTML = `
            <h1 class="text-3xl font-bold font-playfair mb-8">Explore</h1>
            <p>This is the Explore page. Imagine a grid of trending content and users.</p>
        `;
        return exploreDiv;
    };

    const renderCreatePage = () => {
        const createDiv = document.createElement('div');
        createDiv.innerHTML = `
            <h1 class="text-3xl font-bold font-playfair mb-8">Create</h1>
            <p>This is the post creation page. You can upload photos or videos here.</p>
        `;
        return createDiv;
    };

    const renderNotificationsPage = () => {
        const notificationsDiv = document.createElement('div');
        notificationsDiv.innerHTML = `
            <h1 class="text-3xl font-bold font-playfair mb-8">Notifications</h1>
            <p>This is where you would see your notifications.</p>
        `;
        return notificationsDiv;
    };

    const renderChatWindow = () => {
        const chatModal = document.createElement('div');
        chatModal.id = 'chat-modal';
        chatModal.className = 'fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col chat-modal-enter';
        
        const renderChatList = () => {
            return `
                <div class="flex-1 p-4 overflow-y-auto space-y-2">
                    <div class="relative mb-4">
                        <input type="text" placeholder="Search chats..." class="w-full pl-10 p-3 rounded-full bg-gray-100 focus:outline-none" />
                        <i data-lucide="search" class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    </div>
                    ${mockChats.map(chat => `
                        <button data-chat-id="${chat.id}" class="chat-list-item flex items-center space-x-3 p-3 w-full rounded-xl hover:bg-gray-100 transition-colors">
                            <img src="${chat.avatar}" alt="${chat.name}" class="w-12 h-12 rounded-full" />
                            <span class="font-semibold">${chat.name}</span>
                        </button>
                    `).join('')}
                </div>
            `;
        };
        
        const renderSingleChat = () => {
            const messages = mockMessages[selectedChat.id] || [];
            return `
                <div class="flex flex-col h-full">
                    <div class="flex items-center justify-between p-4 bg-gray-100 rounded-t-xl border-b border-gray-200">
                        <div class="flex items-center space-x-3">
                            <img src="${selectedChat.avatar}" alt="${selectedChat.name}" class="w-10 h-10 rounded-full" />
                            <span class="font-semibold">${selectedChat.name}</span>
                        </div>
                        <div class="flex space-x-4">
                            <button class="text-gray-600 hover:text-red-600 transition-colors"><i data-lucide="video" class="w-5 h-5"></i></button>
                            <button class="text-gray-600 hover:text-red-600 transition-colors"><i data-lucide="phone" class="w-5 h-5"></i></button>
                            <button class="text-gray-600 hover:text-red-600 transition-colors" data-action="close-chat-window"><i data-lucide="more-horizontal" class="w-5 h-5"></i></button>
                        </div>
                    </div>
                    <div class="flex-1 p-4 overflow-y-auto">
                        ${messages.map(msg => `
                            <div class="flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'} mb-2">
                                <div class="p-3 rounded-xl max-w-[70%] ${msg.sender === 'You' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-800'}">
                                    ${msg.text}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="p-4 border-t border-gray-200 bg-white rounded-b-xl flex space-x-3">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            class="flex-1 p-3 rounded-full bg-gray-100 focus:outline-none"
                        />
                        <button class="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors">
                            <i data-lucide="send" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            `;
        };

        chatModal.innerHTML = `
            <div class="flex justify-between items-center p-4 bg-gray-100 border-b border-gray-200">
                <h2 class="text-xl font-bold">Chats</h2>
                <button data-action="close-chat" class="text-gray-500 hover:text-red-600 transition-colors">
                    <i data-lucide="more-horizontal" class="w-6 h-6"></i>
                </button>
            </div>
            ${selectedChat ? renderSingleChat() : renderChatList()}
        `;
        
        const closeButton = chatModal.querySelector('[data-action="close-chat"]');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                isChatOpen = false;
                renderApp();
            });
        }
        
        const closeChatWindowButton = chatModal.querySelector('[data-action="close-chat-window"]');
        if (closeChatWindowButton) {
            closeChatWindowButton.addEventListener('click', () => {
                selectedChat = null;
                renderApp();
            });
        }

        chatModal.querySelectorAll('.chat-list-item').forEach(item => {
            item.addEventListener('click', () => {
                const chatId = parseInt(item.dataset.chatId, 10);
                selectedChat = mockChats.find(chat => chat.id === chatId);
                renderApp();
            });
        });
        
        return chatModal;
    };

    // --- Main Rendering Function ---
    const renderApp = () => {
        try {
            // Render the sidebar and main content
            const sidebar = renderSidebar();
            const mainContent = document.createElement('main');
            mainContent.className = 'flex-1 p-4 md:p-8 md:ml-64 mb-16 md:mb-0';
    
            let pageContent;
            switch (currentPage) {
                case 'feed':
                    pageContent = renderFeedPage();
                    break;
                case 'explore':
                    pageContent = renderExplorePage();
                    break;
                case 'create':
                    pageContent = renderCreatePage();
                    break;
                case 'notifications':
                    pageContent = renderNotificationsPage();
                    break;
                case 'profile':
                    pageContent = renderProfilePage();
                    break;
                default:
                    pageContent = renderFeedPage();
            }
    
            mainContent.appendChild(pageContent);
            
            appRoot.innerHTML = '';
            appRoot.appendChild(sidebar);
            appRoot.appendChild(mainContent);
    
            if (isChatOpen) {
                const chatModal = renderChatWindow();
                appRoot.appendChild(chatModal);
            }
            
        } catch (error) {
            console.error('Error rendering application:', error);
            const errorDiv = document.createElement('div');
            errorDiv.className = 'text-center p-8 text-red-600';
            errorDiv.textContent = 'An error occurred. Please check the console for details.';
            appRoot.appendChild(errorDiv);
        } finally {
            // This is the key change: call createIcons() once after all content is rendered.
            lucide.createIcons();
        }
    };
    
    // Initial render
    renderApp();
});