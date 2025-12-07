// ===== INICIALIZAÇÃO DO ORÇAMENTO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔄 Página carregada - iniciando...');
    setupOrcamentoListeners();
    
    // Auto-selecionar o primeiro vidro disponível
    try {
        const tipoVidro = document.getElementById('tipo-vidro');
        if (tipoVidro) {
            // Encontrar primeira opção válida (ignorar a placeholder)
            const firstValidOption = Array.from(tipoVidro.options).find(o => o.value && o.value !== '');
            if (firstValidOption) {
                tipoVidro.value = firstValidOption.value;
                console.log('✓ Vidro padrão selecionado:', firstValidOption.text);
            }
        }
    } catch (e) {
        console.error('❌ Erro ao selecionar vidro padrão:', e);
    }
    
    // Atualizar preview e resumo
    atualizarPreview();
    atualizarResumo();
});

function setupOrcamentoListeners() {
    console.log('Configurando listeners');
    
    const tipoVidro = document.getElementById('tipo-vidro');
    const largura = document.getElementById('largura');
    const altura = document.getElementById('altura');
    const quantidade = document.getElementById('quantidade');
    const form = document.getElementById('orcamento-form');
    const chatBtn = document.getElementById('chat-btn');

    if (tipoVidro) {
        tipoVidro.addEventListener('change', function() {
            console.log('Vidro mudou:', this.value);
            atualizarInfoVidro();
            atualizarResumo();
        });
    }

    if (largura) {
        largura.addEventListener('change', function() {
            console.log('Largura mudou:', this.value);
            atualizarPreview();
            atualizarResumo();
        });
        largura.addEventListener('input', function() {
            atualizarPreview();
            atualizarResumo();
        });
    }

    if (altura) {
        altura.addEventListener('change', function() {
            console.log('Altura mudou:', this.value);
            atualizarPreview();
            atualizarResumo();
        });
        altura.addEventListener('input', function() {
            atualizarPreview();
            atualizarResumo();
        });
    }

    if (quantidade) {
        quantidade.addEventListener('change', function() {
            console.log('Quantidade mudou:', this.value);
            atualizarResumo();
        });
        quantidade.addEventListener('input', function() {
            atualizarResumo();
        });
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            enviarOrcamento();
        });
    }

    if (chatBtn) {
        chatBtn.addEventListener('click', openChat);
    }

    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

// ===== ATUALIZAR INFORMAÇÕES DO VIDRO =====
function atualizarInfoVidro() {
    const select = document.getElementById('tipo-vidro');
    const option = select.options[select.selectedIndex];
    const infoDiv = document.getElementById('vidro-info');

    if (select.value === '') {
        infoDiv.innerHTML = '';
        return;
    }

    const descriptions = {
        'vidro-comum-3mm': 'Vidro transparente de uso geral. Ideal para janelas internas.',
        'vidro-comum-fume-4mm': 'Vidro fumê econômico. Oferece privacidade a preço acessível.',
        'vidro-temp-8mm': 'Vidro temperado transparente. Resistente a impactos e seguro.',
        'vidro-temp-fume-10mm': 'Vidro temperado fumê. Combina segurança com estética moderna.',
        'vidro-temp-solar': 'Vidro com filtro solar. Reduz calor em até 80%.',
        'vidro-lam-6mm': 'Vidro laminado com proteção UV. Seguro contra quebra.',
        'vidro-lam-colorido-8mm': 'Vidro laminado colorido. Design diferenciado e seguro.',
        'vidro-lam-espesso-10mm': 'Vidro laminado duplo. Máxima resistência e segurança.',
        'espelho-comum-5mm': 'Espelho tradicional. Perfeito para banheiros e quartos.',
        'espelho-fume-6mm': 'Espelho fumê sofisticado. Elegância e modernidade.',
        'vidro-dec-fume-4mm': 'Vidro fumê decorativo. Reduz claridade com estilo.',
        'vidro-dec-espelhado': 'Vidro espelhado prata. Traz luxo e sofisticação.'
    };

    infoDiv.innerHTML = `
        <div class="info-vidro">
            <i class="fas fa-lightbulb"></i>
            ${descriptions[select.value] || 'Selecione um vidro para informações'}
        </div>
    `;
}

// ===== ATUALIZAR PREVIEW DO VIDRO =====
function atualizarPreview() {
    try {
        const larguraInput = document.getElementById('largura');
        const alturaInput = document.getElementById('altura');
        
        if (!larguraInput || !alturaInput) {
            console.warn('⚠️ Elementos de dimensão não encontrados');
            return;
        }
        
        let largura = parseFloat(larguraInput.value);
        let altura = parseFloat(alturaInput.value);
        
        // Valores padrão se vazios
        if (isNaN(largura) || largura <= 0) largura = 100;
        if (isNaN(altura) || altura <= 0) altura = 100;
        
        console.log('📐 Preview atualizado: largura=' + largura + 'cm, altura=' + altura + 'cm');
        
        const previewWidth = document.getElementById('preview-width');
        const previewHeight = document.getElementById('preview-height');
        const previewGlass = document.getElementById('preview-glass');
        
        // Atualizar dimensões exibidas
        if (previewWidth) previewWidth.textContent = Math.round(largura);
        if (previewHeight) previewHeight.textContent = Math.round(altura);
        
        // Atualizar tamanho visual do preview (respeitando proporção)
        if (previewGlass) {
            const maxWidth = 300;
            const maxHeight = 200;
            const ratio = largura / altura;
            
            let previewLargura, previewAltura;
            
            if (ratio > maxWidth / maxHeight) {
                // Mais largo que alto
                previewLargura = maxWidth;
                previewAltura = maxWidth / ratio;
            } else {
                // Mais alto que largo
                previewAltura = maxHeight;
                previewLargura = maxHeight * ratio;
            }
            
            previewGlass.style.width = previewLargura + 'px';
            previewGlass.style.height = previewAltura + 'px';
            console.log('✓ Tamanho visual do preview: ' + previewLargura + 'px × ' + previewAltura + 'px');
        }
    } catch (e) {
        console.error('❌ Erro ao atualizar preview:', e);
    }
}

// ===== ATUALIZAR RESUMO DO ORÇAMENTO =====
function atualizarResumo() {
    try {
        const tipoVidroSelect = document.getElementById('tipo-vidro');
        const larguraInput = document.getElementById('largura');
        const alturaInput = document.getElementById('altura');
        const quantidadeInput = document.getElementById('quantidade');
        
        if (!tipoVidroSelect || !larguraInput || !alturaInput || !quantidadeInput) {
            console.warn('⚠️ Elementos obrigatórios não encontrados');
            return;
        }
        
        // Validar se um vidro foi selecionado
        if (!tipoVidroSelect.value) {
            console.log('⚠️ Nenhum vidro selecionado ainda');
            document.getElementById('resumo-vidro').textContent = 'Selecione um vidro';
            document.getElementById('resumo-espessura').textContent = '-';
            document.getElementById('resumo-preco-unitario').textContent = 'R$ 0,00';
            document.getElementById('resumo-subtotal').textContent = 'R$ 0,00';
            document.getElementById('resumo-desconto').textContent = 'R$ 0,00';
            document.getElementById('resumo-total').textContent = 'R$ 0,00';
            return;
        }
        
        // Ler valores
        let largura = parseFloat(larguraInput.value);
        let altura = parseFloat(alturaInput.value);
        let quantidade = parseInt(quantidadeInput.value);
        
        // Validar valores
        if (isNaN(largura) || largura <= 0) largura = 100;
        if (isNaN(altura) || altura <= 0) altura = 100;
        if (isNaN(quantidade) || quantidade <= 0) quantidade = 1;
        
        console.log('💰 Lendo valores: largura=' + largura + 'cm, altura=' + altura + 'cm, quantidade=' + quantidade);
        
        // Obter opção selecionada
        const option = tipoVidroSelect.options[tipoVidroSelect.selectedIndex];
        const nomeVidro = option.text;
        const espessura = option.getAttribute('data-thickness') || '-';
        
        // ⚠️ FIX: Converter data-price para número (estava como string)
        const precoUnitarioStr = option.getAttribute('data-price');
        let precoUnitario = 0;
        if (precoUnitarioStr) {
            precoUnitario = parseFloat(precoUnitarioStr);
        }
        
        console.log('🎯 Vidro: ' + nomeVidro + ' | Espessura: ' + espessura + ' | Preço/m²: R$ ' + precoUnitario);
        
        // Calcular metragem em m²
        // Converter cm² para m²: dividir por 10000 (100 * 100)
        const metragem = (largura * altura) / 10000;
        
        // Calcular valores
        const subtotal = metragem * precoUnitario * quantidade;
        const desconto = subtotal * 0.05; // 5% de desconto
        const total = subtotal - desconto;
        
        console.log('📊 Cálculos: metragem=' + metragem.toFixed(2) + 'm², subtotal=R$' + subtotal.toFixed(2) + ', desconto=R$' + desconto.toFixed(2) + ', total=R$' + total.toFixed(2));
        
        // Atualizar elementos DOM
        document.getElementById('resumo-vidro').textContent = nomeVidro;
        document.getElementById('resumo-espessura').textContent = espessura;
        document.getElementById('resumo-dimensoes').textContent = Math.round(largura) + ' × ' + Math.round(altura) + ' cm';
        document.getElementById('resumo-metragem').textContent = metragem.toFixed(2) + ' m²';
        document.getElementById('resumo-quantidade').textContent = quantidade;
        document.getElementById('resumo-preco-unitario').textContent = 'R$ ' + precoUnitario.toFixed(2);
        document.getElementById('resumo-subtotal').textContent = 'R$ ' + subtotal.toFixed(2);
        document.getElementById('resumo-desconto').textContent = '- R$ ' + desconto.toFixed(2);
        document.getElementById('resumo-total').textContent = 'R$ ' + total.toFixed(2);
        
        console.log('✓ Resumo atualizado com sucesso');
        
    } catch (e) {
        console.error('❌ Erro ao atualizar resumo:', e);
    }
}

// ===== CONTROLES DE QUANTIDADE =====
function increaseQtyForm() {
    console.log('➕ Clicado: aumentar quantidade');
    const input = document.getElementById('quantidade');
    if (input) {
        const valorAtual = parseInt(input.value) || 1;
        input.value = Math.min(valorAtual + 1, 100);
        console.log('  Quantidade agora: ' + input.value);
        atualizarResumo();
    }
}

function decreaseQtyForm() {
    console.log('➖ Clicado: diminuir quantidade');
    const input = document.getElementById('quantidade');
    if (input) {
        const valorAtual = parseInt(input.value) || 1;
        if (valorAtual > 1) {
            input.value = valorAtual - 1;
            console.log('  Quantidade agora: ' + input.value);
            atualizarResumo();
        }
    }
}

// ===== LIMPAR FORMULÁRIO =====
function limparFormulario() {
    document.getElementById('orcamento-form').reset();
    document.getElementById('quantidade').value = '1';
    document.getElementById('largura').value = '100';
    document.getElementById('altura').value = '100';
    document.getElementById('vidro-info').innerHTML = '';
    atualizarPreview();
    atualizarResumo();
}

// ===== ENVIAR ORÇAMENTO =====
// Número do WhatsApp da Reflexos Vidraçaria
const WHATSAPP_NUMERO = '5535998535571'; // Ceará - Reflexos

function enviarOrcamento() {
    try {
        console.log('📤 Enviando orçamento...');
        
        // Validar formulário
        const form = document.getElementById('orcamento-form');
        if (!form || !form.checkValidity()) {
            console.warn('⚠️ Formulário inválido');
            if (form) form.reportValidity();
            return;
        }

        // Obter dados
        const tipoVidroSelect = document.getElementById('tipo-vidro');
        const larguraInput = document.getElementById('largura');
        const alturaInput = document.getElementById('altura');
        const quantidadeInput = document.getElementById('quantidade');
        const observacoesInput = document.getElementById('observacoes');
        const nomeInput = document.getElementById('nome');
        const emailInput = document.getElementById('email');
        const telefoneInput = document.getElementById('telefone');
        const cidadeInput = document.getElementById('cidade');
        const resumoTotalEl = document.getElementById('resumo-total');
        
        if (!tipoVidroSelect || !larguraInput || !alturaInput || !quantidadeInput) {
            alert('Por favor preencha todos os campos obrigatórios');
            return;
        }
        
        const tipoVidro = tipoVidroSelect.value;
        const largura = parseFloat(larguraInput.value);
        const altura = parseFloat(alturaInput.value);
        const quantidade = parseInt(quantidadeInput.value);
        const observacoes = observacoesInput ? observacoesInput.value : '';
        const nome = nomeInput ? nomeInput.value : '';
        const email = emailInput ? emailInput.value : '';
        const telefone = telefoneInput ? telefoneInput.value : '';
        const cidade = cidadeInput ? cidadeInput.value : '';
        
        // Obter preço total - extrair apenas o número
        let totalValue = '0,00';
        if (resumoTotalEl) {
            const totalText = resumoTotalEl.textContent; // "R$ 0,00"
            totalValue = totalText.replace('R$ ', '').trim();
        }
        
        const nomeVidro = tipoVidroSelect.options[tipoVidroSelect.selectedIndex].text;
        
        console.log('📋 Dados coletados:');
        console.log('  Nome: ' + nome);
        console.log('  Vidro: ' + nomeVidro);
        console.log('  Dimensões: ' + largura + 'x' + altura + 'cm');
        console.log('  Quantidade: ' + quantidade);
        console.log('  Total: R$ ' + totalValue);
        
        // Construir mensagem para WhatsApp (formatação melhorada)
        const mensagem = `🔷 *ORÇAMENTO - REFLEXOS VIDRAÇARIA* 🔷

📋 *DADOS DO CLIENTE*
👤 Nome: ${nome}
📧 Email: ${email}
📱 Telefone: ${telefone}
🏙️  Cidade: ${cidade}

🎯 *ESPECIFICAÇÕES DO VIDRO*
💎 Tipo: ${nomeVidro}
📐 Dimensões: ${largura.toFixed(0)} cm × ${altura.toFixed(0)} cm
📦 Quantidade: ${quantidade} unidade(s)
💰 *Valor Total: R$ ${totalValue}*

${observacoes ? '📝 *Observações:* ' + observacoes : ''}

---
Enviado em: ${new Date().toLocaleString('pt-BR')}`;

        // Construir URL do WhatsApp
        const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
        
        console.log('✓ Abrindo WhatsApp com número: ' + WHATSAPP_NUMERO);

        // Salvar em localStorage
        salvarOrcamento({
            tipoVidro,
            largura,
            altura,
            quantidade,
            observacoes,
            nome,
            email,
            telefone,
            cidade,
            total: 'R$ ' + totalValue,
            data: new Date().toLocaleString('pt-BR')
        });

        // Abrir WhatsApp em nova aba
        window.open(urlWhatsApp, '_blank');

        // Mostrar mensagem de sucesso
        showNotificationOrcamento('✓ Abrindo WhatsApp com seu orçamento!', 'success');
        
        // Limpar formulário após 2 segundos
        setTimeout(() => {
            limparFormulario();
        }, 2000);
        
    } catch (e) {
        console.error('❌ Erro ao enviar orçamento:', e);
        showNotificationOrcamento('Erro ao enviar orçamento: ' + e.message, 'error');
    }
}

// ===== SALVAR ORÇAMENTO NO LOCALSTORAGE =====
function salvarOrcamento(dados) {
    let orcamentos = JSON.parse(localStorage.getItem('orcamentos')) || [];
    orcamentos.push(dados);
    localStorage.setItem('orcamentos', JSON.stringify(orcamentos));
}

// ===== NOTIFICAÇÃO =====
function showNotificationOrcamento(message, type = 'info') {
    const notification = document.createElement('div');
    let bgColor = '#0066cc';
    
    if (type === 'success') bgColor = '#28a745';
    else if (type === 'error') bgColor = '#dc3545';
    else if (type === 'warning') bgColor = '#ffc107';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.3s ease;
        z-index: 1000;
        font-weight: 500;
        max-width: 400px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== CHAT =====
const vendorResponsesOrcamento = [
    "Ótimo! Como posso ajudá-lo com esse produto?",
    "Você tem dúvidas sobre as dimensões ou especificações?",
    "Posso fornecer um orçamento personalizado para você!",
    "Temos promoções especiais para compras em grande quantidade.",
    "Entrega disponível para toda a região. Qual é seu endereço?",
    "Nossos produtos têm garantia de qualidade por 2 anos.",
    "Posso agendar uma visita para você conhecer nossos vidros presencialmente?",
    "Aceitamos várias formas de pagamento. Qual é sua preferência?",
    "Obrigado pelo interesse! Estou aqui para ajudar no que precisar.",
    "Posso enviar fotos de instalações anteriores para você ver a qualidade?"
];

function openChat() {
    document.getElementById('chat-modal').classList.add('active');
    document.getElementById('chat-input').focus();
}

function closeChat() {
    document.getElementById('chat-modal').classList.remove('active');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;

    const chatMessages = document.getElementById('chat-messages');
    
    // Adicionar mensagem do usuário
    chatMessages.innerHTML += `<div class="chat-message user"><p>${message}</p></div>`;
    input.value = '';

    // Simular resposta do vendedor
    setTimeout(() => {
        const randomResponse = vendorResponsesOrcamento[Math.floor(Math.random() * vendorResponsesOrcamento.length)];
        chatMessages.innerHTML += `<div class="chat-message vendor"><p>${randomResponse}</p></div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ===== FECHAR MODAL AO CLICAR FORA =====
window.addEventListener('click', function(e) {
    const chatModal = document.getElementById('chat-modal');
    if (e.target === chatModal) closeChat();
});

// ===== TECLA ESC PARA FECHAR MODAL =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeChat();
    }
});
