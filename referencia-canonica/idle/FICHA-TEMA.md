# Ficha editável · crie um idle original

**Como usar.** Copie esta página para a área do novo projeto. Troque cada trecho entre colchetes. Quando um campo não fizer sentido, explique em uma frase qual regra o substitui. Ao terminar, leia como se nunca tivesse ouvido falar no projeto. O leitor deve saber o que aparece, o que controla, o que muda e como testar.

[Exemplo de variante](exemplos/PIZZARIA.md) · [Exemplo sem dinheiro](exemplos/JARDIM.md) · [Como decidir](ADAPTACAO.md)

## 1. Identificação

| Campo | Preencher |
|---|---|
| Pedido literal | [texto do usuário, sem trocar por uma interpretação] |
| Tipo de entrega | [explicação, escopo, especificação, protótipo ou produto] |
| Nome de trabalho e identificador | [nome, ID existente ou “novo”] |
| Origem | [ficha consultada, regra emprestada e o que muda] |
| Destino e tecnologia | [projeto, plataforma, motor se houver, controle e dispositivos] |
| Restrições confirmadas | [o que precisa existir e o que está excluído] |
| Hipóteses assumidas | [decisões reversíveis, autoria e data] |

## 2. Promessa e controle

- O jogador administra [atividade] para transformar [entrada] em [resultado].
- A operação continua fazendo [rotina] enquanto o jogador cuida de [decisão].
- O primeiro problema é [restrição observável]. O sinal no mundo é [ação ou bloqueio].
- A escolha A consome [recurso] e produz [efeito imediato e futuro]. B usa [alternativa] e arrisca [consequência].
- A melhor escolha muda quando [condição numérica]. O caso que só faz sentido nesse tema é [regra exclusiva].
- A vitória local pede [objetivo] sem piorar [medida de qualidade]. O problema de longo prazo é [nova decisão].

## 3. Espaço vivo em 3D

**Obrigatório.** Humanos, veículos, imóveis, cidade e operação em 3D. Meta AAA, piso Piko sujeito à comparação autorizada. Sem partida em dashboard, cards, planilha ou vídeo pré-renderizado. Aplique [direção visual](DIRECAO-3D.md).

| Plano | Elementos, trajetos e contatos | Sinal de que a ação teve efeito |
|---|---|---|
| Abertura, 5 s | [o que já está em movimento e onde está a câmera] | [problema reconhecível sem texto] |
| Próximo | [três papéis humanos, mãos, objetos, apoios, vozes ou sinais] | [mudança ao escolher A e B] |
| Entorno | [uma via, veículo, ponto de parada, origem e destino, vizinhos] | [fluxo que muda com o pico] |
| Cidade | [atividades independentes, silhueta e mudança de horário] | [o que continua com a unidade fechada] |
| Inspeção | [material, iluminação, pose difícil e câmera próxima] | [evidência para avaliar modelagem e movimento] |

- Arquivo de referência, dimensões comparáveis e pendências [preencher].
- Prova de 30 s sem interface [como acompanhar uma operação completa ou um trecho significativo].
- Esporte [como assistir à partida completa em cada escala]. Restaurante [como passar da barraca de cachorro-quente ao salão, à rede e ao império].

## 4. Simulação e caixa

| Campo | Valor, unidade e regra | Como conferir |
|---|---|---|
| Modelo e relógio | [tipo e unidade de tempo] | [quantos passos por período] |
| Unidade contada | [ID, início, fim, partes] | [como evitar dupla contagem] |
| Entradas | [origem, quantidade e frequência] | [amostra dos primeiros instantes] |
| Etapas | [duração, capacidade, pessoa e lugar] | [onde uma etapa bloqueia outra] |
| Recursos | [livre, reservado, em uso, consumido] | [saldo depois de uma reserva e cancelamento] |
| Valor | [momento de crédito, custo variável e gasto fixo ou equivalente físico] | [conta completa] |
| Compra | [custo, reserva mínima, limite por lote e marco] | [valor e estado antes e depois] |
| Falta de recurso | [o que para, o que continua e por quê] | [saída sem compra real] |
| Métrica principal | [fórmula, período e base de comparação] | [exemplo e caso de denominador zero] |

Descreva cada transição com informação suficiente para outra IA implementá-la.

| Estado anterior e condição | Evento e ordem | Efeito no mundo | Efeito no saldo | Estado final |
|---|---|---|---|---|
| [exemplo normal] | [evento e ID] | [movimento] | [lançamento ou zero] | [resultado] |
| [recurso ocupado] | [tentativa] | [fila ou desvio] | [valor reservado] | [pendência] |
| [interrupção] | [falha] | [parada visível] | [compensação] | [recuperação] |
| [reabertura] | [restaurar] | [ação retomada] | [sem duplicar] | [estado comparável] |

## 5. Tempo, automação e progressão

- Primeiros 15 s [atividade], até 60 s [decisão], 3 min [nova restrição], 8 min [delegação], 15 min [expansão ou objetivo seguinte].
- Regra automática [gatilho, recursos, ação, limite, parada, registro e suspensão].
- Ausência [tempo válido, teto se houver, estoque finito, fila parada, política segura e resumo].
- Evento [condição, opções, prazo simulado, efeito sem ação e recuperação].
- Salvamento [chave do projeto, versão, dados essenciais e teste de restauração].

| Fase | Transformação física | Decisão nova | Condição para avançar | O que permanece |
|---|---|---|---|---|
| Início | [lugar simples e completo] | [limite] | [medida e alvo] | [registro inicial] |
| Unidade | [estrutura] | [escolha] | [alvo] | [aprendizado] |
| Rede | [rotas e filiais] | [disputa] | [alvo] | [patrimônio] |
| Escala final | [territórios e cidades] | [política] | [fim verificável] | [modo livre] |

## 6. Interface, comercial e prova

- Selecionar [alvo na cena] mostra [informação curta]. Confirmar [ação] produz [efeito observável]. Fechar retorna ao mesmo lugar com [edição preservada].
- Acessibilidade [texto, controle, idioma, cor, contraste, câmera e legendas].
- Modelo comercial [hipótese, acesso voluntário, o que permanece gratuito, mecanismo de restauração]. Nenhum preço observado na pesquisa é preço aprovado do novo jogo.
- Testes [entrada → ação → resultado esperado → resultado observado → evidência]. Incluir uma escolha, uma capacidade bloqueada, uma falha, uma restauração e uma cena em pico.
- Validação do conceito [canal, participantes, janela, métrica, critérios de avanço e limitações].
- Revisão final [arquivos, como abrir, o que foi executado, o que depende de material externo e o que ainda falta].

**Pronto para implementação** quando outra pessoa consegue narrar o primeiro minuto, repetir as contas, localizar a cena e prever o que acontece ao fechar o jogo. A aprovação do jogo exige os testes de [qualidade](QUALIDADE.md) e [visual 3D](ACEITE-3D.md).
