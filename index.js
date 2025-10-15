const WHATSAPP_LINK = 'https://chat.whatsapp.com/KiekzO8SmyXFf2prJ7VhFa?mode=wwc';
const PIX_KEY = 'cbradesco.pix@gmail.com';
const TWITCH_NICK = '@Eumesmajess_';


function joinWhatsApp() {
window.open(WHATSAPP_LINK, '_blank');
}
document.getElementById('whatsapp-join').addEventListener('click', joinWhatsApp);


document.getElementById('copy-nick').addEventListener('click', () => {
navigator.clipboard.writeText(TWITCH_NICK);
alert('Nick copiado: ' + TWITCH_NICK);
});


document.getElementById('copy-pix').addEventListener('click', () => {
navigator.clipboard.writeText(PIX_KEY);
alert('PIX copiado: ' + PIX_KEY);
});


function addSupporter(name) {
const grid = document.getElementById('support-grid');
const div = document.createElement('div');
div.className = 'sup';
div.innerHTML = `<img src="https://i.pravatar.cc/60?u=${Math.random()}" alt="Apoiador"><div class="name">${name}</div>`;
grid.prepend(div);
}
setTimeout(() => addSupporter('novo_amigo'), 3000);