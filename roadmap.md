# Roadmap

- [x] Cadastro e gestão segura de administradores pelo painel, com convites, auditoria e proteção do último administrador

- [x] Aplicar correções do arquivo etapa3, preservando contas/configurações, e verificar questionário, carrinho e segurança dos pagamentos

- [x] Adaptar início, questionário, rodapé e FAQ para produtos capilares sem prescrição, sem promessas de telemedicina ou receitas

- [x] Trocar acesso Lovable por Apple, manter e-mail/senha e cadastro com “Já sou cliente” e “Novo usuário”

- [x] Redesign da página inicial (visual, mobile, perguntas que abrem/fecham)
- [x] Questionário de avaliação com indicação de plano
- [x] Loja de produtos com links de afiliado
- [x] Login de paciente com e-mail, telefone, endereço (e-mail, Google)
- [x] Salvar respostas do questionário na conta do paciente
- [x] Loja própria com carrinho (sem Shopify)
- [x] Assinatura mensal dos planos e pagamento do carrinho pelo Mercado Pago (código pronto)
- [x] Área administrativa: pedidos/entregas (status, rastreio, prazo), pagamentos, planos, assinaturas, produtos (preço, promoção, estoque, prazo), cupons, frete, clientes, links de afiliado
- [x] Conta raul.sistema.francisco@gmail.com como administradora
- [x] Configurações no painel: pagamentos (Mercado Pago, teste/produção) e frete por CEP (Correios e Jadlog), peso/medidas, recibo de pedido pago
- [ ] Ativar Mercado Pago — Raul cola o Access Token em Admin → Configurações
- [ ] Ativar frete por CEP — Raul cola o token do Melhor Envio e o CEP de origem
- [ ] E-mails automáticos nas mudanças de status do pedido, com rastreio e previsão de entrega — aguardando configuração do domínio de envio
- [ ] Links de afiliado reais (Mercado Livre e TikTok Shop) — Raul cola pelo painel em Links de afiliado
- [ ] Confirmar produtos próprios, preços, estoque e frete — Raul ajusta pelo painel

- [ ] Verificar cobrança/Pix com comprador de teste e configurar assinatura secreta do webhook no painel — depende das configurações do Mercado Pago
- [ ] Histórico de cobranças mensais das assinaturas — arquivo etapa3 inclui tabela, mas não inclui ligação dos avisos de cobrança

- [x] Unificar questionário em `/questionario` e preservar endereço antigo; parâmetros e respostas pendentes até o login verificados sem gravar no banco.

- [x] Criar `/ajuda` com perguntas por assunto, reduzir a home a três perguntas e verificar navegação — navegador e 58 testes conferidos; lint de src e vite.config.ts sem erros, lint completo excedeu 10 minutos.

- [x] Agrupar o menu administrativo em Vendas, Catálogo, Marketing e Sistema e renomear Afiliados para Parceiros.
- [x] Incluir produtos ativos com estoque no sitemap, mantendo as páginas fixas quando a consulta falhar.
- [ ] Adicionar o teste indicado no item 2(e) e executar o item 3 — aguardando o restante da tarefa, cortado após “Acrescente um teste em”.
