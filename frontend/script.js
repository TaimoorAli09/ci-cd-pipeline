function sendMessage() {
    const input = document.getElementById('userInputarea');
    const chatBox = document.getElementById('chatBox');
    
    if (input.value.trim() !== "") {
        // User message add karna
        const userMsg = document.createElement('p');
        userMsg.innerText = "👤 You: " + input.value;
        chatBox.appendChild(userMsg);
        
        // Input clear karna
        input.value = "";
        
        // Chat box scroll down karna
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}