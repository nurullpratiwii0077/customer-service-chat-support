
// Mengambil elemen HTML
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatBox = document.getElementById("chatBox");

// Fungsi mengirim pesan
function sendMessage(message) {

    if (message.trim() === "") {
        return;
    }

    // Membuat elemen pesan
    const newMessage = document.createElement("div");

    newMessage.classList.add("message", "agent");
    newMessage.textContent = message;

    // Menampilkan pesan
    chatBox.appendChild(newMessage);

    // Mengatur posisi chat ke pesan terbaru
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Mengirim pesan melalui input
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = messageInput.value;

    sendMessage(message);

    // Mengosongkan input
    messageInput.value = "";

});

// Fungsi balasan cepat
function quickReply(message) {

    sendMessage(message);

}
