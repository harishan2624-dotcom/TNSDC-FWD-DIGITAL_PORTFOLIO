// Get DOM elements

const chatBody = document.getElementById('chatBody');

const messageInput = document.getElementById('messageInput');

// Predefined chatbot responses

const botResponses = {

    'hello': 'Hi there! How can I assist you today?',

    'how are you': 'I’m just a bunch of code, but I’m doing great! How about you?',

    'help': 'I’m here to help! Try asking about the weather, time, or just say "hi"!',

    'weather': 'I don’t have real-time weather data, but it’s probably sunny somewhere! Want to tell me about your local weather?',

    'time': `The current time is ${new Date().toLocaleTimeString()}. What's on your schedule?`,

    'bye': 'Goodbye! Come back anytime!',

    'default': 'Hmm, I’m not sure how to respond to that. Try saying "hello", "help", or "weather"!'

};

// Function to send a message

function sendMessage() {

    const messageText = messageInput.value.trim().toLowerCase();

    

    if (messageText === '') return; // Prevent empty messages

    

    // Add user message

    addMessage('user', messageText, 'You');

    

    // Get bot response

    const botReply = botResponses[messageText] || botResponses['default'];

    

    // Add bot message with a slight delay for realism

    setTimeout(() => {

        addMessage('bot', botReply, 'Bot');

    }, 500);

    

    // Clear input

    messageInput.value = '';

}

// Function to add a message to the chat body

function addMessage(sender, text, label) {

    const messageDiv = document.createElement('div');

    messageDiv.classList.add('message', sender);

    

    const contentDiv = document.createElement('div');

    contentDiv.classList.add('content');

    contentDiv.textContent = text;

    

    const timestampDiv = document.createElement('div');

    timestampDiv.classList.add('timestamp');

    const now = new Date();

    timestampDiv.textContent = `${label} - ${now.toLocaleTimeString()}`;

    

    messageDiv.appendChild(timestampDiv);

    messageDiv.appendChild(contentDiv);

    

    // Append message to chat body

    chatBody.appendChild(messageDiv);

    

    // Scroll to the bottom

    chatBody.scrollTop = chatBody.scrollHeight;

}

// Send message on Enter key press

messageInput.addEventListener('keypress', (e) => {

    if (e.key === 'Enter') {

        sendMessage();

    }

});

// Initialize with a welcome message

addMessage('bot', 'Hello! I’m your friendly chatbot. Try saying "hello", "help", or "weather"!', 'Bot');