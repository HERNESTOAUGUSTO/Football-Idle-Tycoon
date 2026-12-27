# Como desenhar a economia comercial de um idle

[Preços e ofertas observados](../economia-real/README.md) · [Mapa de telas](../economia-real/TELAS.md) · [Teste de ritmo](../economia-real/RITMO.md) · [Economia simulada](ECONOMIA.md)

**Comece pelo que o jogador consegue fazer sem pagar a mais.** Escreva a primeira sessão, a automação e a condição de fim da campanha. Preserve o caminho completo de gestão do produto básico. Se o usuário pediu somente o protótipo, use transações fictícias locais, com opção de teste desligada por padrão. Não iniciar cobrança, publicar ofertas ou criar contas automaticamente.

## 1. Distinguir o que circula

| Unidade | Origem | Pode ir para | Lançamento separado |
|---|---|---|---|
| Caixa fictício | Trabalho simulado e contratos | Equipamento, equipe, manutenção | Extrato da operação no jogo |
| Recurso físico | Produção, estoque e entregas | Serviço compatível | Inventário com unidade de medida |
| Moeda virtual opcional | Aquisição ou concessão registrada | Conteúdo explicitamente elegível | Carteira virtual com origem, quantidade e evento único |
| Dinheiro real | Compra confirmada | Direito de uso, expansão ou coleção | Transação comercial identificada e reconciliada |
| Receita de publicidade | Valor registrado pelo provedor, quando aplicável | Contabilidade do estúdio | Receita documentada, separada de recompensa fictícia |

Uma pessoa pode ganhar moedas do jogo sem ter pago. Uma tela de oferta não prova uma transação. Uma visualização de anúncio não estabelece seu valor financeiro. Trate as categorias separadamente nas telas e nos relatórios.

## 2. O que trazer da pesquisa e o que mudar

| Mecanismo da referência | Risco ou dúvida | Alternativa para o projeto |
|---|---|---|
| Períodos e compra única lado a lado | Benefícios e durações difíceis de comparar | Uma descrição de direitos usada em todas as telas. Se houver duração, informar período e condições antes da confirmação. |
| Bônus de equipe, renda ou velocidade vendidos | O desafio pode depender de pagar para remover um gargalo | Habilidade de equipe surge por treino e experiência. Vender apenas itens aprovados sem alterar a eficácia da equipe. |
| Kit e gerente associado | O conteúdo não ficou claro na pesquisa | Quando houver produto opcional, exibir o conteúdo garantido. Contratar os gestores pelo sistema interno de jogo. |
| Gemas em lotes e conversões | É difícil perceber custo por unidade e saldo que sobra | Priorizar preço direto em moeda local. Se houver carteira, mostrar custo total, saldo atual, falta e saldo após a compra. |
| Multiplicadores de renda e limite offline | O retorno pode virar uma sequência de telas comerciais | Creditar o valor devido uma vez e manter o extrato recolhível. Não impor venda para acessar o mundo salvo. |
| Vídeos para trazer pessoas, acelerar ou aumentar receita | Misturar decisão operacional e oferta de terceiros enfraquece a gestão | Transporte contratado, cobertura de turno e investimento por regra interna, com custo no caixa fictício |
| Anúncio em tela cheia e faixa com X | Bloqueio da ação e fechamento imprevisível | Nenhum anúncio jogável ou intervalo imposto. Fechar significa voltar ao ponto de origem. |
| Calendário diário e avaliação | O retorno perde foco ou o jogador é desviado durante uma obra | Histórico opcional, etiquetas coerentes e área de feedback voluntária |

## 3. Opções próprias para validar

A recomendação inicial para Central Hospital Tycoon é comparar uma demonstração transferível com uma licença de jogo completo. A proposta pode incluir conteúdo visual opcional e expansão posterior. Não foram definidos preços reais nem contratos de distribuição.

| Jogo | Direito que pode ser testado | Lugar para consulta voluntária | O que não pode mudar ao ativar a aparência |
|---|---|---|---|
| Restaurante | Coleção de fachadas, utensílios e uniformes | Modo de reforma, seção de acabamentos | Ocupação do lote, tempo de serviço, valor por mesa, qualidade e rotas |
| Futebol | Arquitetura ornamental de arquibancadas e identidade gráfica autoral | Personalização do clube fora do jogo em campo | Talento, capacidade efetiva, calendário, placar, arbitragem e resultado financeiro da partida |
| Hospital | Sinalização, acabamentos e paisagismo | Menu de personalização, longe das emergências | Capacidade, espera, equipe, rotas, orçamento e prioridade simulada |
| Jardim sem loja | Nenhuma loja dentro da partida | Somente decisões de distribuição se o responsável solicitar | Acesso às espécies e desenvolvimento por ciclos |

Ao vender uma expansão, definir o que acrescenta de novo e manter o fim do jogo básico alcançável. Se houver assinatura em outro produto, especificar o serviço recorrente, a duração, os efeitos do vencimento e a forma de recuperar compras. Não supor que assinatura seja necessária. Para um produto com vídeo opcional autorizado, o próprio usuário inicia a visualização por controle identificado. Falha, recusa ou indisponibilidade devem manter o serviço básico funcionando. Anúncios jogáveis não integram esta direção de jogo.

## 4. O que a tela deve mostrar

- **Jogando.** Apenas operação 3D, avisos do mundo, tempo e comandos do alvo. Nenhuma faixa de venda, pop-up de avaliação, promoção ao concluir uma obra ou anúncio após fechar uma janela.
- **Catálogo aberto a pedido.** Nome do item, prévia em 3D, conteúdo, moeda local, valor total, duração e posse atual. A prévia não consome saldo. Fechar retorna ao mesmo setor com a seleção preservada.
- **Confirmação.** Resumo antes de aceitar, cancelamento claro e indicação de transação em andamento. Um gesto em outro controle não confirma uma compra. O usuário pode consultar o estado de uma transação pendente.
- **Após o retorno.** Reconhecer direitos já concedidos e mostrar recibo ou histórico sem obrigar a passar por nova oferta. Se não houver conexão, preservar conteúdo local permitido e informar o que ainda está em verificação.
- **Se algo falhar.** Uma tentativa segura de restaurar não cria cobrança. Não bloquear a visão do mundo nem apagar o save.

## 5. Contrato mínimo de uma transação fictícia

Criar um registro com produto, versão de preço, moeda, valor em centavos, duração, chave única de transação, estado, referência do direito, revisão da partida e data da última mudança. Não guardar dados de cartão, senha ou credencial na simulação. Pagamentos reais exigem integração própria com o provedor autorizado quando a tarefa incluir essa etapa.

| Estado | Evento | Efeito permitido |
|---|---|---|
| Disponível | Usuário abre a prévia | Somente visualização |
| Em confirmação | Usuário cancela | Voltar sem débito ou entrega |
| Pendente | Ainda não existe confirmação válida | Mostrar espera no histórico e permitir voltar à gestão |
| Confirmado | Chega a confirmação pela chave da transação | Gravar o direito uma única vez e atualizar o estado |
| Já entregue | A mesma confirmação chega de novo | Devolver o mesmo recibo, sem criar nova concessão |
| Restaurado | Outra instalação recupera o direito | Reaplicar o direito válido, sem cobrar nem registrar venda nova |
| Estornado ou expirado | O direito é retirado conforme as condições definidas | Substituir aparência por equivalente básico e preservar o progresso |
| Falhou | Sem confirmação | Informar a falha sem cobrar novamente por iniciativa própria |

Exemplo de teste: liberar uma pintura de van, repetir a confirmação, restaurar em nova partida de teste e estornar. Resultado esperado de uma transação, um direito concedido, uma revogação e nenhum efeito no frete. Comparar trajetórias, estoque e saldo da mesma semente antes e depois.

## 6. Como medir a viabilidade sem confundir preços e receita

Para cada coorte, escolher uma moeda, intervalo de datas e janela desde a primeira sessão. Não misturar receita de um mês com usuários de outro. Definir se taxas e estornos já vieram descontados. Não deduzi-los duas vezes.

| Pergunta | Fórmula do ensaio | Cuidado |
|---|---|---|
| Qual parcela pagou? | Compradores únicos ÷ usuários elegíveis | Contar a pessoa apenas uma vez |
| Receita média por pagante, ARPPU | Receita de compras do período ÷ compradores únicos | Declarar bruto ou líquido. Excluir receita de anúncios do numerador. |
| Receita média por usuário diário ativo, ARPDAU | Receita do dia ÷ usuários ativos distintos do dia | Se agregar vários dias, dividir pela soma de usuários-dia, não por uma pessoa contada uma vez no mês |
| Receita publicitária por mil impressões, eCPM | Receita de publicidade × 1.000 ÷ impressões válidas | Projeção com taxa assumida não é receita confirmada |
| Custo de aquisição por usuário | Custo da campanha ÷ novos usuários atribuídos | Não somar tráfego orgânico ao denominador de mídia paga |
| Contribuição da coorte | Compras líquidas + publicidade líquida − custos variáveis − aquisição | Não representa o lucro total do estúdio. Despesas fixas podem permanecer. |
| Saúde da experiência | Retorno, abandono após oferta, tempo sem controle, reembolsos e reclamações | Medir grupos comparáveis. Correlação isolada não demonstra causa. |

**Dados hipotéticos.** Em uma coorte de mil usuários, 30 compradores gastam 20 cada. A conversão é 3%, o valor de compras bruto é 600 e a receita bruta média por pagante é 20. Deduzindo 120 de taxas e estornos, 80 de operação e 500 de aquisição, sem anúncios, a contribuição é −100. Com 3.000 impressões válidas e receita documentada de 24, o eCPM é 8 e a contribuição passa a −76. É apenas uma conta de teste. Para qualquer razão com denominador zero, registrar “sem base”.

A rentabilidade do título observado, sua audiência e a viralização de um tema são desconhecidas. Para comparar jogos, preservar o [método de coortes](RECEITA-CANONICA.md) e testar primeiro se o público entende o que fará e se volta voluntariamente.

## 7. Modelo para toda ficha futura

~~~text
Tema e produto base =
Ação completa que permanece disponível com a licença básica =
Componente opcional e motivo para existir =
Onde o usuário decide abrir a oferta =
Como voltar ao mesmo lugar e à mesma edição =
Direito, conteúdo, duração, preço, moeda e situação de posse =
Evento de aceitação e evento de cancelamento =
Concessão única, restauração, estorno, expiração e falha de rede =
Impacto esperado no jogo e comparação de controle =
Indicador comercial, janela, denominador e indicador de fluidez =
Evidência real, valores hipotéticos e riscos ainda não testados =
~~~

Antes de aprovar, executar o [protocolo de interrupções](../economia-real/RITMO.md) e as [provas visuais](ACEITE-3D.md). A transação precisa continuar opcional durante situações de jogo e a qualidade da cena básica precisa atingir o mesmo piso de produção.
