function sendMessage() {

   const input = document.getElementById("message");

   const message = input.value.trim();

   if (message === "") {
       return;
   }

   addUserMessage(message);

   input.value = "";

   setTimeout(() => {

       const response = chatbotResponse(message);

       addBotMessage(response);

   }, 500);
}


function addUserMessage(message) {

   const chat = document.getElementById("chat");

   chat.innerHTML += `
       <div class="user-message">
           ${message}
       </div>
   `;

   chat.scrollTop = chat.scrollHeight;
}


function addBotMessage(message) {

   const chat = document.getElementById("chat");

   chat.innerHTML += `
       <div class="bot-message">
           ${message}
       </div>
   `;

   chat.scrollTop = chat.scrollHeight;
}


function chatbotResponse(message) {

   message = message.toLowerCase();

   if (message.includes("oi") ||
       message.includes("olá") ||
       message.includes("ola")) {

       return "Olá!  Como posso ajudar?";
   }

   if (message.includes("serviço") ||
       message.includes("servicos")) {

       return `
           Oferecemos:<br>
            Desenvolvimento de sistemas<br>
            Aplicativos<br>
            Sites<br>
            APIs
       `;
   }

   if (message.includes("preço") ||
       message.includes("preco")) {

       return "Nossos projetos começam a partir de R$ 900.";
   }

   if (message.includes("orçamento") ||
       message.includes("orcamento") ||
       message.includes("orçar") ||
       message.includes("orcar")) {

       return "Claro! Vou encaminhar você para nosso setor comercial.";
   }

   if (message.includes("contato")) {

       return "Você pode falar com nosso setor comercial pelo WhatsApp ou Instagram.";
   }

   if (message.includes("horário") ||
       message.includes("horario")) {

       return "Nosso atendimento funciona das 8h às 18h.";
   }

   if (message.includes("onde") ||
       message.includes("local") ||
       message.includes("endereço") ||
       message.includes("endereco")) {

       return "Estamos localizados na Av. Paulista, 1000 - São Paulo, SP.";
   }

   return "Desculpe, ainda não entendi. Você pode perguntar sobre nossos serviços, preços, orçamento ou contato.";
}