// public/script.js
// Explicação: Este arquivo contém a lógica do frontend.
// 1. Alternância de Tema (Interação simples Missão 1).
// 2. Fetch e Renderização dos dados (Integração Full Stack Missão 10).
// 3. Simulação da Visualização Gráfica (Competência Missão 3 - Chart.js).

document.addEventListener('DOMContentLoaded', () => {

    const missoesContainer = document.getElementById('missoes-container');
    const themeToggle = document.getElementById('theme-toggle');

    // --- 1. Lógica de Alternância de Tema (Missão 1) ---
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // Altera o ícone do botão (Melhora a UX)
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // Simulação da interatividade da Missão 2 (Alerta de boas-vindas)
    alert("Bem-vindo(a) à Trilha de Evolução Full Stack!");

    // --- 2. Fetch e Renderização (Missão 5 e 10 - Integração Full Stack) ---

    // Explicação: Faz uma requisição GET para o endpoint da API no Node.js (server.js)
    async function fetchAndRenderMissoes() {
        try {
            // Requisição usando fetch() (Missão 5)
            const response = await fetch('/api/missoes'); 
            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status}. Verifique o CORS e o servidor.`);
            }
            const missoes = await response.json();

            // Limpa a mensagem de carregamento
            missoesContainer.innerHTML = ''; 

            // Renderiza o conteúdo dinamicamente (Missão 4)
            missoes.forEach(missao => {
                const card = document.createElement('div');
                card.classList.add('missao-card');

                // Define a cor da borda do card dinamicamente
                card.style.borderLeftColor = missao.cor;

                // Mapeia o array de tecnologias para uma string de itens HTML
                const tecnologiasHTML = missao.tecnologias.map(tech => `<li>${tech}</li>`).join('');

                card.innerHTML = `
                    <h3>${missao.titulo}</h3>
                    <span class="badge" style="background-color: ${missao.cor};">${missao.badge}</span>
                    <h4>Tema Central: ${missao.tema}</h4>
                    <p><strong>Aprendizado Chave:</strong> ${missao.aprendizado}</p>
                    <h4>Tecnologias Utilizadas:</h4>
                    <ul class="tecnologias-list">
                        ${tecnologiasHTML}
                    </ul>
                `;
                missoesContainer.appendChild(card);
            });

            // Chama a simulação do gráfico
            simularDashboardChart();

        } catch (error) {
            console.error('Erro ao buscar as missões:', error);
            missoesContainer.innerHTML = `<p class="error-message">Falha na Integração Full Stack. ${error.message}</p>`;
        }
    }

    // --- 3. Simulação do Dashboard Gráfico (Missão 3 - Chart.js) ---
    function simularDashboardChart() {
        const ctx = document.getElementById('feedbackChart');

        // Dados simulados baseados na Missão 3 (distribuição de notas)
        const data = {
            labels: ['Nota 1', 'Nota 2', 'Nota 3', 'Nota 4', 'Nota 5 (Ótimo)'],
            datasets: [{
                label: 'Distribuição de Feedbacks (Simulação Missão 3)',
                data: [5, 12, 30, 45, 80], // Frequência das notas
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)', 'rgba(255, 159, 64, 0.6)', 
                    'rgba(255, 205, 86, 0.6)', 'rgba(75, 192, 192, 0.6)', 
                    'rgba(54, 162, 235, 0.6)'
                ],
                borderWidth: 1
            }]
        };

        new Chart(ctx, {
            type: 'bar', // Tipo de gráfico de barras
            data: data,
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // Inicia o processo de carregamento dos dados
    fetchAndRenderMissoes();
});