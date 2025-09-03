// Sample data
const conversations = [
    {
        wa_id: '+123457890',
        name: 'Anamika NP',
        avatar: 'AN',
        lastMessage: 'Hey, Are you friend of roshan ?',
        lastMessageTime: '2:30 PM',
        unreadCount: 2,
        messages: [
            {
                id: 1,
                text: 'Hey there!',
                timestamp: '2024-01-15T14:20:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Hi John! How are you?',
                timestamp: '2024-01-15T14:25:00Z',
                sender: 'me',
                status: 'delivered'
            },
            {
                id: 3,
                text: 'I\'m doing great, thanks for asking!',
                timestamp: '2024-01-15T14:28:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Hey, how are you doing?',
                timestamp: '2024-01-15T14:30:00Z',
                sender: 'user',
                status: 'delivered'
            }
        ]
    },
    {
        wa_id: '+1987654822',
        name: 'Radhika ',
        avatar: 'R',
        lastMessage: 'Ye kya hai',
        lastMessageTime: '1:45 PM',
        unreadCount: 0,
        messages: [
            {
                id: 1,
                text: 'Are we still meeting tomorrow?',
                timestamp: '2024-01-15T13:40:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 2,
                text: 'Yes, absolutely! 10 AM at the coffee shop',
                timestamp: '2024-01-15T13:42:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 3,
                text: 'Perfect, thanks!',
                timestamp: '2024-01-15T13:43:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 4,
                text: 'See you tomorrow!',
                timestamp: '2024-01-15T13:45:00Z',
                sender: 'user',
                status: 'read'
            }
        ]
    },
    {
        wa_id: '+155666777',
        name: 'Wilson Pvt. Ltd,.',
        avatar: 'W',
        lastMessage: 'Thanks for the help!',
        lastMessageTime: '12:15 PM',
        unreadCount: 1,
        messages: [
            {
                id: 1,
                text: 'Can you help me with the project?',
                timestamp: '2024-01-15T12:10:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Of course! What do you need?',
                timestamp: '2024-01-15T12:12:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 3,
                text: 'Just need to review the requirements',
                timestamp: '2024-01-15T12:13:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Thanks for the help!',
                timestamp: '2024-01-15T12:15:00Z',
                sender: 'user',
                status: 'sent'
            }
        ]
    },
    {
        wa_id: '+123456790',
        name: 'Harsh',
        avatar: 'H',
        lastMessage: 'mene msg nhi kia',
        lastMessageTime: '2:30 PM',
        unreadCount: 2,
        messages: [
            {
                id: 1,
                text: 'Hey there!',
                timestamp: '2024-01-15T14:20:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Hi John! How are you?',
                timestamp: '2024-01-15T14:25:00Z',
                sender: 'me',
                status: 'delivered'
            },
            {
                id: 3,
                text: 'I\'m doing great, thanks for asking!',
                timestamp: '2024-01-15T14:28:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Hey, how are you doing?',
                timestamp: '2024-01-15T14:30:00Z',
                sender: 'user',
                status: 'delivered'
            }
        ]
    },
    {
        wa_id: '+1887654321',
        name: 'Badal',
        avatar: 'B',
        lastMessage: 'See you tomorrow!',
        lastMessageTime: '1:45 PM',
        unreadCount: 0,
        messages: [
            {
                id: 1,
                text: 'Are we still meeting tomorrow?',
                timestamp: '2024-01-15T13:40:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 2,
                text: 'Yes, absolutely! 10 AM at the coffee shop',
                timestamp: '2024-01-15T13:42:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 3,
                text: 'Perfect, thanks!',
                timestamp: '2024-01-15T13:43:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 4,
                text: 'See you tomorrow!',
                timestamp: '2024-01-15T13:45:00Z',
                sender: 'user',
                status: 'read'
            }
        ]
    },
    {
        wa_id: '+1555666797',
        name: 'Milk Wala',
        avatar: 'MW',
        lastMessage: 'okk',
        lastMessageTime: '12:15 PM',
        unreadCount: 1,
        messages: [
            {
                id: 1,
                text: 'Can you help me with the project?',
                timestamp: '2024-01-15T12:10:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Of course! What do you need?',
                timestamp: '2024-01-15T12:12:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 3,
                text: 'Just need to review the requirements',
                timestamp: '2024-01-15T12:13:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Thanks for the help!',
                timestamp: '2024-01-15T12:15:00Z',
                sender: 'user',
                status: 'sent'
            }
        ]
    },
    {
        wa_id: '+1234567890',
        name: 'Aunty Ji',
        avatar: 'AN',
        lastMessage: 'achha',
        lastMessageTime: '2:30 PM',
        unreadCount: 2,
        messages: [
            {
                id: 1,
                text: 'Hey there!',
                timestamp: '2024-01-15T14:20:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Hi John! How are you?',
                timestamp: '2024-01-15T14:25:00Z',
                sender: 'me',
                status: 'delivered'
            },
            {
                id: 3,
                text: 'I\'m doing great, thanks for asking!',
                timestamp: '2024-01-15T14:28:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Hey, how are you doing?',
                timestamp: '2024-01-15T14:30:00Z',
                sender: 'user',
                status: 'delivered'
            }
        ]
    },
    {
        wa_id: '+1987654321',
        name: 'Shivam',
        avatar: 'S',
        lastMessage: 'thik hai aaja',
        lastMessageTime: '1:45 PM',
        unreadCount: 0,
        messages: [
            {
                id: 1,
                text: 'Are we still meeting tomorrow?',
                timestamp: '2024-01-15T13:40:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 2,
                text: 'Yes, absolutely! 10 AM at the coffee shop',
                timestamp: '2024-01-15T13:42:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 3,
                text: 'Perfect, thanks!',
                timestamp: '2024-01-15T13:43:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 4,
                text: 'See you tomorrow!',
                timestamp: '2024-01-15T13:45:00Z',
                sender: 'user',
                status: 'read'
            }
        ]
    },
    {
        wa_id: '+1555666777',
        name: 'Wilson Pvt. Ltd,.',
        avatar: 'W',
        lastMessage: 'Thanks for the help!',
        lastMessageTime: '12:15 PM',
        unreadCount: 1,
        messages: [
            {
                id: 1,
                text: 'Can you help me with the project?',
                timestamp: '2024-01-15T12:10:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Of course! What do you need?',
                timestamp: '2024-01-15T12:12:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 3,
                text: 'Just need to review the requirements',
                timestamp: '2024-01-15T12:13:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Thanks for the help!',
                timestamp: '2024-01-15T12:15:00Z',
                sender: 'user',
                status: 'sent'
            }
        ]
    },
    {
        wa_id: '+1134567890',
        name: 'Harsh',
        avatar: 'H',
        lastMessage: 'Hey, how are you doing?',
        lastMessageTime: '2:30 PM',
        unreadCount: 2,
        messages: [
            {
                id: 1,
                text: 'Hey there!',
                timestamp: '2024-01-15T14:20:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Hi John! How are you?',
                timestamp: '2024-01-15T14:25:00Z',
                sender: 'me',
                status: 'delivered'
            },
            {
                id: 3,
                text: 'I\'m doing great, thanks for asking!',
                timestamp: '2024-01-15T14:28:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Hey, how are you doing?',
                timestamp: '2024-01-15T14:30:00Z',
                sender: 'user',
                status: 'delivered'
            }
        ]
    },
    {
        wa_id: '+1985654321',
        name: 'Badal',
        avatar: 'B',
        lastMessage: 'See you tomorrow!',
        lastMessageTime: '1:45 PM',
        unreadCount: 0,
        messages: [
            {
                id: 1,
                text: 'Are we still meeting tomorrow?',
                timestamp: '2024-01-15T13:40:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 2,
                text: 'Yes, absolutely! 10 AM at the coffee shop',
                timestamp: '2024-01-15T13:42:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 3,
                text: 'Perfect, thanks!',
                timestamp: '2024-01-15T13:43:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 4,
                text: 'See you tomorrow!',
                timestamp: '2024-01-15T13:45:00Z',
                sender: 'user',
                status: 'read'
            }
        ]
    },
    {
        wa_id: '+1555876777',
        name: 'Milk Wala',
        avatar: 'MW',
        lastMessage: 'okk',
        lastMessageTime: '12:15 PM',
        unreadCount: 1,
        messages: [
            {
                id: 1,
                text: 'Can you help me with the project?',
                timestamp: '2024-01-15T12:10:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 2,
                text: 'Of course! What do you need?',
                timestamp: '2024-01-15T12:12:00Z',
                sender: 'me',
                status: 'read'
            },
            {
                id: 3,
                text: 'Just need to review the requirements',
                timestamp: '2024-01-15T12:13:00Z',
                sender: 'user',
                status: 'read'
            },
            {
                id: 4,
                text: 'Thanks for the help!',
                timestamp: '2024-01-15T12:15:00Z',
                sender: 'user',
                status: 'sent'
            }
        ]
    }
];

let selectedChat = null;
let isMobile = window.innerWidth <= 768;

// DOM Elements
const chatList = document.getElementById('chatList');
const searchInput = document.getElementById('searchInput');
const chatArea = document.getElementById('chatArea');
const welcomeScreen = document.getElementById('welcomeScreen');
const chatInterface = document.getElementById('chatInterface');
const messagesContainer = document.getElementById('messagesContainer');
const backButton = document.getElementById('backButton');
const sidebar = document.getElementById('sidebar');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// Utility functions
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString();
    }
}

function getStatusIcon(status) {
    switch (status) {
        case 'sent':
            return `<svg class="status-icon status-sent" viewBox="0 0 16 16">
                        <path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/>
                        <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/>
                    </svg>`;
        case 'delivered':
            return `<svg class="status-icon status-delivered" viewBox="0 0 16 16">
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05L6.08 11.98a.75.75 0 0 1-1.07.02l-1.99-1.99A.75.75 0 0 1 4.09 8.9l1.45 1.45 5.43-5.38z"/>
                    </svg>`;
        case 'read':
            return `<svg class="status-icon status-read" viewBox="0 0 16 16">
                        <path d="M4.97 7.03a.75.75 0 0 1 1.06 0l1.47 1.47 3.5-3.5a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 0 1 0-1.06z"/>
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05L6.08 11.98a.75.75 0 0 1-1.07.02l-1.99-1.99A.75.75 0 0 1 4.09 8.9l1.45 1.45 5.43-5.38z"/>
                    </svg>`;
        default:
            return '';
    }
}

// Render chat list
function renderChatList(chatData = conversations) {
    chatList.innerHTML = '';

    chatData.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${selectedChat?.wa_id === chat.wa_id ? 'active' : ''}`;
        chatItem.innerHTML = `
                    <div class="avatar">${chat.avatar}</div>
                    <div class="chat-info">
                        <div class="chat-header">
                            <div class="chat-name">${chat.name}</div>
                            <div class="chat-time">${chat.lastMessageTime}</div>
                        </div>
                        <div class="chat-preview">
                            <div class="last-message">${chat.lastMessage}</div>
                            ${chat.unreadCount > 0 ? `<div class="unread-badge">${chat.unreadCount}</div>` : ''}
                        </div>
                    </div>
                `;

        chatItem.addEventListener('click', () => selectChat(chat));
        chatList.appendChild(chatItem);
    });
}

// Select chat
function selectChat(chat) {
    selectedChat = chat;
    renderChatList(); // Re-render to update active state
    showChatInterface(chat);

    if (isMobile) {
        sidebar.classList.add('hidden');
        chatArea.classList.add('active');
    }
}

// Show chat interface
function showChatInterface(chat) {
    welcomeScreen.style.display = 'none';
    chatInterface.style.display = 'flex';

    // Update chat header
    document.getElementById('chatAvatar').textContent = chat.avatar;
    document.getElementById('contactName').textContent = chat.name;
    document.getElementById('contactNumber').textContent = chat.wa_id;

    renderMessages(chat.messages);
}

// Render messages
function renderMessages(messages) {
    messagesContainer.innerHTML = '';

    messages.forEach((message, index) => {
        const showDate = index === 0 || formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp);

        if (showDate) {
            const dateSeparator = document.createElement('div');
            dateSeparator.className = 'date-separator';
            dateSeparator.innerHTML = `<span class="date-label">${formatDate(message.timestamp)}</span>`;
            messagesContainer.appendChild(dateSeparator);
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.sender === 'me' ? 'sent' : 'received'}`;
        messageDiv.innerHTML = `
                    <div class="message-bubble">
                        <div class="message-text">${message.text}</div>
                        <div class="message-meta">
                            <span class="message-time">${formatTime(message.timestamp)}</span>
                            ${message.sender === 'me' ? getStatusIcon(message.status) : ''}
                        </div>
                    </div>
                `;
        messagesContainer.appendChild(messageDiv);
    });

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredChats = conversations.filter(chat =>
        chat.name.toLowerCase().includes(searchTerm) ||
        chat.wa_id.includes(searchTerm)
    );
    renderChatList(filteredChats);
});

// Back button functionality
backButton.addEventListener('click', () => {
    if (isMobile) {
        sidebar.classList.remove('hidden');
        chatArea.classList.remove('active');
    }
});

// Send message functionality
function sendMessage() {
    const text = messageInput.value.trim();
    if (text && selectedChat) {
        const newMessage = {
            id: selectedChat.messages.length + 1,
            text: text,
            timestamp: new Date().toISOString(),
            sender: 'me',
            status: 'sent'
        };

        selectedChat.messages.push(newMessage);
        selectedChat.lastMessage = text;
        selectedChat.lastMessageTime = formatTime(new Date().toISOString());

        renderMessages(selectedChat.messages);
        renderChatList(); // Update chat list with new last message
        messageInput.value = '';
    }
}

sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 768;

    if (!isMobile) {
        sidebar.classList.remove('hidden');
        chatArea.classList.remove('active');
    }
});

// Initialize the app
renderChatList();