// 1. Relógio em tempo real na Top Bar
function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);

// 2. Playground Interativo
const labInput = document.getElementById('labInput');
const labOutput = document.getElementById('labOutput');

labInput.addEventListener('input', () => {
    try {
        const value = labInput.value.trim();
        if (value === "") {
            labOutput.innerText = "// O resultado aparecerá aqui";
            return;
        }
        const result = eval(value);
        labOutput.innerText = `>> ${result}`;
    } catch (e) {
        labOutput.innerText = "// Expressão incompleta...";
    }
});

// 3. Sistema de Busca
document.getElementById('opSearch').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.operator-card');
    
    cards.forEach(card => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(term) ? 'block' : 'none';
    });
});

// 4. Função de Copiar Código
function copyCode(btn) {
    const code = btn.previousElementSibling.innerText;
    navigator.clipboard.writeText(code);
    
    const originalText = btn.innerText;
    btn.innerText = "Copiado!";
    btn.style.background = "#7ee787";
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "var(--primary)";
    }, 2000);
}

// 5. Scroll Suave Ativo (Melhoria visual da Sidebar)
const links = document.querySelectorAll('.nav-link');
links.forEach(link => {
    link.addEventListener('click', (e) => {
        links.forEach(l => l.style.color = '#8b949e');
        e.target.style.color = 'var(--primary)';
    });
});