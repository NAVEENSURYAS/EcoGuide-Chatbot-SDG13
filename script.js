function sendMessage() {
    let inputBox = document.getElementById("userInput");
    let message = inputBox.value.toLowerCase();
    let chat = document.getElementById("chat");

    if (message === "") return;

    chat.innerHTML += `<div class="user"><b>You:</b> ${message}</div>`;

    let response = "";

    // AI Intent Detection Logic
    if (message.includes("plastic") || message.includes("waste")) {
        response = "To reduce plastic waste, avoid single-use plastics and use reusable bags and bottles.";
    } 
    else if (message.includes("recycle")) {
        response = "Separate wet and dry waste. Recycle paper, metal, and plastic through authorized centers.";
    } 
    else if (message.includes("eco") || message.includes("environment")) {
        response = "Choose eco-friendly products with minimal packaging and sustainability labels.";
    } 
    else if (message.includes("climate") || message.includes("carbon")) {
        response = "Use public transport, save electricity, and recycle to reduce your carbon footprint.";
    } 
    else {
        response = "I can help you with climate-friendly products, recycling, and waste reduction tips.";
    }

    chat.innerHTML += `<div class="bot"><b>EcoGuide AI:</b> ${response}</div>`;
    chat.scrollTop = chat.scrollHeight;
    inputBox.value = "";
}
S