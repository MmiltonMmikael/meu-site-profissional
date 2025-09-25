// script.js

// Inicializar EmailJS (adicione suas chaves reais)
emailjs.init("sua_public_key"); // Substitua pela sua Public Key

// Função para rolar até a seção de serviços
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Funções para mostrar e esconder os botões de contato
const serviceNames = {
    1: "Sistema Básico Front-end",
    2: "Sistema Front-end e Back-end"
};

function selectService(serviceId) {
    const serviceBoxes = document.querySelectorAll('.service-box');
    const contactButtons = document.querySelectorAll('.contact-button');

    // Esconde todos os botões e remove a seleção de todas as caixas
    contactButtons.forEach(button => button.classList.add('hidden'));
    serviceBoxes.forEach(box => box.classList.remove('selected'));

    // Mostra o botão e adiciona a seleção na caixa do serviço clicado
    const selectedButton = document.getElementById(`button-${serviceId}`);
    const selectedBox = document.querySelector(`.service-box:nth-child(${serviceId})`);
    
    if (selectedButton) {
        selectedButton.classList.remove('hidden');
        if (selectedBox) {
            selectedBox.classList.add('selected');
        }
    }
}

// Função para rolar até a seção de contato e exibir o serviço selecionado
function redirectToContact(serviceId) {
    const contactSection = document.getElementById('contact');
    const selectedServiceElement = document.getElementById('selected-service');
    const serviceTypeInput = document.getElementById('service-type');
    
    if (contactSection && selectedServiceElement) {
        const serviceName = serviceNames[serviceId];
        selectedServiceElement.textContent = `Você selecionou: ${serviceName}. Por favor, preencha o formulário abaixo para continuarmos.`;
        
        // Preenche o campo oculto se existir
        if (serviceTypeInput) {
            serviceTypeInput.value = serviceName;
        }
        
        contactSection.classList.remove('hidden');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Função para exibir ou esconder a seta de voltar ao topo
window.addEventListener('scroll', function() {
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        if (window.scrollY > 300) {
            backToTopButton.classList.remove('hidden');
        } else {
            backToTopButton.classList.add('hidden');
        }
    }
});

// Ação de envio do formulário usando EmailJS
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // SUBSTITUA AS VARIÁVEIS ABAIXO COM AS SUAS CHAVES DO EMAILJS
            const serviceID = 'service_s406khc'; 
            const templateID = 'template_qr0jnwo'; // NOME CORRIGIDO
            const publicKey = 'FYbQK5BUgQfnSq7X3';
            
            emailjs.sendForm(serviceID, templateID, this, publicKey)
                .then(() => {
                    alert('Sua mensagem foi enviada com sucesso!');
                    this.reset();
                }, (err) => {
                    alert('Falha ao enviar a mensagem. Tente novamente mais tarde ou use o WhatsApp.');
                    console.error('Falha no envio:', err);
                });
        });
    }
});

// Função para voltar aos serviços (corrigida)
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    const contactSection = document.getElementById('contact');
    
    if (contactSection) {
        contactSection.classList.add('hidden');
    }
    
    if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
}