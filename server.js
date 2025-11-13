// server.js
// Explicação: Este é o backend da aplicação, construído com Node.js e o framework Express.
// Ele é responsável por duas coisas principais:
// 1. Servir os arquivos estáticos (HTML, CSS, JS) do frontend.
// 2. Fornecer os dados da "Trilha de Evolução" (Missões) através de uma API REST.

const express = require('express');
const path = require('path');
const app = express();
const port = 3000; // Porta padrão para o Replit rodar

// --- Dados das Missões (Simulação de um Banco de Dados) ---
// Explicação: Este array simula a recuperação de dados do conteúdo da disciplina.
const missoes = [
    {
        id: 1,
        titulo: 'Missão 1: Portal DevStart 🚀',
        tema: 'Identidade Digital e Frontend Básico',
        aprendizado: 'Construção de **estruturas HTML semânticas** e aplicação de **CSS (Flexbox)** para um layout responsivo. Introdução ao **JavaScript** para interações simples.',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
        badge: 'Primeiros Códigos',
        fase: 'Frontend Core',
        cor: '#007bff'
    },
    {
        id: 2,
        titulo: 'Missão 2: ToDo Heroes 📋',
        tema: 'CRUD no Frontend e LocalStorage',
        aprendizado: 'Desenvolvimento de um **CRUD (Create, Read, Update, Delete)**. Uso de **LocalStorage** para persistência de dados. Essencial para manipular o **DOM** dinamicamente.',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
        badge: 'Organizador de Missões',
        fase: 'Frontend Core',
        cor: '#28a745'
    },
    {
        id: 3,
        titulo: 'Missão 3: Feedback Radar 📊',
        tema: 'Visualização de Dados e UX',
        aprendizado: 'Coleta e visualização de dados. Uso da biblioteca **Chart.js** para criar um dashboard gráfico. Foco em **Experiência do Usuário (UX)** e formulários.',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'UX'],
        badge: 'Radar UX',
        fase: 'Frontend Avançado',
        cor: '#ffc107'
    },
    {
        id: 4,
        titulo: 'Missão 4: MarketFinder 🛒',
        tema: 'Renderização Dinâmica e Filtros',
        aprendizado: 'Trabalho avançado com **Arrays de Objetos em JavaScript**. Implementação de um sistema de **filtros** e **renderização dinâmica** de um catálogo de serviços.',
        tecnologias: ['HTML5', 'CSS3 (Grid/Flexbox)', 'JavaScript (Arrays e DOM)'],
        badge: 'Explorador de Mercados',
        fase: 'Frontend Avançado',
        cor: '#dc3545'
    },
    {
        id: 5,
        titulo: 'Missão 5: CloudConnect ☁️',
        tema: 'Conexão com API Externa (CRUD)',
        aprendizado: 'Primeira conexão com um serviço real (Airtable) usando **API REST**. Prática de **Requisições HTTP (fetch)**, manipulação de **JSON** e segurança (**Tokens/Secrets**).',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript (fetch)', 'API REST', 'Airtable'],
        badge: 'Explorador de Nuvens',
        fase: 'Bridge (Frontend/Backend)',
        cor: '#6f42c1'
    },
    {
        id: 6,
        titulo: 'Missão 6: Projeto SCRUM 🧩',
        tema: 'Metodologias Ágeis',
        aprendizado: 'Introdução ao gerenciamento de projetos com **SCRUM**. Definição de **Visão de Produto**, **Backlog** e **Histórias de Usuário**.',
        tecnologias: ['SCRUM', 'Kanban', 'Histórias de Usuário'],
        badge: 'Arquiteto Ágil', 
        fase: 'Processo',
        cor: '#fd7e14'
    },
    {
        id: 7,
        titulo: 'Missão 7 (API de Piadas) 😂',
        tema: 'Backend Simples com Node.js/Express',
        aprendizado: 'Configuração do primeiro servidor **backend** com **Node.js/Express**. Criação de um **endpoint GET** simples, retornando dados aleatórios em **JSON**.',
        tecnologias: ['Node.js', 'Express', 'JSON', 'APIs (Rotas)'],
        badge: 'API Comedian',
        fase: 'Backend Core',
        cor: '#e83e8c'
    },
    {
        id: 8,
        titulo: 'Missão 8: O Mestre dos Dados 💾',
        tema: 'API RESTful Completa (CRUD + DB)',
        aprendizado: 'Desenvolvimento de uma API **RESTful completa** com as 5 operações **CRUD**. Conexão e persistência de dados em um **Banco de Dados (AirTable)**. Foco nos verbos HTTP e códigos de status.',
        tecnologias: ['Node.js', 'Express', 'AirTable (DB)', 'CRUD', 'RESTful API'],
        badge: 'Mestre do CRUD',
        fase: 'Backend Avançado',
        cor: '#20c997'
    },
    {
        id: 9,
        titulo: 'Missão 9: O Validador de Senhas 🔒',
        tema: 'Lógica de Negócio e Validação de Dados',
        aprendizado: 'Implementação de **lógica de negócio pura** no backend. Criação de um microsserviço de **validação de dados** (senha). Reforça a importância da validação no lado do servidor.',
        tecnologias: ['Node.js', 'Express', 'Lógica de Negócio', 'Validação'],
        badge: 'Guardião Lógico',
        fase: 'Backend Avançado',
        cor: '#17a2b8'
    },
    {
        id: 10,
        titulo: 'Missão 10: A Grande Conexão 🔗',
        tema: 'Integração Full Stack Completa',
        aprendizado: 'Conexão final entre **Frontend e Backend**. Prática do fluxo de dados completo (**Full Stack**), gerenciamento de estado assíncrono e resolução de problemas de integração (**CORS**).',
        tecnologias: ['Full Stack', 'CORS', 'Integração de APIs', 'Data Flow'],
        badge: 'Engenheiro Full Stack',
        fase: 'Integração Final',
        cor: '#000000'
    }
];

// 1. Servir arquivos estáticos (Frontend)
// Mapeia a pasta 'public' para o caminho raiz do servidor.
app.use(express.static(path.join(__dirname, 'public')));

// 2. Rota da API (Backend)
// Endpoint GET /api/missoes que retorna os dados em JSON.
app.get('/api/missoes', (req, res) => {
    res.json(missoes);
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor Full Stack rodando na porta ${port}`);
});

// *NOTA para Replit:*
// Para o Replit funcionar, você precisará de um arquivo 'package.json' 
// na raiz com as dependências 'express' e o script 'start':
// {
//   "name": "fullstack-portfolio",
//   "version": "1.0.0",
//   "main": "server.js",
//   "scripts": {
//     "start": "node server.js"
//   },
//   "dependencies": {
//     "express": "^4.18.2"
//   }
// }