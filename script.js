// Command Prompt Terminal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const cmdModal = document.getElementById('cmdModal');
    const cmdPromptBtn = document.getElementById('cmdPromptBtn');
    const closeModal = document.getElementById('closeModal');
    const terminalInput = document.getElementById('terminalInput');
    const terminalHistory = document.getElementById('terminalHistory');
    
    // Command list with responses
    const commands = {
        'help': 'Available commands: about, skills, projects, contact, social, clear, help',
        'about': 'I am a technology innovator with a passion for futuristic solutions in AI, blockchain, and cybersecurity. Founder of Finho Tech.',
        'skills': 'My expertise includes: AI/ML, Blockchain, Cybersecurity, IoT, Web Development, and Software Architecture.',
        'projects': 'Recent projects: Neural Nexus (AI platform), ChainSecure (Blockchain), SmartMesh (IoT solution)',
        'contact': 'You can reach me at: macdonaldchigutiro@gmail.com or +44 0773 2750370',
        'social': 'Connect with me on: WhatsApp, Twitter, Facebook, TikTok, LinkedIn, GitHub',
        'clear': function() { terminalHistory.innerHTML = ''; return ''; }
    };
    
    // Open modal when command prompt button is clicked
    cmdPromptBtn.addEventListener('click', function() {
        cmdModal.style.display = 'flex';
        terminalInput.focus();
    });
    
    // Close modal when X button is clicked
    closeModal.addEventListener('click', function() {
        cmdModal.style.display = 'none';
    });
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(event) {
        if (event.target === cmdModal) {
            cmdModal.style.display = 'none';
        }
    });

    // Handle terminal input
    terminalInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            terminalInput.value = '';
            
            // Add the command to history
            const commandElement = document.createElement('div');
            commandElement.textContent = `user@finhotech:~$ ${command}`;
            terminalHistory.appendChild(commandElement);
            
            // Get the response
            let response = 'Command not recognized. Type "help" for available commands.';
            if (commands.hasOwnProperty(command)) {
                if (typeof commands[command] === 'function') {
                    response = commands[command]();
                } else {
                    response = commands[command];
                }
            }
            
            // Add the response to history
            const responseElement = document.createElement('div');
            responseElement.textContent = response;
            terminalHistory.appendChild(responseElement);
            
            // Scroll to bottom
            terminalHistory.scrollTop = terminalHistory.scrollHeight;
        }
    });
});