# Produção 3D · do cenário à cena em uso

[Direção obrigatória](DIRECAO-3D.md) · [Comparação Piko](REFERENCIA-PIKO.md) · [Aceite](ACEITE-3D.md)

Este roteiro é agnóstico de motor. O projeto de destino define escala, eixos, pacotes, linguagem, resolução e ferramentas. Quando faltar uma decisão, para a primeira prova adote metros como unidade de autoria e registre a conversão de importação. Não presuma um motor instalado ou um orçamento de hardware.

## 1. Fazer a lista de ativos antes da encomenda

Cada linha deve ter código único, função de jogo, referência de escala, área de contato, estados, distância mínima de câmera, responsável, origem e direito de uso. Entregar arquivos editáveis quando a licença permitir, além dos arquivos usados no jogo e suas configurações de importação.

| Exemplo de ativo | Pontos e estados necessários | Como provar que está utilizável |
|---|---|---|
| Atendente da barraca | Pés, mãos, olhos, apoio no chão, roupa e avental. Esperar, caminhar, girar, pegar, servir e guardar | Pegar o pão sem atravessar a bancada, entregar e voltar ao posto |
| Carrinho de cachorro-quente | Rodas, eixos, alças, tampa, prateleiras, estoque visível e áreas de serviço | Rodar, parar, abrir e esvaziar conforme o inventário |
| Veículo de entrega | Pivô de rodas, direção, suspensão visível, portas, luzes, baia e pontos de carga | Encostar, abrir, transferir a carga uma vez e partir com o compartimento fechado |
| Campo de várzea | Piso, limites, gols, redes, acessos, área técnica e entorno | Bola e pés tocam o mesmo solo, câmera acompanha a linha lateral e a meta |
| Prédio de restaurante | Fachada, interior, telhado removível, portas, doca, salão e rotas de serviço | Visão externa, corte do telhado, entrada e circulação sem atravessar mesas |

## 2. Modelagem e aparência

- **Forma.** Verificar o objeto sem textura contra fundo neutro. A silhueta revela função e proporção em três ângulos. Dar volume às partes que interferem na iluminação, no contato ou no recorte. Planos com desenho de volume não substituem a forma próxima.
- **Construção.** Remover faces duplicadas, corrigir normais e costuras involuntárias, controlar espessura, pivôs, articulações e colisores. Testar escalas com uma pessoa em pé, sentada e caminhando pela porta. Verificar cantos, rodas, bases de postes e encontro com o chão.
- **Materiais.** Documentar cor, rugosidade, metal, transparência e variação de superfície conforme o estilo. Conferir tecido, borracha, vidro, asfalto e metal sob a mesma luz. Ajustar repetição e densidade de textura à distância de inspeção. Evitar brilho plástico uniforme e sombras pintadas que contradigam a luz.
- **História do lugar.** A barraca pode ter sinais de uso e pintura refeita. O estádio pode exibir uma arquibancada ampliada ao longo dos anos. Desgaste deve seguir o contato e a manutenção. Estilização deliberada é compatível com alta fidelidade de construção.
- **Luz.** Ler volumes em dia, noite, contraluz e interior. Ajustar sombras de contato, iluminação indireta, transparências, exposição e transição de ambiente. O aviso de falta de estoque continua legível mesmo sem o efeito luminoso.

## 3. Personagens e multidões

1. Criar variedade coerente de silhuetas, alturas, idades aparentes adequadas à atividade, roupas, tons de pele, tons de tecido e acessórios. Manter personagem reconhecível entre tomadas. Diferenciar função por postura, ferramenta e uniforme, além da cor.
2. Preparar o esqueleto de animação, deformações e poses extremas. Conferir ombro, cotovelo, joelho, quadril e calçado em aproximação. Ajustar o pé ao piso e a mão ao ponto de pega. A cabeça e o olhar antecipam a interação.
3. Implementar transições de repouso, arranque, caminhada, giro, parada, fila, ação e reação. Ajustar passada à velocidade, sem deslizar. Variar início e duração dos gestos ociosos. Quem serve uma mesa termina a ação ou deixa o item num ponto válido antes de trocar de tarefa.
4. Separar identidade da simulação e nível de detalhe visual. Uma pessoa distante pode ter animação mais simples. Ao se aproximar, conservar destino, uniforme, tempo e posição correspondente. Multidão próxima precisa de geometria, movimento, diversidade e reações plausíveis. No estádio, separar torcidas, setores neutros e equipe técnica.
5. Evitar conflitos de percurso com filas físicas, largura das portas, travessias e reservas de espaço. Recalcular destinos bloqueados. Falta de rota mantém o item no último lugar válido e gera explicação. Nunca teleportar um participante ativo no meio do enquadramento para disfarçar um erro.

## 4. Sincronizar lógica, animação e efeitos

A simulação decide o que aconteceu e registra o instante. A apresentação interpola o movimento. A notificação de fim da animação pode liberar um efeito visual, mas não autoriza um segundo crédito. Em alta velocidade, encurtar elementos cosméticos e preservar o tempo relativo das ações.

**Entrega de caixa no restaurante.** Reservar a carga ao despachar. Ao chegar, o veículo ocupa a baia e o entregador abre a porta. Transferir a caixa do veículo à mão quando a pega estiver alinhada e da mão ao depósito no instante de entrega. Nesse último instante o estoque disponível aumenta. Se a câmera sair, a transferência continua na simulação. Ao voltar, a caixa deve estar em exatamente um local.

**Passe em campo.** O evento guarda quem chutou, posição, tempo, direção e trajetória. A animação prepara a passada e alinha o contato do pé com a saída da bola. A bola segue trajetória contínua com velocidade, rotação, quique e perda de energia coerentes com o piso. Uma interceptação altera o estado antes da conclusão prevista. Placar, narração e torcida leem os mesmos eventos, inclusive após acelerar ou rever o lance.

## 5. Operação em escala

- Definir o aparelho mínimo, a câmera mais próxima, o bairro mais cheio, a resolução e a duração do teste antes de fixar orçamento de desempenho.
- Medir CPU da simulação, CPU da preparação da cena, GPU, memória, tempos de carregamento, quantidade de personagens e pausas perceptíveis. Registrar com interface aberta e fechada. Em aparelhos móveis, repetir após aquecimento.
- Diminuir detalhes por distância, instanciar objetos repetidos, limitar sombras distantes e carregar distritos por setores. Simplificar multidão distante antes de empobrecer mãos, bola, alimentos ou o foco de uma decisão.
- Manter rotas e contabilidade em segundo plano mesmo quando a cena é descarregada. Verificar que uma viagem não termina duas vezes ao trocar de cidade.
- Nenhuma entrega chama a cena final de aprovada com caixas provisórias, humanos em pose padrão, sinalização ilegível, iluminação de teste ou ativos de origem desconhecida. Registrar exceções técnicas como pendências com imagem e condição de repetição.
