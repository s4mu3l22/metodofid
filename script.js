const svgs = {
    check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    cross: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    alert: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
    money: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    leaf: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>',
    user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    refresh: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>',
    brain: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path></svg>',
    eye: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    lock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    zap: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    music: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
    book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    smartphone: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    heart_break: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path><path d="M12 2v20M12 12h8"></path></svg>'
};

const quizData = {
    steps: [
        {
            type: 'landing',
            headline: 'SE VOCÊ JÁ FEZ DE TUDO PRA SAIR DAS DÍVIDAS E MESMO ASSIM CONTINUA NO MESMO LUGAR… Esse teste é para você.',
            subheadline: 'Responda em menos de 1 minuto e descubra se você carrega bloqueios financeiros da sua família.',
            cta: 'COMEÇAR O DIAGNÓSTICO AGORA'
        },
        {
            type: 'single_choice',
            question: 'Você é',
            options: [
                { text: 'Homem', icon: svgs.user },
                { text: 'Mulher', icon: svgs.user }
            ]
        },
        {
            type: 'single_choice',
            question: 'Qual a sua idade?',
            options: [
                { text: '18-29 anos', icon: svgs.leaf },
                { text: '30-39 anos', icon: svgs.leaf },
                { text: '40-49 anos', icon: svgs.leaf },
                { text: '50+ anos', icon: svgs.leaf }
            ]
        },
        {
            type: 'single_choice',
            question: 'Você se esforça muito para sair das dívidas, mas sempre surge um imprevisto que te coloca de volta no mesmo lugar?',
            options: [
                { text: 'Sim, sempre acontece algo.', icon: svgs.alert },
                { text: 'Às vezes.', icon: svgs.eye },
                { text: 'Não.', icon: svgs.cross }
            ]
        },
        {
            type: 'single_choice',
            question: 'Você até consegue ganhar dinheiro, mas ele não permanece com você?',
            options: [
                { text: 'O dinheiro entra, mas nunca fica.', icon: svgs.money },
                { text: 'Fica por pouco tempo.', icon: svgs.clock },
                { text: 'Eu tenho estabilidade.', icon: svgs.check }
            ]
        },
        {
            type: 'single_choice',
            question: 'Quando você começa a prosperar, o que costuma acontecer?',
            options: [
                { text: 'Surge um problema inesperado.', icon: svgs.alert },
                { text: 'Aparece uma nova dívida.', icon: svgs.money },
                { text: 'Eu sinto medo de perder tudo.', icon: svgs.brain },
                { text: 'Aparece alguém pedindo ajuda.', icon: svgs.user }
            ]
        },
        {
            type: 'single_choice',
            question: 'Você tem medo de perder dinheiro quando começa a ganhar mais?',
            options: [
                { text: 'Muito.', icon: svgs.alert },
                { text: 'Um pouco.', icon: svgs.eye },
                { text: 'Não.', icon: svgs.cross }
            ]
        },
        {
            type: 'multiple_choice',
            question: 'O QUE SEUS PROBLEMAS COM DINHEIRO TÊM GERADO NA SUA VIDA? (Pode selecionar mais de uma)',
            options: [
                { text: 'Ansiedade constante', icon: svgs.brain },
                { text: 'Noites em claro', icon: svgs.eye },
                { text: 'Brigas em casa', icon: svgs.alert },
                { text: 'Medo do futuro', icon: svgs.lock },
                { text: 'Culpa pela minha condição', icon: svgs.cross },
                { text: 'Vergonha de falar de dinheiro', icon: svgs.user },
                { text: 'Dependência financeira', icon: svgs.lock },
                { text: 'Sensação de estar presa(o) em um ciclo', icon: svgs.refresh }
            ],
            cta: 'Continuar Diagnóstico'
        },
        {
            type: 'info',
            text: 'Você sabia que DÍVIDAS FINANCEIRAS podem atravessar gerações? Quando houveram falências, perdas, heranças injustas, exclusões... isso gera um emaranhamento que trava a sua vida hoje.',
            cta: 'Quero Descobrir Meu Padrão'
        },
        {
            type: 'multiple_choice',
            question: 'Na sua família (pais, avós, bisavós) já houve: (Pode selecionar mais de uma)',
            options: [
                { text: 'Falência ou perda grande de bens', icon: svgs.money },
                { text: 'Dívidas constantes', icon: svgs.refresh },
                { text: 'Brigas por herança', icon: svgs.alert },
                { text: 'Abortos', icon: svgs.cross },
                { text: 'Abandono', icon: svgs.user },
                { text: 'Suicídio', icon: svgs.alert },
                { text: 'Assuntos secretos', icon: svgs.lock },
                { text: 'Fugitivos de Guerra', icon: svgs.eye }
            ],
            cta: 'Continuar'
        },
        {
            type: 'single_choice',
            question: 'Você já percebeu que repete padrões financeiros da sua família?',
            options: [
                { text: 'Sim, é quase idêntico.', icon: svgs.refresh },
                { text: 'Em algumas coisas.', icon: svgs.eye },
                { text: 'Tô percebendo agora.', icon: svgs.brain }
            ]
        },
        {
            type: 'single_choice',
            question: 'Você sente que precisa sofrer, se sacrificar para ter dinheiro?',
            options: [
                { text: 'Sim.', icon: svgs.lock },
                { text: 'Às vezes.', icon: svgs.eye },
                { text: 'Não.', icon: svgs.cross }
            ]
        },
        {
            type: 'single_choice',
            question: 'Mesmo fazendo cursos e planilhas algo invisível sempre te trava?',
            options: [
                { text: 'Sim, é exatamente isso.', icon: svgs.lock },
                { text: 'Às vezes.', icon: svgs.eye },
                { text: 'Não sinto isso.', icon: svgs.cross }
            ]
        },
        {
            type: 'single_choice',
            question: 'Quando decide crescer, investir e cobrar mais, o que acontece?',
            options: [
                { text: 'Travo, adio ou desisto.', icon: svgs.brain },
                { text: 'Desconforto enorme até adoeço.', icon: svgs.alert },
                { text: 'Sigo sem bloqueios.', icon: svgs.check }
            ]
        },
        {
            type: 'single_choice',
            question: 'Sendo completamente honesta(o), você sente que sua vida financeira parece carregar um CARMA… e não uma escolha?',
            options: [
                { text: 'Sim, é exatamente isso.', icon: svgs.lock },
                { text: 'Não quero pensar, mas sinto.', icon: svgs.brain },
                { text: 'Não.', icon: svgs.cross }
            ]
        },
        {
            type: 'loading'
        },
        {
            type: 'result'
        }
    ]
};

let currentStep = 0;
let userAnswers = {};
let selectedMultiple = [];

const rootElement = document.getElementById('quiz-root');

function renderApp() {
    if (rootElement.children.length > 0) {
        rootElement.children[0].classList.remove('slide-up-enter');
        rootElement.children[0].classList.add('fade-exit');
        
        setTimeout(() => {
            buildCurrentStep();
        }, 400);
    } else {
        buildCurrentStep();
    }
}

function buildCurrentStep() {
    const stepData = quizData.steps[currentStep];
    rootElement.innerHTML = '';
    
    const card = document.createElement('div');
    card.className = 'quiz-card slide-up-enter';
    
    switch (stepData.type) {
        case 'landing':
            card.innerHTML = `
                <h1 class="headline">${stepData.headline}</h1>
                <p class="subheadline">${stepData.subheadline}</p>
                <button class="btn-primary" onclick="nextStep()">${stepData.cta}</button>
            `;
            break;
            
        case 'single_choice':
            card.innerHTML = `
                <h2 class="question-text">${stepData.question}</h2>
                <div class="options-container">
                    ${stepData.options.map((opt, index) => `
                        <button class="option-btn" onclick="handleSingleChoice(${currentStep}, '${opt.text}')">
                            ${opt.icon} ${opt.text}
                        </button>
                    `).join('')}
                </div>
            `;
            break;
            
        case 'multiple_choice':
            selectedMultiple = [];
            card.innerHTML = `
                <h2 class="question-text">${stepData.question}</h2>
                <div class="options-container">
                    ${stepData.options.map((opt, index) => `
                        <button class="option-btn" id="multi-opt-${index}" onclick="toggleMultipleChoice(${index}, '${opt.text}')">
                            <span class="check-box"></span>
                            ${opt.icon} ${opt.text}
                        </button>
                    `).join('')}
                </div>
                <div class="multiple-choice-continue" id="multi-continue-container">
                    <button class="btn-primary" onclick="submitMultipleChoice()">${stepData.cta}</button>
                </div>
            `;
            break;
            
        case 'info':
            card.innerHTML = `
                <h2 class="question-text" style="line-height: 1.5; font-size: 1.6rem;">${stepData.text}</h2>
                <button class="btn-primary" onclick="nextStep()" style="margin-top: 2rem;">${stepData.cta}</button>
            `;
            break;
            
        case 'loading':
            card.innerHTML = `
                <div class="loading-container">
                    <div class="spinner"></div>
                    <div class="loading-text">Criando seu diagnóstico ancestral...</div>
                    <ul class="progress-list" id="progress-list">
                        <li class="progress-item" id="prog-1"><span class="progress-icon">${svgs.refresh}</span> Analisando micro-rejeições financeiras...</li>
                        <li class="progress-item" id="prog-2"><span class="progress-icon">${svgs.brain}</span> Mapeando sua Identidade Financeira...</li>
                        <li class="progress-item" id="prog-3"><span class="progress-icon">${svgs.lock}</span> Identificando o Fluxo Invertido...</li>
                        <li class="progress-item" id="prog-4"><span class="progress-icon">${svgs.zap}</span> Calculando taxa de repulsão de prosperidade...</li>
                    </ul>
                </div>
            `;
            rootElement.appendChild(card);
            simulateLoading();
            return;
            
        case 'result':
            card.className = 'result-container fade-enter';
            card.innerHTML = `
                <div class="alert-box">
                    <h2>🚨 MALDIÇÃO HEREDITÁRIA ATIVA</h2>
                    <p>Você não está sem dinheiro… você está repelindo ele sem perceber.</p>
                </div>
                
                <div class="critical-level">NÍVEL CRÍTICO DE REJEIÇÃO FINANCEIRA INVISÍVEL</div>
                <div class="result-percentage">92%</div>
                
                <div class="sales-copy">
                    <p>Seu resultado não deixa dúvidas: o erro invisível faz com que o dinheiro nunca permaneça na sua vida.</p>
                    <p>Enquanto todo mundo tenta desesperadamente "atrair dinheiro", você está vivendo o <strong>Fluxo Invertido</strong>: quanto mais você tenta atrair, mais suas atitudes emocionais acabam afastando oportunidades.</p>
                    
                    <div class="highlight-box">
                        <p><strong>A VERDADE:</strong> Você não precisa atrair dinheiro. Você precisa parar de repelir ele sem perceber.</p>
                    </div>
                    
                    <p>Descubra o padrão oculto que faz você sempre voltar ao zero com o <strong>Método F.I.D — Fluxo Invertido do Dinheiro</strong>. Vamos <strong>F</strong>iltrar, <strong>I</strong>nterromper e <strong>D</strong>irecionar sua energia.</p>
                </div>
                
                <div class="modules-grid">
                    <div class="module-card">
                        <h3>${svgs.brain} Módulo 1: O Fluxo Invertido</h3>
                        <ul>
                            <li>Por que o dinheiro não permanece</li>
                            <li>Como o cérebro cria escassez automática</li>
                            <li>O erro emocional que trava prosperidade</li>
                        </ul>
                    </div>
                    <div class="module-card">
                        <h3>${svgs.lock} Módulo 2: Limpeza de Bloqueios</h3>
                        <ul>
                            <li>Identificação de padrões negativos</li>
                            <li>Exercícios mentais avançados</li>
                            <li>Reprogramação emocional profunda</li>
                        </ul>
                    </div>
                    <div class="module-card">
                        <h3>${svgs.zap} Módulo 3: Ativação da Prosperidade</h3>
                        <ul>
                            <li>Exercícios diários de alinhamento</li>
                            <li>Técnicas de abundância imediatas</li>
                            <li>Mudança de identidade financeira</li>
                        </ul>
                    </div>
                    <div class="module-card">
                        <h3>${svgs.shield} Módulo 4: Consolidação</h3>
                        <ul>
                            <li>Como manter o fluxo contínuo</li>
                            <li>Como aumentar oportunidades</li>
                            <li>Como parar recaídas emocionais</li>
                        </ul>
                    </div>
                </div>
                
                <div class="order-bumps-section">
                    <h2>🎁 Presentes e Aceleradores Exclusivos</h2>
                    
                    <div class="bump-item">
                        <div class="bump-icon-placeholder">${svgs.music}</div>
                        <div class="bump-info">
                            <h4>Áudio Frequência da Prosperidade Imediata</h4>
                            <p>Áudio guiado para ouvir antes de dormir com foco em desbloqueio mental e emocional relacionado ao dinheiro.</p>
                        </div>
                    </div>
                    
                    <div class="bump-item">
                        <div class="bump-icon-placeholder">${svgs.book}</div>
                        <div class="bump-info">
                            <h4>Detector de Bloqueios Financeiros Ocultos</h4>
                            <p>Mini guia mostrando hábitos invisíveis que afastam dinheiro sem a pessoa perceber.</p>
                        </div>
                    </div>
                    
                    <div class="bump-item">
                        <div class="bump-icon-placeholder">${svgs.smartphone}</div>
                        <div class="bump-info">
                            <h4>Mensagens Secretas para Ativar Mentalidade de Rico</h4>
                            <p>Pacote de frases e gatilhos mentais para fortalecer a mentalidade de abundância diariamente.</p>
                        </div>
                    </div>
                    
                    <div class="bump-item">
                        <div class="bump-icon-placeholder">${svgs.clock}</div>
                        <div class="bump-info">
                            <h4>Mapa dos Horários de Energia Financeira</h4>
                            <p>Material estratégico mostrando horários ideais para visualização, foco e decisões financeiras.</p>
                        </div>
                    </div>
                </div>
                
                <div class="offer-box">
                    <h2 class="offer-title">MÉTODO F.I.D</h2>
                    <p style="color: var(--color-text-muted); font-size: 1.2rem; margin-bottom: 2rem;">O código definitivo para parar de repelir o dinheiro.</p>
                    
                    <div class="price-strike">De R$ 696,00 por apenas</div>
                    <div class="price-current">12x R$ 2,99</div>
                    <p style="margin-bottom: 2.5rem; font-size: 1.2rem;">Ou R$ 29,90 à vista</p>
                    
                    <button class="btn-primary" style="width: 100%; font-size: 1.3rem; padding: 1.5rem;">QUERO DESBLOQUEAR MEU FLUXO AGORA</button>
                    
                    <div class="guarantee">
                        ${svgs.shield} Compra 100% Segura e Garantida
                    </div>
                </div>
            `;
            break;
    }
    
    rootElement.appendChild(card);
}

function nextStep() {
    if (currentStep < quizData.steps.length - 1) {
        currentStep++;
        renderApp();
    }
}

function handleSingleChoice(stepIndex, answer) {
    userAnswers[stepIndex] = answer;
    
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => {
        if(b.innerText.includes(answer.trim())) {
            b.classList.add('selected');
        } else {
            b.style.opacity = '0.3';
            b.style.transform = 'scale(0.95)';
        }
    });
    
    setTimeout(() => {
        nextStep();
    }, 600); // Increased delay to show selection animation
}

function toggleMultipleChoice(index, answer) {
    const btn = document.getElementById(`multi-opt-${index}`);
    const continueContainer = document.getElementById('multi-continue-container');
    
    if (selectedMultiple.includes(answer)) {
        selectedMultiple = selectedMultiple.filter(item => item !== answer);
        btn.classList.remove('selected');
    } else {
        selectedMultiple.push(answer);
        btn.classList.add('selected');
    }
    
    if (selectedMultiple.length > 0) {
        continueContainer.classList.add('visible');
    } else {
        continueContainer.classList.remove('visible');
    }
}

function submitMultipleChoice() {
    userAnswers[currentStep] = selectedMultiple;
    nextStep();
}

function simulateLoading() {
    const times = [2000, 4000, 6000, 8000];
    
    setTimeout(() => {
        document.getElementById('prog-1').classList.add('active');
    }, 500);

    setTimeout(() => {
        document.getElementById('prog-1').classList.remove('active');
        document.getElementById('prog-1').classList.add('done');
        document.getElementById('prog-1').querySelector('.progress-icon').innerHTML = svgs.check;
        document.getElementById('prog-2').classList.add('active');
    }, times[0]);

    setTimeout(() => {
        document.getElementById('prog-2').classList.remove('active');
        document.getElementById('prog-2').classList.add('done');
        document.getElementById('prog-2').querySelector('.progress-icon').innerHTML = svgs.check;
        document.getElementById('prog-3').classList.add('active');
    }, times[1]);

    setTimeout(() => {
        document.getElementById('prog-3').classList.remove('active');
        document.getElementById('prog-3').classList.add('done');
        document.getElementById('prog-3').querySelector('.progress-icon').innerHTML = svgs.check;
        document.getElementById('prog-4').classList.add('active');
    }, times[2]);

    setTimeout(() => {
        document.getElementById('prog-4').classList.remove('active');
        document.getElementById('prog-4').classList.add('done');
        document.getElementById('prog-4').querySelector('.progress-icon').innerHTML = svgs.check;
    }, times[3]);

    setTimeout(() => {
        nextStep();
    }, times[3] + 1500);
}

document.addEventListener('DOMContentLoaded', () => {
    renderApp();
});
