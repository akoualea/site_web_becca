// Fichier : chatbot.js (Version finale pour la liste de suggestions)

document.addEventListener("DOMContentLoaded", () => {
    // URL de votre serveur Flask
    const SERVER_URL = "http://127.0.0.1:5000";

    // Sélection des éléments DU WIDGET
    const chatContainer = document.getElementById("chat-container");
    const chatOpener = document.getElementById("chat-opener");
    const chatMessages = document.getElementById("chat-messages");
    const suggestionList = document.getElementById("suggestion-list");

    // Vérification pour s'assurer que TOUS les éléments existent
    if (!chatOpener || !chatContainer || !chatMessages || !suggestionList) {
        console.error("Éléments du widget de chat introuvables. Vérifiez les ID (chat-opener, chat-container, chat-messages, suggestion-list) dans votre HTML.");
        return; // Arrête le script si un élément crucial manque
    }

    // --- GESTION DE L'OUVERTURE / FERMETURE DU WIDGET ---
    chatOpener.addEventListener("click", () => {
        chatContainer.classList.toggle("open");
        chatOpener.classList.toggle("open");
    });

    // --- GESTION DES CLICS SUR LES SUGGESTIONS ---
    suggestionList.addEventListener("click", (event) => {
        const clickedItem = event.target.closest(".suggestion-item");
        if (clickedItem && clickedItem.dataset.question) {
            sendMessage(clickedItem.dataset.question);
        }
    });

    // --- Fonctions pour gérer l'affichage des messages ---
    function addMessage(text, sender, imagesUrl = null) { /* ... votre fonction existante ... */ }
    function showTypingIndicator() { /* ... votre fonction existante ... */ }
    function hideTypingIndicator() { /* ... votre fonction existante ... */ }

    async function sendMessage(question) {
        if (!question) return;

        addMessage(question, "user");
        showTypingIndicator();
        suggestionList.style.pointerEvents = 'none'; // Empêche de cliquer à nouveau pendant la réponse

        try {
            const response = await fetch(`${SERVER_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: question }),
            });
            const data = await response.json();
            hideTypingIndicator();

            if (data.steps) {
                // ... votre logique pour gérer les 'steps' ...
            } else {
                addMessage(data.response, "bot");
            }
        } catch (error) {
            console.error("Erreur de communication avec le serveur:", error);
            hideTypingIndicator();
            addMessage("Oups, une erreur est survenue.", "bot");
        } finally {
            suggestionList.style.pointerEvents = 'auto'; // Réactive les clics
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    // Message de bienvenue initial
    addMessage("Bonjour ! Je suis l'assistant Becca.", "bot");
});