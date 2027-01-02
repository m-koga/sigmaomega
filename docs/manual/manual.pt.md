# Manual do usuário do SigmaOmega

Simulador de controle clássico

<!-- BEGIN:version -->
**Versão 1.148.0** (2027-01-02)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

<!-- BEGIN:langs -->
[日本語](manual.ja.md) | [English](manual.en.md) | [中文（简体）](manual.zh.md) | [한국어](manual.ko.md) | [ไทย](manual.th.md) | [Français](manual.fr.md) | [Deutsch](manual.de.md) | [Español](manual.es.md) | Português | [Русский](manual.ru.md) · PDF: [SigmaOmega-manual.pt.pdf](https://github.com/m-koga/sigmaomega/releases/latest/download/SigmaOmega-manual.pt.pdf)
<!-- END:langs -->

> Este manual amplia o manual do usuário que o menu **Ajuda** do simulador abre: acrescenta procedimentos passo a passo, como ler os gráficos, os fundamentos da engenharia de controle, como usar o simulador em aula e tabelas de referência. Os nomes da tela são os da interface em português. O PDF é gerado a partir deste Markdown com `npm run manual`.

## Sumário

<!-- BEGIN:toc -->
- [1. Introdução](#1-introdução)
  - [1.1 O que é o SigmaOmega](#11-o-que-é-o-sigmaomega)
  - [1.2 Como ler este manual](#12-como-ler-este-manual)
  - [1.3 Requisitos e como abrir o simulador](#13-requisitos-e-como-abrir-o-simulador)
  - [1.4 Como os nomes são escritos](#14-como-os-nomes-são-escritos)
- [2. Início rápido](#2-início-rápido)
- [3. A tela](#3-a-tela)
  - [3.1 Visão geral](#31-visão-geral)
  - [3.2 A barra de menus](#32-a-barra-de-menus)
  - [3.3 O painel de configurações](#33-o-painel-de-configurações)
  - [3.4 Painéis de gráficos e abas](#34-painéis-de-gráficos-e-abas)
- [4. Configurar o sistema](#4-configurar-o-sistema)
  - [4.1 Planta P(s)](#41-planta-ps)
  - [4.2 Escrevendo uma função de transferência](#42-escrevendo-uma-função-de-transferência)
  - [4.3 Controlador C(s)](#43-controlador-cs)
  - [4.4 Referência, perturbação e ruído](#44-referência-perturbação-e-ruído)
  - [4.5 Saturação e tempo de simulação](#45-saturação-e-tempo-de-simulação)
  - [4.6 Arrastando polos e zeros](#46-arrastando-polos-e-zeros)
- [5. Lendo os gráficos](#5-lendo-os-gráficos)
  - [5.1 Diagrama de blocos](#51-diagrama-de-blocos)
  - [5.2 Resposta temporal](#52-resposta-temporal)
  - [5.3 Funções de transferência e funções de transferência da malha](#53-funções-de-transferência-e-funções-de-transferência-da-malha)
  - [5.4 Polos e zeros](#54-polos-e-zeros)
  - [5.5 Critério de Routh–Hurwitz](#55-critério-de-routhhurwitz)
  - [5.6 Erro em regime permanente](#56-erro-em-regime-permanente)
  - [5.7 Diagrama de Bode](#57-diagrama-de-bode)
  - [5.8 Diagrama de Nyquist](#58-diagrama-de-nyquist)
  - [5.9 Diagrama de Nichols](#59-diagrama-de-nichols)
  - [5.10 Mapa de polos e zeros e lugar das raízes](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes)
- [6. Trabalhando com os gráficos](#6-trabalhando-com-os-gráficos)
  - [6.1 Ampliar e mover](#61-ampliar-e-mover)
  - [6.2 Disposição e tamanho](#62-disposição-e-tamanho)
  - [6.3 Salvando dados e imagens](#63-salvando-dados-e-imagens)
- [7. Ferramentas de projeto](#7-ferramentas-de-projeto)
  - [7.1 Especificações de projeto](#71-especificações-de-projeto)
  - [7.2 Regras de sintonia automática](#72-regras-de-sintonia-automática)
  - [7.3 Projeto de compensadores de avanço e atraso](#73-projeto-de-compensadores-de-avanço-e-atraso)
  - [7.4 Pré-alimentação e controle em cascata](#74-pré-alimentação-e-controle-em-cascata)
  - [7.5 Varredura de parâmetro](#75-varredura-de-parâmetro)
  - [7.6 Comparando respostas](#76-comparando-respostas)
- [8. Exercícios e tarefas de projeto](#8-exercícios-e-tarefas-de-projeto)
  - [8.1 Exercício de estimação](#81-exercício-de-estimação)
  - [8.2 Exercícios de autoavaliação](#82-exercícios-de-autoavaliação)
  - [8.3 Tarefas de projeto](#83-tarefas-de-projeto)
- [9. Salvar e compartilhar](#9-salvar-e-compartilhar)
  - [9.1 Salvando um cenário](#91-salvando-um-cenário)
  - [9.2 Distribuindo em aula](#92-distribuindo-em-aula)
- [10. Experimentar os exercícios](#10-experimentar-os-exercícios)
  - [10.1 Exercício 1: controle PID de uma planta de terceira ordem](#101-exercício-1-controle-pid-de-uma-planta-de-terceira-ordem)
  - [10.2 Exercício 2: controle PI de uma planta com tempo morto](#102-exercício-2-controle-pi-de-uma-planta-com-tempo-morto)
  - [10.3 Exercício 3: ponderação da referência (PID de 2 graus de liberdade)](#103-exercício-3-ponderação-da-referência-pid-de-2-graus-de-liberdade)
  - [10.4 Exercício 4: estabilizar uma planta instável](#104-exercício-4-estabilizar-uma-planta-instável)
  - [10.5 Exercício 5: uma planta de fase não mínima e o limite de rapidez](#105-exercício-5-uma-planta-de-fase-não-mínima-e-o-limite-de-rapidez)
  - [10.6 Exercício 6: controle de ângulo de um motor de corrente contínua](#106-exercício-6-controle-de-ângulo-de-um-motor-de-corrente-contínua)
  - [10.7 Exercício 7: estabilizar uma levitação magnética](#107-exercício-7-estabilizar-uma-levitação-magnética)
  - [10.8 Exercício 8: estabilizar um pêndulo invertido](#108-exercício-8-estabilizar-um-pêndulo-invertido)
  - [10.9 Exercício 9: controle de nível de dois tanques de água](#109-exercício-9-controle-de-nível-de-dois-tanques-de-água)
- [11. O essencial da engenharia de controle e o simulador](#11-o-essencial-da-engenharia-de-controle-e-o-simulador)
  - [11.1 Funções de transferência, polos e estabilidade](#111-funções-de-transferência-polos-e-estabilidade)
  - [11.2 Métricas do transitório e sistemas de segunda ordem](#112-métricas-do-transitório-e-sistemas-de-segunda-ordem)
  - [11.3 Erro em regime permanente](#113-erro-em-regime-permanente)
  - [11.4 Resposta em frequência e diagrama de Bode](#114-resposta-em-frequência-e-diagrama-de-bode)
  - [11.5 Margens de estabilidade e sensibilidade](#115-margens-de-estabilidade-e-sensibilidade)
  - [11.6 O critério de estabilidade de Nyquist](#116-o-critério-de-estabilidade-de-nyquist)
  - [11.7 O lugar das raízes](#117-o-lugar-das-raízes)
  - [11.8 Sistemas de fase mínima e a relação ganho-fase de Bode](#118-sistemas-de-fase-mínima-e-a-relação-ganho-fase-de-bode)
  - [11.9 Exemplos resolvidos à mão e verificados no simulador](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador)
- [12. Usar o simulador em aula](#12-usar-o-simulador-em-aula)
  - [12.1 Em aulas expositivas](#121-em-aulas-expositivas)
  - [12.2 Passar exercícios e tarefas](#122-passar-exercícios-e-tarefas)
  - [12.3 Um plano de curso](#123-um-plano-de-curso)
- [13. Idioma, celulares, teclado e dados](#13-idioma-celulares-teclado-e-dados)
- [14. Precisão numérica](#14-precisão-numérica)
- [15. Velocidade](#15-velocidade)
- [16. Solução de problemas](#16-solução-de-problemas)
- [17. Referência de funções](#17-referência-de-funções)
  - [17.1 A tela e o cabeçalho](#171-a-tela-e-o-cabeçalho)
  - [17.2 Menu “Arquivo”](#172-menu-arquivo)
  - [17.3 Menu “Gráficos”](#173-menu-gráficos)
  - [17.4 Menu “Sistema”](#174-menu-sistema)
  - [17.5 Menu “Análise e projeto”](#175-menu-análise-e-projeto)
  - [17.6 Menu “Exercícios”](#176-menu-exercícios)
  - [17.7 Menu “Exibição”](#177-menu-exibição)
  - [17.8 Trabalhar nos painéis de gráficos](#178-trabalhar-nos-painéis-de-gráficos)
  - [17.9 Achar uma função pelo que se quer fazer](#179-achar-uma-função-pelo-que-se-quer-fazer)
- [Apêndice A. Plantas](#apêndice-a-plantas)
- [Apêndice B. Sinais de referência](#apêndice-b-sinais-de-referência)
- [Apêndice C. Especificações de projeto](#apêndice-c-especificações-de-projeto)
- [Apêndice D. Glossário](#apêndice-d-glossário)
- [Apêndice E. Comparação com outras ferramentas](#apêndice-e-comparação-com-outras-ferramentas)
- [Apêndice F. Referências](#apêndice-f-referências)
<!-- END:toc -->

## 1. Introdução

### 1.1 O que é o SigmaOmega

O **SigmaOmega** (simulador de controle clássico) permite analisar e projetar sistemas de controle realimentado no navegador. Escolha uma planta e um controlador e altere seus valores: a resposta temporal, o diagrama de Bode, o diagrama de Nyquist, o diagrama de Nichols e o mapa de polos e zeros são redesenhados na hora. Todo o cálculo é feito no navegador; o simulador não envia configurações nem resultados a lugar nenhum (o que a página carrega da internet está no capítulo [13](#13-idioma-celulares-teclado-e-dados)).

O nome vem da variável complexa da transformada de Laplace, $s=\sigma+j\omega$. A parte real σ de um polo define a rapidez com que a resposta decai (ou cresce), e a resposta em frequência é tomada no eixo imaginário, $s=j\omega$. O simulador mostra juntos todo o plano *s* e esses dois pontos de vista.

Ele simula uma única malha: a referência *r* entra no controlador *C*(*s*), cuja saída (o sinal de controle) *u* aciona a planta *P*(*s*), que dá a saída *y*. Pode-se somar uma perturbação *d* à entrada da planta e um ruído *n* à saída medida.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* é a função de transferência de malha aberta, *S* a função de sensibilidade e *T* a função de sensibilidade complementar. A função de transferência da referência à saída é *G*<sub>yr</sub> = *T* (com ponderação da referência, $C_r P/(1+L)$), e a da perturbação à saída, *G*<sub>yd</sub> = *P*/(1+*L*).

![O sistema de controle realimentado](fig/loop.pt.svg)

<a id="fig-loop"></a>**Figura 1.1** O sistema de controle realimentado do simulador. O controlador calcula o sinal de controle *u* a partir do erro *e* = *r* − *y* (medido); uma perturbação *d* é somada à entrada da planta e um ruído *n* à medição.

A engenharia de controle em si é ensinada em livros como [1]–[4] (as referências estão no apêndice [F](#apêndice-f-referências)). Em que o SigmaOmega difere de outras ferramentas como MATLAB e Python, e quando usar cada uma, está no apêndice [E](#apêndice-e-comparação-com-outras-ferramentas).

### 1.2 Como ler este manual

| Se você quer | Leia |
|---|---|
| Experimentar primeiro | Capítulo [2](#2-início-rápido), Início rápido |
| Saber onde fica cada coisa na tela | Capítulos [3](#3-a-tela) e [6](#6-trabalhando-com-os-gráficos) |
| Configurar a planta, o controlador e a referência | Capítulo [4](#4-configurar-o-sistema), apêndices [A](#apêndice-a-plantas) e [B](#apêndice-b-sinais-de-referência) |
| Entender os gráficos e as tabelas | Capítulos [5](#5-lendo-os-gráficos) e [11](#11-o-essencial-da-engenharia-de-controle-e-o-simulador) |
| Projetar um controlador | Capítulos [7](#7-ferramentas-de-projeto) e [10](#10-experimentar-os-exercícios) |
| Fazer exercícios e tarefas (estudantes) | Capítulos [8](#8-exercícios-e-tarefas-de-projeto) e [10](#10-experimentar-os-exercícios) |
| Usá-lo em aula (professores) | Capítulos [9](#9-salvar-e-compartilhar) e [12](#12-usar-o-simulador-em-aula) |
| Saber quão preciso e rápido ele é | Capítulos [14](#14-precisão-numérica) e [15](#15-velocidade) |
| Resolver algo que não funciona | Capítulo [16](#16-solução-de-problemas) |
| Ver todas as funções numa lista, ou achar uma função a partir do que você quer fazer | Capítulo [17](#17-referência-de-funções) |

Termos: um **painel** é o quadro de um gráfico ou tabela, um **cartão** é um grupo de campos do painel de configurações, uma **aba** troca o que a área sob um painel mostra, e um **cenário** é o conjunto de todas as configurações salvo com um nome.

### 1.3 Requisitos e como abrir o simulador

- **Navegador**: um Chrome, Edge, Firefox ou Safari recente (computador, tablet ou celular). Nada a instalar.
- **On-line**: abra <https://m-koga.github.io/sigmaomega/>. Em celulares e computadores, ele pode ser instalado como aplicativo (adicionar à tela inicial, ou “Instalar” no menu do navegador). Em aula, você também pode abri-lo por um link que o professor compartilhar.
- **Download**: salve `index.html` de uma [versão publicada no GitHub](https://github.com/m-koga/sigmaomega/releases) e abra-o no navegador. Todo o simulador está nesse único arquivo. Para exibir fórmulas, ele carrega o MathJax da internet na primeira vez (o cálculo e os gráficos funcionam sem ele).

### 1.4 Como os nomes são escritos

Este manual escreve os itens de menu como **Menu › Item**: **Sistema › Planta P(s)** significa abrir o menu **Sistema** na barra de menus e escolher **Planta P(s)**. As teclas aparecem como <span class="kbd">Enter</span>.

## 2. Início rápido

A figura [2.1](#fig-overview) mostra a tela ao abrir: o painel de configurações à esquerda e os painéis de gráficos à direita.

![A tela ao abrir](img/overview.pt.webp)

<a id="fig-overview"></a>**Figura 2.1** A tela ao abrir: o cartão da planta no painel de configurações à esquerda; o diagrama de blocos, a resposta temporal e as funções de transferência à direita. Números: ① barra de menus, ② painel de configurações (o cartão escolhido), ③ diagrama de blocos, ④ resposta temporal, ⑤ funções de transferência, ⑥ versão (abre o histórico de alterações), ⑦ idioma.

Comece pela tela como ela se abre, com os painéis **Diagrama de blocos**, **Resposta temporal** e **Funções de transferência P(s), C(s)** (capítulo [3](#3-a-tela)). Se outros gráficos estiverem exibidos ou estes estiverem ocultos, pressione **Exibição › Redefinir o layout** (as configurações são mantidas); para começar também com as configurações iniciais, pressione **Arquivo › Comparar e redefinir › Restaurar padrões**.

Siga estes passos para ver o que o controle PID faz.

1. Em **Sistema › Planta P(s)**, escolha **Terceira ordem (constantes de tempo iguais)**: *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. Em **Sistema › Controlador C(s)**, escolha **Controle PID**.
3. Mova o controle deslizante de *K*<sub>P</sub>. A resposta ao degrau e os indicadores sob o gráfico (tempo de subida, sobressinal, tempo de acomodação, erro em regime permanente) acompanham enquanto você arrasta.
4. Ponha *K*<sub>I</sub> em 0: sobra um erro em regime permanente; qualquer *K*<sub>I</sub> > 0 o elimina (seção [11.3](#113-erro-em-regime-permanente)).
5. Escolha **Gráficos › Diagrama de Bode**. A aba **Margens de estabilidade** abaixo dele mostra as margens de ganho e de fase. Aumente *K*<sub>P</sub>: a margem de fase cai e o sobressinal cresce.
6. Escolha **Gráficos › Mapa de polos e zeros**. Os polos de malha fechada (●) e o lugar das raízes (roxo) são desenhados. Clicar num ponto do lugar aplica seu ganho ao controlador.
7. Em **Análise e projeto › Especificações de projeto**, digite limites para o sobressinal e o tempo de acomodação e escolha **Mostrar as especificações nos gráficos**. Os indicadores recebem ✓ ou ✗.
8. Pressione **Arquivo › Comparar e redefinir › Manter a resposta atual** antes de alterar um valor: a resposta anterior fica como uma linha cinza para comparar.
9. Em **Análise e projeto › Sintonia automática (regras de sintonia)**, escolha uma regra e pressione **Aplicar ao controlador** para ver a resposta com os ganhos da regra.
10. Salve uma configuração de que gostar como cenário com **Arquivo › Salvar e carregar** (capítulo [9](#9-salvar-e-compartilhar)).

Há exemplos resolvidos no capítulo [10](#10-experimentar-os-exercícios), **Experimentar os exercícios**.

## 3. A tela

### 3.1 Visão geral

De cima para baixo: o **cabeçalho** (título, idioma, número da versão), a **barra de menus** e, abaixo dela, o **painel de configurações** (à esquerda) ao lado dos **painéis de gráficos** (à direita). O número da versão no canto superior direito abre o histórico de alterações.

### 3.2 A barra de menus

A tabela [3.1](#tab-menus-menu-bar) lista os menus da barra de menus.

| Menu | O que faz |
|---|---|
| Arquivo | Cartões **Salvar e carregar** e **Comparar e redefinir** |
| Gráficos | Mostra ou oculta os painéis (vários de uma vez; **Todos** mostra todos os painéis da lista) |
| Sistema | Cartões da planta, do controlador, da referência, da perturbação e do ruído, e da saturação do atuador |
| Análise e projeto | Cartões **Especificações de projeto**, **Sintonia automática (regras de sintonia)**, **Projeto de compensadores de avanço e atraso**, **Pré-alimentação e controle em cascata**, **Varredura de parâmetro**; abaixo deles, os painéis **Critério de Routh–Hurwitz** e **Erro em regime permanente** são mostrados ou ocultados |
| Exercícios | Todos os tipos de **Exercício de estimação** (dois tipos), de **Exercícios de autoavaliação** (13 tipos) e de **Tarefas de projeto** (sete tipos), agrupados em seis temas na ordem de aprendizagem (de 1. Funções de transferência e diagramas de blocos a 6. Projeto do controlador); escolher um mostra seu cartão |
| Exibição | **Disposição**: como os painéis são dispostos (capítulo [6](#6-trabalhando-com-os-gráficos)); **Indicadores**: indicadores como cartões ou como tabela |
| Ajuda | O manual do usuário dentro do aplicativo (o campo no canto superior esquerdo pesquisa nele: cada lugar é marcado e listado, Enter passa ao seguinte) |

<a id="tab-menus-menu-bar"></a>**Tabela 3.1** Os menus da barra de menus

### 3.3 O painel de configurações

- O painel de configurações mostra um cartão por vez, o escolhido num menu; esse menu fica sublinhado em vermelho.
- Arraste a borda direita do painel para mudar sua largura (até a janela menos o espaço dos gráficos), amplie-o para meia janela com **⇔** (de novo: largura padrão) e use **≪** para recolhê-lo numa faixa estreita.
- Altere um valor com seu controle deslizante ou digite-o no campo ao lado. No campo, <span class="kbd">Enter</span> também aceita valores fora da faixa do controle deslizante.

### 3.4 Painéis de gráficos e abas

- Escolha os painéis em **Gráficos**. O **×** à direita de um título também oculta um painel (o último permanece).
- Sob a resposta temporal, o diagrama de Bode, o diagrama de Nyquist e o mapa de polos e zeros, **abas** alternam entre detalhes (indicadores de resposta, margens de estabilidade, entrada senoidal, regras do lugar etc.). O capítulo [5](#5-lendo-os-gráficos) as descreve.
- A alça na parte de baixo de um painel muda sua altura; a alça de uma área de abas a redimensiona ou oculta.

## 4. Configurar o sistema

A forma mais rápida de abrir um cartão de **Sistema** é o diagrama de blocos: um clique num bloco ou num sinal, *P*(*s*), *C*(*s*), *r*, *d*, *n*, saturação, abre o seu cartão (figura [4.1](#fig-diag-links)). É mais claro do que procurar o cartão no menu, porque o diagrama mostra onde cada parte atua na malha. A perturbação *d*, o ruído de medição *n* e a saturação só são desenhados quando estão ativados; enquanto não forem desenhados, abra **Sistema › Perturbação d**, **Sistema › Ruído de medição n** ou **Sistema › Saturação do atuador** no menu e ative-os aí. Também se chega a um bloco com <span class="kbd">Tab</span> e se abre com <span class="kbd">Enter</span>.

![Diagrama de blocos](img/diag-links.pt.webp)

<a id="fig-diag-links"></a>**Figura 4.1** O diagrama de blocos com a perturbação, o ruído e a saturação ativados. Um clique numa parte numerada abre o seu cartão. Números: ① *r* → **Sistema › Referência r(t)**, ② *C*(*s*) → **Sistema › Controlador C(s)**, ③ saturação → **Sistema › Saturação do atuador**, ④ *d* → **Sistema › Perturbação d**, ⑤ *P*(*s*) → **Sistema › Planta P(s)**, ⑥ *n* → **Sistema › Ruído de medição n**.

### 4.1 Planta P(s)

Escolha a planta em **Sistema › Planta P(s)**. O apêndice [A](#apêndice-a-plantas) lista as plantas com suas funções de transferência e parâmetros.

- **Plantas básicas**: primeira ordem, segunda ordem, terceira ordem (constantes de tempo iguais), tempo morto + primeira ordem, integrador + primeira ordem, primeira ordem instável.
- **Modelos físicos**: o grupo **Modelos físicos** no fim do menu contém o sistema massa–mola–amortecedor, o circuito RLC, o motor de corrente contínua (velocidade), o motor de corrente contínua (ângulo), dois tanques de água em série, o pêndulo invertido sobre carrinho (ângulo), a levitação magnética (altura da esfera) e o sistema de fase não mínima (resposta inversa). Seus parâmetros são grandezas físicas (massa, resistência, momento de inércia, …); o cartão mostra uma figura do modelo (a entrada *u* e a saída *y* nas cores de suas curvas), suas equações, a função de transferência obtida pela transformada de Laplace em função dos parâmetros físicos, e o que ela significa (ganho, ω<sub>n</sub> e ζ, ou constantes de tempo) (figura [4.2](#fig-plant-card)).
- **Inserir função de transferência**: digite o numerador e o denominador (seção [4.2](#42-escrevendo-uma-função-de-transferência)), com um tempo morto *L* se quiser.

![O cartão do pêndulo invertido](img/plant-card.pt.webp)

<a id="fig-plant-card"></a>**Figura 4.2** O cartão do modelo físico “Pêndulo invertido sobre carrinho (ângulo)”: a figura, as equações e a função de transferência, e os controles deslizantes dos parâmetros físicos. Números: ① escolha da planta, ② descrição do modelo, ③ figura do modelo (entrada u, saída y), ④ função de transferência a partir das equações, ⑤ controles deslizantes dos parâmetros físicos.

O painel de funções de transferência mostra *P*(*s*) tanto em função de seus parâmetros quanto com os valores deles.

### 4.2 Escrevendo uma função de transferência

Escreva um polinômio em *s*, ou seus coeficientes em potências decrescentes (tabela [4.1](#tab-how-write-transfer-function)).

| Forma | Exemplo | Significado |
|---|---|---|
| Polinômio | `2*s + 1`, `2s+1` | 2*s* + 1 (`*` pode ser omitido) |
| Produtos e potências | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Coeficientes (decrescentes) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Decimais e expoentes | `1e-3 s + 1` | 0.001*s* + 1 |

<a id="tab-how-write-transfer-function"></a>**Tabela 4.1** Como escrever uma função de transferência

- O denominador de uma planta tem grau 10 no máximo, e o numerador um grau menor (estritamente própria). Um controlador só precisa ser próprio (grau do numerador não maior que o do denominador).
- Enquanto você digita, os polos, os zeros, o ganho estático e a estabilidade são mostrados, e um erro é explicado.
- Uma derivada ideal *K*<sub>D</sub>*s* não pode ser inserida: dê a ela um filtro e escreva o numerador e o denominador, por exemplo `0.5s/(0.05s+1)`.

### 4.3 Controlador C(s)

Escolha o controlador em **Sistema › Controlador C(s)**. A tabela [4.2](#tab-transfer-functions-controllers) dá as funções de transferência.

| Controlador | Função de transferência *C*(*s*) | Parâmetros |
|---|---|---|
| Controle P | $K_P$ | *K*<sub>P</sub> |
| Controle PI | $K_P+\dfrac{K_I}{s}$ | *K*<sub>P</sub>, *K*<sub>I</sub> |
| Controle PD | $K_P+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>D</sub>, coeficiente do filtro *N* |
| Controle PID | $K_P+\dfrac{K_I}{s}+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>I</sub>, *K*<sub>D</sub>, *N* |
| Compensador de avanço | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\ (\alpha<1)$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α |
| Compensador de atraso | $K_c\dfrac{T_2 s+1}{\beta T_2 s+1}\ (\beta>1)$ | *K*<sub>c</sub>, *T*<sub>2</sub>, β |
| Compensador de avanço-atraso | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\cdot\dfrac{T_2 s+1}{\beta T_2 s+1}$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α, *T*<sub>2</sub>, β |
| Inserir função de transferência | numerador / denominador (própria) | pode ser convertida das configurações PID atuais |

<a id="tab-transfer-functions-controllers"></a>**Tabela 4.2** As funções de transferência dos controladores

Os controladores do tipo PID oferecem ainda:

- **PI-D** (derivada sobre a medição): o termo D atua só sobre *y*, de modo que um degrau na referência não dá um tranco no sinal de controle.
- **PID de 2 graus de liberdade**: pesos da referência *b* (proporcional) e *c* (derivativo), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. O diagrama de blocos passa à forma $u=C_r(s)r-C(s)y$. Os pesos mudam apenas a resposta à referência, não a realimentação (margens de estabilidade, resposta à perturbação) (seção [10.3](#103-exercício-3-ponderação-da-referência-pid-de-2-graus-de-liberdade)) [5], [36].
- **Anti-windup**: o integrador para enquanto o sinal de controle está saturado (integração condicional).

### 4.4 Referência, perturbação e ruído

- **Referência**: degrau, rampa, parábola, trapézio, pulso (único), onda quadrada, senoide ou impulso, com seu instante de início, amplitude, período etc. (fórmulas no apêndice [B](#apêndice-b-sinais-de-referência)).
- **Perturbação**: uma perturbação em degrau *d* na entrada da planta a partir de um instante dado. Os indicadores passam a incluir o maior desvio que ela causa e o tempo de recuperação.
- **Ruído de medição**: ruído branco de desvio padrão σ<sub>n</sub> somado à saída medida. As mesmas configurações dão sempre o mesmo ruído, de modo que uma turma inteira vê o mesmo resultado.

### 4.5 Saturação e tempo de simulação

- **Saturação**: limita o sinal de controle a \|*u*\| ≤ *u*<sub>max</sub>; o diagrama de blocos ganha um bloco de saturação. Compare a resposta com e sem anti-windup [5].
- **Tempo de simulação**: de 0.01 a 10000 s, na aba **Tempo de simulação** sob a resposta temporal. A resposta é registrada em 4000 pontos (capítulo [14](#14-precisão-numérica)).

### 4.6 Arrastando polos e zeros

No **Mapa de polos e zeros**, arraste um polo (×) ou um zero (○) da planta; um par complexo se move junto. A planta passa a **Inserir função de transferência** com os novos fatores (mantendo o ganho em *s* = 0), e todos os gráficos acompanham. Isso mostra como a posição de um polo muda a resposta.

## 5. Lendo os gráficos

Há 11 painéis. Este capítulo descreve cada painel e as abas abaixo dele, com capturas de tela.

> **Dica**: observe uma mesma alteração em vários gráficos ao mesmo tempo. Ao aumentar *K*<sub>P</sub>, por exemplo, mudam juntos o sobressinal da resposta temporal, a margem de fase do diagrama de Bode, a distância do diagrama de Nyquist a −1 e a posição dos polos de malha fechada no mapa de polos e zeros. Mostre de 2 a 4 painéis lado a lado com **Gráficos** e experimente.

### 5.1 Diagrama de blocos

A estrutura da malha atual (os sinais são nomeados na figura [1.1](#fig-loop)); saturação, perturbação e ruído só são desenhados quando usados. No canto superior direito, alterne entre **Sistema realimentado** (padrão) e **Planta isolada**. Com a planta isolada, a resposta temporal mostra a resposta de *P*(*s*) à entrada definida como referência (*u* → *P*(*s*) → *y*), com os indicadores dessa resposta. O diagrama de blocos pode ser ampliado, movido e salvo como PNG.

### 5.2 Resposta temporal

Desenha *r*, *y* e *u*, com os indicadores de resposta sob o gráfico. A tabela [5.1](#tab-response-metrics) e a figura [5.1](#fig-step-metrics) os definem.

| Indicador | Definição |
|---|---|
| Tempo de subida | tempo para *y* ir de 10 % a 90 % do valor final |
| Sobressinal | maior excesso sobre o valor final (% do valor final) |
| Tempo de acomodação | primeiro instante a partir do qual *y* fica dentro de ±2 % do valor final |
| Erro em regime permanente | *r* − *y* no fim da simulação |
| Desvio e recuperação após a perturbação | maior desvio de *y* após a perturbação e o tempo que leva para voltar |
| Razão de amplitudes e defasagem | do *y* em regime permanente para uma referência senoidal |

<a id="tab-response-metrics"></a>**Tabela 5.1** Indicadores de resposta

![Definições dos indicadores de resposta](fig/step-metrics.pt.svg)

<a id="fig-step-metrics"></a>**Figura 5.1** Os indicadores na resposta ao degrau de um sistema de segunda ordem (ζ = 0.4, ω<sub>n</sub> = 1 rad/s): tempo de subida *t*<sub>r</sub>, sobressinal *M*<sub>p</sub> com o instante de pico *t*<sub>p</sub>, a faixa de ±2 % e o tempo de acomodação *t*<sub>s</sub>.

![A resposta temporal e seus indicadores](img/time-metrics.pt.webp)

<a id="fig-time-metrics"></a>**Figura 5.2** As configurações do exercício 1 (terceira ordem, PID: *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4, *K*<sub>D</sub> = 0.5). Em cima: saída *y* e referência *r*; embaixo: sinal de controle *u*. A linha vermelha tracejada é o limite de sobressinal de 12 %, as linhas verdes pontilhadas a faixa de acomodação. O tempo de acomodação de 8.44 s recebe ✓. Números: ① saída y, ② limite de sobressinal (especificação), ③ sinal de controle u, ④ abas sob o gráfico, ⑤ valor e verificação do tempo de acomodação.

Quando a resposta diverge, nenhum indicador é mostrado e o painel avisa. As abas sob o gráfico:

- **Indicadores de resposta**: os valores da tabela [5.1](#tab-response-metrics), com ✓ ou ✗ quando especificações de projeto são usadas.
- **Aproximação de segunda ordem**: sobressinal, instante de pico, tempo de acomodação e tempo de subida pelas fórmulas dos livros para os polos dominantes de malha fechada (ζ, ω<sub>n</sub>), ao lado dos valores simulados (relativos ao valor final), e se a aproximação vale (o próximo polo longe o bastante, nenhum zero próximo) (figura [5.3](#fig-time-so2)). A resposta aproximada também pode ser desenhada.
- **Modos**: para uma referência em degrau, rampa, aceleração constante, impulso ou senoide, *y*(*t*) como soma dos termos de $Y(s)=G_{yr}(s)R(s)$ para cada polo (frações parciais) com suas constantes de tempo; cada termo pode ser desenhado (figura [5.4](#fig-time-modes)).
- **Tempo de simulação**: seção [4.5](#45-saturação-e-tempo-de-simulação).
- **Exibição**: sobrepõe a resposta da planta isolada a *r*(*t*) (malha aberta: sem controlador e sem realimentação; a referência entra direto em *P*(*s*)) para comparar com a malha fechada.

![Aba “Aproximação de segunda ordem”](img/time-so2.pt.webp)

<a id="fig-time-so2"></a>**Figura 5.3** A aba “Aproximação de segunda ordem” para o sistema da figura [5.2](#fig-time-metrics). O polo dominante é real (−0.3876), então ele é aproximado como um sistema de primeira ordem (constante de tempo τ = 2.58 s): o tempo de acomodação 4τ = 10.3 s e o tempo de subida 2.2τ = 5.68 s são comparados com a simulação (8.44 s, 3.75 s). O próximo polo está perto e há zeros próximos, então uma nota avisa que a aproximação é grosseira.

![Aba “Modos”](img/time-modes.pt.webp)

<a id="fig-time-modes"></a>**Figura 5.4** A aba “Modos” para o sistema da figura [5.2](#fig-time-metrics): *y*(*t*) dividido num termo para cada polo, como fórmula e como tabela. O termo com constante de tempo 2.58 s (polo −0.3876) é o mais lento e determina em grande parte o tempo de acomodação.

> **Ponto-chave**: uma resposta é uma soma de termos, um para cada polo. O termo de um polo *p* = σ + *j*ω se extingue como $e^{\sigma t}$, então o polo mais próximo do eixo imaginário (o polo dominante) dura mais, e o tempo de acomodação é cerca de $4/\lvert\sigma\rvert$. Um termo com coeficiente pequeno, porém, pesa menos (veja os coeficientes na tabela da figura [5.4](#fig-time-modes)).

### 5.3 Funções de transferência e funções de transferência da malha

- **Funções de transferência P(s), C(s)**: as fórmulas de *P*(*s*), *C*(*s*) (e *C*<sub>r</sub>(*s*)).
- **Funções de transferência da malha**: as de *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) escolhidas com os botões do painel (figura [5.5](#fig-loop-tf)): cada definição e a função racional com números (tempo morto mantido como e<sup>−*Ls*</sup>; fatores comuns mantidos, e a forma reduzida na linha seguinte quando eles se cancelam).

Com *P* = *N*<sub>p</sub>/*D*<sub>p</sub> e *C* = *N*<sub>c</sub>/*D*<sub>c</sub>,

$$
L=\frac{N_pN_c}{D_pD_c},\qquad G_{yr}=\frac{N_pN_c}{D_pD_c+N_pN_c},\qquad G_{yd}=\frac{N_pD_c}{D_pD_c+N_pN_c}
$$

O denominador de malha fechada $D_pD_c+N_pN_c$ é o polinômio característico; suas raízes são os polos de malha fechada.

![Funções de transferência da malha](img/loop-tf.pt.webp)

<a id="fig-loop-tf"></a>**Figura 5.5** *L*(*s*) e *G*<sub>yr</sub>(*s*) do exercício 1. O denominador de quinto grau *s*<sup>5</sup> + 23*s*<sup>4</sup> + … é o polinômio característico.

> **Ponto-chave**: fatores comuns não são cancelados para que os cancelamentos polo-zero continuem visíveis. Um polo instável cancelado por um zero do controlador some de *G*<sub>yr</sub> mas continua em *G*<sub>yd</sub>, e a malha é instável a perturbações.

### 5.4 Polos e zeros

Uma tabela dos polos e zeros das funções escolhidas com os botões entre *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) (fatores comuns não cancelados). Polos no semiplano direito ficam em vermelho. Com tempo morto, os polos de malha fechada são os da aproximação de Padé de terceira ordem. A seção [11.1](#111-funções-de-transferência-polos-e-estabilidade) relaciona a posição de um polo com a resposta.

### 5.5 Critério de Routh–Hurwitz

A equação característica 1 + *L*(*s*) = 0 e sua tabela de Routh para as configurações atuais (figura [5.6](#fig-routh)): a primeira coluna em negrito, valores negativos em vermelho; o número de trocas de sinal é o número de polos de malha fechada no semiplano direito. Um zero na primeira coluna é substituído por ε, e uma linha de zeros pela derivada do polinômio auxiliar. Abaixo, a primeira coluna com o controlador multiplicado por um fator de ganho *k* é dada como expressões em *k*, e a faixa de *k* em que todas são positivas (para o controle P também a faixa de *K*<sub>P</sub>) é comparada com a faixa obtida do lugar das raízes (pela aproximação de Padé de terceira ordem quando há tempo morto) [13], [14].

![A tabela de Routh](img/routh.pt.webp)

<a id="fig-routh"></a>**Figura 5.6** Controle P (*K*<sub>P</sub> = 2) da terceira ordem 1/(*s*+1)<sup>3</sup>. A equação característica é *s*<sup>3</sup> + 3*s*<sup>2</sup> + 3*s* + 3 = 0; a primeira coluna 1, 3, 2, 3 é toda positiva, então a malha é estável. A seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) faz este cálculo à mão. Números: ① tabela de Routh, ② veredito, ③ primeira coluna como expressões em k, ④ faixa estável de k.

### 5.6 Erro em regime permanente

O tipo de *L*(*s*) (número de polos na origem) e as constantes de erro de posição, velocidade e aceleração *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub> (figura [5.7](#fig-sse)). Os erros em regime permanente para uma referência em degrau, rampa e parábola (unitárias e como configuradas) e para uma perturbação em degrau na entrada da planta, ao lado do erro no fim da simulação. Com pesos da referência, eles são calculados a partir de 1 − *G*<sub>yr</sub>(*s*), com os valores dos livros em letra pequena. Os valores só valem quando a malha fechada é estável (seção [11.3](#113-erro-em-regime-permanente)).

![O painel do erro em regime permanente](img/sse.pt.webp)

<a id="fig-sse"></a>**Figura 5.7** Controle P (*K*<sub>P</sub> = 2) do integrador + primeira ordem 1/(*s*(*s*+1)). *L*(*s*) = 2/(*s*(*s*+1)) é do tipo 1 com *K*<sub>v</sub> = 2: o erro em regime permanente é 0 para um degrau e 1/*K*<sub>v</sub> = 0.5 para uma rampa unitária. Números: ① tipo do sistema, ② constantes de erro, ③ erros em regime permanente em relação à referência, ④ erro em regime permanente em relação a uma perturbação.

### 5.7 Diagrama de Bode

Ganho e fase de *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> e *G*<sub>yr</sub> [11]. As abas sob o gráfico:

- **Curvas**: botões das funções de transferência desenhadas. **Assíntotas de L** acrescenta as aproximações assintóticas do ganho e da fase de *L* com as frequências de canto (○); **Fatores das assíntotas** desenha a reta de cada fator (*K*/*s*<sup>*q*</sup>, cada polo e zero, o tempo morto), cuja soma é a assíntota (figura [5.8](#fig-bode-asym)).
- **Margens de estabilidade**: margem de ganho, margem de fase, Ms, Mt, largura de banda e ganho máximo da perturbação (seção [11.5](#115-margens-de-estabilidade-e-sensibilidade)).
- **Entrada senoidal**: aplica uma senoide com um ω escolhido ao sistema escolhido no painel do diagrama de blocos (figura [5.9](#fig-bode-sine)). Escolha ω dentro da faixa de frequências do gráfico com o controle deslizante ou os botões − e + (de 0.1 em 0.1 abaixo de 1 e de 0.01 em 0.01 abaixo de 0.1). **Aplicar uma senoide com este ω** torna essa senoide a referência; a razão de amplitudes, o atraso e a defasagem do regime permanente simulado são comparados com *P*(*j*ω) para a planta isolada ou *G*<sub>yr</sub>(*j*ω) para o sistema realimentado, e marcados em ω no gráfico (× simulação, ○ *P* ou *G*<sub>yr</sub>).
- **Frequência e tempo**: coloca a malha na curva sobressinal–margem de fase da malha de segunda ordem $\omega_n^2/(s(s+2\zeta\omega_n))$ e compara o sobressinal, o tempo de acomodação e o tempo de subida previstos pela margem de fase, ω<sub>gc</sub> e ω<sub>BW</sub> com a simulação (figura [5.10](#fig-bode-freqtime)).
- **Ganho e fase**: para a planta *P* ou a malha aberta *L*, desenha a fase ao lado da do sistema de fase mínima com o mesmo ganho (todos os zeros e polos refletidos para o semiplano esquerdo, sem tempo morto) e da fase 90° × inclinação/(20 dB/déc) da relação ganho-fase de Bode; lista o que torna o sistema de fase não mínima (zeros e polos no semiplano direito, tempo morto, ganho estático negativo) e dá o atraso de fase extra em ω<sub>gc</sub> (figura [5.11](#fig-bode-gainphase), seção [11.8](#118-sistemas-de-fase-mínima-e-a-relação-ganho-fase-de-bode)).
- **Frequências de canto**: cada frequência de canto com seus polos e zeros, a inclinação, a diferença para o ganho real e a mudança de fase.
- **Nota**: a faixa de frequências das margens e como a aproximação assintótica é feita (para conferir um diagrama de Bode desenhado à mão).

![Assíntotas e seus fatores](img/bode-asym.pt.webp)

<a id="fig-bode-asym"></a>**Figura 5.8** As assíntotas (vermelho tracejado) e seus fatores para *L*(*s*) = 10/((*s*+1)(0.1*s*+1)) (função de transferência inserida, controle P *K*<sub>P</sub> = 1). O ganho é 20 dB em baixas frequências e sua inclinação muda em −20 dB/déc nos cantos 1 rad/s e 10 rad/s. A tabela abaixo é a aba “Frequências de canto”. A seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) faz este cálculo à mão. Números: ① assíntota do ganho, ② assíntota da fase, ③ tabela das frequências de canto.

![Entrada senoidal](img/bode-sine.pt.webp)

<a id="fig-bode-sine"></a>**Figura 5.9** Uma senoide com ω = 1 rad/s no controle PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.5) de uma segunda ordem (ζ = 0.3). A razão de amplitudes simulada 1.389 (2.85 dB) e a defasagem −56.3° concordam com \|*G*<sub>yr</sub>(*j*1)\| = 2.84 dB e ∠*G*<sub>yr</sub>(*j*1) = −56.3° do diagrama de Bode. Números: ① frequência angular ω, ② “Aplicar uma senoide com este ω”, ③ controle deslizante de ω, ④ simulação comparada com o diagrama de Bode.

![Frequência e tempo](img/bode-freqtime.pt.webp)

<a id="fig-bode-freqtime"></a>**Figura 5.10** Controle P (*K*<sub>P</sub> = 1) do integrador + primeira ordem 1/(*s*(*s*+1)). A margem de fase de 51.8° corresponde a um sistema de segunda ordem com ζ = 0.5; o sobressinal previsto de 16.3 % e o tempo de acomodação de 8.0 s quase coincidem com os simulados, 16.4 % e 8.09 s.

![O diagrama de Bode com a aba “Ganho e fase”](img/bode-gainphase.pt.webp)

<a id="fig-bode-gainphase"></a>**Figura 5.11** Controle PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) da planta de fase não mínima *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), com a malha aberta *L* escolhida na aba “Ganho e fase”. A fase (azul) se atrasa em relação à do sistema de fase mínima com o mesmo ganho (laranja) pelo atraso do zero no semiplano direito. Números: ① escolha do sistema (P(s) ou L(s)), ② ganho (o mesmo para ambos), ③ fase de L(s), ④ fase do sistema de fase mínima com o mesmo ganho, ⑤ causas e atraso extra.

A faixa de frequências é definida automaticamente a partir dos polos, zeros, tempo morto e tempo de simulação. Digite valores em **Faixa de frequências** sob o gráfico para defini-la à mão; **auto** volta à faixa automática, assim como uma mudança dos polos, zeros, tempo morto ou tempo de simulação. As margens de estabilidade usam sempre a faixa automática.

> **Ponto-chave**: o eixo de frequências de um diagrama de Bode é logarítmico, então uma divisão (uma década) é um fator 10. Uma inclinação de ganho de −20 dB/déc significa “dez vezes a frequência, um décimo do ganho”.

### 5.8 Diagrama de Nyquist

*L*(*j*ω) em torno do ponto −1 (contínuo para ω > 0, tracejado para ω < 0). Pode-se mostrar um círculo de raio 1/Ms [10].

- **Critério de estabilidade de Nyquist**: o número *P* de polos de malha aberta no semiplano direito, o número *N* de envolvimentos de −1 no sentido horário (a soma dos cruzamentos do eixo real à esquerda de −1, contados um a um) e o número *Z* = *N* + *P* de polos de malha fechada no semiplano direito (figura [5.12](#fig-nyq-crit)). O item de exibição “Cruzamentos do eixo real à esquerda de −1” marca os cruzamentos (▲ +1, ▼ −1).
- **Imagem do contorno**: percorra o contorno de Nyquist no plano *s* com o controle deslizante ou **▶ Reproduzir** (figura [5.13](#fig-nyq-map)). O ponto no contorno, sua imagem *L*(*s*) no gráfico e a seta a partir de −1 se movem juntos; as voltas da seta, no sentido horário, somam *N*.

![O diagrama de Nyquist e o critério](img/nyq-crit.pt.webp)

<a id="fig-nyq-crit"></a>**Figura 5.12** Controle PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) da planta instável *K*/(*Ts* − 1): *P* = 1 e *N* = −1 (uma vez no sentido anti-horário), então *Z* = 0 e a malha fechada é estável. Números: ① o ponto −1, ② tabela do critério (P, N, Z e como N é contado).

![Imagem do contorno](img/nyq-map.pt.webp)

<a id="fig-nyq-map"></a>**Figura 5.13** A aba “Imagem do contorno” para o sistema da figura [5.12](#fig-nyq-crit). Um ponto percorre o contorno de Nyquist no plano *s* embaixo à esquerda (contornando o polo na origem com um pequeno semicírculo), e sua imagem *L*(*s*) com a seta a partir de −1 se move no gráfico acima.

### 5.9 Diagrama de Nichols

O ganho [dB] de *L*(*j*ω) em função de sua fase [graus], sobre os contornos M onde \|*T*(*j*ω)\| de malha fechada é constante (rotulados em dB), com o ponto crítico (−180°, 0 dB) (figura [5.14](#fig-nichols)). O maior M que a curva toca é o pico de ressonância *M*<sub>t</sub>; as margens de estabilidade são lidas onde a curva cruza −180° e 0 dB [2], [35].

![O diagrama de Nichols](img/nichols.pt.webp)

<a id="fig-nichols"></a>**Figura 5.14** O diagrama de Nichols de *L*(*j*ω) do exercício 1. O × vermelho é o ponto crítico (−180°, 0 dB). Onde a curva cruza −180° seu ganho está abaixo de 0 dB (ela passa por baixo do ponto crítico), então há margem de ganho.

### 5.10 Mapa de polos e zeros e lugar das raízes

Os polos de malha fechada (●), os polos e zeros da planta e do controlador, o lugar das raízes, uma grade de ζ e ω<sub>n</sub>, a estabilidade, a faixa estável de *k* e uma lista dos polos [12].

- O **lugar das raízes** é o caminho dos polos de malha fechada quando o ganho da malha é multiplicado por *k* (de 0 a ∞). Passar o ponteiro mostra *k*, o polo, ζ e ω<sub>n</sub> naquele ponto; clicar aplica esse *k* ao ganho do controlador. O tempo morto é tratado pela aproximação de Padé de terceira ordem; a saturação não é incluída.
- **Regras de construção do lugar das raízes** desenha o lugar sobre o eixo real, as assíntotas e seu centro, os pontos de saída e de entrada, os cruzamentos com o eixo imaginário e os ângulos de partida e de chegada, e a aba **Regras do lugar** lista como eles são obtidos e seus valores (figura [5.15](#fig-pz-rules)). Use-a para conferir um lugar das raízes desenhado à mão.
- **Parâmetro** (ao lado do lugar das raízes) desenha em vez disso o lugar quando um parâmetro da planta ou do controlador (*K*<sub>I</sub>, *T*, ζ, …) vai de 1/1000 a 1000 vezes seu valor (lugar das raízes paramétrico) (figura [5.16](#fig-pz-param)). Passar o ponteiro mostra o valor e clicar o aplica; a faixa do parâmetro para uma malha fechada estável aparece sob o gráfico.
- Os polos e zeros da planta podem ser arrastados (seção [4.6](#46-arrastando-polos-e-zeros)).

![As regras de construção do lugar das raízes](img/pz-rules.pt.webp)

<a id="fig-pz-rules"></a>**Figura 5.15** Lugar das raízes do controle P da terceira ordem com suas regras de construção: assíntotas (60°, 180°, −60°, centro −1), cruzamentos com o eixo imaginário (*s* = ±*j*1.732, *k* = 4) e ângulos de partida. Números: ① assíntota, ② cruzamento com o eixo imaginário, ③ tabela das regras de construção.

![O lugar das raízes paramétrico](img/pz-param.pt.webp)

<a id="fig-pz-param"></a>**Figura 5.16** O lugar das raízes paramétrico em *K*<sub>I</sub> para o controle PI (*K*<sub>P</sub> = 1) da terceira ordem. A aba “Faixas de ganho” dá a faixa estável 0 < *K*<sub>I</sub> < 1.558.

> **Ponto-chave**: quanto mais os polos de malha fechada se aproximam do eixo imaginário no lugar das raízes, mais oscilatória é a resposta e mais devagar ela se acomoda. A grade de ζ (semirretas a partir da origem) são linhas de igual coeficiente de amortecimento: polos acima e à esquerda de uma semirreta têm ζ maior e, portanto, sobressinal menor.

## 6. Trabalhando com os gráficos

### 6.1 Ampliar e mover

- Gire a **roda do mouse** sobre um gráfico para ampliar (<span class="kbd">Shift</span>: só na horizontal, <span class="kbd">Alt</span>: só na vertical), **arraste** para mover, dê um **clique duplo** para ajustar. Passar o ponteiro mostra os botões **＋**, **−**, **Ajustar** e **PNG**. O diagrama de blocos amplia da mesma forma.
- Passar o ponteiro sobre uma curva mostra seu valor naquele ponto.

### 6.2 Disposição e tamanho

Escolha a disposição em **Exibição › Disposição** (tabela [6.1](#tab-choices-plot-arrangement)).

| Disposição | Arranjo |
|---|---|
| 1 coluna, 2 colunas, uma linha | O diagrama de blocos no alto em toda a largura, os outros painéis abaixo |
| Livre (arrastar ⠿) | Até 4 colunas; arraste o **⠿** de um painel (ou seu título) para outro lugar, outra coluna ou uma coluna nova |
| Linhas (arrastar ⠿) | De 1 a 3 painéis lado a lado em cada linha; arraste **⠿** para outra linha ou uma linha nova |

<a id="tab-choices-plot-arrangement"></a>**Tabela 6.1** As opções de disposição

- Arraste a borda inferior de um painel ou o limite entre colunas para redimensionar; um clique duplo volta ao tamanho original e <span class="kbd">Esc</span> durante o arraste cancela. As alças também funcionam com as teclas de seta.
- O botão **⧉** no título de um painel, ou no canto superior direito de um cartão do painel de configurações, abre-o numa janela separada do navegador, onde funciona como na página (um painel acompanha as configurações; um cartão altera o sistema). **↩** ou fechar a janela o traz de volta. Enquanto um cartão está em sua janela, escolhê-lo no painel de configurações mostra uma nota com botões para mostrar a janela ou trazê-lo de volta. Se o navegador bloquear janelas pop-up, uma mensagem avisa.
- O manual do usuário também tem **⧉**. As janelas se fecham com a página; após recarregar, **Exibição › Reabrir as janelas separadas** reabre as que estavam abertas, em seus lugares (uma janela fechada à mão não é reaberta). Um navegador que abre só uma janela por clique mostra as demais numa barra, abertas uma por clique com **Abrir a próxima**.
- As áreas sob os gráficos (indicadores, itens de exibição, notas) se alternam por abas; suas alças as redimensionam ou ocultam.
- O navegador guarda a disposição. **Exibição › Redefinir o layout** volta à inicial.

Os botões no canto superior direito do painel de configurações, de seus cartões, dos painéis e das áreas sob os gráficos (figura [6.1](#fig-corner)) fazem o que a tabela [6.2](#tab-buttons-top-right) indica.

![Os botões no canto superior direito](img/corner.pt.webp)

<a id="fig-corner"></a>**Figura 6.1** Os botões no canto superior direito. Números: ① ⇔ do painel de configurações, ② ⧉ de um cartão, ③ Salvar dados (CSV), ④ MATLAB (e Python ao lado), ⑤ Sistema realimentado e Planta isolada, ⑥ ⇤, ⑦ ⧉, ⑧ ×, ⑨ ▴ da área sob o gráfico.

| Botão | Onde | O que faz |
|---|---|---|
| ① ⇔ | Painel de configurações | Amplia o painel de configurações para metade da janela; de novo, largura padrão (**≪** no canto superior esquerdo o recolhe) |
| ② ⧉ / ↩ | Cada cartão do painel de configurações | Abre o cartão em uma janela separada do navegador, onde ele muda o sistema como na página; ↩ (na janela) ou fechar a janela o devolve |
| ③ **Salvar dados (CSV)** | Título de cada painel | Salva os dados do gráfico ou da tabela em um arquivo CSV |
| ④ **MATLAB**, **Python** | Título dos painéis de funções de transferência | Copiam as funções de transferência como código para colar no MATLAB ou no Python |
| ⑤ **Sistema realimentado**, **Planta isolada** | Título do diagrama de blocos | Mostra a malha, ou só a planta (a resposta temporal mostra então a da planta) |
| ⑥ ⇤ / ⇥ | Título de cada painel | Coloca o painel sob o painel de configurações, com a largura dele; ⇥ (mostrado ali) o devolve à área dos gráficos |
| ⑦ ⧉ / ↩ | Título de cada painel | Abre o painel em uma janela separada, atualizada com as configurações; ↩ (na janela) ou fechar a janela o devolve |
| ⑧ × | Extremo direito do título de cada painel | Oculta o painel; ele volta a ser mostrado em **Gráficos** (ou **Análise e projeto**). O último painel mostrado não pode ser ocultado |
| ⑨ ▴ / ▾ | À direita das abas sob um gráfico | Minimiza a área sob o gráfico às suas abas; ▾ ou uma aba a mostra de novo |

<a id="tab-buttons-top-right"></a>**Tabela 6.2** Os botões no canto superior direito

### 6.3 Salvando dados e imagens

- **Salvar dados (CSV)** no título de um painel salva seus dados, e **PNG** sua imagem. Onde arquivos não podem ser salvos, eles são copiados para a área de transferência.
- Os painéis **Funções de transferência P(s), C(s)** e **Funções de transferência da malha** salvam os coeficientes do numerador e do denominador (maior potência de *s* primeiro) com o tempo morto.
- Os botões **MATLAB** e **Python** copiam as funções de transferência como código para colar no MATLAB (Control System Toolbox, com o tempo morto) ou no Python (python-control, tempo morto por uma aproximação de Padé), de modo que um sistema estudado no simulador pode ir para um relatório ou outra ferramenta.

## 7. Ferramentas de projeto

### 7.1 Especificações de projeto

Em **Análise e projeto › Especificações de projeto**, escolha as especificações a usar e seus valores (apêndice [C](#apêndice-c-especificações-de-projeto)). Cada uma é julgada ✓ ou ✗. **Mostrar as especificações nos gráficos** desenha suas linhas nos gráficos e, no mapa de polos e zeros, a região onde os polos devem ficar e a faixa de *k* no lugar das raízes que os mantém ali.

### 7.2 Regras de sintonia automática

Em **Análise e projeto › Sintonia automática (regras de sintonia)**, escolha uma regra e o tipo de controlador (P, PI, PID): o modelo obtido da planta e os ganhos calculados são mostrados. **Aplicar ao controlador** os coloca no controlador. Quando uma regra não pode ser usada (uma planta instável, por exemplo), o motivo é informado [6]–[9].

As regras da resposta ao degrau [6], CHR [7], IMC [8] e SIMC [9] usam um modelo de primeira ordem + tempo morto $Ke^{-Ls}/(Ts+1)$ da resposta ao degrau (*R* = *K*/*T* é a inclinação da tangente); a regra do ganho crítico [6] usa o ganho *K*<sub>u</sub> no qual o controle P atinge o limite de estabilidade e o período *P*<sub>u</sub> da oscilação. Os ganhos do PID são $K_I=K_P/T_i$ e $K_D=K_P T_d$ (tabela [7.1](#tab-tuning-rules)).

| Regra | P: *K*<sub>P</sub> | PI: *K*<sub>P</sub>, *T*<sub>i</sub> | PID: *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (resposta ao degrau) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (ganho crítico) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (referência, 0 % de sobressinal) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (referência, 20 % de sobressinal) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (perturbação, 0 % de sobressinal) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (perturbação, 20 % de sobressinal) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (modelo de primeira ordem + tempo morto) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |
| SIMC (Skogestad) | — | 1/(*R*(τ<sub>c</sub>+*L*)), min(*T*, 4(τ<sub>c</sub>+*L*)) | a forma série *K*<sub>c</sub> = τ<sub>1</sub>/(*k*(τ<sub>c</sub>+θ)), τ<sub>I</sub> = min(τ<sub>1</sub>, 4(τ<sub>c</sub>+θ)), τ<sub>D</sub> = τ<sub>2</sub> convertida para a forma ideal |

<a id="tab-tuning-rules"></a>**Tabela 7.1** Regras de sintonia (a constante de tempo do filtro IMC λ, se não for dada, é max(1.7*L*, 0.25*T*) para PI e max(0.8*L*, 0.25*T*) para PID; a constante de tempo de malha fechada τ<sub>c</sub> do SIMC [9], se não for dada, é *L*, e com um integrador *T*<sub>i</sub> = 4(τ<sub>c</sub>+*L*); o PID do SIMC usa o modelo de segunda ordem + tempo morto *k*, τ<sub>1</sub>, τ<sub>2</sub>, θ obtido da função de transferência pela regra da metade: das constantes de tempo dos polos reais, a maior primeiro, τ<sub>2</sub> recebe metade da terceira, e θ é o tempo morto mais as constantes de tempo dos zeros no semiplano direito, metade da terceira e todas as menores; quando os polos são um único par complexo, *K*<sub>P</sub> = 2τ<sub>0</sub>ζ/(*k*(τ<sub>c</sub>+θ)), *T*<sub>i</sub> = 2τ<sub>0</sub>ζ, *T*<sub>d</sub> = τ<sub>0</sub>/(2ζ))

![O cartão de sintonia automática](img/tune-card.pt.webp)

<a id="fig-tune-card"></a>**Figura 7.1** O cartão com o PID de CHR (referência, 0 % de sobressinal) para a planta do exercício 1 (terceira ordem): o modelo *K* = 1, *T* = 3.695, *L* = 0.8055 da resposta ao degrau, e os ganhos *K*<sub>P</sub> = 2.752, *K*<sub>I</sub> = 0.7449, *K*<sub>D</sub> = 1.108 pelas fórmulas da tabela [7.1](#tab-tuning-rules). Números: ① regra de sintonia, ② tipo de controlador, ③ modelo e ganhos, ④ Aplicar ao controlador.

> **Ponto-chave**: as regras de sintonia são regras práticas para um modelo que aproxima a planta por uma primeira ordem + tempo morto. Quando a aproximação é grosseira, a resposta pode não ser a que a regra busca (é por isso que as três regras da seção [10.1](#101-exercício-1-controle-pid-de-uma-planta-de-terceira-ordem) dão resultados tão diferentes). Use o resultado de uma regra como ponto de partida e ajuste-o às especificações.


### 7.3 Projeto de compensadores de avanço e atraso

Em **Análise e projeto › Projeto de compensadores de avanço e atraso**, escolha um compensador de avanço ou de atraso e insira a margem de fase desejada PM\*, o ganho *K*<sub>c</sub> (fixado pelo erro em regime permanente) e uma folga θ. A partir da resposta em frequência de *K*<sub>c</sub>*P*(*s*), o cartão mostra cada passo do procedimento clássico: [2], [3]

- **Avanço**: a fase a acrescentar φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, a nova frequência de cruzamento ω<sub>m</sub> onde \|*K*<sub>c</sub>*P*\| = √α, e $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Atraso**: a nova frequência de cruzamento ω onde a fase é −180° + PM\* + θ, β a partir do ganho ali, e *T*<sub>2</sub> = 10/ω.
- **Avanço-atraso**: a nova frequência de cruzamento ω<sub>c</sub> (a frequência de cruzamento de fase de *K*<sub>c</sub>*P*, ou um valor inserido), a fase φ<sub>m</sub> a acrescentar ali, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α e *T*<sub>2</sub> = 10/ω<sub>c</sub>.

A margem de fase obtida aparece no fim, e **Aplicar ao controlador** define o compensador. Se a margem ficar abaixo do alvo (num compensador de avanço, quando o cruzamento se desloca para onde a fase cai rápido), aumente θ.

A fase que um compensador de avanço $K_c(T_1s+1)/(\alpha T_1s+1)$ acrescenta é máxima em ω<sub>m</sub> = 1/(*T*<sub>1</sub>√α), onde vale

$$
\varphi_m=\arcsin\frac{1-\alpha}{1+\alpha}
$$

Ali o ganho é multiplicado por 1/√α (−10 log<sub>10</sub>α dB), então escolher como novo cruzamento a frequência em que o ganho não compensado é √α acrescenta a fase da forma mais eficiente (figura [7.2](#fig-comp-card)).

![O cartão de projeto de um compensador de avanço](img/comp-card.pt.webp)

<a id="fig-comp-card"></a>**Figura 7.2** O cartão projetando um compensador de avanço para o integrador + primeira ordem 1/(*s*(*s*+1)) com PM\* = 50°, *K*<sub>c</sub> = 10 e θ = 5°. Ele acrescenta 37.04° à margem de fase não compensada de 17.96° (cruzamento em 3.084 rad/s), dando uma margem de fase de 49.77° com o cruzamento em 4.425 rad/s. Números: ① tipo de compensador, ② passos do projeto, ③ Aplicar ao controlador.


**Compensador de avanço (lugar das raízes)** recebe o coeficiente de amortecimento ζ e a frequência natural ω<sub>n</sub> dos polos dominantes $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ a posicionar. O cartão segue o método do lugar das raízes: a fase φ que o compensador deve acrescentar em *s*<sub>d</sub> pela condição de ângulo, o zero e o polo pelo método da bissetriz, e o ganho pela condição de módulo. Depois mostra os polos de malha fechada compensados e avisa quando *s*<sub>d</sub> não é dominante.

### 7.4 Pré-alimentação e controle em cascata

Em **Análise e projeto › Pré-alimentação e controle em cascata**: Escolha **Pré-alimentação da referência**, **Pré-alimentação da perturbação** ou **Controle em cascata**; o cartão mostra a estrutura como diagrama de blocos com seus parâmetros. Com **Aplicar** marcado, o painel **Resposta temporal** desenha a estrutura simulada com a planta e o controlador atuais ao lado de somente realimentação (tracejada), no lugar da saída das configurações, e abaixo uma tabela no lugar dos cartões de indicadores (sobressinal, tempo de acomodação e de subida, ou o maior desvio pela perturbação em degrau e o tempo de recuperação, e IAE). Uma mudança no cartão é refletida de imediato. Enquanto é aplicada, o painel **Diagrama de blocos** mostra a estrutura (um clique em r, C(s), P(s) ou d abre o seu cartão; um clique num bloco da própria estrutura, K_ff, K_d/(T_m s + 1), C1(s) ou P1(s), abre este cartão). A perturbação em degrau da pré-alimentação da perturbação e da cascata é a de **Sistema › Perturbação d** (amplitude e instante); aplicar ativa-a.

- Um *K*<sub>ff</sub> vazio significa 1/*P*(0).
- A pré-alimentação da perturbação subtrai *K*<sub>d</sub>*d* medida através de uma constante de tempo *T*<sub>m</sub>.
- O controle em cascata acrescenta um atuador *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) e uma malha interna *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)).

Os outros gráficos mantêm a malha única.

![O cartão de pré-alimentação](img/ff-card.pt.webp)

<a id="fig-ff-card"></a>**Figura 7.3** Pré-alimentação da perturbação (*K*<sub>d</sub> = 1, *T*<sub>m</sub> = 0) acrescentada ao controle PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4) da terceira ordem. O maior desvio causado pela perturbação *d* = 0.5 em *t* = 10 s cai de 0.2547 para 0, e o IAE de 3.65 para 2.60. A perturbação é medida e cancelada na entrada da planta, então atua antes que a realimentação perceba qualquer erro. Números: ① Aplicar, ② Estrutura, ③ Diagrama de blocos, ④ as duas respostas, ⑤ a tabela de seus indicadores.

### 7.5 Varredura de parâmetro

Em **Análise e projeto › Varredura de parâmetro**, escolha um parâmetro da planta ou do controlador e insira até 8 valores separados por vírgulas. Os resultados de todos os valores são sobrepostos em cores diferentes em cada gráfico, e uma tabela dá o sobressinal, o tempo de acomodação, as margens de estabilidade, a estabilidade e a verificação das especificações. Clicar numa linha usa aquele valor. Mostra num relance a tendência quando um parâmetro muda (seção [10.2](#102-exercício-2-controle-pi-de-uma-planta-com-tempo-morto)).

![Varredura de parâmetro](img/sweep.pt.webp)

<a id="fig-sweep"></a>**Figura 7.4** A resposta temporal do controlador do exercício 1 com *K*<sub>P</sub> variando em 0.5, 1, 2 e 4. Quanto maior *K*<sub>P</sub>, mais rápida a resposta, mas maiores o sobressinal e o pico do sinal de controle.


### 7.6 Comparando respostas

**Arquivo › Comparar e redefinir › Manter a resposta atual** mantém a resposta atual como uma linha cinza (até 4) para comparar com a resposta após uma alteração. **Apagar as mantidas** as remove; **Restaurar padrões** restaura as configurações iniciais. As linhas cinzentas são desenhadas em y(t) e em u(t). Um rótulo escrito em **Rótulo da resposta a manter** antes de manter (por exemplo K_P = 1) dá nome à linha nas legendas; os rótulos das respostas mantidas podem ser alterados na lista abaixo dos botões (vazio: Mantida n).

## 8. Exercícios e tarefas de projeto

O menu **Exercícios** abre três cartões para os estudantes trabalharem por conta própria: [17], [20]

- **Exercício de estimação** (dois tipos): estimar os parâmetros de uma planta oculta lendo um gráfico (seção [8.1](#81-exercício-de-estimação)).
- **Exercícios de autoavaliação** (13 tipos): inserir as respostas para que sejam verificadas e ver a solução passo a passo (seção [8.2](#82-exercícios-de-autoavaliação)).
- **Tarefas de projeto** (sete tipos): ajustar você mesmo um controlador e tê-lo avaliado segundo especificações (seção [8.3](#83-tarefas-de-projeto)).

Em vez de por cartão, o menu lista todos os tipos sob seis temas na ordem de aprendizagem (tabela [8.1](#tab-exercises-topic); numa tela larga os temas ficam lado a lado em colunas, seção [17.6](#176-menu-exercícios)), para que os estudantes o percorram ao longo do curso (tabela [12.1](#tab-course-plan)).

| Tema | Exercício de estimação | Exercícios de autoavaliação | Tarefas de projeto |
|---|---|---|---|
| 1. Funções de transferência e diagramas de blocos | | Função de transferência de um modelo físico, Redução de diagramas de blocos | |
| 2. Resposta transitória | Estimar a planta a partir da resposta ao degrau | Resposta transitória de um sistema de segunda ordem, Polos e respostas ao degrau, Frações parciais e resposta ao degrau | |
| 3. Estabilidade e erro em regime permanente | | Tabela de Routh, Erro em regime permanente | |
| 4. Resposta em frequência | Estimar a planta a partir do diagrama de Bode | Resposta em regime a uma entrada senoidal, Assíntotas do diagrama de Bode, Critério de estabilidade de Nyquist, Margens de estabilidade no diagrama de Bode | |
| 5. Lugar das raízes | | Regras de construção do lugar das raízes, Ganho sobre o lugar das raízes | |
| 6. Projeto do controlador | | | Especificações da resposta ao degrau, Margens de estabilidade e tempo de acomodação, Compensador de avanço e atraso, Rejeição de perturbações, Controle de dois graus de liberdade, Estabilização de uma planta instável, Saturação e anti-windup |

<a id="tab-exercises-topic"></a>**Tabela 8.1** Os exercícios por tema (a ordem do menu **Exercícios**)

Cada cartão gera seu enunciado a partir do **Número do exercício** com um gerador aleatório, de modo que o mesmo número dá o mesmo enunciado: um professor pode dar a todos o mesmo enunciado pelo número e salvá-lo num cenário (capítulo [9](#9-salvar-e-compartilhar)). **Novo exercício** sorteia um número.

### 8.1 Exercício de estimação

O cartão **Exercício de estimação** pede os parâmetros de uma planta oculta, lidos num gráfico de sua resposta. Insira as estimativas e pressione **Verificar**: a resposta das estimativas é sobreposta à verdadeira, e estimativas dentro de 10 % recebem ✓. **Mostrar a resposta** dá os valores verdadeiros, e **Usar esta planta** coloca essa planta no simulador.

#### Estimar a planta a partir da resposta ao degrau

- **Enunciado**: a resposta ao degrau unitário de uma planta oculta $P(s)=Ke^{-Ls}/(Ts+1)$ (*K* = 0.5–3, *T* = 0.5–5 s, *L* = 0.1 s até *T*); passando o ponteiro leem-se *t* e *y*.
- **Respostas**: *K*, *T* e *L*.
- **Como**: *K* é o valor final (a resposta a um degrau unitário tende a *K*), *L* o instante em que a resposta começa a se mover, e *T* o instante em que ela atinge 63.2 % do valor final menos *L*.
- **Verificação**: compare a resposta sobreposta das estimativas com a verdadeira; onde elas se separam mostra qual valor está errado.

<!-- BEGIN:exe_step -->
**Exemplo** (exercício número 5)

A planta oculta é $P(s)=\dfrac{2.26}{4s+1}e^{-0.7s}$. A resposta começa a se mover em *t* = 0.7 s (*L* = 0.7 s) e se acomoda em 2.26 (*K* = 2.26). Ela atinge 63.2 % do valor final (*y* = 1.428) em *t* = 4.7 s, então *T* = 4.7 − 0.7 = 4 s.
<!-- END:exe_step -->

![Exercício de estimação (resposta ao degrau)](img/ex-step.pt.webp)

<a id="fig-ex-step"></a>**Figura 8.1** O gráfico do exercício de estimação “Resposta ao degrau” (exercício número 5). Números: ① a resposta começa a se mover em *t* = 0.7 s (*L*), ② atinge 63.2 % do valor final (*y* = 1.43) em *t* = 4.7 s (*L* + *T*), ③ o valor final 2.26 (*K*).

#### Estimar a planta a partir do diagrama de Bode

- **Enunciado**: o ganho e a fase de uma planta oculta; passando o ponteiro leem-se ω, o ganho e a fase. O número do exercício escolhe uma de três plantas, e os campos têm os nomes dela:
  - $K/((T_1s+1)(T_2s+1))$ (*T*<sub>2</sub> é de 1/5 a 1/20 de *T*<sub>1</sub>)
  - $Ke^{-Ls}/(Ts+1)$
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ (ζ = 0.1–0.7)
- **Respostas**: *K*, *T*<sub>1</sub>, *T*<sub>2</sub> (em qualquer ordem); ou *K*, *T*, *L*; ou *K*, ω<sub>n</sub>, ζ.
- **Como**: leia *K* no ganho em baixas frequências 20 log<sub>10</sub>*K*. O *T* de uma primeira ordem é lido na frequência de canto 1/*T*, onde o ganho caiu 3 dB e a fase é −45°. O tempo morto *L* vem do atraso de fase extra ω*L* que a primeira ordem sozinha não explica. Num sistema de segunda ordem, ω<sub>n</sub> está onde a fase é −90°, e ζ é lido pela altura do pico de ressonância (mais alto para ζ menor).

### 8.2 Exercícios de autoavaliação

O cartão **Exercícios de autoavaliação** propõe enunciados que verificam suas próprias respostas. A tabela [8.2](#tab-kinds-self-check-exercise) lista os tipos na ordem dos temas. Todos funcionam do mesmo modo:

- **Verificar** marca cada resposta com ✓ ou ✗; a tolerância é dada no texto do cartão (em geral 2 %).
- **Mostrar a resposta** dá todos os valores.
- **Mostrar os passos** mostra a solução passo a passo com os números do enunciado (o botão vira **Próximo passo**).
- **Usar esta planta**, após a resposta ou o último passo, faz do sistema do enunciado a planta, para conferir a resposta no diagrama de Bode, na tabela de Routh, no mapa de polos e zeros etc. do simulador.
- Uma resposta de vários valores (frequências de canto, ângulos das assíntotas, …) é inserida com vírgulas entre eles, em qualquer ordem.

<!-- BEGIN:exe_bodedead -->
**Exemplo** (exercício número 1)

A planta oculta é $Ke^{-Ls}/(Ts+1)$. O ganho em baixas frequências, 8.53 dB, dá *K* = 2.67, e a quebra onde o ganho caiu 3 dB, em ω = 0.2941 rad/s, dá *T* = 3.4 s. Ali a fase seria −45° só para o atraso de primeira ordem, mas é -55.95°: a defasagem extra ω*L* dá *L* = 0.65 s.
<!-- END:exe_bodedead -->

![Exercício de estimação (diagrama de Bode)](img/ex-bode.pt.webp)

<a id="fig-ex-bode"></a>**Figura 8.2** Os gráficos do exercício de estimação “Diagrama de Bode” (exercício número 1). Números: ① o ganho em baixas frequências 8.53 dB (*K* = 2.67), ② o canto onde o ganho caiu 3 dB, ω = 0.294 rad/s (*T* = 3.4 s), ③ a fase ali, −56.0° (−45° para a primeira ordem sozinha; a diferença é o atraso do tempo morto *L* = 0.65 s).

<!-- BEGIN:exe_bodelags -->
**Exemplo** (exercício número 2)

A planta oculta é $K/((T_1s+1)(T_2s+1))$. O ganho em baixas frequências, 11.43 dB, dá *K* = 10<sup>11.43/20</sup> = 3.73. A primeira quebra, onde o ganho começa a cair (fase perto de −45°), em ω = 0.1111 rad/s dá *T*<sub>1</sub> = 1/0.1111 = 9 s, e a segunda, onde a inclinação passa a −40 dB/déc, em ω = 1.111 rad/s dá *T*<sub>2</sub> = 0.9 s.
<!-- END:exe_bodelags -->

![Estimação pelo diagrama de Bode (duas primeiras ordens)](img/ex-bode-lags.pt.webp)

<a id="fig-ex-bode-lags"></a>**Figura 8.3** O ganho do exercício de estimação “Diagrama de Bode” (exercício número 2, $K/((T_1s+1)(T_2s+1))$). Números: ① o ganho em baixas frequências 11.4 dB (*K* = 3.73), ② o primeiro canto ω = 0.111 rad/s (ganho 3 dB abaixo; *T*<sub>1</sub> = 9 s), ③ o segundo canto ω = 1.11 rad/s (a inclinação passa a −40 dB/déc; *T*<sub>2</sub> = 0.9 s).

<!-- BEGIN:exe_bodesecond -->
**Exemplo** (exercício número 5)

A planta oculta é $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$. O ganho em baixas frequências, -4.152 dB, dá *K* = 0.62, e ω<sub>n</sub> é onde a fase vale −90°: ω = 6.9 rad/s. O ganho em ω<sub>n</sub> menos o de baixas frequências, -0.8279 dB, é igual a 20 log<sub>10</sub>(1/(2ζ)), o que dá ζ = 0.55 (para ζ menor que 0.5 a diferença é positiva: um pico de ressonância).
<!-- END:exe_bodesecond -->

![Estimação pelo diagrama de Bode (segunda ordem)](img/ex-bode-second.pt.webp)

<a id="fig-ex-bode-second"></a>**Figura 8.4** O exercício de estimação “Diagrama de Bode” (exercício número 5, $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$). Números: ① o ganho em baixas frequências −4.15 dB (*K* = 0.62), ② o ganho −4.98 dB em ω<sub>n</sub> = 6.9 rad/s (a diferença −0.83 dB = 20 log<sub>10</sub>(1/(2ζ)) dá ζ = 0.55), ③ a fase −90° em ω = 6.9 rad/s (ω<sub>n</sub>).

| Tema | Tipo | O que você responde |
|---|---|---|
| 1 | Função de transferência de um modelo físico | *P*(*s*) de um sistema massa–mola–amortecedor, circuito RLC, dois tanques de água ou motor de corrente contínua a partir de sua figura, equações e parâmetros: o ganho estático com ω<sub>n</sub> e ζ, as constantes de tempo, ou os coeficientes do denominador |
| 1 | Redução de diagramas de blocos | o numerador e o denominador de *Y*(*s*)/*R*(*s*) de um diagrama de blocos |
| 2 | Resposta transitória de um sistema de segunda ordem | ζ e ω<sub>n</sub> de uma malha fechada dada, o sobressinal, o instante de pico e o tempo de acomodação 4/(ζω<sub>n</sub>) |
| 2 | Polos e respostas ao degrau | qual de quatro respostas ao degrau corresponde aos polos desenhados |
| 2 | Frações parciais e resposta ao degrau | os coeficientes *A*<sub>0</sub>, *A*<sub>1</sub>, *A*<sub>2</sub> de *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> para um *G*(*s*) dado, e *y*(1) |
| 3 | Tabela de Routh | a primeira coluna da tabela de Routh para um *K* dado, suas trocas de sinal e o maior *K* estável |
| 3 | Erro em regime permanente | o tipo de um *L*(*s*) dado e os erros para degrau, rampa e parábola unitários (∞ se ilimitado) |
| 4 | Resposta em regime a uma entrada senoidal | a razão de amplitudes \|*G*(*j*ω)\|, a amplitude de saída e a defasagem para *u*(*t*) = *A* sin ω*t* |
| 4 | Assíntotas do diagrama de Bode | as inclinações em baixas e altas frequências, o ganho da assíntota de baixa frequência em ω = 1 rad/s e as frequências de canto de um *L*(*s*) dado |
| 4 | Critério de estabilidade de Nyquist | *P*, os envolvimentos *N* de −1 no sentido horário de um diagrama de Nyquist desenhado, e *Z* = *N* + *P* |
| 4 | Margens de estabilidade no diagrama de Bode | as margens de ganho e de fase e suas frequências de cruzamento, lidas no diagrama de Bode de uma malha oculta (passe o ponteiro para ler os valores) |
| 5 | Regras de construção do lugar das raízes | o centro e os ângulos das assíntotas, os pontos de saída e de entrada, os cruzamentos com o eixo imaginário de um lugar desenhado |
| 5 | Ganho sobre o lugar das raízes | o polo de malha fechada σ + *j*ω<sub>d</sub> onde um lugar das raízes desenhado cruza a reta de um ζ dado, e seu ganho *K* |

<a id="tab-kinds-self-check-exercise"></a>**Tabela 8.2** Os tipos de exercício de autoavaliação (na ordem dos temas)

A seguir vem cada tipo, na ordem dos temas: o enunciado, o que você responde, como resolver e como conferir a resposta.

#### Função de transferência de um modelo físico

- **Enunciado**: a figura e as equações do cartão do modelo físico (seção [4.1](#41-planta-ps)) com valores numéricos dos parâmetros: um sistema massa–mola–amortecedor, um circuito RLC, dois tanques de água em série ou um motor de corrente contínua (velocidade).
- **Respostas**: para o massa–mola–amortecedor e o circuito RLC, o ganho estático *P*(0), ω<sub>n</sub> e ζ; para os tanques, *P*(0) e as duas constantes de tempo; para o motor, os coeficientes *a*<sub>2</sub>, *a*<sub>1</sub>, *a*<sub>0</sub> do denominador e *P*(0). Todos dentro de 2 %.
- **Como**: aplique a transformada de Laplace às equações com condições iniciais nulas e encontre *P*(*s*) = *Y*(*s*)/*U*(*s*). Compare o denominador com as formas padrão *s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup> ou (*T*<sub>1</sub>*s* + 1)(*T*<sub>2</sub>*s* + 1) para ler cada grandeza.
- **Verificação**: **Usar esta planta** configura o modelo com esses parâmetros; compare com as fórmulas do cartão dele.

<!-- BEGIN:exq_physical -->
**Exemplo** (exercício número 1)

**Enunciado**

Massa–mola–amortecedor: Massa $m$ [kg] = 1, Constante da mola $k$ [N/m] = 4, Coeficiente de amortecimento $c$ [N·s/m] = 1.6

**Passo 1.** Função de transferência a partir das equações (transformada de Laplace com valores iniciais nulos):

$$\begin{gathered}(ms^2+cs+k)\,Y(s)=U(s)\\P(s)=\dfrac{Y(s)}{U(s)}=\dfrac{1}{ms^2+cs+k}\\=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}\\K=\dfrac{1}{k},\quad \omega_n=\sqrt{\dfrac{k}{m}},\quad \zeta=\dfrac{c}{2\sqrt{mk}}\end{gathered}$$

**Passo 2.** Com os valores dos parâmetros:

$$P(s)=\dfrac{1}{s^{2} + 1.6s + 4}$$

**Passo 3.** Leia as grandezas pedidas na função de transferência:

$$K=\dfrac{1}{k}=0.25,\quad \omega_n=\sqrt{\dfrac{k}{m}}=2,\quad \zeta=\dfrac{c}{2\sqrt{mk}}=0.4$$

**Respostas** Ganho estático K = P(0) = 0.25, Frequência natural ωn [rad/s] = 2, Coeficiente de amortecimento ζ = 0.4
<!-- END:exq_physical -->

![O exercício sobre a função de transferência de um modelo físico](img/quiz-physical.pt.webp)

<a id="fig-quiz-physical"></a>**Figura 8.5** O enunciado do exercício de autoavaliação “Função de transferência de um modelo físico” (exercício número 1). Números: ① a figura e a equação do modelo, ② os valores dos parâmetros.

#### Redução de diagramas de blocos

- **Enunciado**: um de cinco diagramas de blocos com ligações em série, em paralelo e em realimentação, malhas internas e caminhos diretos, e seus blocos *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), … (figura [8.6](#fig-quiz-blocks)).
- **Respostas**: o numerador e o denominador de *Y*(*s*)/*R*(*s*), como polinômios em *s* escritos como numa função de transferência (por exemplo `(s+1)(s+2)+3` ou `[1 3 5]`). Qualquer forma equivalente está certa; nada precisa ser cancelado.
- **Como**: reduza de dentro para fora com as regras *G*<sub>1</sub>*G*<sub>2</sub> (série), *G*<sub>1</sub> + *G*<sub>2</sub> (paralelo) e *G*/(1 + *GH*) (realimentação); mova um ponto de soma antes de reduzir um caminho direto.
- **Verificação**: os passos mostram a ordem da redução e cada fórmula (**Usar esta planta** não é oferecido para este tipo).

<!-- BEGIN:exq_blocks -->
**Exemplo** (exercício número 3)

**Enunciado**

Os blocos (o diagrama está na figura abaixo): $G_1(s)=\dfrac{3}{s + 5}$, $H_1(s)=1$, $G_2(s)=\dfrac{1}{s}$, $H_2(s)=5$

**Passo 1.** Reduza cada malha com a regra de realimentação G/(1 + GH):

$$\dfrac{G_1}{1+G_1H_1},\quad \dfrac{G_2}{1+G_2H_2}$$

**Passo 2.** Multiplique os dois blocos reduzidos, em série:

$$\dfrac{Y(s)}{R(s)}=\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}$$

**Passo 3.** Substitua os blocos e elimine as frações internas:

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Passo 4.** Cancele os fatores comuns, se houver (também um fator comum de todos os coeficientes):

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Respostas** Numerador de Y(s)/R(s) = $3$, Denominador de Y(s)/R(s) = $s^{2} + 13s + 40$
<!-- END:exq_blocks -->

![O exercício de redução de diagramas de blocos](img/quiz-blocks.pt.webp)

<a id="fig-quiz-blocks"></a>**Figura 8.6** O enunciado do exercício de autoavaliação “Redução de diagramas de blocos” (exercício número 3). Números: ① os blocos, ② o diagrama de blocos (duas malhas em série: *G*<sub>1</sub> com *H*<sub>1</sub>, *G*<sub>2</sub> com *H*<sub>2</sub>).

#### Resposta transitória de um sistema de segunda ordem

- **Enunciado**: uma malha fechada *T*(*s*) = ω<sub>n</sub><sup>2</sup>/(*s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup>) com números (ζ = 0.1–0.8, ω<sub>n</sub> = 1–10 rad/s).
- **Respostas**: ζ, ω<sub>n</sub>, o sobressinal máximo [%], o instante de pico e o tempo de acomodação 4/(ζω<sub>n</sub>).
- **Como**: compare o denominador com a forma padrão para obter ω<sub>n</sub> e ζ, depois use 100e<sup>−πζ/√(1−ζ²)</sup> %, π/(ω<sub>n</sub>√(1−ζ²)) e 4/(ζω<sub>n</sub>).
- **Verificação**: **Usar esta planta** fecha a malha ω<sub>n</sub><sup>2</sup>/(*s*(*s* + 2ζω<sub>n</sub>)) com controle P (*K*<sub>P</sub> = 1), de modo que a malha fechada é *T*(*s*); compare com os indicadores de resposta (a fórmula do tempo de acomodação é uma estimativa) (figura [8.7](#fig-quiz-second)).

<!-- BEGIN:exq_second -->
**Exemplo** (exercício número 1)

**Enunciado**

$$T(s)=\dfrac{16}{s^{2} + 3.2s + 16}$$

**Passo 1.** Compare o denominador com s² + 2ζωn s + ωn²:

$$\omega_n^2=16\ \Rightarrow\ \omega_n=4,\qquad 2\zeta\omega_n=3.2\ \Rightarrow\ \zeta=0.4$$

**Passo 2.** O sobressinal máximo:

$$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}=25.38\ \%$$

**Passo 3.** O tempo de pico:

$$t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.8569\ {\rm s}$$

**Passo 4.** O tempo de acomodação (2 %):

$$t_s\approx\dfrac{4}{\zeta\omega_n}=2.5\ {\rm s}$$

**Respostas** Coeficiente de amortecimento ζ = 0.4, Frequência natural ωn [rad/s] = 4, Sobressinal máximo [%] = 25.38, Tempo de pico [s] = 0.8569, Tempo de acomodação 4/(ζωn) [s] = 2.5
<!-- END:exq_second -->

![Verificação da resposta transitória de segunda ordem](img/quiz-second.pt.webp)

<a id="fig-quiz-second"></a>**Figura 8.7** A resposta temporal após **Usar esta planta** em “Resposta transitória de um sistema de segunda ordem” (exercício número 1). Números: ① o pico 1.25 em *t* = 0.857 s (o instante de pico da fórmula), ② o sobressinal máximo 25.6 % (25.4 % pela fórmula), ③ o tempo de acomodação (±2 %) 2.10 s (a fórmula 4/(ζω<sub>n</sub>) = 2.5 s é uma estimativa).

#### Polos e respostas ao degrau

- **Enunciado**: os polos de um sistema de segunda ordem e as respostas ao degrau unitário de quatro sistemas com ζ e ω<sub>n</sub> diferentes, numeradas de 1 a 4.
- **Respostas**: o número da resposta do sistema cujos polos estão desenhados.
- **Como**: o tamanho da parte real ζω<sub>n</sub> diz quão rápido a resposta decai, a parte imaginária ω<sub>d</sub> quão rápido ela oscila, e o ângulo a partir da origem o coeficiente de amortecimento. Dois polos no eixo real dão uma resposta sem oscilação.

<!-- BEGIN:exq_poles -->
**Exemplo** (exercício número 1)

**Enunciado**

(ζ, ω<sub>n</sub>) dos quatro sistemas: 1: (0.15, 1), 2: (1.5, 1), 3: (0.4, 1), 4: (1.5, 3). Polos desenhados: $s=-0.15+j0.9887,\ -0.15-j0.9887$

**Passo 1.** Os polos são -0.15 ± j0.9887: a distância à origem é ωn = 1 e cos θ = ζ = 0.15 (θ a partir do semieixo real negativo).

**Passo 2.** O sobressinal é de 62.09 % e a resposta se acomoda em cerca de 4/(ζωn) = 26.67 s.

**Passo 3.** A resposta 1 tem esse sobressinal e essa rapidez.

**Respostas** Número da resposta ao degrau correspondente = 1
<!-- END:exq_poles -->

![O exercício sobre polos e respostas ao degrau](img/quiz-poles.pt.webp)

<a id="fig-quiz-poles"></a>**Figura 8.8** Os gráficos do exercício de autoavaliação “Polos e respostas ao degrau” (exercício número 1). Números: ① os polos desenhados, −0.15 ± *j*0.989, ② a resposta do sistema deles, 1 (um sobressinal de 62 %, uma oscilação que decai devagar).

#### Frações parciais e resposta ao degrau

- **Enunciado**: *G*(*s*) = *K*/((*s* + *a*)(*s* + *b*)) ou *K*(*s* + *z*)/((*s* + *a*)(*s* + *b*)).
- **Respostas**: os coeficientes da resposta ao degrau unitário *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup>, e seu valor *y*(1) em *t* = 1 s.
- **Como**: expanda *Y*(*s*) = *G*(*s*)/*s* = *A*<sub>0</sub>/*s* + *A*<sub>1</sub>/(*s* + *a*) + *A*<sub>2</sub>/(*s* + *b*); cada coeficiente é *Y*(*s*) vezes seu fator, avaliado naquele polo (o resíduo). *A*<sub>0</sub> é o valor final *G*(0), e *A*<sub>0</sub> + *A*<sub>1</sub> + *A*<sub>2</sub> = *y*(0) = 0 confere o resultado.
- **Verificação**: **Usar esta planta** desenha a resposta ao degrau unitário da planta isolada na resposta temporal, onde se leem *y*(1) e o valor final (a aba **Modos** mostra os termos da malha fechada, não os deste enunciado) (figura [8.9](#fig-quiz-pfrac)).

<!-- BEGIN:exq_pfrac -->
**Exemplo** (exercício número 1)

**Enunciado**

$$G(s)=\dfrac{12(s+3)}{(s+1)(s+4)}$$

Forma da resposta: $y(t)=A_0+A_1e^{-1t}+A_2e^{-4t}$

**Passo 1.** A resposta ao degrau é Y(s) = G(s)/s; decomponha em frações parciais:

$$\begin{aligned}Y(s)&=\dfrac{12s + 36}{s(s+1)(s+4)}\\&=\dfrac{A_0}{s}+\dfrac{A_1}{s+1}+\dfrac{A_2}{s+4}\end{aligned}$$

**Passo 2.** Cada coeficiente: multiplique Y(s) pelo seu fator e faça s igual a esse polo (resíduo).

$$\begin{aligned}A_0&=\left.\dfrac{12s + 36}{(s+1)(s+4)}\right|_{s=0}=9\\A_1&=\left.\dfrac{12s + 36}{s(s+4)}\right|_{s=-1}=-8\\A_2&=\left.\dfrac{12s + 36}{s(s+1)}\right|_{s=-4}=-1\end{aligned}$$

**Passo 3.** A transformada inversa de Laplace de cada termo (1/s → 1, 1/(s + a) → e^(−at)):

$$y(t)=9-8e^{-t}-e^{-4t}$$

**Passo 4.** Em t = 1 s:

$$y(1)=9-8e^{-1}-e^{-4}=6.039$$

**Respostas** A0 = y(∞) = 9, A1 (coeficiente de e^(−at)) = -8, A2 (coeficiente de e^(−bt)) = -1, y(1) = 6.039
<!-- END:exq_pfrac -->

![Verificação das frações parciais](img/quiz-pfrac.pt.webp)

<a id="fig-quiz-pfrac"></a>**Figura 8.9** A resposta temporal após **Usar esta planta** em “Frações parciais e resposta ao degrau” (exercício número 1): a resposta ao degrau unitário da planta isolada *G*(*s*) = 12(*s*+3)/((*s*+1)(*s*+4)). Números: ① *y*(1) = 6.04, ② o valor final *A*<sub>0</sub> = *G*(0) = 9.

#### Tabela de Routh

- **Enunciado**: a equação característica 1 + *K*/*D*(*s*) = 0 (*D*(*s*) de ordem 3 ou 4) e seu polinômio para um *K* dado.
- **Respostas**: a primeira coluna da tabela de Routh para esse *K*, suas trocas de sinal (os polos de malha fechada no semiplano direito) e o maior *K* com malha fechada estável.
- **Como**: monte a tabela de Routh e conte as trocas de sinal da primeira coluna. Para o limite, escreva a primeira coluna em função de *K* e encontre onde ela é toda positiva.
- **Verificação**: **Usar esta planta** define esse *K*; compare com a tabela do painel **Critério de Routh–Hurwitz**.

<!-- BEGIN:exq_routh -->
**Exemplo** (exercício número 1)

**Enunciado**

$$1+\dfrac{K}{D(s)}=0,\quad D(s)=s(s+1)(s+2),\quad K=9.7:\ s^{3} + 3s^{2} + 2s + 9.7=0$$

**Passo 1.** A equação característica com K = 9.7:

$$s^{3} + 3s^{2} + 2s + 9.7=0$$

**Passo 2.** As duas primeiras linhas são seus coeficientes tomados alternadamente; cada elemento seguinte é obtido das duas linhas acima.

$$b_1=\dfrac{a_1a_2-a_0a_3}{a_1},\quad b_2=\dfrac{a_1a_4-a_0a_5}{a_1},\ \ldots$$

**Passo 3.** A tabela de Routh:

$$\begin{array}{l|rr}s^{3} & 1 & 2\\s^{2} & 3 & 9.7\\s^{1} & -1.233 & 0\\s^{0} & 9.7 & 0\end{array}$$

**Passo 4.** A primeira coluna é 1, 3, -1.233, 9.7: ela muda de sinal 2 vezes, portanto há 2 polos de malha fechada no semiplano direito.

**Passo 5.** Com K como variável, a primeira coluna só é positiva para 0 < K < 6; em K = 6 uma linha se anula e a malha fechada tem polos no eixo imaginário.

**Respostas** Primeira coluna, linha s³ = 1, Primeira coluna, linha s² = 3, Primeira coluna, linha s¹ = -1.233, Primeira coluna, linha s⁰ = 9.7, Número de mudanças de sinal = 2, Estável para 0 < K < = 6
<!-- END:exq_routh -->

#### Erro em regime permanente

- **Enunciado**: a malha *L*(*s*) de um sistema com realimentação unitária (do tipo 0, 1 ou 2; a malha fechada é estável).
- **Respostas**: o tipo e os erros para degrau, rampa e parábola unitários na referência; insira ∞ para um erro que cresce sem limite.
- **Como**: o tipo é o número de polos na origem. Pelas constantes de erro *K*<sub>p</sub> = *L*(0), *K*<sub>v</sub> = lim *sL*(*s*) e *K*<sub>a</sub> = lim *s*<sup>2</sup>*L*(*s*), os erros são 1/(1 + *K*<sub>p</sub>), 1/*K*<sub>v</sub> e 1/*K*<sub>a</sub>.
- **Verificação**: após **Usar esta planta**, compare com o painel **Erro em regime permanente**.

<!-- BEGIN:exq_sse -->
**Exemplo** (exercício número 1)

**Enunciado**

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Passo 1.** L(s) tem 0 polo(s) na origem, portanto o sistema é do tipo 0.

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Passo 2.** As constantes de erro:

$$K_p=\lim_{s\to0}L(s)=5,\quad K_v=\lim_{s\to0}sL(s)=0,\quad K_a=\lim_{s\to0}s^2L(s)=0$$

**Passo 3.** Os erros em regime permanente:

$$e_{\rm step}=\dfrac{1}{1+K_p}=0.1667,\quad e_{\rm ramp}=\dfrac{1}{K_v}=\infty,\quad e_{\rm parabola}=\dfrac{1}{K_a}=\infty$$

**Respostas** Tipo do sistema = 0, Erro em regime permanente para um degrau unitário = 0.1667, Erro em regime permanente para uma rampa unitária = ∞, Erro em regime permanente para uma parábola unitária = ∞
<!-- END:exq_sse -->

#### Resposta em regime a uma entrada senoidal

- **Enunciado**: um *G*(*s*) estável (uma primeira ordem, duas primeiras ordens ou uma segunda ordem) e a entrada *u*(*t*) = *A* sin ω*t*.
- **Respostas**: a razão de amplitudes \|*G*(*j*ω)\|, a amplitude da saída e a defasagem ∠*G*(*j*ω) [°] (negativa para atraso).
- **Como**: em regime permanente a saída é *A*\|*G*(*j*ω)\| sin(ω*t* + ∠*G*(*j*ω)). Faça *s* = *j*ω, multiplique os módulos dos fatores e some suas fases; uma primeira ordem 1/(*Ts* + 1) tem módulo 1/√(1 + (ω*T*)<sup>2</sup>) e fase −arctan ω*T*.
- **Verificação**: **Usar esta planta** torna *A* sin ω*t* a referência da planta isolada e abre a aba **Entrada senoidal** sob o diagrama de Bode, onde a razão de amplitudes e a defasagem simuladas aparecem ao lado das respostas (figura [8.10](#fig-quiz-sine)).

<!-- BEGIN:exq_sine -->
**Exemplo** (exercício número 1)

**Enunciado**

$$G(s)=\dfrac{5}{(s+1)(0.1s+1)},\quad u(t)=2\sin 0.5t$$

**Passo 1.** Em regime permanente a saída de um sistema estável é uma senoide de mesma frequência, multiplicada por \|G(jω)\| e defasada de ∠G(jω):

$$y(t)=A\,|G(j\omega)|\sin\bigl(\omega t+\angle G(j\omega)\bigr)$$

**Passo 2.** Substitua s = jω com ω = 0.5 rad/s:

$$|G(j\omega)|=\dfrac{5}{\sqrt{1+(0.5/1)^2}\sqrt{1+(0.5/10)^2}}=4.467$$

**Passo 3.** A fase:

$$\angle G(j\omega)=-\arctan\dfrac{0.5}{1}-\arctan\dfrac{0.5}{10}=-29.43^\circ$$

**Passo 4.** A saída:

$$y(t)=2\cdot4.467\,\sin(0.5t-0.5136)=8.933\sin(0.5t-0.5136)$$

**Respostas** Razão de amplitudes \|G(jω)\| = 4.467, Amplitude da saída = 8.933, Defasagem ∠G(jω) [°] = -29.43
<!-- END:exq_sine -->

![Verificação da resposta senoidal em regime](img/quiz-sine.pt.webp)

<a id="fig-quiz-sine"></a>**Figura 8.10** O diagrama de Bode e a aba **Entrada senoidal** após **Usar esta planta** em “Resposta em regime a uma entrada senoidal” (exercício número 1; *G*(*s*) = 5/((*s*+1)(0.1*s*+1)), *u* = 2 sin 0.5*t*). Números: ① o ganho 13.0 dB em ω = 0.5 rad/s (\|*G*(*j*ω)\| = 4.47), ② a fase −29.4°, ③ a razão de amplitudes e a defasagem simuladas (como no diagrama de Bode).

#### Assíntotas do diagrama de Bode

- **Enunciado**: *L*(*s*) = *K*/*s*<sup>*m*</sup> (*m* = 0 ou 1) vezes duas primeiras ordens e, em metade dos casos, um avanço de primeira ordem.
- **Respostas**: a inclinação em baixas frequências, o ganho [dB] da assíntota de baixa frequência em ω = 1 rad/s, as frequências de canto (separadas por vírgulas) e a inclinação em altas frequências.
- **Como**: escreva cada fator como (*s*/ω<sub>b</sub> + 1): ω<sub>b</sub> é sua frequência de canto. A assíntota de baixa frequência é *K*/ω<sup>*m*</sup>, com inclinação −20*m* dB/déc e ganho 20 log<sub>10</sub>*K* em ω = 1. Em cada canto a inclinação muda −20 dB/déc para um polo e +20 dB/déc para um zero.
- **Verificação**: após **Usar esta planta**, compare com as assíntotas desenhadas no diagrama de Bode e a aba **Frequências de canto** abaixo dele (figura [8.11](#fig-quiz-asym)).

<!-- BEGIN:exq_asym -->
**Exemplo** (exercício número 1)

**Enunciado**

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Passo 1.** Escreva cada fator como (s/ωb + 1) = (Ts + 1) com T = 1/ωb: as frequências de canto são 0.1, 1, 5 rad/s.

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Passo 2.** Abaixo da menor frequência de canto, L(jω) ≈ K/(jω)^m: a assíntota cai 20m = 20 dB/déc e passa por 20 log₁₀ K = 40 dB em ω = 1 rad/s.

**Passo 3.** Em cada frequência de canto a inclinação muda −20 dB/déc para um polo e +20 dB/déc para um zero. A inclinação depois de cada uma [dB/déc]:

$$\omega=0.1:\ -40,\quad \omega=1:\ -20,\quad \omega=5:\ -40$$

**Passo 4.** Acima da maior frequência de canto a inclinação é -40 dB/déc.

**Respostas** Inclinação em baixas frequências [dB/déc] = -20, Ganho da assíntota de baixa frequência em ω = 1 rad/s [dB] = 40, Frequências de canto [rad/s] = 0.1, 1, 5, Inclinação em altas frequências [dB/déc] = -40
<!-- END:exq_asym -->

![Verificação das assíntotas](img/quiz-asym.pt.webp)

<a id="fig-quiz-asym"></a>**Figura 8.11** O diagrama de Bode com a curva **Assíntotas de L** e a aba **Frequências de canto** após **Usar esta planta** em “Assíntotas do diagrama de Bode” (exercício número 1; *L*(*s*) = 100(*s*+1)/(*s*(10*s*+1)(0.2*s*+1))). Números: ① o canto em 0.1 rad/s (inclinação −20 → −40 dB/déc), ② o canto em 1 rad/s (um zero: −40 → −20), ③ o canto em 5 rad/s (−20 → −40), ④ a tabela de cantos e inclinações.

#### Critério de estabilidade de Nyquist

- **Enunciado**: *L*(*s*) e seu diagrama de Nyquist (ω > 0 contínuo com setas, ω < 0 tracejado, −1 marcado); algumas malhas têm um polo no semiplano direito.
- **Respostas**: o número *P* de polos de malha aberta no semiplano direito, os envolvimentos *N* de −1 no sentido horário (os anti-horários contam como negativos) e o número *Z* = *N* + *P* de polos de malha fechada no semiplano direito.
- **Como**: conte *P* no denominador de *L*(*s*). Conte *N* pelos sentidos em que o diagrama cruza uma semirreta de −1 para a direita. A malha fechada é estável quando *Z* = 0.
- **Verificação**: após **Usar esta planta**, compare com a aba **Critério de Nyquist** sob o diagrama de Nyquist.

<!-- BEGIN:exq_nyquist -->
**Exemplo** (exercício número 1)

**Enunciado**

$$L(s)=\dfrac{9.3}{(s-1)(s+6)}$$

**Passo 1.** Os polos de L(s) são -6, 1: P = 1 deles estão no semiplano direito.

**Passo 2.** O diagrama começa em L(j0) = -1.55 e não cruza o semieixo real negativo em mais nenhum ponto; compare este ponto com −1.

**Passo 3.** Seguindo o diagrama de ω = −∞ a ∞, ele envolve −1 N = -1 vezes no sentido horário (um número negativo: anti-horário).

**Passo 4.** Z = N + P = 0: a malha fechada é estável.

**Respostas** Polos em malha aberta no semiplano direito P = 1, Envolvimentos de −1 no sentido horário N = -1, Polos em malha fechada no semiplano direito Z = 0
<!-- END:exq_nyquist -->

![O exercício sobre o critério de estabilidade de Nyquist](img/quiz-nyquist.pt.webp)

<a id="fig-quiz-nyquist"></a>**Figura 8.12** O enunciado e o gráfico do exercício de autoavaliação “Critério de estabilidade de Nyquist” (exercício número 1). Números: ① o enunciado *L*(*s*) (um polo no semiplano direito: *P* = 1), ② o ponto −1 (envolvido uma vez no sentido anti-horário: *N* = −1, *Z* = 0).

#### Margens de estabilidade no diagrama de Bode

- **Enunciado**: o diagrama de Bode de uma malha oculta (com linhas em 0 dB e −180°); passando o ponteiro leem-se ω, o ganho e a fase.
- **Respostas**: a margem de ganho [dB] (dentro de 1 dB), a frequência de cruzamento de fase, a margem de fase [°] (dentro de 3°) e a frequência de cruzamento de ganho (dentro de 10 %).
- **Como**: na frequência em que o ganho é 0 dB (cruzamento de ganho), leia a fase e some 180° para a margem de fase; na frequência em que a fase é −180° (cruzamento de fase), leia o ganho e troque o sinal para a margem de ganho.
- **Verificação**: após **Usar esta planta**, compare com a aba **Margens de estabilidade** sob o diagrama de Bode.

<!-- BEGIN:exq_margins -->
**Exemplo** (exercício número 1)

**Enunciado**

O cartão desenha o diagrama de Bode desta malha (sem a sua fórmula).

$$L(s)=\dfrac{8.5}{2.621s^{3} + 8.982s^{2} + 6.19s + 1}$$

**Passo 1.** Determine a frequência de cruzamento de ganho, onde o ganho é 0 dB: ωgc = 0.9843 rad/s.

**Passo 2.** A fase ali é -155°, portanto a margem de fase é 180° + (-155°) = 25.01°.

**Passo 3.** Determine a frequência de cruzamento de fase, onde a fase é −180°: ωpc = 1.537 rad/s.

**Passo 4.** O ganho ali é -7.525 dB, portanto a margem de ganho é 0 dB − (-7.525 dB) = 7.525 dB.

**Respostas** Margem de ganho [dB] = 7.525, Frequência de cruzamento de fase ωpc [rad/s] = 1.537, Margem de fase [°] = 25.01, Frequência de cruzamento de ganho ωgc [rad/s] = 0.9843
<!-- END:exq_margins -->

![O exercício sobre as margens de estabilidade no diagrama de Bode](img/quiz-margins.pt.webp)

<a id="fig-quiz-margins"></a>**Figura 8.13** Os gráficos do exercício de autoavaliação “Margens de estabilidade no diagrama de Bode” (exercício número 1). Números: ① o cruzamento de ganho (0 dB em ω = 0.984 rad/s), ② a fase ali, −155° (margem de fase 25.0°), ③ o cruzamento de fase (−180° em ω = 1.54 rad/s), ④ o ganho ali, −7.53 dB (margem de ganho 7.53 dB).

#### Regras de construção do lugar das raízes

- **Enunciado**: uma malha como *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) com seus polos (×) e zeros (○).
- **Respostas**: o centro e os ângulos das assíntotas, os pontos de saída e de entrada no eixo real e o ω em que o lugar cruza o eixo imaginário com seu *K* (vazio se não cruzar). Vários valores são separados por vírgulas.
- **Como**: o centro é (soma dos polos − soma dos zeros)/(*n* − *m*) e os ângulos 180°(2*k* + 1)/(*n* − *m*); os pontos de saída são as raízes reais de d*K*/d*s* = 0 que estão no lugar; o cruzamento é achado com a tabela de Routh.
- **Verificação**: após **Usar esta planta**, compare com o lugar das raízes no mapa de polos e zeros e a aba **Regras do lugar** abaixo dele.

<!-- BEGIN:exq_locus -->
**Exemplo** (exercício número 1)

**Enunciado**

$$L(s)=\dfrac{K}{s(s+1)(s+2)(s+4)}$$

**Passo 1.** Polos: -4, -2, -1, 0; zeros: —. Com n − m = 4, o lugar tem 4 assíntotas.

**Passo 2.** O centro das assíntotas é (soma dos polos − soma dos zeros)/(n − m):

$$\sigma=\dfrac{-7-(0)}{4}=-1.75$$

**Passo 3.** Os ângulos das assíntotas são (2k + 1)·180°/(n − m): 45, 135, -135, -45°.

**Passo 4.** Pontos de separação e de chegada: as raízes de dK/ds = 0 com K(s) = −D(s)/N(s) que estão no lugar do eixo real: -3.326, -0.3927.

**Passo 5.** Substitua s = jω em D(s) + K N(s) = 0 (ou use a linha de zeros da tabela de Routh): as partes real e imaginária se anulam em ω = 1.069 rad/s com K = 14.69.

**Respostas** Centroide das assíntotas σ = -1.75, Ângulos das assíntotas [°] = 45, 135, -135, -45, Pontos de separação e de chegada = -3.326, -0.3927, Cruzamento com o eixo imaginário ω [rad/s] = 1.069, Ganho K no cruzamento = 14.69
<!-- END:exq_locus -->

![O exercício sobre as regras de construção do lugar das raízes](img/quiz-locus.pt.webp)

<a id="fig-quiz-locus"></a>**Figura 8.14** O enunciado e o gráfico do exercício de autoavaliação “Regras de construção do lugar das raízes” (exercício número 1). Números: ① o enunciado *L*(*s*), ② um dos polos (×), −4. Os polos são 0, −1, −2 e −4, sem zeros.

#### Ganho sobre o lugar das raízes

- **Enunciado**: o lugar das raízes (*K* de 0 a ∞) de *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) ou *K*/(*s*(*s* + *a*)(*s* + *b*)(*s* + *c*)) e a reta de um coeficiente de amortecimento ζ (figura [8.15](#fig-quiz-rlgain)).
- **Respostas**: o polo de malha fechada *s* = σ + *j*ω<sub>d</sub> onde a reta encontra o lugar (o mais próximo da origem), e seu ganho *K* (dentro de 3 %).
- **Como**: a reta de ζ faz o ângulo arccos ζ com o eixo real negativo. Encontre o ponto da reta em que os ângulos dos vetores a partir dos polos somam 180° (condição de ângulo); *K* é o produto das distâncias dos polos até ele (condição de módulo \|*L*(*s*)\| = 1).
- **Verificação**: **Usar esta planta** define o controle P com esse *K*, de modo que o mapa de polos e zeros mostra os polos de malha fechada sobre a reta de ζ.

<!-- BEGIN:exq_rlgain -->
**Exemplo** (exercício número 1)

**Enunciado**

$$L(s)=\dfrac{K}{s(s+1)(s+3)(s+4)},\quad \zeta=0.4$$

**Passo 1.** Os polos com coeficiente de amortecimento ζ estão na reta a partir da origem com ângulo θ = arccos ζ = 66.4° em relação ao eixo real negativo:

$$s=r\left(-0.4+j\,0.9165\right),\quad r>0$$

**Passo 2.** A condição de ângulo: os ângulos dos polos de L(s) até s somam 180°. Movendo-se ao longo da reta, ela vale em s = -0.2873 + j0.6583:

$$\begin{gathered}\angle s+\angle (s+1)+\angle (s+3)+\angle (s+4)\\=113.6^\circ+42.7^\circ+13.6^\circ+10.1^\circ=180^\circ\end{gathered}$$

**Passo 3.** A condição de módulo \|L(s)\| = 1: K é o produto das distâncias dos polos até s.

$$\begin{gathered}K=|s||(s+1)||(s+3)||(s+4)|\\=0.7182\cdot0.9702\cdot2.791\cdot3.771=7.335\end{gathered}$$

**Respostas** Parte real σ do polo = -0.2873, Parte imaginária ωd do polo = 0.6583, Ganho K = 7.335
<!-- END:exq_rlgain -->

![O exercício do ganho sobre o lugar das raízes](img/quiz-rlgain.pt.webp)

<a id="fig-quiz-rlgain"></a>**Figura 8.15** O enunciado e o gráfico do exercício de autoavaliação “Ganho sobre o lugar das raízes” (exercício número 1): o lugar das raízes (azul) de *L*(*s*) e a reta ζ = 0.4 (tracejada). Números: ① o enunciado *L*(*s*) e ζ, ② onde o lugar encontra a reta (a resposta: o polo −0.287 + *j*0.658 com *K* = 7.33).

### 8.3 Tarefas de projeto

O cartão **Tarefas de projeto** gera uma planta e especificações a partir do **Número do exercício**. A tabela [8.3](#tab-kinds-design-task) lista os tipos.

| Tipo | Planta e condições | Especificações | Projeto de exemplo |
|---|---|---|---|
| Especificações da resposta ao degrau | uma primeira ordem com tempo morto, ou uma segunda ou terceira ordem | sobressinal, tempo de acomodação, erro em regime permanente | PID (regra IMC) |
| Margens de estabilidade e tempo de acomodação | como acima | margem de fase, margem de ganho, tempo de acomodação | PI (regra IMC) |
| Compensador de avanço e atraso | uma planta do tipo 1 (um polo na origem) | margem de fase, constante de erro de velocidade *K*<sub>v</sub> (o erro para uma rampa unitária é 1/*K*<sub>v</sub>) | compensador de avanço (seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso)) |
| Rejeição de perturbações | uma perturbação em degrau na entrada da planta depois que a resposta à referência se acomodou | o maior desvio e o tempo de recuperação após a perturbação, margem de fase | PID (regra CHR para perturbações) |
| Controle de dois graus de liberdade | a mesma perturbação; o PID de 2 graus de liberdade ativado com *b* = *c* = 1 | sobressinal em relação à referência, desvio e tempo de recuperação | o mesmo PID com os pesos *b* e *c* = 0 |
| Estabilização de uma planta instável | levitação magnética ou pêndulo invertido com parâmetros dados; o PID de 2 graus de liberdade ativado com *b* = *c* = 1 | sobressinal, tempo de acomodação, margem de fase | PID com três polos de malha fechada em −2*a*, com os pesos *b* e *c* = 0 |
| Saturação e anti-windup | \|*u*\| ≤ *u*<sub>max</sub>, anti-windup desativado | sobressinal, tempo de acomodação | PI (regra IMC) com anti-windup |

<a id="tab-kinds-design-task"></a>**Tabela 8.3** Os tipos de tarefa de projeto (*a*: o tamanho do polo instável)

1. **Preparar a tarefa** define a planta, uma referência em degrau unitário, o tempo de simulação, as especificações e as condições da tabela [8.3](#tab-kinds-design-task) (perturbação, saturação, PID de 2 graus de liberdade). As especificações aparecem nos gráficos como com **Especificações de projeto**.
2. Projete o controlador, de qualquer tipo; as ferramentas do capítulo [7](#7-ferramentas-de-projeto) (sintonia automática, projeto de compensadores, varredura) podem ser usadas. Os pesos do PID de 2 graus de liberdade e o anti-windup podem ser alterados livremente.
3. **Avaliar** confere a malha fechada contra cada especificação e mostra ✓ ou ✗ com o valor medido; uma malha fechada instável falha em todas. A avaliação é recusada se a planta, a referência, o tempo de simulação, a perturbação ou a saturação não forem os da tarefa.
4. Cada tarefa só é dada depois de verificado que seu projeto de exemplo da tabela [8.3](#tab-kinds-design-task) a atende; **Mostrar um projeto de exemplo** define esse controlador.

![O cartão das tarefas de projeto](img/task-card.pt.webp)

<a id="fig-task-card"></a>**Figura 8.16** A tarefa de projeto “Especificações da resposta ao degrau” (exercício número 2): projetar um controlador para a planta 2e<sup>−2.5*s*</sup>/(5*s*+1) com sobressinal de no máximo 23 %, tempo de acomodação de no máximo 14 s e erro em regime permanente de no máximo 0.01. Números: ① número do exercício, ② planta e especificações, ③ Preparar a tarefa, ④ Avaliar, ⑤ Mostrar um projeto de exemplo.

A seguir vem cada tarefa: o que pede, como pensar nela e seu projeto de exemplo.

#### Especificações da resposta ao degrau

- **Tarefa**: uma primeira ordem com tempo morto, ou uma segunda ou terceira ordem, com limites para o sobressinal máximo, o tempo de acomodação e o erro em regime permanente (no máximo 0.01).
- **Como**: o erro em regime permanente exige um termo integral. O sobressinal e o tempo de acomodação são equilibrados pelo tamanho dos ganhos; quanto maior o tempo morto, menos o ganho pode subir. A sintonia automática do capítulo [7](#7-ferramentas-de-projeto) (a regra IMC e outras) é um bom começo (figura [8.17](#fig-task-time)).
- **Projeto de exemplo**: PID pela regra IMC.

<!-- BEGIN:ext_time -->
**Exemplo** (exercício número 2)

**Enunciado**

$$P(s)=\dfrac{2}{5s+1}e^{-2.5s}$$

**Logo após Preparar a tarefa**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Avaliação:

- ✓ Sobressinal máximo ≤ 23 %: 0 %
- ✗ Tempo de acomodação (±2 %) ≤ 14 s: Não acomodado
- ✗ Erro em regime permanente \|e\| ≤ 0.01: 0.3333

**O projeto de exemplo**: PID ($K_P$ = 0.96, $K_I$ = 0.15, $K_D$ = 0.96, $N$ = 10). Avaliação:

- ✓ Sobressinal máximo ≤ 23 %: 15.59 %
- ✓ Tempo de acomodação (±2 %) ≤ 14 s: 10.53 s
- ✓ Erro em regime permanente \|e\| ≤ 0.01: 2.979e-10
<!-- END:ext_time -->

![O projeto de exemplo para as especificações da resposta ao degrau](img/task-time.pt.webp)

<a id="fig-task-time"></a>**Figura 8.17** A resposta temporal do projeto de exemplo da tarefa de projeto “Especificações da resposta ao degrau” (exercício número 2; as linhas vermelhas tracejadas são as especificações). Números: ① o pico 1.16, ② o sobressinal máximo 15.6 % (pede-se no máximo 23 %), ③ o tempo de acomodação 10.5 s (pede-se no máximo 14 s).

#### Margens de estabilidade e tempo de acomodação

- **Tarefa**: os mesmos tipos de planta, com limites para a margem de fase, a margem de ganho e o tempo de acomodação.
- **Como**: um ganho maior torna a resposta mais rápida e o tempo de acomodação mais curto, mas consome as margens de estabilidade. Ajuste observando o diagrama de Bode e sua aba **Margens de estabilidade** (figura [8.18](#fig-task-margins)).
- **Projeto de exemplo**: PI pela regra IMC.

<!-- BEGIN:ext_margins -->
**Exemplo** (exercício número 1)

**Enunciado**

$$P(s)=\dfrac{3}{2s+1}e^{-0.3s}$$

**Logo após Preparar a tarefa**: PI ($K_P$ = 1, $K_I$ = 0). Avaliação:

- ✓ Margem de fase ≥ 45°: 85.16°
- ✓ Margem de ganho ≥ 5 dB: 11.38 dB
- ✗ Tempo de acomodação (±2 %) ≤ 4 s: Não acomodado

**O projeto de exemplo**: PI ($K_P$ = 1.4, $K_I$ = 0.65). Avaliação:

- ✓ Margem de fase ≥ 45°: 54.97°
- ✓ Margem de ganho ≥ 5 dB: 7.978 dB
- ✓ Tempo de acomodação (±2 %) ≤ 4 s: 2.334 s
<!-- END:ext_margins -->

![O projeto de exemplo para as margens de estabilidade](img/task-margins.pt.webp)

<a id="fig-task-margins"></a>**Figura 8.18** O diagrama de Bode do projeto de exemplo da tarefa “Margens de estabilidade e tempo de acomodação” (exercício número 1). Números: ① o cruzamento de ganho ω = 2.09 rad/s, ② a fase ali, −125° (margem de fase 55.0°), ③ o cruzamento de fase ω = 5.26 rad/s, ④ o ganho ali, −7.98 dB (margem de ganho 7.98 dB).

#### Compensador de avanço e atraso

- **Tarefa**: uma planta do tipo 1 (um polo na origem), com limites para a margem de fase e a constante de erro de velocidade *K*<sub>v</sub> (o erro para uma rampa unitária é 1/*K*<sub>v</sub>). **Preparar a tarefa** define o compensador de avanço com *K*<sub>c</sub> = 1, *T*<sub>1</sub> = 1, α = 1 (sem compensação).
- **Como**: escolha primeiro o ganho *K*<sub>c</sub> para *K*<sub>v</sub>. Com esse ganho a margem de fase é insuficiente: acrescente fase perto do cruzamento com um avanço, ou baixe o ganho em altas frequências com um atraso. O cartão **Projeto de compensadores de avanço e atraso** (seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso)) ajuda. As tarefas são feitas para que o ganho sozinho não baste (figura [8.19](#fig-task-comp)).
- **Projeto de exemplo**: um compensador de avanço projetado como na seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso).

<!-- BEGIN:ext_comp -->
**Exemplo** (exercício número 1)

**Enunciado**

$$P(s)=\dfrac{5}{s(0.5s+1)}$$

**Logo após Preparar a tarefa**: Compensador de avanço e atraso ($K_c$ = 1, $T_1$ = 1, α = 1). Avaliação:

- ✗ Margem de fase ≥ 45°: 34.93°
- ✗ Kv ≥ 50: 5

**O projeto de exemplo**: Compensador de avanço e atraso ($K_c$ = 10, $T_1$ = 0.15, α = 0.18). Avaliação:

- ✓ Margem de fase ≥ 45°: 51.56°
- ✓ Kv ≥ 50: 50
<!-- END:ext_comp -->

![O compensador de avanço de exemplo](img/task-comp.pt.webp)

<a id="fig-task-comp"></a>**Figura 8.19** O diagrama de Bode do projeto de exemplo da tarefa “Compensador de avanço e atraso” (exercício número 1; *P*(*s*) = 5/(*s*(0.5*s*+1)), *K*<sub>v</sub> ≥ 50). O ganho *K*<sub>c</sub> = 10 sozinho deixa uma margem de fase de apenas 11.4° no cruzamento 9.90 rad/s. Números: ① o cruzamento de ganho com o avanço, ω = 15.1 rad/s, ② a fase ali, −128.4° (margem de fase 51.6°; pede-se pelo menos 45°), ③ a aba das margens de estabilidade.

#### Rejeição de perturbações

- **Tarefa**: uma perturbação em degrau *d* = 0.5 entra na entrada da planta em *t*<sub>d</sub>, depois que a resposta à referência se acomodou. Limites para o maior desvio de *y*, o tempo de recuperação (voltar a menos de 2 % de *r*) e a margem de fase.
- **Como**: a perturbação chega à saída através de *P*/(1 + *CP*). Um ganho maior reduz o desvio mas consome margem de fase; a integral traz o desvio de volta a 0, e uma integral mais forte recupera mais cedo. O desvio e o tempo de recuperação aparecem na aba **Indicadores de resposta** sob a resposta temporal (figura [8.20](#fig-task-dist)).
- **Projeto de exemplo**: PID pela regra CHR para perturbações.

<!-- BEGIN:ext_dist -->
**Exemplo** (exercício número 1)

**Enunciado**

$$P(s)=\dfrac{3}{(2s+1)(0.42s+1)}$$

uma perturbação degrau *d* = 0.5 na entrada da planta em 20 s

**Logo após Preparar a tarefa**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Avaliação:

- ✓ Margem de fase ≥ 20°: 84.65°
- ✗ Desvio máximo pela perturbação ≤ 0.15: 0.3987
- ✗ Tempo de recuperação após a perturbação ≤ 2.5 s: —

**O projeto de exemplo**: PID ($K_P$ = 4.3, $K_I$ = 8.2, $K_D$ = 0.4, $N$ = 10). Avaliação:

- ✓ Margem de fase ≥ 20°: 29.81°
- ✓ Desvio máximo pela perturbação ≤ 0.15: 0.09605
- ✓ Tempo de recuperação após a perturbação ≤ 2.5 s: 1.743 s
<!-- END:ext_dist -->

![O projeto de exemplo para a rejeição de perturbações](img/task-dist.pt.webp)

<a id="fig-task-dist"></a>**Figura 8.20** A resposta temporal da tarefa “Rejeição de perturbações” (exercício número 1; a perturbação *d* = 0.5 em *t* = 20 s): em cinza, o controle P (*K*<sub>P</sub> = 1) logo após Preparar a tarefa; em azul, o PID de exemplo. Números: ① com *K*<sub>P</sub> = 1 fica um desvio de 0.40 (não há integral para eliminá-lo), ② com o exemplo o desvio é 0.096 (pede-se no máximo 0.15), ③ o maior desvio, ④ o tempo de recuperação 1.75 s (pede-se no máximo 2.5 s).

#### Controle de dois graus de liberdade

- **Tarefa**: a perturbação da tarefa anterior, mais um limite para o sobressinal em relação à referência. **Preparar a tarefa** ativa o PID de 2 graus de liberdade com *b* = *c* = 1.
- **Como**: um PID ajustado para a perturbação tem grande sobressinal na referência. Os pesos da referência *b* (proporcional) e *c* (derivativo) mudam só o caminho da referência *C*<sub>r</sub>(*s*), não a realimentação *C*(*s*), então reduzem o sobressinal e deixam a resposta à perturbação como está (figura [8.21](#fig-task-tdof)). Com *b* = *c* = 1 a tarefa não passa.
- **Projeto de exemplo**: o PID para a perturbação com o *b* que dá o menor sobressinal e *c* = 0.

<!-- BEGIN:ext_tdof -->
**Exemplo** (exercício número 1)

**Enunciado**

$$P(s)=\dfrac{2}{(3s+1)(0.64s+1)(0.2s+1)}$$

uma perturbação degrau *d* = 0.5 na entrada da planta em 50 s, o PID de dois graus de liberdade ativado com *b* = *c* = 1

**Logo após Preparar a tarefa**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Avaliação:

- ✓ Sobressinal máximo ≤ 15 %: 0 %
- ✗ Desvio máximo pela perturbação ≤ 0.15: 0.3533
- ✗ Tempo de recuperação após a perturbação ≤ 5 s: —

**O projeto de exemplo**: PID ($K_P$ = 4.2, $K_I$ = 3.4, $K_D$ = 0.92, $N$ = 10, $b$ = 0, $c$ = 0). Avaliação:

- ✓ Sobressinal máximo ≤ 15 %: 9.51 %
- ✓ Desvio máximo pela perturbação ≤ 0.15: 0.1087
- ✓ Tempo de recuperação após a perturbação ≤ 5 s: 3.683 s
<!-- END:ext_tdof -->

![A resposta temporal da tarefa de dois graus de liberdade](img/task-tdof.pt.webp)

<a id="fig-task-tdof"></a>**Figura 8.21** A resposta temporal da tarefa “Controle de dois graus de liberdade” (exercício número 1): em cinza, o PID com *b* = *c* = 1; em azul, o projeto de exemplo (*b* = 0, *c* = 0). Números: ① um sobressinal de cerca de 51 % com *b* = *c* = 1, ② cerca de 10 % com os pesos (pede-se no máximo 15 %), ③ a mesma resposta à perturbação em *t* = 50 s (a realimentação não muda).

#### Estabilização de uma planta instável

- **Tarefa**: estabilizar o modelo físico de levitação magnética ou o pêndulo invertido, com parâmetros dados, com limites para o sobressinal e o tempo de acomodação da resposta ao degrau e para a margem de fase. **Preparar a tarefa** define o modelo com esses parâmetros e o PID de 2 graus de liberdade com *b* = *c* = 1.
- **Como**: *P*(*s*) = *b*/(*s*<sup>2</sup> − *a*<sup>2</sup>) tem o polo *a* no semiplano direito, que nem o controle P nem o PI conseguem estabilizar: o termo derivativo precisa acrescentar fase. Os zeros do PID estabilizador fazem a resposta ao degrau ter grande sobressinal, e os pesos de 2 graus de liberdade o reduzem. Confira no mapa de polos e zeros que todos os polos de malha fechada estão no semiplano esquerdo enquanto ajusta (figura [8.22](#fig-task-unstable)).
- **Projeto de exemplo**: PID com três polos de malha fechada em −2*a*, com os pesos *b* e *c* = 0.

<!-- BEGIN:ext_unstable -->
**Exemplo** (exercício número 1)

**Enunciado**

Pêndulo invertido sobre carrinho (ângulo): Massa do carrinho $M$ [kg] = 2, Massa do pêndulo $m$ [kg] = 0.2, Comprimento do pêndulo $l$ [m] = 0.5

$$P(s)=\dfrac{1}{s^{2} - 21.58}$$

o PID de dois graus de liberdade ativado com *b* = *c* = 1

**Logo após Preparar a tarefa**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Avaliação:

a malha fechada é instável (tudo reprovado)

- ✗ Sobressinal máximo ≤ 5 %: 21080 %
- ✗ Tempo de acomodação (±2 %) ≤ 0.7 s: Não acomodado
- ✗ Margem de fase ≥ 45°: ∞

**O projeto de exemplo**: PID ($K_P$ = 280, $K_I$ = 800, $K_D$ = 28, $N$ = 93, $b$ = 0.4, $c$ = 0). Avaliação:

- ✓ Sobressinal máximo ≤ 5 %: 0.4061 %
- ✓ Tempo de acomodação (±2 %) ≤ 0.7 s: 0.537 s
- ✓ Margem de fase ≥ 45°: 54.39°
<!-- END:ext_unstable -->

![O projeto de exemplo para a planta instável](img/task-unstable.pt.webp)

<a id="fig-task-unstable"></a>**Figura 8.22** A resposta temporal da tarefa “Estabilização de uma planta instável” (exercício número 1; o pêndulo invertido, *P*(*s*) = 1/(*s*<sup>2</sup> − 21.58)): em cinza, o PID de exemplo com *b* = *c* = 1; em azul, o projeto de exemplo (*b* = 0.4, *c* = 0). Números: ① um sobressinal de 30.2 % com *b* = *c* = 1, ② 0.4 % com os pesos, ③ o sobressinal máximo (pede-se no máximo 5 %).

#### Saturação e anti-windup

- **Tarefa**: a entrada é limitada a \|*u*\| ≤ *u*<sub>max</sub> (1.2 vez seu valor em regime 1/*K*), com limites para o sobressinal máximo e o tempo de acomodação. **Preparar a tarefa** desativa o anti-windup.
- **Como**: enquanto a entrada está saturada, a integral continua crescendo (windup), e a resposta ultrapassa e se acomoda tarde. O anti-windup do cartão **Saturação do atuador** para a integração enquanto a entrada está saturada. Um ganho menor também reduz o sobressinal, mas deixa a resposta mais lenta. O gráfico do sinal de controle *u* mostra por quanto tempo ele fica saturado (figura [8.23](#fig-task-sat)).
- **Projeto de exemplo**: PI pela regra IMC com anti-windup; o mesmo PI não passa sem ele.

<!-- BEGIN:ext_sat -->
**Exemplo** (exercício número 1)

**Enunciado**

$$P(s)=\dfrac{1}{(2s+1)(0.45s+1)(0.14s+1)}$$

a entrada limitada a \|*u*\| ≤ 1.2, sem anti-windup

**Logo após Preparar a tarefa**: PI ($K_P$ = 1, $K_I$ = 0). Avaliação:

- ✓ Sobressinal máximo ≤ 5 %: 0 %
- ✗ Tempo de acomodação (±2 %) ≤ 15 s: Não acomodado

**O projeto de exemplo**: PI ($K_P$ = 4.2, $K_I$ = 1.3, Anti-windup (integração condicional)). Avaliação:

- ✓ Sobressinal máximo ≤ 5 %: 0 %
- ✓ Tempo de acomodação (±2 %) ≤ 15 s: 10.92 s
<!-- END:ext_sat -->

![O projeto de exemplo com anti-windup](img/task-sat.pt.webp)

<a id="fig-task-sat"></a>**Figura 8.23** A resposta temporal da tarefa “Saturação e anti-windup” (exercício número 1; \|*u*\| ≤ 1.2): em cinza, o PI de exemplo sem anti-windup; em azul, com ele. Números: ① sem anti-windup um sobressinal de 17.3 % (pede-se no máximo 5 %), ② a entrada fica no limite 1.2, ③ o tempo de acomodação 10.9 s (pede-se no máximo 15 s; 15.9 s sem ele).

## 9. Salvar e compartilhar

### 9.1 Salvando um cenário

O cartão **Arquivo › Salvar e carregar** salva todas as configurações como um **cenário**, com um nome e uma tarefa ou nota (mostrada ao carregá-lo). O layout também pode ser salvo, e você escolhe se ele é aplicado ao carregar. A tabela [9.1](#tab-buttons-saving-loading) lista os botões.

| Botão | O que faz |
|---|---|
| Salvar neste navegador | salva neste navegador; carregue ou apague pela lista abaixo |
| Salvar em arquivo / Carregar de arquivo | um arquivo .json para guardar ou distribuir (um arquivo com vários cenários também pode ser carregado) |
| Copiar como texto / Carregar de texto | texto para colar numa mensagem ou documento, e de volta |
| Copiar link | um link que abre a página com o cenário (quando a página é servida diretamente) |

<a id="tab-buttons-saving-loading"></a>**Tabela 9.1** Os botões de salvar e carregar

![O cartão de salvar e carregar](img/scen-card.pt.webp)

<a id="fig-scen-card"></a>**Figura 9.1** O cartão “Salvar e carregar”. Digite no alto um nome e uma tarefa ou nota para salvar; carregue um cenário de prática em **Exemplos** abaixo. Números: ① nome, ② Salvar neste navegador, ③ Copiar link, ④ Salvar em arquivo, ⑤ listas de cenários salvos e de exemplos.


A lista **Exemplos** tem cenários para prática (capítulo [10](#10-experimentar-os-exercícios)). Ao carregar um, sua tarefa aparece acima dos gráficos.

### 9.2 Distribuindo em aula

- **Link**: com a tarefa pronta, pressione **Copiar link** e compartilhe-o pelo ambiente virtual de aprendizagem ou por mensagem. Abrir o link mostra as mesmas configurações com a tarefa e a nota. As configurações ficam no endereço depois de `#`, que não é enviado ao servidor.
- **Arquivo**: salve vários cenários num arquivo .json para distribuir; os estudantes o carregam com **Carregar de arquivo**.
- **Texto**: cole uma configuração curta num documento com **Copiar como texto**; os estudantes a usam com **Carregar de texto**.
- **Número do exercício**: exercícios e tarefas de projeto são fixados pelo número, então “Exercícios de autoavaliação, Tabela de Routh, número 12” dá a todos o mesmo enunciado.

## 10. Experimentar os exercícios

O simulador traz quatro cenários de prática. Pressione **Carregar** na lista **Exemplos** de **Arquivo › Salvar e carregar**; a tarefa aparece acima dos gráficos. Os números abaixo são os que o simulador mostra para as configurações descritas (arredondados). Os cenários das seções [10.5](#105-exercício-5-uma-planta-de-fase-não-mínima-e-o-limite-de-rapidez) a [10.9](#109-exercício-9-controle-de-nível-de-dois-tanques-de-água) não estão na lista; insira suas configurações à mão. As seções [10.6](#106-exercício-6-controle-de-ângulo-de-um-motor-de-corrente-contínua) a [10.9](#109-exercício-9-controle-de-nível-de-dois-tanques-de-água) usam os modelos físicos (seção [4.1](#41-planta-ps)) como planta, para ver como os parâmetros físicos agem na resposta e no projeto.

Antes de começar, escolha **Mostrar as especificações nos gráficos** em **Análise e projeto › Especificações de projeto** e adicione os gráficos de que precisar em **Gráficos**. Para comparar com a resposta antes de uma alteração, pressione primeiro **Arquivo › Comparar e redefinir › Manter a resposta atual**.

### 10.1 Exercício 1: controle PID de uma planta de terceira ordem

Planta 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Especificações: sobressinal de no máximo 12 %, tempo de acomodação de no máximo 10 s, margem de fase de pelo menos 45° (e margem de ganho de pelo menos 6 dB).

**Controlador e estrutura do sistema**: um controlador PID, com um filtro de primeira ordem de coeficiente *N* na derivada (*N* = 20, o padrão):

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s^2+(K_PN+K_I)s+K_IN}{s(s+N)}
$$

Com as primeiras configurações, *C*(*s*) = 1 + 0.3/*s* + 10*s*/(*s* + 20) = (11*s*<sup>2</sup> + 20.3*s* + 6)/(*s*(*s* + 20)). O sistema é uma malha de realimentação de um grau de liberdade (figura [10.1](#fig-diag-ex1)).

![O diagrama de blocos do exercício 1](img/diag-ex1.pt.webp)

<a id="fig-diag-ex1"></a>**Figura 10.1** O diagrama de blocos do exercício 1 (painel **Diagrama de blocos**). O erro *e* = *r* − *y* entra em *C*(*s*), cuja saída *u* aciona *P*(*s*).

1. Adicione o **Diagrama de Bode**. No início o sobressinal é 0 % e a margem de fase cerca de 88°, mas o tempo de acomodação é cerca de 15 s (✗): estável, mas lento. A figura [10.2](#fig-ex1-bode) mostra o diagrama de Bode e as margens.

![Uma figura do exercício 1](img/ex1-bode.pt.webp)

<a id="fig-ex1-bode"></a>**Figura 10.2** O diagrama de Bode de *L*(*j*ω) com a primeira configuração (*K*<sub>I</sub> = 0.3) e a aba **Margens de estabilidade**. Números: ① frequência de cruzamento de ganho ω<sub>gc</sub> ≈ 0.36 rad/s (ganho 0 dB), ② a fase ali, cerca de −92° (margem de fase cerca de 88° = 180° − 92°), ③ frequência de cruzamento de fase ω<sub>pc</sub> ≈ 4.9 rad/s (fase −180°), ④ o ganho ali, cerca de −33 dB (margem de ganho cerca de 33 dB), ⑤ lista das margens.

2. Aumente *K*<sub>I</sub> de 0.3 para 0.4. O tempo de acomodação passa a cerca de 8.4 s e todas as especificações ficam ✓ (margem de fase cerca de 76°, figura [10.3](#fig-ex1-time)).

![Resposta temporal do exercício 1](../../src/help-img/ex1-time.pt.webp)

<a id="fig-ex1-time"></a>**Figura 10.3** *K*<sub>I</sub> = 0.4 (azul) contra a primeira configuração *K*<sub>I</sub> = 0.3 (cinza, mantida). A linha vermelha tracejada é o limite de sobressinal, as linhas verdes pontilhadas a faixa de acomodação. Os indicadores sob o gráfico recebem ✓.

3. Compare com as regras de sintonia (**Análise e projeto › Sintonia automática (regras de sintonia)**, tipo de controlador PID, **Aplicar ao controlador**). A tabela [10.1](#tab-exercise-1-tuning-rules) dá os resultados.

| Regra | Sobressinal | Tempo de acomodação | Margem de fase |
|---|---|---|---|
| Ziegler–Nichols (resposta ao degrau) | cerca de 55 % | cerca de 13 s | cerca de 21° |
| CHR (referência, 0 % de sobressinal) | cerca de 11 % | cerca de 7.3 s | cerca de 52° |
| IMC | cerca de 15 % | cerca de 11 s | cerca de 48° |

<a id="tab-exercise-1-tuning-rules"></a>**Tabela 10.1** Exercício 1: regras de sintonia do PID comparadas

Só CHR (referência, 0 % de sobressinal) atende a todas as especificações (seu sobressinal de cerca de 11 % fica dentro do limite de 12 %). Ziegler–Nichols visa uma resposta rápida com razão de decaimento de um quarto, por isso seu sobressinal é grande e sua margem de fase pequena.

### 10.2 Exercício 2: controle PI de uma planta com tempo morto

Planta *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Especificações: margem de fase de pelo menos 60°, margem de ganho de pelo menos 6 dB, pico de sensibilidade Ms de no máximo 1.6.

**Controlador e estrutura do sistema**: um controlador PI:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_Ps+K_I}{s}
$$

Com as primeiras configurações, *C*(*s*) = (0.5*s* + 0.2)/*s*, e com a configuração escolhida no passo 2, (0.7*s* + 0.4)/*s*. A planta tem tempo morto: *P*(*s*) = e<sup>−*s*</sup>/(2*s* + 1) (figura [10.4](#fig-diag-ex2)).

![O diagrama de blocos do exercício 2](img/diag-ex2.pt.webp)

<a id="fig-diag-ex2"></a>**Figura 10.4** O diagrama de blocos do exercício 2: a mesma estrutura do exercício 1, com tempo morto em *P*(*s*).

1. Adicione o **Diagrama de Bode** e o **Diagrama de Nyquist** (com o círculo 1/Ms). As margens são grandes (margem de fase cerca de 83°, Ms cerca de 1.22), mas a resposta é lenta (tempo de acomodação cerca de 19 s).
2. Defina *K*<sub>P</sub> = 0.7, ative **Análise e projeto › Varredura de parâmetro**, escolha *K*<sub>I</sub> e insira os valores `0.2, 0.3, 0.4, 0.5, 0.6`. Uma linha com cor própria é sobreposta para cada valor, e a tabela da varredura os compara (figura [10.6](#fig-ex2-table)). A figura [10.5](#fig-ex2-time) compara a resposta temporal com *K*<sub>I</sub> = 0.4 e com a primeira configuração.

![Uma figura do exercício 2](img/ex2-time.pt.webp)

<a id="fig-ex2-time"></a>**Figura 10.5** *K*<sub>P</sub> = 0.7, *K*<sub>I</sub> = 0.4 (azul) contra a primeira configuração *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2 (cinza, mantida). Números: ① a resposta lenta da primeira configuração (tempo de acomodação cerca de 19 s), ② a resposta mais rápida (sobressinal cerca de 2.5 %), ③ tempo de acomodação (cerca de 8.8 s).


![A tabela da varredura](../../src/help-img/ex2-table.pt.webp)

<a id="fig-ex2-table"></a>**Figura 10.6** A tabela da varredura (*K*<sub>P</sub> = 0.7). PM é a margem de fase, GM a margem de ganho; a última coluna diz se todas as especificações são atendidas.

Com *K*<sub>I</sub> = 0.4 o tempo de acomodação é cerca de 8.8 s, a margem de fase cerca de 64° e Ms 1.41. A partir de 0.5 a margem de fase cai abaixo de 60° (cerca de 55°), e em 0.6 Ms também passa de 1.6 (1.70). 0.2 atende a todas as especificações, mas é lento (cerca de 22 s). Quanto maior *K*<sub>I</sub>, mais a curva de Nyquist se aproxima de −1 (figura [10.7](#fig-ex2-nyq)). Clique na linha de 0.4 para usá-lo: a configuração mais rápida que atende a todas as especificações.

![O diagrama de Nyquist da varredura](../../src/help-img/ex2-nyq.pt.webp)

<a id="fig-ex2-nyq"></a>**Figura 10.7** O diagrama de Nyquist perto de −1 (ampliado com a roda do mouse). O círculo roxo tem o raio 1/Ms da configuração atual, o círculo verde pontilhado o da especificação Ms = 1.6.

3. Para comparação, entre as regras de sintonia do PI, Ziegler–Nichols (resposta ao degrau) dá Ms cerca de 2.3 e uma margem de ganho de cerca de 5.7 dB (✗), CHR (referência, 0 % de sobressinal) atende a tudo, mas é mais lento (cerca de 12 s), e IMC dá Ms cerca de 2.0 (✗).

### 10.3 Exercício 3: ponderação da referência (PID de 2 graus de liberdade)

Planta *e*<sup>−0.5*s*</sup>/(*s*+1), um PID de 2 graus de liberdade ajustado para rejeição de perturbações (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), pesos *b* = *c* = 1, e uma perturbação *d* = 0.5 a partir de *t* = 15 s. Especificação: sobressinal de no máximo 10 %.

**Controlador e estrutura do sistema**: um controlador PID de 2 graus de liberdade, com os pesos *b* e *c* sobre a referência nos termos proporcional e derivativo:

$$
u=K_P(br-y)+\frac{K_I}{s}(r-y)+\frac{K_DNs}{s+N}(cr-y)
$$

Ele se divide no caminho da referência *C*<sub>r</sub>(*s*) e no caminho de realimentação *C*(*s*): *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*), com

$$
C_r(s)=bK_P+\frac{K_I}{s}+c\,\frac{K_DNs}{s+N},\qquad C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}
$$

Com *b* = *c* = 1, *C*<sub>r</sub> = *C*: o PID usual. Com *b* = 0.7 e *c* = 0 (passo 2), *C*<sub>r</sub>(*s*) = 1.33 + 1.583/*s*, enquanto *C*(*s*) = 1.9 + 1.583/*s* + 7.98*s*/(*s* + 20) não muda. A perturbação *d* entra na entrada da planta (figura [10.8](#fig-diag-ex3)). As margens de estabilidade e a resposta à perturbação dependem só do caminho de realimentação *C*(*s*), então os pesos não as mudam (passos 3 e 4).

![O diagrama de blocos do exercício 3](img/diag-ex3.pt.webp)

<a id="fig-diag-ex3"></a>**Figura 10.8** O diagrama de blocos do exercício 3: a referência passa por *C*<sub>r</sub>(*s*) e a saída por *C*(*s*) antes de serem somadas, e a perturbação *d* entra na entrada de *P*(*s*).

1. A resposta ao degrau tem sobressinal de cerca de 19 % (✗, linha cinza da figura [10.9](#fig-ex3-time)). Depois de *t* = 15 s, a perturbação causa um desvio máximo de cerca de 0.21 com tempo de recuperação de cerca de 3.2 s.
2. Em **Sistema › Controlador C(s)**, defina *b* = 0.7 e *c* = 0. O sobressinal cai para cerca de 0.3 % (✓, linha azul da figura [10.9](#fig-ex3-time)). Com *b* = 0.5 ele é quase 0 %, mas a resposta fica mais lenta (tempo de acomodação de cerca de 2.4 s → cerca de 3.6 s).
3. Observe a resposta à perturbação depois de *t* = 15 s: o desvio máximo, o tempo de recuperação e as margens de estabilidade não mudam. Os pesos atuam só no caminho da referência (*C*<sub>r</sub>), não na realimentação. No diagrama de Bode também, *G*<sub>yr</sub> muda e *G*<sub>yd</sub> não.

![Resposta temporal do exercício 3](../../src/help-img/ex3-time.pt.webp)

<a id="fig-ex3-time"></a>**Figura 10.9** *b* = 0.7, *c* = 0 (azul) contra *b* = *c* = 1 (cinza, mantida). O sobressinal em relação à referência sumiu, e as duas respostas à perturbação depois de *t* = 15 s coincidem.

4. Nenhuma escolha de *b* e *c* leva a margem de ganho (cerca de 4.9 dB) a 6 dB: ela é fixada pelos ganhos da realimentação.

### 10.4 Exercício 4: estabilizar uma planta instável

Planta 1/(*s*−1), controle P (*K*<sub>P</sub> = 0.5). Especificação: coeficiente de amortecimento ζ de pelo menos 0.5.

**Controlador e estrutura do sistema**: controle P *C*(*s*) = *K*<sub>P</sub> = 0.5 no início, controle PI no passo 3:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

Com *K*<sub>P</sub> = 3 e *K*<sub>I</sub> = 2, *C*(*s*) = (3*s* + 2)/*s*. O controlador PI tem um polo na origem e o zero −*K*<sub>I</sub>/*K*<sub>P</sub> (a causa do sobressinal no passo 4). A estrutura é a do exercício 1 (figura [10.10](#fig-diag-ex4)).

![O diagrama de blocos do exercício 4](img/diag-ex4.pt.webp)

<a id="fig-diag-ex4"></a>**Figura 10.10** O diagrama de blocos do exercício 4, com a planta instável *P*(*s*) = 1/(*s* − 1).

1. A saída cresce sem limite: a malha fechada é instável. Adicione o **Mapa de polos e zeros**: o polo de malha fechada está no semiplano direito (figura [10.11](#fig-ex4-pz)), e a nota dá a faixa estável do fator de ganho, *k* > 2, isto é, *K*<sub>P</sub> > 1.

![Mapa de polos e zeros do exercício 4](../../src/help-img/ex4-pz.pt.webp)

<a id="fig-ex4-pz"></a>**Figura 10.11** Controle P (*K*<sub>P</sub> = 0.5): o polo de malha fechada (●) em +0.5 está no semiplano direito (sombreado). A aba **Faixas de ganho** mostra a faixa estável *k* > 2.

2. Clique num ponto do lugar das raízes à esquerda da origem, ou defina *K*<sub>P</sub> = 2: a malha é estável, mas a saída se acomoda em 2, não em 1; com *K*<sub>P</sub> = 5, em 1.25. Com controle P, o valor final é *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), nunca 1. A figura [10.12](#fig-ex4-time-p) mostra as respostas com *K*<sub>P</sub> = 2 e 5.

![Uma figura do exercício 4](img/ex4-time-p.pt.webp)

<a id="fig-ex4-time-p"></a>**Figura 10.12** Controle P com *K*<sub>P</sub> = 2 (azul) e *K*<sub>P</sub> = 5 (cinza, mantida). Números: ① valor final 2 com *K*<sub>P</sub> = 2, ② valor final 1.25 com *K*<sub>P</sub> = 5, ③ a referência 1. O valor final *K*<sub>P</sub>/(*K*<sub>P</sub> − 1) nunca chega a 1.

3. Mude o controlador para **Controle PI** com *K*<sub>P</sub> = 3 e *K*<sub>I</sub> = 2. Os polos de malha fechada são −1 ± *j* (ζ ≈ 0.71, ✓), o erro em regime permanente é 0 e o tempo de acomodação cerca de 3.3 s (figura [10.13](#fig-ex4-time)).

![Resposta temporal do exercício 4 com controle PI](../../src/help-img/ex4-time.pt.webp)

<a id="fig-ex4-time"></a>**Figura 10.13** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2): a saída se acomoda em 1. O grande sobressinal vem do zero do controlador (próximo passo).

4. Experimente também *K*<sub>I</sub> = 1: os polos se encontram em −1 (ζ = 1), e mesmo assim o sobressinal fica em cerca de 45 %. Ele não vem dos polos, mas do zero do controlador −*K*<sub>I</sub>/*K*<sub>P</sub>. A figura [10.14](#fig-ex4-time-ki) o sobrepõe à resposta com *K*<sub>I</sub> = 2.

![Uma figura do exercício 4](img/ex4-time-ki.pt.webp)

<a id="fig-ex4-time-ki"></a>**Figura 10.14** Controle PI (*K*<sub>P</sub> = 3) com *K*<sub>I</sub> = 1 (azul) e *K*<sub>I</sub> = 2 (cinza, mantida). Números: ① sobressinal com *K*<sub>I</sub> = 2, ② sobressinal com *K*<sub>I</sub> = 1 (quase tão alto, embora os polos coincidam em −1 com ζ = 1), ③ sobressinal (cerca de 45 %).


### 10.5 Exercício 5: uma planta de fase não mínima e o limite de rapidez

Planta **Modelos físicos › Fase não mínima (resposta inversa)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (padrões *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), controle PI. Mostra como o zero no semiplano direito *s* = 1/τ limita quão rápida a malha pode ser.

![A figura do modelo físico](img/model-nmp.pt.webp)

<a id="fig-model-nmp"></a>**Figura 10.15** A figura do modelo físico “Fase não mínima (resposta inversa)”: após um degrau na entrada *u*, a saída *y* primeiro se move no sentido errado e depois segue para seu valor final.

**Dedução da função de transferência**: neste modelo a entrada age sobre a saída por dois caminhos de sinais opostos. Um efeito negativo pequeno e rápido (ganho *K*<sub>b</sub>, constante de tempo *T*<sub>2</sub>) é subtraído de um positivo grande e lento (ganho *K*<sub>a</sub>, constante de tempo *T*<sub>1</sub>):

$$
P(s)=\frac{K_a}{T_1s+1}-\frac{K_b}{T_2s+1}=\frac{(K_aT_2-K_bT_1)s+(K_a-K_b)}{(T_1s+1)(T_2s+1)}
$$

Escolhendo *K*<sub>a</sub> − *K*<sub>b</sub> = *K* (o valor final) e *K*<sub>a</sub>*T*<sub>2</sub> − *K*<sub>b</sub>*T*<sub>1</sub> = −*K*τ obtêm-se *K*<sub>a</sub> = *K*(*T*<sub>1</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) e *K*<sub>b</sub> = *K*(*T*<sub>2</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>), e a forma

$$
P(s)=\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

Seu zero *s* = 1/τ está no semiplano direito. Pelo teorema do valor inicial, a resposta ao degrau começa com a inclinação lim<sub>*s*→∞</sub> *sP*(*s*) = −*K*τ/(*T*<sub>1</sub>*T*<sub>2</sub>) < 0: a saída primeiro se move no sentido errado.

**Controlador e estrutura do sistema**: um controlador PI, escrito para mostrar o zero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

$$
L(s)=C(s)P(s)=\frac{K_P(s+K_I/K_P)}{s}\cdot\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

No passo 1, *C*(*s*) = (0.5*s* + 0.3)/*s*. O passo 3 mantém a razão *K*<sub>I</sub>/*K*<sub>P</sub> = 0.5, então o zero fica em −0.5 e só o ganho *K*<sub>P</sub> muda. A estrutura é a do exercício 1 (figura [10.16](#fig-diag-ex5)).

![O diagrama de blocos do exercício 5](img/diag-ex5.pt.webp)

<a id="fig-diag-ex5"></a>**Figura 10.16** O diagrama de blocos do exercício 5, com um zero no semiplano direito em *P*(*s*).

1. Escolha a planta, depois **Controle PI** com *K*<sub>P</sub> = 0.5 e *K*<sub>I</sub> = 0.3. A resposta ao degrau primeiro se move no sentido errado (até cerca de −0.13) antes de ir para 1. A margem de fase é cerca de 61° e o tempo de acomodação cerca de 11.7 s.
2. Adicione o **Diagrama de Bode** e escolha **Malha aberta L(s)** na aba **Ganho e fase** abaixo dele. No cruzamento de ganho ω<sub>gc</sub> ≈ 0.30 rad/s, o atraso extra do zero no semiplano direito é cerca de 33° (2·arctan(0.30·τ) ≈ 33°). A figura [10.17](#fig-ex5-gainphase) mostra a aba.

![Uma figura do exercício 5](img/ex5-gainphase.pt.webp)

<a id="fig-ex5-gainphase"></a>**Figura 10.17** A aba **Ganho e fase** (malha aberta *L*(*s*)) para o controle PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3) da planta de fase não mínima. Números: ① escolha do sistema, ② fase de *L* em ω<sub>gc</sub> ≈ 0.30 rad/s (cerca de −119°, margem de fase cerca de 61°), ③ fase do sistema de fase mínima com o mesmo ganho (cerca de −86°), ④ explicação do atraso extra (cerca de 33°).

3. Para deixar a malha mais rápida, aumente os ganhos mantendo a razão *K*<sub>I</sub>/*K*<sub>P</sub> (tabela [10.2](#tab-exercise-5-extra-lag)). Quanto maior ω<sub>gc</sub>, maior o atraso extra, e a margem de fase cai rápido. Com *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 a malha está no limite de estabilidade (atraso extra de 109.5° em ω<sub>gc</sub> = 1.414 rad/s). A figura [10.18](#fig-ex5-time) compara a resposta com *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 e com a primeira configuração.

![Uma figura do exercício 5](img/ex5-time.pt.webp)

<a id="fig-ex5-time"></a>**Figura 10.18** *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 (azul) contra a primeira configuração *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3 (cinza, mantida). Números: ① resposta inversa da primeira configuração (ponto mais baixo cerca de −0.13), ② resposta inversa com os ganhos maiores (cerca de −0.48), ③ sobressinal (cerca de 77 %). Quanto mais se força a malha, maiores ficam o movimento no sentido errado e o sobressinal.


| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Atraso extra | Margem de fase | Sobressinal | Ponto mais baixo da resposta inversa |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | cerca de 33° | cerca de 61° | cerca de 3.6 % | cerca de −0.13 |
| 1, 0.5 | 0.55 | cerca de 58° | cerca de 46° | cerca de 21 % | cerca de −0.28 |
| 1.5, 0.75 | 0.93 | cerca de 86° | cerca de 22° | cerca de 77 % | cerca de −0.48 |
| 2, 1 | 1.41 | cerca de 110° | 0° | (oscilação sustentada) | cerca de −0.81 |

<a id="tab-exercise-5-extra-lag"></a>**Tabela 10.2** Exercício 5: atraso extra e margem de fase ao aumentar os ganhos (τ = 1 s)

4. Para comparar, ponha τ em 0 (sem zero no semiplano direito). Com *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5 a margem de fase é cerca de 76°, e mesmo com *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 é cerca de 66°, com tempo de acomodação caindo para cerca de 4.2 s. A aba **Ganho e fase** agora diz que a malha é de fase mínima.
5. Em resumo: com o mesmo ganho, um zero no semiplano direito só atrasa a fase. Como regra prática, ω<sub>gc</sub> deve ficar bem abaixo de 1/τ (seção [11.8](#118-sistemas-de-fase-mínima-e-a-relação-ganho-fase-de-bode)).

### 10.6 Exercício 6: controle de ângulo de um motor de corrente contínua

Planta **Modelos físicos › Motor de corrente contínua (ângulo)** (padrões *J* = 0.1 kg·m², *b* = 0.05 N·m·s/rad, *K*<sub>m</sub> = 0.5 N·m/A, *R*<sub>a</sub> = 2 Ω, *L*<sub>a</sub> = 0.1 H). A entrada é a tensão de armadura *u* [V] e a saída o ângulo θ [rad]. A função de transferência é $P(s)=K_m/(s\{(Js+b)(L_as+R_a)+K_m^2\})=0.5/(s(0.01s^2+0.205s+0.35))$, com polos em 0, −1.88 e −18.6: com seu polo na origem, a planta é do tipo 1. Especificações: sobressinal de no máximo 10 %, tempo de acomodação de no máximo 2 s (defina o tempo de acomodação como 2 s em **Análise e projeto › Especificações de projeto**). O tempo de simulação é 10 s.

![A figura do modelo físico](img/model-motorA.pt.webp)

<a id="fig-model-motorA"></a>**Figura 10.19** A figura do modelo físico “Motor de corrente contínua (ângulo)”: o circuito de armadura (tensão *u*, resistência *R*<sub>a</sub>, indutância *L*<sub>a</sub>, corrente *i*) aciona o motor (constante do motor *K*<sub>m</sub>), e o ângulo θ do rotor com momento de inércia *J* e atrito viscoso *b* é a saída *y*.

**Dedução da função de transferência**: no circuito de armadura, a tensão *u* é igual às quedas na resistência e na indutância mais a força contraeletromotriz *K*<sub>m</sub>ω (lei das tensões de Kirchhoff). No rotor, o torque do motor *K*<sub>m</sub>*i* equilibra a inércia e o atrito viscoso (em unidades SI a constante de fcem é igual à constante de torque). O ângulo θ é a integral da velocidade ω:

$$
L_a\frac{di}{dt}+R_ai=u-K_m\omega,\qquad J\frac{d\omega}{dt}+b\omega=K_mi,\qquad \frac{d\theta}{dt}=\omega
$$

A transformada de Laplace com condições iniciais nulas dá (*L*<sub>a</sub>*s* + *R*<sub>a</sub>)*I*(*s*) = *U*(*s*) − *K*<sub>m</sub>Ω(*s*) e (*Js* + *b*)Ω(*s*) = *K*<sub>m</sub>*I*(*s*). Substituindo *I*(*s*) = (*Js* + *b*)Ω(*s*)/*K*<sub>m</sub> da segunda na primeira elimina-se *I*, e com Θ(*s*) = Ω(*s*)/*s*:

$$
P(s)=\frac{\Theta(s)}{U(s)}=\frac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}
$$

Com os padrões, (0.1*s* + 0.05)(0.1*s* + 2) + 0.25 = 0.01*s*<sup>2</sup> + 0.205*s* + 0.35, e os polos são 0, −1.88 e −18.6. O polo −18.6 pertence sobretudo à constante de tempo elétrica *L*<sub>a</sub>/*R*<sub>a</sub> = 0.05 s, e −1.88 à mecânica (incluindo a frenagem pela fcem). O termo *K*<sub>m</sub><sup>2</sup> do denominador é essa frenagem elétrica: a fcem se opõe à rotação.

**Controlador e estrutura do sistema**: controle P *C*(*s*) = *K*<sub>P</sub> nos passos 1 e 2, controle PD no passo 3:

$$
C(s)=K_P+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s+K_PN}{s+N}
$$

Com *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2 e *N* = 20, *C*(*s*) = (45*s* + 100)/(*s* + 20). O PI-D do passo 4 aplica o termo derivativo só à saída *y*: o caminho da referência é *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> e o caminho de realimentação é o *C*(*s*) acima, *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*) (figura [10.20](#fig-diag-ex6)). Com o mesmo *C*(*s*), a malha *L* = *CP* e as margens de estabilidade são as do PD, e só muda a função de transferência da referência a *y*, *C*<sub>r</sub>*P*/(1 + *CP*). O degrau da referência não é derivado, então não há tranco derivativo.

![O diagrama de blocos do exercício 6](img/diag-ex6.pt.webp)

<a id="fig-diag-ex6"></a>**Figura 10.20** O diagrama de blocos do exercício 6 (PI-D): a referência passa por *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> e a saída pelo PD *C*(*s*).

1. Escolha a planta, depois **Controle P** com *K*<sub>P</sub> = 1. O sobressinal é cerca de 14 % e o tempo de acomodação cerca de 4.7 s, ambos ✗. O erro em regime permanente, porém, é 0: a planta integra (o ângulo é a integral da velocidade), então mesmo o controle P segue uma referência em degrau sem erro. A margem de fase é cerca de 54° e a margem de ganho cerca de 23 dB.
2. Aumente *K*<sub>P</sub> para 5. O tempo de subida cai de cerca de 1.0 s para cerca de 0.33 s, mas o sobressinal vira cerca de 60 % e a margem de fase cerca de 19°. Pela margem de ganho de cerca de 23 dB (cerca de 14 vezes), o limite de estabilidade é *K*<sub>P</sub> ≈ 14.3 (o critério de Routh–Hurwitz dá 0.205 × 0.35/(0.01 × 0.5) = 14.35). A figura [10.21](#fig-ex6-time-p) compara com *K*<sub>P</sub> = 1.

![Uma figura do exercício 6](img/ex6-time-p.pt.webp)

<a id="fig-ex6-time-p"></a>**Figura 10.21** Controle P do motor de corrente contínua (ângulo), *K*<sub>P</sub> = 5 (azul) e *K*<sub>P</sub> = 1 (cinza, mantida). Números: ① sobressinal com *K*<sub>P</sub> = 5 (cerca de 60 %), ② sobressinal com *K*<sub>P</sub> = 1 (cerca de 14 %), ③ sobressinal. Ambos terminam em 1, sem erro em regime permanente.

3. Escolha **Controle PD** com *K*<sub>P</sub> = 5 e *K*<sub>D</sub> = 2 (coeficiente do filtro derivativo *N* = 20). A margem de fase volta a cerca de 54° e o tempo de acomodação é cerca de 0.77 s, mas o sobressinal é cerca de 15 % (✗) e a entrada chega a cerca de 45 V: a derivada da referência em degrau faz a tensão saltar em *t* = 0 (tranco derivativo). Agora pressione **Arquivo › Comparar e redefinir › Manter a resposta atual**.
4. Em **Sistema › Controlador C(s)**, escolha **PI-D (derivada atua apenas na saída y)**. O sobressinal é 0 % e o tempo de acomodação cerca de 1.75 s, então todas as especificações são atendidas, e a maior entrada cai para 5 V (*K*<sub>P</sub> × a referência) (figura [10.22](#fig-ex6-motor); com tempo de simulação de 5 s fica mais fácil ver). O caminho de realimentação não muda, então a margem de fase e os polos de malha fechada são os do passo 3.

![A resposta temporal do exercício 6](img/ex6-motor.pt.webp)

<a id="fig-ex6-motor"></a>**Figura 10.22** Controle PD (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) do ângulo do motor de corrente contínua: o PD do passo 3 em cinza (mantido) e o PI-D em azul. Números: ① sobressinal do PD (cerca de 15 %), ② resposta do PI-D (sobressinal 0 %), ③ entrada do PI-D (5 V em *t* = 0), ④ maior entrada (cerca de 45 V com o PD).

5. Verifique o que acontece quando a carga muda. Com o controlador do passo 4, mudar o **Momento de inércia *J*** dá a tabela [10.3](#tab-exercise-6-response-other). Quanto maior *J*, mais lenta a malha (ω<sub>gc</sub> menor); com *J* = 0.5 a margem de fase cai para cerca de 40° e o sobressinal ultrapassa a especificação. A figura [10.23](#fig-ex6-time-j) compara a resposta com *J* = 0.5 e com o padrão.

![Uma figura do exercício 6](img/ex6-time-j.pt.webp)

<a id="fig-ex6-time-j"></a>**Figura 10.23** PI-D (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) com *J* = 0.5 (azul) e *J* = 0.1 (cinza, mantida). Números: ① sobressinal com *J* = 0.5 (cerca de 25 %), ② resposta com *J* = 0.1 (sem sobressinal), ③ sobressinal.


| *J* [kg·m²] | ω<sub>gc</sub> [rad/s] | Margem de fase | Sobressinal | Tempo de acomodação |
|---|---|---|---|---|
| 0.05 | 9.8 | cerca de 44° | 0 % | cerca de 2.0 s |
| 0.1 (padrão) | 5.7 | cerca de 54° | 0 % | cerca de 1.75 s |
| 0.2 | 3.3 | cerca de 52° | cerca de 4.2 % | cerca de 2.0 s |
| 0.5 | 1.8 | cerca de 40° | cerca de 25 % | cerca de 5.1 s |

<a id="tab-exercise-6-response-other"></a>**Tabela 10.3** Exercício 6: a resposta para outros momentos de inércia *J* (PI-D, *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2)

6. Volte *J* para 0.1 e escolha a referência **Rampa (velocidade constante)** em **Sistema › Referência r(t)**. O erro de velocidade em regime permanente é 0.54. Numa malha do tipo 1 o erro de velocidade é 1/*K*<sub>v</sub> (*K*<sub>v</sub> = 5 × 0.5/0.35 ≈ 7.14, logo 0.14), mas o PI-D não deriva a referência, o que acrescenta *K*<sub>D</sub>/*K*<sub>P</sub> = 0.4. Sem o PI-D ele volta a 0.14: um compromisso entre o sobressinal a um degrau e o seguimento de uma rampa. Manter a resposta do PD antes de escolher o PI-D mostra a diferença (figura [10.24](#fig-ex6-ramp)).

![Uma figura do exercício 6](img/ex6-ramp.pt.webp)

<a id="fig-ex6-ramp"></a>**Figura 10.24** O fim da resposta à referência em rampa (ampliado de *t* = 8.5 a 10 s): PI-D em azul, PD em cinza (mantido). Números: ① saída do PI-D (0.54 atrás da referência), ② saída do PD (0.14 atrás), ③ a referência *r* = *t*, ④ erro de velocidade em regime permanente.


### 10.7 Exercício 7: estabilizar uma levitação magnética

Planta **Modelos físicos › Levitação magnética (altura da esfera)** (padrões *y*<sub>0</sub> = 0.02 m, *i*<sub>0</sub> = 1 A). A entrada é a variação da corrente *u* [A] e a saída a altura *y* da esfera acima do ponto de operação [m]. A função de transferência é $P(s)=(2g/i_0)/(s^2-2g/y_0)=19.62/(s^2-981)$, com polos em ±31.3 rad/s. O polo no semiplano direito +31.3 é a instabilidade de uma esfera que é atraída com mais força quanto mais se aproxima do ímã. Em **Sistema › Referência r(t)**, defina a amplitude da referência como 0.001 (levantar a esfera 1 mm), e o tempo de simulação como 0.5 s.

![A figura do modelo físico](img/model-maglev.pt.webp)

<a id="fig-model-maglev"></a>**Figura 10.25** A figura do modelo físico “Levitação magnética (altura da esfera)”: a variação *u* da corrente do eletroímã move a altura *y* da esfera (massa *m*) em relação ao ponto de operação (entreferro *y*<sub>0</sub>).

**Dedução da função de transferência**: a esfera de aço de massa *m*, à distância *z* abaixo do eletroímã (positiva para baixo), sofre seu peso *mg* e a atração *k i*<sup>2</sup>/*z*<sup>2</sup>, proporcional ao quadrado da corrente *i* e inversamente ao quadrado do entreferro:

$$
m\frac{d^2z}{dt^2}=mg-k\frac{i^2}{z^2}
$$

No ponto de operação (*z* = *y*<sub>0</sub>, *i* = *i*<sub>0</sub>) as forças se equilibram: *mg* = *k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>2</sup>. Expandindo o lado direito em primeira ordem em torno dele (linearização), as derivadas parciais são 2*k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>3</sup> = 2*mg*/*y*<sub>0</sub> em *z* e −2*k i*<sub>0</sub>/*y*<sub>0</sub><sup>2</sup> = −2*mg*/*i*<sub>0</sub> em *i*. Escrevendo com a altura da esfera *y* = *y*<sub>0</sub> − *z* (positiva para cima) e a variação da corrente *u* = *i* − *i*<sub>0</sub>, *m* e *k* desaparecem:

$$
\frac{d^2y}{dt^2}=\frac{2g}{y_0}\,y+\frac{2g}{i_0}\,u,\qquad P(s)=\frac{Y(s)}{U(s)}=\frac{2g/i_0}{s^2-2g/y_0}
$$

O coeficiente positivo 2*g*/*y*<sub>0</sub> de *y* (quanto mais alta a esfera, mais forte a atração) produz o polo no semiplano direito +√(2*g*/*y*<sub>0</sub>). Com os padrões, 2*g*/*i*<sub>0</sub> = 19.62 e 2*g*/*y*<sub>0</sub> = 981, e os polos são ±31.3 rad/s.

**Controlador e estrutura do sistema**: controle P no passo 1, controle PD *C*(*s*) = *K*<sub>P</sub> + *K*<sub>D</sub>*Ns*/(*s* + *N*) no passo 2, controle PID no passo 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=180+\frac{1000}{s}+\frac{1800s}{s+500}
$$

Aqui *K*<sub>P</sub> = 180, *K*<sub>I</sub> = 1000, *K*<sub>D</sub> = 3.6 e *N* = 500. O termo derivativo *K*<sub>D</sub>*Ns*/(*s* + *N*) age como a derivada *K*<sub>D</sub>*s*, e avança a fase, só abaixo de seu canto *s* = *N*. Esse canto precisa ficar bem acima do polo instável em 31.3 rad/s, e por isso a tabela [10.4](#tab-exercise-7-derivative-filter) do passo 2 tem esse aspecto. Com o PI-D do passo 4, o caminho da referência passa a *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> + *K*<sub>I</sub>/*s*. A estrutura aparece na figura [10.26](#fig-diag-ex7).

![O diagrama de blocos do exercício 7](img/diag-ex7.pt.webp)

<a id="fig-diag-ex7"></a>**Figura 10.26** O diagrama de blocos do exercício 7 (PID), com a planta instável *P*(*s*) = 19.62/(*s*<sup>2</sup> − 981).

1. Escolha **Controle P** com *K*<sub>P</sub> = 40. Os polos de malha fechada ficam em ±14.0, e a esfera se afasta (a resposta diverge). Com *K*<sub>P</sub> = 60 os polos vão para o eixo imaginário em ±14.0*j*, e a oscilação não se amortece (figura [10.27](#fig-ex7-maglev)). A equação característica *s*<sup>2</sup> − 981 + 19.62*K*<sub>P</sub> = 0 não tem termo em *s*, então nenhum *K*<sub>P</sub> torna a malha assintoticamente estável; a aba **Faixas de ganho** diz “nenhuma”. Amortecer a oscilação exige realimentar a velocidade (uma derivada).

![O mapa de polos e zeros do exercício 7](img/ex7-maglev.pt.webp)

<a id="fig-ex7-maglev"></a>**Figura 10.27** Controle P (*K*<sub>P</sub> = 60) da levitação magnética. O lugar das raízes fica só sobre os eixos real e imaginário e nunca entra no semiplano esquerdo. Números: ① polo instável da planta (+31.3), ② polos de malha fechada (±14.0*j*, no eixo imaginário), ③ faixa do fator de ganho para estabilidade (nenhuma).

2. Escolha **Controle PD** com *K*<sub>P</sub> = 180 e *K*<sub>D</sub> = 3.6. Com o coeficiente do filtro derivativo padrão *N* = 20, a margem de fase é de apenas cerca de 4.9°, e os polos de malha fechada −3.4 ± 62.1*j* dão uma oscilação violenta: o canto *N* = 20 rad/s do filtro derivativo fica abaixo do polo instável em 31.3 rad/s, então a derivada dá avanço de fase de menos. Inserir um valor maior em **Coeficiente do filtro derivativo *N*** de **Sistema › Controlador C(s)** melhora a malha como na tabela [10.4](#tab-exercise-7-derivative-filter). A figura [10.28](#fig-ex7-time-n) mostra as respostas com *N* = 20 e 500.

![Uma figura do exercício 7](img/ex7-time-n.pt.webp)

<a id="fig-ex7-time-n"></a>**Figura 10.28** Controle PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6) da levitação magnética, *N* = 500 (azul) e *N* = 20 (cinza, mantida). Números: ① a oscilação que decai devagar com *N* = 20, ② resposta com *N* = 500 (acomoda em 1.38 mm), ③ a referência 1 mm.


| *N* | Margem de fase | Polos dominantes de malha fechada | Maior corrente |
|---|---|---|---|
| 20 (padrão) | cerca de 4.9° | −3.4 ± 62.1*j* | cerca de 0.33 A |
| 100 | cerca de 29° | −32.6 ± 79.3*j* | cerca de 0.54 A |
| 200 | cerca de 42° | −68.0 ± 57.9*j* | cerca de 0.90 A |
| 500 | cerca de 51° | −41.8 ± 36.3*j* | cerca de 1.97 A |

<a id="tab-exercise-7-derivative-filter"></a>**Tabela 10.4** Exercício 7: o coeficiente do filtro derivativo *N* e a margem de estabilidade do controle PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6, referência 1 mm)

3. Com o PD e *N* = 500, a esfera se acomoda em 1.38 mm: o erro em regime permanente é cerca de −0.38 mm (mostrado como −0.0004). Com a planta instável o ganho estático da malha é negativo, *L*(0) = 180 × 19.62/(−981) = −3.6, e o valor final *L*(0)/(1 + *L*(0)) ≈ 1.38 vez a referência a ultrapassa. Escolha **Controle PID** e acrescente *K*<sub>I</sub> = 1000: o erro em regime permanente vira 0, com tempo de acomodação de cerca de 0.34 s e margem de fase de cerca de 49°. A figura [10.29](#fig-ex7-time-pid) o compara com o PD.

![Uma figura do exercício 7](img/ex7-time-pid.pt.webp)

<a id="fig-ex7-time-pid"></a>**Figura 10.29** PID (*K*<sub>I</sub> = 1000, azul) e PD (cinza, mantida), *N* = 500. Números: ① valor final 1.38 mm do PD, ② valor final 1 mm do PID (sem erro em regime permanente), ③ o sobressinal que resta com o PID (cerca de 58 %).

4. O sobressinal é grande, cerca de 58 %, e o **PI-D** o reduz só para cerca de 54 % (enquanto a maior corrente cai de cerca de 1.97 A para cerca de 0.18 A). Com um polo real *p* no semiplano direito, nenhum controlador evita um sobressinal da resposta ao degrau: o erro *e*(*t*) precisa satisfazer ∫*e*(*t*)e<sup>−*pt*</sup>d*t* = 0, então muda de sinal no caminho.

### 10.8 Exercício 8: estabilizar um pêndulo invertido

Planta **Modelos físicos › Pêndulo invertido sobre carrinho (ângulo)** (padrões *M* = 1 kg, *m* = 0.1 kg, *l* = 0.5 m). A entrada é a força *u* [N] que empurra o carrinho e a saída o ângulo *y* [rad] do pêndulo em relação à vertical (a posição do carrinho não é controlada). A função de transferência é $P(s)=1/(Mls^2-(M+m)g)=1/(0.5s^2-10.79)$, com polos em $\pm\sqrt{(M+m)g/(Ml)}=\pm 4.65$ rad/s. O objetivo é manter o pêndulo em pé: em **Sistema › Referência r(t)** defina a amplitude da referência como 0, e em **Sistema › Perturbação d** escolha **Adicionar perturbação em degrau (na entrada da planta)** com magnitude da perturbação *d* = 0.5 e instante da perturbação 1 s (um empurrão de 0.5 N a partir de *t* = 1 s). O tempo de simulação é 5 s.

![A figura do modelo físico](img/model-pendulum.pt.webp)

<a id="fig-model-pendulum"></a>**Figura 10.30** A figura do modelo físico “Pêndulo invertido sobre carrinho (ângulo)”: a força *u* empurra o carrinho (massa *M*), e a saída *y* é o ângulo em relação à vertical do pêndulo com a massa *m* no comprimento *l* (positivo no sentido contrário a *u*).

**Dedução da função de transferência**: seja *x* a posição do carrinho e θ o ângulo do pêndulo em relação à vertical (positivo no sentido de *u*), com a massa *m* do pêndulo na ponta. O movimento horizontal do carrinho e do pêndulo juntos, e a rotação do pêndulo em torno do pivô, dão:

$$
(M+m)\ddot x+ml(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=u,\qquad \ddot x\cos\theta+l\ddot\theta=g\sin\theta
$$

Para θ pequeno em torno da vertical, lineariza-se com sin θ ≈ θ, cos θ ≈ 1 e $\dot\theta^2$ ≈ 0:

$$
(M+m)\ddot x+ml\ddot\theta=u,\qquad \ddot x+l\ddot\theta=g\theta
$$

Substituindo $\ddot x=g\theta-l\ddot\theta$ da segunda na primeira elimina-se a aceleração do carrinho: (*M* + *m*)*g*θ − *Ml*$\ddot\theta$ = *u*. Com a saída *y* = −θ (positiva no sentido contrário a *u*), *Ml*$\ddot y$ − (*M* + *m*)*g y* = *u*, e a transformada de Laplace dá:

$$
P(s)=\frac{Y(s)}{U(s)}=\frac{1}{Mls^2-(M+m)g},\qquad s=\pm\sqrt{\frac{(M+m)g}{Ml}}
$$

Com os padrões, *Ml* = 0.5 e (*M* + *m*)*g* = 10.79, e os polos são ±4.65 rad/s. Quanto menor *l*, maiores os polos e mais rápido o pêndulo cai (tabela [10.5](#tab-exercise-8-pendulum-length)).

**Controlador e estrutura do sistema**: controle P no passo 1, controle PD *C*(*s*) = 30 + 80*s*/(*s* + 20) (*K*<sub>D</sub> = 4, *N* = 20) no passo 2, controle PID no passo 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=30+\frac{30}{s}+\frac{80s}{s+20}
$$

A referência é 0, e o empurrão no carrinho entra na entrada da planta como a perturbação *d* (figura [10.31](#fig-diag-ex8)). A função de transferência da perturbação à saída é

$$
G_{yd}(s)=\frac{P(s)}{1+C(s)P(s)}
$$

e a inclinação final sob o empurrão constante *d* = 0.5 é *G*<sub>yd</sub>(0)·0.5. Com o PD, *C*(0) = 30, então *G*<sub>yd</sub>(0) = *P*(0)/(1 + 30*P*(0)) ≠ 0 e a inclinação permanece. Com o PID, *C*(*s*) tem um polo na origem, *G*<sub>yd</sub>(0) = 0, e o pêndulo volta à vertical.

![O diagrama de blocos do exercício 8](img/diag-ex8.pt.webp)

<a id="fig-diag-ex8"></a>**Figura 10.31** O diagrama de blocos do exercício 8 (PID): o empurrão *d* no carrinho entra na entrada de *P*(*s*).

1. Com **Controle P** e *K*<sub>P</sub> = 5, os polos de malha fechada ficam em ±3.40 e o pêndulo cai. Com *K*<sub>P</sub> = 15 eles vão para ±2.90*j*, e o pêndulo continua balançando. Como na levitação magnética (seção [10.7](#107-exercício-7-estabilizar-uma-levitação-magnética)), o amortecimento exige um termo derivativo. A figura [10.32](#fig-ex8-time-p) mostra a resposta com *K*<sub>P</sub> = 15.

![Uma figura do exercício 8](img/ex8-time-p.pt.webp)

<a id="fig-ex8-time-p"></a>**Figura 10.32** Controle P (*K*<sub>P</sub> = 15) do pêndulo invertido, empurrado com 0.5 N a partir de *t* = 1 s. Números: ① maior oscilação (cerca de 0.24 rad), ② menor (cerca de 0). Com os polos no eixo imaginário (±2.90*j*), a oscilação de período de cerca de 2.2 s não decai.

2. Escolha **Controle PD** com *K*<sub>P</sub> = 30 e *K*<sub>D</sub> = 4. Os polos de malha fechada são −6.38 ± 8.08*j* e −7.25, e a margem de fase é cerca de 35°. O empurrão não derruba o pêndulo: ele se inclina no máximo cerca de 0.026 rad (cerca de 1.5°), mas fica inclinado enquanto é empurrado (cinza na figura [10.33](#fig-ex8-pendulum)). Com *K*<sub>D</sub> = 2 a margem de fase cai para cerca de 20° e o balanço dura mais. Agora pressione **Manter a resposta atual**.
3. Escolha **Controle PID** e acrescente *K*<sub>I</sub> = 30. O pêndulo volta à vertical após cerca de 1.4 s (maior desvio cerca de 0.023 rad, azul na figura [10.33](#fig-ex8-pendulum)). A entrada se acomoda em −0.5 N, o que cancela exatamente o empurrão.

![A resposta temporal do exercício 8](img/ex8-pendulum.pt.webp)

<a id="fig-ex8-pendulum"></a>**Figura 10.33** O pêndulo invertido empurrado com 0.5 N a partir de *t* = 1 s: PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4, mantido) em cinza e PID (com *K*<sub>I</sub> = 30 acrescentado) em azul. Números: ① instante da perturbação, ② o PD deixa o pêndulo inclinado (cerca de 0.026 rad), ③ o PID o traz de volta à vertical, ④ a entrada se acomoda em −0.5 N e cancela o empurrão, ⑤ tempo de recuperação após a perturbação (cerca de 1.42 s).

4. Volte ao PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4) e encurte o **Comprimento do pêndulo *l*** (tabela [10.5](#tab-exercise-8-pendulum-length)). Quanto mais curto o pêndulo, mais à direita seu polo instável (ele cai mais rápido), e menor a margem de fase com o mesmo controlador: equilibrar um lápis curto na mão é mais difícil que um bastão comprido.

| *l* [m] | Polo instável [rad/s] | ω<sub>gc</sub> [rad/s] | Margem de fase |
|---|---|---|---|
| 0.5 (padrão) | 4.65 | 9.3 | cerca de 35° |
| 0.25 | 6.57 | 15.6 | cerca de 33° |
| 0.1 | 10.4 | 28.4 | cerca de 24° |
| 0.05 | 14.7 | 42.3 | cerca de 18° |
| 0.02 | 23.2 | 69.0 | cerca de 12° |

<a id="tab-exercise-8-pendulum-length"></a>**Tabela 10.5** Exercício 8: o comprimento do pêndulo *l* e a margem de fase do controle PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4)

### 10.9 Exercício 9: controle de nível de dois tanques de água

Planta **Modelos físicos › Dois tanques de água em série** (padrões *A*<sub>1</sub> = 1 m², *A*<sub>2</sub> = 2 m², *R*<sub>1</sub> = *R*<sub>2</sub> = 1 s/m²). A entrada é a vazão de entrada *u* no tanque 1 [m³/s] e a saída o nível *y* do tanque 2 [m]. A função de transferência é $P(s)=R_2/((A_1R_1s+1)(A_2R_2s+1))=1/((s+1)(2s+1))$: cada constante de tempo é a seção de um tanque vezes sua resistência de saída (1 s e 2 s). As especificações são as padrão (sobressinal de no máximo 10 %, tempo de acomodação de no máximo 10 s), e o tempo de simulação é 30 s.

![A figura do modelo físico](img/model-tanks.pt.webp)

<a id="fig-model-tanks"></a>**Figura 10.34** A figura do modelo físico “Dois tanques de água em série”: a vazão *u* entra no tanque 1 (seção *A*<sub>1</sub>), passa pela resistência de saída *R*<sub>1</sub> para o tanque 2 (seção *A*<sub>2</sub>) e sai por *R*<sub>2</sub>. A saída é o nível *y* = *h*<sub>2</sub> do tanque 2.

**Dedução da função de transferência**: o volume de água de um tanque muda pela vazão de entrada menos a de saída. A vazão de saída é tomada como proporcional ao nível (linearizada), com a resistência de saída *R* como o inverso do fator: *h*<sub>1</sub>/*R*<sub>1</sub> flui do tanque 1 para o tanque 2, e *h*<sub>2</sub>/*R*<sub>2</sub> sai do tanque 2:

$$
A_1\frac{dh_1}{dt}=u-\frac{h_1}{R_1},\qquad A_2\frac{dh_2}{dt}=\frac{h_1}{R_1}-\frac{h_2}{R_2}
$$

A transformada de Laplace dá (*A*<sub>1</sub>*R*<sub>1</sub>*s* + 1)*H*<sub>1</sub>(*s*) = *R*<sub>1</sub>*U*(*s*) e (*A*<sub>2</sub>*R*<sub>2</sub>*s* + 1)*H*<sub>2</sub>(*s*) = (*R*<sub>2</sub>/*R*<sub>1</sub>)*H*<sub>1</sub>(*s*). Eliminando *H*<sub>1</sub>:

$$
P(s)=\frac{H_2(s)}{U(s)}=\frac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}
$$

A água do tanque 1 cai no tanque 2 por cima, então a vazão de saída do tanque 1 não depende de *h*<sub>2</sub>. A planta é, portanto, o produto de duas primeiras ordens (em série), com constantes de tempo *T*<sub>1</sub> = *A*<sub>1</sub>*R*<sub>1</sub> e *T*<sub>2</sub> = *A*<sub>2</sub>*R*<sub>2</sub> e ganho estático *R*<sub>2</sub>. Com os padrões ela é 1/((*s* + 1)(2*s* + 1)).

**Controlador e estrutura do sistema**: controle P *C*(*s*) = *K*<sub>P</sub> = 2 no passo 1, controle PI a partir do passo 2. Escrito para mostrar o zero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

No passo 2, *C*(*s*) = (*s* + 0.5)/*s*, e no passo 4, *C*(*s*) = 2(*s* + 0.25)/*s*. A estrutura é a do exercício 1 (figura [10.35](#fig-diag-ex9)).

![O diagrama de blocos do exercício 9](img/diag-ex9.pt.webp)

<a id="fig-diag-ex9"></a>**Figura 10.35** O diagrama de blocos do exercício 9: *u* é a vazão de entrada no tanque 1 e *y* o nível do tanque 2.

1. Escolha **Controle P** com *K*<sub>P</sub> = 2. O nível para em 2/3: o erro em regime permanente é 1/3 = 1/(1 + *K*<sub>P</sub>*R*<sub>2</sub>). Manter um nível exige uma vazão de entrada constante, e com controle P essa vazão exige um erro.
2. Escolha **Controle PI** e coloque o zero −*K*<sub>I</sub>/*K*<sub>P</sub> da ação integral sobre o polo lento −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.5 (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). O zero cancela o polo, e a malha vira *L*(*s*) = 1/(2*s*(*s* + 1)). Os polos de malha fechada são −0.5 ± 0.5*j* (ζ ≈ 0.71), o sobressinal é cerca de 4.4 %, o tempo de acomodação cerca de 8.4 s e a margem de fase cerca de 66°, sem erro em regime permanente. Para comparar, *K*<sub>I</sub> = 0.3 é lento (tempo de acomodação cerca de 15 s) e *K*<sub>I</sub> = 1 oscila (sobressinal cerca de 31 %). Manter a resposta do controle P antes de escolher o PI dá a figura [10.36](#fig-ex9-time-p). Mostrar **Polos (×) e zeros (○) do controlador** no **Mapa de polos e zeros** mostra o cancelamento (figura [10.37](#fig-ex9-pz)).

![Uma figura do exercício 9](img/ex9-time-p.pt.webp)

<a id="fig-ex9-time-p"></a>**Figura 10.36** Controle PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, azul) e controle P (*K*<sub>P</sub> = 2, cinza, mantido) dos tanques. Números: ① nível 2/3 com controle P (erro em regime permanente 1/3), ② nível 1 com controle PI (sem erro em regime permanente), ③ erro em regime permanente.


![Uma figura do exercício 9](img/ex9-pz.pt.webp)

<a id="fig-ex9-pz"></a>**Figura 10.37** O mapa de polos e zeros (ampliado) e a aba **Lista de polos** para o controle PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Números: ① o zero −0.5 do controlador fica sobre o polo −0.5 da planta e o cancela (esse polo continua entre os polos de malha fechada), ② polos de malha fechada −0.5 ± 0.5*j* (ζ ≈ 0.71), ③ o outro polo da planta, −1, ④ o polo do controlador em 0 (o integrador).

3. Defina a **Seção do tanque 2 *A*<sub>2</sub>** como 4 m². A constante de tempo cresce para 4 s, o cancelamento deixa de valer, e o sobressinal vira cerca de 17 % e o tempo de acomodação cerca de 19.5 s, ambos ✗. Agora pressione **Manter a resposta atual**.
4. Coloque de novo o zero sobre o novo polo lento −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.25, mantendo o ganho da malha: *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5. Então *L*(*s*) = 2(*s* + 0.25)/*s* · 1/((*s* + 1)(4*s* + 1)) = 1/(2*s*(*s* + 1)), e a resposta volta a ser a do passo 2 (sobressinal cerca de 4.4 %, tempo de acomodação cerca de 8.4 s; figura [10.38](#fig-ex9-tanks)). A maior entrada (vazão), porém, sobe de cerca de 1.32 m³/s para cerca de 2.15 m³/s: encher um tanque maior com a mesma rapidez exige mais água.

![A resposta temporal do exercício 9](img/ex9-tanks.pt.webp)

<a id="fig-ex9-tanks"></a>**Figura 10.38** Controle PI dos tanques com *A*<sub>2</sub> = 4 m²: o primeiro PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, mantido) em cinza e o PI reprojetado (*K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5) em azul. Números: ① sobressinal do primeiro PI (cerca de 17 %), ② resposta do PI reprojetado, ③ sobressinal (cerca de 4.4 %).

5. Em resumo: os parâmetros físicos definem as constantes de tempo, e cancelar um polo com o zero só é possível quando essa constante de tempo é conhecida. Quando os parâmetros mudam, o cancelamento deixa de valer: reprojete, ou escolha um projeto que tolere a mudança (com margens maiores).

## 11. O essencial da engenharia de controle e o simulador

Este capítulo resume, com figuras e fórmulas, o controle clássico por trás dos gráficos e das métricas do simulador. Cada seção termina com onde verificá-la no simulador, e a seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) traz exemplos resolvidos à mão e depois verificados nele.

### 11.1 Funções de transferência, polos e estabilidade

A malha fechada é estável quando todas as raízes da equação característica $1+L(s)=0$ (os polos de malha fechada) estão no semiplano esquerdo. Um polo $p=\sigma+j\omega$ acrescenta à resposta termos $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$: quanto mais negativo σ, mais rápido decai; quanto maior ω, mais rápido oscila (figura [11.1](#fig-poles)).

![Onde ficam os polos e as respostas](fig/poles.pt.svg)

<a id="fig-poles"></a>**Figura 11.1** Posições dos polos (à esquerda) e a forma da resposta ao impulso de cada um (à direita). Polos no semiplano esquerdo decaem, polos no eixo imaginário oscilam para sempre, e polos no semiplano direito crescem.

| Posição do polo | Termo da resposta | Comportamento |
|---|---|---|
| no eixo real negativo, *s* = −*a* | $e^{-at}$ | decai sem oscilar; constante de tempo 1/*a* |
| complexo no semiplano esquerdo, $-\sigma\pm j\omega$ | $e^{-\sigma t}\sin\omega t$ | oscilação amortecida |
| no eixo imaginário, $\pm j\omega$ | $\sin\omega t$ | oscilação sustentada (limite de estabilidade) |
| na origem, *s* = 0 | 1 (um degrau) | resta uma constante (integração) |
| no semiplano direito | $e^{at}$ etc. (*a* > 0) | cresce (instável) |

<a id="tab-places-poles-responses"></a>**Tabela 11.1** Posições dos polos e respostas

A resposta ao degrau unitário de um sistema de primeira ordem $K/(Ts+1)$ é $y(t)=K(1-e^{-t/T})$: alcança 63.2 % do valor final em *t* = *T* e 98.2 % em *t* = 4*T*. A constante de tempo *T* é o inverso do tamanho do polo −1/*T*.

- **No simulador**: o mapa de polos e zeros (seção [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes)), a tabela de polos e zeros (5.4), a aba **Modos** da resposta temporal (um termo por polo), o critério de Routh–Hurwitz (5.5) e o exercício de autoavaliação **Polos e respostas ao degrau**. Arraste um polo da planta no mapa de polos e zeros para ver a resposta mudar na hora (seção [4.6](#46-arrastando-polos-e-zeros)).

### 11.2 Métricas do transitório e sistemas de segunda ordem

Para a resposta ao degrau unitário da malha fechada $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ com 0 < ζ < 1,

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub>: sobressinal, *t*<sub>p</sub>: tempo de pico, *t*<sub>s</sub>: tempo de acomodação). Os polos são $-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$: ζ define sua direção (sendo θ o ângulo entre o eixo real negativo e a reta da origem ao polo, ζ = cos θ) e ω<sub>n</sub> sua distância da origem. Quanto menor ζ, mais oscilatória a resposta (figura [11.2](#fig-zeta)).

![Coeficiente de amortecimento e resposta ao degrau](fig/zeta.pt.svg)

<a id="fig-zeta"></a>**Figura 11.2** Respostas ao degrau de sistemas de segunda ordem (ω<sub>n</sub> = 1). Quanto menor ζ, maior o sobressinal e mais longa a oscilação; para ζ ≥ 1 não há sobressinal.

Na resposta em frequência há ressonância para ζ < 1/√2, com o pico de ressonância $M_r=1/(2\zeta\sqrt{1-\zeta^2})$ em $\omega_r=\omega_n\sqrt{1-2\zeta^2}$. Para a malha de segunda ordem $\omega_n^2/(s(s+2\zeta\omega_n))$, ζ se relaciona com o sobressinal, a margem de fase e o pico de ressonância como na tabela [11.2](#tab-damping-ratio-second-order). Como regra prática, a margem de fase em graus é cerca de 100ζ.

| ζ | Sobressinal *M*<sub>p</sub> | Margem de fase PM | Pico de ressonância *M*<sub>r</sub> |
|---|---|---|---|
| 0.2 | 52.7 % | 22.6° | 8.14 dB |
| 0.3 | 37.2 % | 33.3° | 4.85 dB |
| 0.4 | 25.4 % | 43.1° | 2.70 dB |
| 0.5 | 16.3 % | 51.8° | 1.25 dB |
| 0.6 | 9.5 % | 59.2° | 0.35 dB |
| 0.7 | 4.6 % | 65.2° | — |
| 1.0 | 0 % | 76.3° | — |

<a id="tab-damping-ratio-second-order"></a>**Tabela 11.2** Coeficiente de amortecimento da malha de segunda ordem com o sobressinal, a margem de fase e o pico de ressonância (sem pico de ressonância para ζ ≥ 1/√2)

Um sistema de ordem mais alta é aproximado por essas fórmulas quando um par complexo mais próximo do eixo imaginário (os polos dominantes) domina.

- **No simulador**: a aba **Aproximação de segunda ordem** da resposta temporal (com se a aproximação vale), a aba **Frequência e tempo** do diagrama de Bode (figura [5.10](#fig-bode-freqtime)) e o exercício de autoavaliação **Resposta transitória de um sistema de segunda ordem**. Variar ζ da planta **Segunda ordem** reproduz a figura [11.2](#fig-zeta).

### 11.3 Erro em regime permanente

Quando a malha aberta *L*(*s*) tem *q* polos na origem, o sistema é do tipo *q*. Aplicando o teorema do valor final $e(\infty)=\lim_{s\to0}sE(s)$ ao erro $E(s)=R(s)/(1+L(s))$, as constantes de erro

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

dão os erros em regime permanente para entradas unitárias da tabela [11.3](#tab-system-type-steady-state) (quando a malha fechada é estável).

| Tipo | Degrau | Rampa | Parábola |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

<a id="tab-system-type-steady-state"></a>**Tabela 11.3** Tipo do sistema e erro em regime permanente

![Erro em regime permanente a uma rampa](fig/ramp.pt.svg)

<a id="fig-ramp"></a>**Figura 11.3** Resposta à rampa da malha do tipo 1 *L*(*s*) = 2/(*s*(*s*+1)). A saída segue com a mesma inclinação da referência, mas resta um atraso constante 1/*K*<sub>v</sub> = 0.5.

- **No simulador**: o painel **Erro em regime permanente** (seção [5.6](#56-erro-em-regime-permanente), figura [5.7](#fig-sse)) e o exercício de autoavaliação **Erro em regime permanente**. Colocar *K*<sub>I</sub> em 0 mostra como o integrador do controle PI aumenta o tipo em um. Uma referência **Rampa (velocidade constante)** reproduz a figura [11.3](#fig-ramp).

### 11.4 Resposta em frequência e diagrama de Bode

Uma senoide $\sin\omega t$ na entrada de um sistema estável dá em regime permanente a saída $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. O diagrama de Bode traça o ganho $20\log_{10}\lvert G(j\omega)\rvert$ [dB] e a fase ∠*G*(*j*ω) contra uma frequência logarítmica.

Para um produto de funções de transferência, os ganhos [dB] e as fases se somam, então o diagrama é traçado somando as retas dos fatores. Um polo de primeira ordem $1/(Ts+1)$ muda a inclinação do ganho em −20 dB/déc acima de sua frequência de canto 1/*T*, e a fase de 0° a −90° entre 0.1/*T* e 10/*T* (figura [11.4](#fig-first-order)). Um zero de primeira ordem faz o contrário; um integrador 1/*s* dá −20 dB/déc e −90°; um atraso de transporte $e^{-Ls}$ dá 0 dB e a fase −ω*L*.

![Diagrama de Bode de uma primeira ordem com suas assíntotas](fig/first-order.pt.svg)

<a id="fig-first-order"></a>**Figura 11.4** Diagrama de Bode da primeira ordem 1/(*Ts*+1) com suas assíntotas. No canto ω = 1/*T* o ganho verdadeiro é −3 dB (a maior distância à assíntota) e a fase −45°.

| Fator | Assíntota do ganho | Fase |
|---|---|---|
| *K* | 20 log<sub>10</sub>\|*K*\| dB (plana) | 0° (−180° para *K* < 0) |
| 1/*s* | −20 dB/déc, 0 dB em ω = 1 | −90° |
| 1/(*Ts*+1) | 0 dB abaixo de 1/*T*, depois −20 dB/déc | 0° → −90° |
| *Ts*+1 | 0 dB abaixo de 1/*T*, depois +20 dB/déc | 0° → +90° |
| segunda ordem (ω<sub>n</sub>, ζ) | 0 dB abaixo de ω<sub>n</sub>, depois −40 dB/déc | 0° → −180° |
| $e^{-Ls}$ | 0 dB | −ω*L* (atrasa sem limite) |

<a id="tab-bode-plots-factors"></a>**Tabela 11.4** Diagramas de Bode dos fatores

- **No simulador**: **Assíntotas de L**, **Fatores das assíntotas** e a aba **Frequências de canto** do diagrama de Bode (seção [5.7](#57-diagrama-de-bode), figura [5.8](#fig-bode-asym)). A aba **Entrada senoidal** mostra que a razão de amplitudes e a defasagem em regime permanente são iguais a *G*(*j*ω) (figura [5.9](#fig-bode-sine)).

### 11.5 Margens de estabilidade e sensibilidade

Na frequência de cruzamento de fase ω<sub>pc</sub> (∠*L* = −180°) e na frequência de cruzamento de ganho ω<sub>gc</sub> (\|*L*\| = 1) [1],

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

A margem de ganho diz quantas vezes o ganho pode crescer antes de a malha ficar instável, a margem de fase quantos graus a fase pode atrasar (figuras [11.5](#fig-bode-margins) e [11.6](#fig-nyquist-margins)).

![Margens de estabilidade no diagrama de Bode](fig/bode-margins.pt.svg)

<a id="fig-bode-margins"></a>**Figura 11.5** Margens de ganho e de fase no diagrama de Bode (*L*(*s*) = 1/(*s*(*s*+1)(0.5*s*+1))). Em ω<sub>pc</sub> = √2, onde a fase é −180°, o ganho é −9.5 dB, então GM = 9.5 dB (três vezes o ganho atinge o limite de estabilidade); em ω<sub>gc</sub> = 0.75, onde o ganho é 0 dB, a fase é −147.4°, então PM = 32.6°.

![Margens de estabilidade no diagrama de Nyquist](fig/nyquist-margins.pt.svg)

<a id="fig-nyquist-margins"></a>**Figura 11.6** O diagrama de Nyquist do mesmo *L* da figura [11.5](#fig-bode-margins). O cruzamento do eixo real negativo em −1/3 dá GM = 3 (9.5 dB), e o ângulo onde a curva encontra o círculo unitário dá PM = 32.6°. O círculo roxo em torno de −1 tem raio 1/*M*<sub>s</sub>; a curva o toca.

O pico de sensibilidade $M_s=\max_\omega\lvert S(j\omega)\rvert$ é o inverso da menor distância 1/*M*<sub>s</sub> do diagrama de Nyquist a −1, e $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 dá GM ≥ 6 dB e PM ≥ 29°. A sensibilidade e a sensibilidade complementar satisfazem $S+T=1$; a base do projeto é um \|*S*\| pequeno em baixas frequências (rejeitar perturbações, seguir a referência) e um \|*T*\| pequeno em altas frequências (reduzir o efeito do ruído).

- **No simulador**: a aba **Margens de estabilidade** do diagrama de Bode, o círculo 1/Ms do diagrama de Nyquist e as especificações de projeto (seção [7.1](#71-especificações-de-projeto)). A aba **Frequência e tempo** mostra como a margem de fase se relaciona com o sobressinal (figura [5.10](#fig-bode-freqtime)).

### 11.6 O critério de estabilidade de Nyquist

Sendo *P* o número de polos de *L*(*s*) no semiplano direito e *N* o número de voltas de *L*(*j*ω) em torno de −1 no sentido horário quando ω vai de −∞ a ∞, o número de polos de malha fechada no semiplano direito é

$$
Z=N+P
$$

A malha fechada é estável quando *Z* = 0, isto é, quando *L*(*j*ω) envolve −1 no sentido anti-horário tantas vezes quantos são os polos instáveis de malha aberta. Quando a malha aberta é estável (*P* = 0), a condição é que *L*(*j*ω) não envolva −1 (critério de Nyquist simplificado).

Exemplo: *L*(*s*) = *K*/(*s* − 1) (*P* = 1). *L*(*j*ω) traça um círculo de −*K* em ω = 0 até 0 quando ω → ±∞. Para *K* > 1 ele envolve −1 uma vez no sentido anti-horário (*N* = −1), então *Z* = 0 e a malha é estável; para *K* < 1 não envolve (*N* = 0), então *Z* = 1 e a malha é instável. Isso concorda com a seção [10.4](#104-exercício-4-estabilizar-uma-planta-instável) (estável para *K*<sub>P</sub> > 1).

- **No simulador**: as abas **Critério de estabilidade de Nyquist** e **Imagem do contorno** do diagrama de Nyquist (seção [5.8](#58-diagrama-de-nyquist), figuras [5.12](#fig-nyq-crit) e [5.13](#fig-nyq-map)) e o exercício de autoavaliação **Critério de estabilidade de Nyquist**.

### 11.7 O lugar das raízes

O caminho das raízes de $1+kL(s)=0$ quando *k* vai de 0 a ∞ tem estas propriedades:

- a condição de ângulo $\angle L(s)=(2q+1)\cdot180^\circ$ e a condição de módulo $k=1/\lvert L(s)\rvert$;
- *n* ramos partem dos polos de malha aberta, *m* terminam nos zeros, e *n* − *m* vão ao infinito ao longo de assíntotas com ângulos $(2q+1)\cdot180^\circ/(n-m)$ a partir do centro $(\sum p_i-\sum z_i)/(n-m)$;
- no eixo real, o lugar fica onde o número de polos e zeros reais à direita é ímpar; os pontos de saída e de chegada são as raízes de $dk/ds=0$ que estão no lugar;
- os cruzamentos do eixo imaginário ocorrem no *k* em que uma linha da tabela de Routh se anula, nas raízes da equação auxiliar correspondente (exemplo 1 da seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador)).

Exemplo: *L*(*s*) = 1/(*s*+1)<sup>3</sup> (*n* = 3, *m* = 0). As assíntotas ficam a 60°, 180° e −60° a partir do centro (−3)/3 = −1, e o lugar cruza o eixo imaginário em *k* = 8, *s* = ±*j*√3 (a figura [5.15](#fig-pz-rules) mostra *k* = 4 porque *K*<sub>P</sub> = 2).

- **No simulador**: **Regras de construção do lugar das raízes** e a aba **Regras do lugar** do mapa de polos e zeros (seção [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes)), o exercício de autoavaliação **Regras de construção do lugar das raízes**, e **Compensador de avanço (lugar das raízes)** (seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso)).

### 11.8 Sistemas de fase mínima e a relação ganho-fase de Bode

Um sistema cujos zeros e polos estão todos no semiplano esquerdo fechado, sem atraso de transporte e com ganho estático positivo, é **de fase mínima**. Entre os sistemas com o mesmo ganho, tem o menor atraso de fase, e sua fase é fixada pelo ganho (relação ganho-fase de Bode): [11]

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Onde o ganho cai com inclinação de *n*·20 dB/déc numa banda larga, a fase é cerca de *n*·90° (figura [11.7](#fig-gain-phase)). Assim, uma malha cujo ganho cai a −20 dB/déc perto de ω<sub>gc</sub> tem margem de fase grande, e uma que cai a −40 dB/déc tem pouca.

![A inclinação do ganho e a fase](fig/gain-phase.pt.svg)

<a id="fig-gain-phase"></a>**Figura 11.7** Ganho e fase do sistema de fase mínima (*s*+1)/(*s*(10*s*+1)(0.1*s*+1)). Enquanto a inclinação do ganho passa por −20 → −40 → −20 → −40 dB/déc, a fase se move entre −90° e −180°. A linha tracejada é 90° × inclinação/(20 dB/déc); quanto mais larga uma banda de inclinação constante, mais ela se aproxima da fase.

Um zero no semiplano direito em *s* = *a* acrescenta um atraso de 2·arctan(ω/*a*) (até 180°) sem mudar o ganho, e um atraso de transporte *L* um atraso de ω*L*. Ambos reduzem a margem de fase quanto mais rápida se faz a malha (quanto maior ω<sub>gc</sub>), o que limita a rapidez alcançável (seção [10.5](#105-exercício-5-uma-planta-de-fase-não-mínima-e-o-limite-de-rapidez)).

- **No simulador**: a aba **Ganho e fase** do diagrama de Bode (seção [5.7](#57-diagrama-de-bode), figura [5.11](#fig-bode-gainphase)) e o modelo físico **Fase não mínima (resposta inversa)**.

### 11.9 Exemplos resolvidos à mão e verificados no simulador

Problemas de livro-texto resolvidos à mão, com os passos do cálculo e como verificar a resposta no simulador.

#### Exemplo 1: o critério de Routh–Hurwitz

*P*(*s*) = 1/(*s*+1)<sup>3</sup>, *C*(*s*) = *K* (controle P). A equação característica é $(s+1)^3+K=s^3+3s^2+3s+(1+K)=0$, com a tabela de Routh da tabela [11.5](#tab-routh-table-example-1).

| Linha | Primeira coluna | Segunda coluna |
|---|---|---|
| *s*<sup>3</sup> | 1 | 3 |
| *s*<sup>2</sup> | 3 | 1 + *K* |
| *s*<sup>1</sup> | (3·3 − 1·(1+*K*))/3 = (8 − *K*)/3 | 0 |
| *s*<sup>0</sup> | 1 + *K* | |

<a id="tab-routh-table-example-1"></a>**Tabela 11.5** A tabela de Routh do exemplo 1

A primeira coluna é toda positiva para −1 < *K* < 8, a faixa estável. Em *K* = 8 a linha *s*<sup>1</sup> se anula, e a equação auxiliar $3s^2+9=0$ dá os polos no eixo imaginário, $s=\pm j\sqrt3$.

Verificação: escolha a planta **Terceira ordem (constantes de tempo iguais)** (*K* = 1, *T* = 1) e **Controle P**, e mostre o painel **Critério de Routh–Hurwitz**. Com *K*<sub>P</sub> = 2 a primeira coluna é 1, 3, 2, 3 (figura [5.6](#fig-routh)), e aparece a faixa do fator de ganho 0 < *k* < 4, isto é *K*<sub>P</sub> < 8. Com *K*<sub>P</sub> = 8 a resposta temporal oscila para sempre com período 2π/√3 ≈ 3.63 s.

#### Exemplo 2: erro em regime permanente

*L*(*s*) = 2/(*s*(*s*+1)) tem um polo na origem, então é do tipo 1, com $K_v=\lim_{s\to0}s\cdot2/(s(s+1))=2$. As raízes da equação característica de malha fechada *s*<sup>2</sup> + *s* + 2 = 0 estão no semiplano esquerdo, então a malha é estável: o erro em regime permanente é 0 para um degrau unitário e 1/*K*<sub>v</sub> = 0.5 para uma rampa unitária.

Verificação: escolha a planta **Integrador + primeira ordem** (*K* = 1, *T* = 1) e **Controle P** (*K*<sub>P</sub> = 2), e mostre o painel **Erro em regime permanente** (figura [5.7](#fig-sse)). Com uma referência **Rampa (velocidade constante)**, o erro da resposta temporal também tende a 0.5 (figura [11.3](#fig-ramp)).

#### Exemplo 3: margem de fase e a resposta de segunda ordem

*L*(*s*) = 1/(*s*(*s*+1)). O cruzamento de ganho satisfaz \|*L*(*j*ω)\| = 1, isto é $\omega^2(\omega^2+1)=1$, então $\omega^2=(\sqrt5-1)/2$ e ω<sub>gc</sub> = 0.786 rad/s. A fase é $\angle L=-90^\circ-\arctan\omega$, então

$$
\mathrm{PM}=180^\circ-90^\circ-\arctan0.786=51.8^\circ
$$

A malha fechada $1/(s^2+s+1)$ tem ω<sub>n</sub> = 1 e ζ = 0.5, então *M*<sub>p</sub> = 16.3 %, *t*<sub>p</sub> = π/√0.75 = 3.63 s e *t*<sub>s</sub> ≈ 4/(0.5·1) = 8 s (a linha ζ = 0.5 da tabela [11.2](#tab-damping-ratio-second-order)).

Verificação: escolha a planta **Integrador + primeira ordem** (*K* = 1, *T* = 1) e **Controle P** (*K*<sub>P</sub> = 1); a aba **Margens de estabilidade** do diagrama de Bode mostra a margem de fase de 51.8° em ω<sub>gc</sub> = 0.786 rad/s, e a aba **Frequência e tempo** o sobressinal e o tempo de acomodação (figura [5.10](#fig-bode-freqtime)).

#### Exemplo 4: assíntotas do diagrama de Bode e a margem de fase

*L*(*s*) = 10/((*s*+1)(0.1*s*+1)). O ganho em baixas frequências é 20 log<sub>10</sub>10 = 20 dB, caindo a −20 dB/déc a partir do canto em 1 rad/s e a −40 dB/déc a partir do canto em 10 rad/s. A assíntota dá 20 − 20 = 0 dB em ω = 10, mas o ganho verdadeiro é

$$
\lvert L(j10)\rvert=\frac{10}{\sqrt{1+100}\sqrt{1+1}}=0.704\ (-3.05\ \mathrm{dB})
$$

o que mostra a diferença num canto. O cruzamento de ganho exato, de $(1+\omega^2)(1+0.01\omega^2)=100$, é ω<sub>gc</sub> = 7.82 rad/s, onde a fase é $-\arctan7.82-\arctan0.782=-120.7^\circ$, então PM = 59.3°. O sistema é de segunda ordem, então a fase nunca chega a −180° e a margem de ganho é infinita.

Verificação: escolha a planta **Inserir função de transferência** com numerador `10`, denominador `(s+1)(0.1s+1)` e atraso 0, e **Controle P** (*K*<sub>P</sub> = 1); escolha **Assíntotas de L** e **Fatores das assíntotas** no diagrama de Bode (figura [5.8](#fig-bode-asym)). A aba **Margens de estabilidade** mostra a margem de fase de 59.3°.

#### Erros comuns

| Erro | Na verdade |
|---|---|
| Julgar a estabilidade pelos polos da malha aberta *L* | A estabilidade é dada pelos polos de malha fechada (raízes de 1 + *L* = 0); a realimentação pode estabilizar uma planta instável (seção [10.4](#104-exercício-4-estabilizar-uma-planta-instável)) |
| Esperar que um ganho maior sempre torne a malha mais rápida e precisa | A margem de fase cai, a resposta oscila e por fim a malha fica instável (seções [10.1](#101-exercício-1-controle-pid-de-uma-planta-de-terceira-ordem), [11.5](#115-margens-de-estabilidade-e-sensibilidade)) |
| Usar as fórmulas do erro em regime permanente para uma malha instável | O teorema do valor final só vale quando a malha fechada é estável |
| Aplicar as fórmulas de segunda ordem a qualquer sistema de ordem mais alta | Elas só o aproximam quando os polos dominantes dominam e não há zero próximo (figura [5.3](#fig-time-so2)) |
| Ler a margem de fase longe do cruzamento de ganho | PM é a fase na frequência onde \|*L*\| = 1 (0 dB) |
| Procurar um atraso de transporte no ganho do diagrama de Bode | Um atraso de transporte não muda o ganho; só atrasa a fase (tabela [11.4](#tab-bode-plots-factors)) |

<a id="tab-common-mistakes"></a>**Tabela 11.6** Erros comuns

## 12. Usar o simulador em aula

### 12.1 Em aulas expositivas

- Os gráficos mudam conforme um controle deslizante se move, então a relação entre um parâmetro e a resposta pode ser mostrada diante dos estudantes. Num projetor, mostre só os gráficos necessários, em tamanho grande, com **Exibição › Disposição**.
- **Manter a resposta atual** guarda a resposta anterior, para explicar o efeito de uma mudança.
- O simulador mostra as mesmas grandezas da teoria (capítulo [11](#11-o-essencial-da-engenharia-de-controle-e-o-simulador)) — margem de fase, constantes de erro, tabela de Routh, *Z* = *N* + *P* —, então os cálculos no quadro podem ser verificados na hora.

### 12.2 Passar exercícios e tarefas

- Salve as configurações com um enunciado e uma nota como **cenário** e distribua-o como link ou arquivo (seção [9.2](#92-distribuindo-em-aula)).
- Os **Exercícios de autoavaliação** e o **Exercício de estimação** dão a todos o mesmo problema por tipo e número; os estudantes estudam com **Verificar** e **Mostrar os passos**.
- As **Tarefas de projeto** diferem pelo número em planta e especificações, então atribuir um número a cada estudante dá a cada um uma tarefa própria. O simulador a avalia, e os estudantes podem salvar o resultado como cenário para entregar.

### 12.3 Um plano de curso

A tabela [12.1](#tab-course-plan) sugere funções para cada semana de um curso de controle clássico.

| Semana | Tema | Funções |
|---|---|---|
| 1 | A ideia da realimentação | Diagrama de blocos, resposta temporal, comparação com a planta sozinha |
| 2 | Funções de transferência e diagramas de blocos | Inserção de funções de transferência, funções de transferência da malha, modelos físicos, exercícios sobre a função de transferência de um modelo físico e a redução de diagramas de blocos |
| 3 | Respostas de primeira e segunda ordem | Primeira e segunda ordem, aproximação de segunda ordem, modelos físicos, exercício de estimação (resposta ao degrau) |
| 4 | Polos e resposta | Mapa de polos e zeros, modos, arrastar polos, exercícios sobre polos e respostas ao degrau e sobre frações parciais |
| 5 | Critérios de estabilidade | Routh–Hurwitz, exercício da tabela de Routh, plantas instáveis (exercício 4; levitação magnética e pêndulo invertido, exercícios 7 e 8) |
| 6 | Erro em regime permanente | Painel de erro em regime permanente, tipos de referência, exercício de erro em regime permanente, uma planta do tipo 1 (motor de corrente contínua, exercício 6) |
| 7 | Resposta em frequência | Diagrama de Bode, entrada senoidal, assíntotas, exercícios sobre a resposta senoidal e as assíntotas, exercício de estimação (diagrama de Bode) |
| 8 | Critério de Nyquist | Diagrama de Nyquist, imagem do contorno, exercício de Nyquist |
| 9 | Margens de estabilidade | Margens de estabilidade, carta de Nichols, frequência e tempo, exercício de margens |
| 10 | Lugar das raízes | Lugar das raízes, regras de construção, lugar das raízes paramétrico, exercícios sobre as regras de construção e o ganho no lugar |
| 11 | Controle PID | PID, sintonia automática, varredura (exercícios 1 e 2), cancelamento polo-zero (tanques de água, exercício 9), tarefas de projeto “Rejeição de perturbações” e “Estabilização de uma planta instável” |
| 12 | Projeto de compensadores | Projeto de compensadores de avanço e de atraso (resposta em frequência e lugar das raízes), tarefa de projeto “Compensador de avanço e atraso” |
| 13 | Controle de dois graus de liberdade e alimentação direta | PID de dois graus de liberdade (exercício 3), alimentação direta e cascata, tarefa de projeto “Controle de dois graus de liberdade” |
| 14 | Limites do controle | Atraso de transporte, fase não mínima, ganho e fase (exercício 5), saturação e anti-windup, tarefa de projeto “Saturação e anti-windup” |
| 15 | Exercício final de projeto | Tarefas de projeto, especificações de projeto |

<a id="tab-course-plan"></a>**Tabela 12.1** Um plano de curso

## 13. Idioma, celulares, teclado e dados

- **Idioma**: escolha japonês, inglês, chinês, coreano, tailandês, francês, alemão, espanhol, português ou russo no canto superior direito; a escolha é lembrada.
- **Telas estreitas**: os painéis ficam em uma coluna e os menus perdem seus ícones. Em celulares, a barra inferior alterna entre **Configurações** e **Gráficos**.
- **Teclado**: todos os menus, alças e botões funcionam pelo teclado. Num menu, <span class="kbd">↑</span> <span class="kbd">↓</span> movem e <span class="kbd">Enter</span> escolhe; <span class="kbd">Esc</span> fecha um menu ou o manual.
- **Dados**: o cálculo roda no navegador, e o simulador não envia configurações nem resultados a lugar nenhum. Cenários salvos, layout e idioma ficam guardados só neste navegador. Ao abrir a página, o navegador carrega fontes do Google Fonts e o MathJax (para as fórmulas) do jsDelivr; como em qualquer página web, esses serviços e o servidor da página veem o endereço IP e o tipo de navegador, mas não as configurações. Um link feito com **Copiar link** coloca as configurações depois de `#` no endereço, uma parte que o navegador não envia ao servidor.

## 14. Precisão numérica

Os resultados vêm de cálculo numérico e trazem pequenos erros. Comparados com soluções exatas ou com valores calculados com muito mais precisão por outros meios, os erros ficam dentro destes limites.

- **Resposta temporal** (espaço de estados, discretizado exatamente com a exponencial de matriz [15]): uma malha linear (sem atraso, saturação nem ruído; referência degrau, rampa, parábola ou senoidal) é resolvida exatamente, apenas com erros de arredondamento, e seu sobressinal, tempo de subida e tempo de acomodação são encontrados exatamente entre os pontos registrados. Outras malhas: cerca de 0.3 % do tamanho da resposta (sobressinal dentro de 0.1 ponto percentual, tempos de subida e de acomodação dentro de 0.5 %), com um passo de tempo menor em proporção a ζ para malhas pouco amortecidas.
- **Diagramas de Bode e de Nyquist**: calculados diretamente a partir da função de transferência (atraso exato). As margens de fase e de ganho e a largura de banda são encontradas exatamente entre os pontos de frequência (apenas erros de arredondamento), Ms com erro relativo menor que 10<sup>−6</sup>. Os resultados concordam com o python-control.
- **Polos e zeros** (o método de Durand–Kerner [16]): dentro de 10<sup>−9</sup> quando distintos. Um polo de multiplicidade *k* só pode ser encontrado com algumas vezes 10<sup>−16/*k*</sup> (2×10<sup>−5</sup> para um polo triplo), um limite do próprio problema, não do método.
- **Atraso de transporte**: as respostas temporal e em frequência usam o atraso exato. Os polos e o lugar das raízes usam a aproximação de Padé de terceira ordem [34]; para *L*/*T* ≤ 3 os polos principais ficam dentro de cerca de 10<sup>−3</sup>.
- **Análises da malha**: a faixa estável de *k* (Routh–Hurwitz e lugar das raízes), os erros em regime permanente, as voltas de Nyquist, as assíntotas e as regras de construção do lugar das raízes coincidem com os valores exatos dentro de 10<sup>−9</sup> (com atraso de transporte a faixa estável de *k* usa a aproximação de Padé). Os picos de Mt e de \|*G*<sub>yd</sub>\| ficam dentro de 10<sup>−5</sup> e a largura de banda dentro de 2×10<sup>−4</sup> (relativo).

Nota: a resposta é registrada em 4000 pontos ao longo do tempo de simulação, então mudanças muito mais rápidas que (tempo de simulação)/4000 se perdem; encurte então o tempo de simulação. O *u* traçado também é tomado nesses pontos, então um pico muito curto (como o tranco derivativo, que some em cerca de 1/*N*) pode parecer mais baixo do que é.

O método e todos os resultados estão em [ACCURACY.md](https://github.com/m-koga/sigmaomega/blob/main/ACCURACY.md) no GitHub.

## 15. Velocidade

Todo o cálculo roda no navegador a cada mudança. Medido no Chrome num computador comum, e com o processador desacelerado 4 vezes (mais ou menos um smartphone):

- **Abrir a página**: após o download (cerca de 1.4 MB, mais 0.7 MB para as fórmulas na primeira vez), os gráficos aparecem em cerca de 0.33 s (1.3 s desacelerado), e as fórmulas um pouco depois.
- **Mudar um valor**: refazer todo o cálculo e desenho leva 4–23 ms com os gráficos mostrados de início, 31–60 ms com todos os gráficos (0.16–0.28 s desacelerado): parece imediato.
- **Arrastar um controle deslizante**: os gráficos acompanham cerca de 20–30 vezes por segundo (5–7 desacelerado), cada vez com resultados completos.
- **Varredura de parâmetro**: uma mudança calcula os 8 valores, em 0.06–0.22 s (até cerca de 1 s desacelerado).
- **Mudar o idioma**: reescreve todos os textos da página, em cerca de 0.15 s (0.7 s desacelerado).

O trabalho de uma mudança tem limites superiores (no máximo 400 000 passos de tempo, 2400 frequências e 8 valores de varredura), então a página nunca para por muito tempo. Num dispositivo lento, oculte os gráficos que não usa (o mapa de polos e zeros com o lugar das raízes é o mais pesado) e desligue a varredura enquanto move controles deslizantes.

O método e todos os resultados estão em [PERFORMANCE.md](https://github.com/m-koga/sigmaomega/blob/main/PERFORMANCE.md) no GitHub.

## 16. Solução de problemas

**Sem métricas, e as linhas saem do gráfico**  
A malha fechada é instável e a resposta diverge. Baixe o ganho, ou confira o mapa de polos e zeros e a faixa estável de *k*.

**Só parte de uma linha aparece**  
O gráfico pode estar ampliado: pressione **Ajustar** ou dê um duplo clique nele. No diagrama de Bode, veja também se a faixa de frequências foi definida à mão (**auto** a restaura).

**Uma função de transferência não é aceita**  
Leia a mensagem abaixo da caixa. Uma planta deve ser estritamente própria e um controlador próprio. Escreva uma derivada ideal *K*<sub>D</sub>*s* com filtro, como *K*<sub>D</sub>*s*/(τ*s*+1).

**Nenhum tempo de acomodação aparece**  
A resposta não entrou na faixa de ±2 % dentro do tempo de simulação. Aumente-o na aba **Tempo de simulação** abaixo da resposta temporal.

**O painel de erro em regime permanente e a simulação não concordam**  
A simulação pode ser curta demais para atingir o regime permanente. O painel também não considera a perturbação, o ruído nem a saturação.

**Com atraso de transporte, os polos e o lugar das raízes diferem um pouco**  
Eles usam a aproximação de Padé de terceira ordem do atraso; as respostas temporal e em frequência são exatas (capítulo [14](#14-precisão-numérica)).

**As fórmulas não aparecem**  
O MathJax, que mostra as fórmulas, não pôde ser carregado da internet. Verifique a conexão e abra a página de novo; o cálculo e os gráficos funcionam sem ele.

**Arquivos ou imagens não são salvos**  
Alguns ambientes não conseguem baixar. O simulador então copia para a área de transferência (ou, se não der, mostra o texto selecionado para copiar à mão).

**O layout está quebrado**  
Use **Exibição › Redefinir o layout**; as configurações permanecem.

**Voltar às configurações iniciais**  
Use **Arquivo › Comparar e redefinir › Restaurar padrões**; os cenários salvos são mantidos.

## 17. Referência de funções

Este capítulo descreve todas as funções do simulador, por menu e lugar da tela, em tabelas da mesma forma. As colunas são:

- **Função**: o nome na tela (em negrito) e onde fica; ①②… são os números da figura no início de cada seção.
- **O que faz**: para que serve a função.
- **Como usar**: os passos.
- **O que observar**: o que conferir ao usá-la, e o ponto de aprendizado, com a seção que o explica em detalhe.

Para achar uma função pelo que você quer fazer, use a tabela da seção [17.9](#179-achar-uma-função-pelo-que-se-quer-fazer).

### 17.1 A tela e o cabeçalho

![A tela e o cabeçalho](img/ref-header.pt.webp)

<a id="fig-ref-header"></a>**Figura 17.1** A tela com o cenário “Exercício: controle PID de uma planta de terceira ordem” carregado. Números: ① Idioma, ② Versão, ③ Ajuda, ④ painel de configurações, ⑤ faixa da tarefa.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Idioma** (canto superior direito) | Escolhe o idioma da tela entre 10 | Escolha no menu do canto superior direito; a escolha é lembrada | Útil também para conferir um termo em japonês (apêndice [D](#apêndice-d-glossário)) |
| ② **Versão** (canto superior direito) | Abre o histórico de mudanças | Pressione o número da versão | Novas funções e correções |
| ③ **Ajuda** (extremo direito da barra de menus) | Abre o manual do usuário no aplicativo | Pressione: abre um diálogo com sumário; <span class="kbd">Esc</span> o fecha | Uma forma curta deste manual, com os passos dos quatro exercícios |
| ④ Painel de **Configurações** (à esquerda) | Mostra o cartão escolhido | **≪** o recolhe, **≫** o abre, **⇔** o alarga até meia janela; arraste a borda direita para redimensionar | O menu do cartão fica sublinhado em vermelho |
| ⑤ **Faixa da tarefa** (acima dos gráficos) | Mostra o nome e a tarefa ou nota de um cenário carregado | Aparece ao carregar um cenário; **×** a fecha | As condições de uma tarefa dada em aula |
| **Telas estreitas** (celulares) | Coloca os painéis em uma coluna | Alterne com **Configuração** e **Gráficos** na barra inferior | Configurações e gráficos alternadamente numa tela alta |
| **Instalar como aplicativo** | Abre o simulador pela tela inicial ou pela área de trabalho | No site do GitHub Pages, “Adicionar à tela inicial” ou “Instalar” do navegador | Mesmo instalada, a página é aberta pela internet; offline, abra um `index.html` baixado (seção [1.3](#13-requisitos-e-como-abrir-o-simulador)) |
| **Teclado** | Funciona sem mouse | Menus com <span class="kbd">↑</span> <span class="kbd">↓</span> e <span class="kbd">Enter</span>, alças com as setas, <span class="kbd">Esc</span> fecha | Todos os menus, alças e botões |

<a id="tab-features-screen-header"></a>**Tabela 17.1** Funções da tela e do cabeçalho

### 17.2 Menu “Arquivo”

![Menu “Arquivo”](img/ref-file.pt.webp)

<a id="fig-ref-file"></a>**Figura 17.2** O cartão “Salvar e carregar” (menu **Arquivo**). Números: ① nome e tarefa ou nota, ② Salvar neste navegador, ③ Copiar como texto, ④ Copiar link, ⑤ Salvar em arquivo, ⑥ Salvar também o layout, ⑦ listas de cenários salvos e de exemplos.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Salvar e carregar › Nome, Tarefa ou nota** | Dá a um cenário um nome e um texto mostrado ao carregá-lo | Digite-os e pressione um botão de salvar | A tarefa ou nota aparece acima dos gráficos (17.1) |
| ② **Salvar neste navegador** | Salva as configurações atuais neste navegador como cenário | Pressione: o cenário entra na lista abaixo; **Carregar** ou apague-o ali | Não passa para outro navegador ou dispositivo |
| ③ **Copiar como texto** / **Carregar de texto** | Passa as configurações como texto | Cole o texto copiado numa mensagem; quem recebe cola na caixa e pressiona **Carregar de texto** | Útil para configurações curtas (seção [9.2](#92-distribuindo-em-aula)) |
| ④ **Copiar link** | Cria um link que abre a página com as configurações | Pressione e compartilhe o link | As configurações ficam depois de `#` no endereço e não são enviadas ao servidor |
| ⑤ **Salvar em arquivo** / **Carregar de arquivo** | Guarda ou distribui cenários como arquivo .json | Distribua o arquivo salvo; carregue-o com **Carregar de arquivo** | Vários cenários cabem num arquivo |
| ⑥ **Salvar também o layout** / **Aplicar o layout salvo em um cenário** | Põe no cenário os gráficos mostrados e sua disposição | Marque antes de salvar; ao carregar, escolha se aplica | Para distribuir a mesma tela em aula |
| ⑦ Lista **Exemplos** | Carrega os quatro cenários de prática | Pressione **Carregar** | Usados nos passos do capítulo [10](#10-experimentar-os-exercícios) |
| **Comparar e redefinir › Manter a resposta atual** | Mantém a resposta atual como linha cinza (até 4) | Pressione e mude uma configuração | Antes e depois no mesmo gráfico (seção [7.6](#76-comparando-respostas)) |
| **Apagar as mantidas** | Remove as linhas mantidas | Pressione | |
| **Restaurar padrões** | Volta todas as configurações às iniciais | Pressione | Os cenários salvos são mantidos |

<a id="tab-features-menu-file"></a>**Tabela 17.2** Funções do menu “Arquivo”

### 17.3 Menu “Gráficos”

![Menu “Gráficos”](img/ref-panels.pt.webp)

<a id="fig-ref-panels"></a>**Figura 17.3** O menu **Gráficos** aberto; ✓ marca os painéis mostrados. Números: ① Diagrama de blocos, ② Resposta temporal, ③ Funções de transferência, ④ Funções de transferência da malha, ⑤ Polos e zeros, ⑥ Diagrama de Bode, ⑦ Diagrama de Nyquist, ⑧ Diagrama de Nichols, ⑨ Mapa de polos e zeros, ⑩ Todos.

Mostra ou oculta os painéis; vários podem ser escolhidos em sequência, e ⑩ **Todos** mostra todos os painéis da lista.

| Painel | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Diagrama de blocos** | Mostra a estrutura da malha atual | Alterne entre **Sistema realimentado** e **Planta isolada** no canto superior direito | Saturação, perturbação e ruído só são desenhados quando usados (seção [5.1](#51-diagrama-de-blocos)) |
| ② **Resposta temporal** (saída e referência, sinal de controle) | Mostra *y*, *r*, *u* no tempo com as métricas da resposta | As abas abaixo alternam entre métricas, aproximação de segunda ordem, modos, tempo de simulação e exibição | Sobressinal e tempo de acomodação (seção [5.2](#52-resposta-temporal)) |
| ③ **Funções de transferência P(s), C(s)** | Mostra as fórmulas da planta e do controlador | **MATLAB** e **Python** as copiam como código | Em parâmetros e com seus valores |
| ④ **Funções de transferência da malha** | Mostra as fórmulas de *L*, *S*, *T*, *G*<sub>yr</sub>, *G*<sub>yd</sub> | Escolha com os botões do painel | O denominador é o polinômio característico (seção [5.3](#53-funções-de-transferência-e-funções-de-transferência-da-malha)) |
| ⑤ **Polos e zeros** | Mostra uma tabela dos polos e zeros da função de transferência escolhida | Escolha com os botões do painel | Polos no semiplano direito em vermelho |
| **Critério de Routh–Hurwitz** | Mostra a tabela de Routh e a faixa estável de *k* | Exibido a partir do fim do menu **Análise e projeto** | As trocas de sinal da primeira coluna (seção [5.5](#55-critério-de-routhhurwitz)) |
| **Erro em regime permanente** | Mostra o tipo do sistema, as constantes de erro e os erros em regime permanente | Exibido a partir do fim do menu **Análise e projeto** | Válido só com malha fechada estável (seção [5.6](#56-erro-em-regime-permanente)) |
| ⑥ **Diagrama de Bode** | Mostra o ganho, a fase e as margens de estabilidade | As abas abaixo alternam entre curvas, margens, entrada senoidal e mais | Margens de fase e de ganho (seção [5.7](#57-diagrama-de-bode)) |
| ⑦ **Diagrama de Nyquist** | Mostra *L*(*j*ω) em relação a −1 | As abas abaixo alternam entre o critério e a imagem do contorno | *Z* = *N* + *P* (seção [5.8](#58-diagrama-de-nyquist)) |
| ⑧ **Diagrama de Nichols** | Mostra o ganho contra a fase com os contornos M | Amplie perto de −180° e 0 dB | O pico de ressonância *M*<sub>t</sub> (seção [5.9](#59-diagrama-de-nichols)) |
| ⑨ **Mapa de polos e zeros** | Mostra os polos de malha fechada e o lugar das raízes | As abas abaixo alternam entre itens exibidos, estabilidade, regras do lugar e mais | Se os polos estão no semiplano esquerdo (seção [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes)) |

<a id="tab-panels"></a>**Tabela 17.3** Os painéis

### 17.4 Menu “Sistema”

![Menu “Sistema”](img/ref-system.pt.webp)

<a id="fig-ref-system"></a>**Figura 17.4** O menu **Sistema** aberto; escolher um item mostra seu cartão no painel de configurações. Números: ① planta, ② controlador, ③ referência, ④ perturbação, ⑤ ruído de medição, ⑥ saturação do atuador.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Planta P(s)** › sistemas básicos | Escolhe primeira ordem, segunda ordem, terceira ordem, primeira ordem + atraso, integrador + primeira ordem ou primeira ordem instável | Escolha no menu; mude os parâmetros com os controles deslizantes | Fórmulas e faixas no apêndice [A](#apêndice-a-plantas) |
| ① **Planta P(s)** › **Modelos físicos** | Escolhe massa–mola–amortecedor, circuito RLC, motores de corrente contínua, tanques de água, pêndulo invertido, levitação magnética ou fase não mínima | Escolha no grupo no fim do menu; mude as grandezas físicas | A figura, as equações e a função de transferência no cartão (figura [4.2](#fig-plant-card)) |
| ① **Inserir função de transferência** | Insere qualquer numerador e denominador | Escreva como `(s+1)^2` ou `[1 3 2]`; pode-se acrescentar um atraso | Polos, zeros e estabilidade aparecem enquanto você digita (seção [4.2](#42-escrevendo-uma-função-de-transferência)) |
| ② **Controlador C(s)** › P, PI, PD, PID | Escolhe um controlador tipo PID e seus ganhos | Controles deslizantes ou caixas (<span class="kbd">Enter</span> aceita também valores fora da faixa) | A derivada tem um coeficiente de filtro *N* (tabela [4.2](#tab-transfer-functions-controllers)) |
| ② **Controlador C(s)** › compensadores de avanço, atraso e avanço-atraso | Escolhe um compensador e seus *K*<sub>c</sub>, *T*, α, β | O cartão da seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso) também pode defini-los com **Aplicar ao controlador** | Como um compensador acrescenta fase (seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso)) |
| ② **Controlador C(s)** › Inserir função de transferência | Faz do controlador qualquer função de transferência | Insira numerador e denominador; pode ser convertida das configurações PID atuais | Só precisa ser própria |
| ② **PI-D** | Faz o termo D agir só na saída *y* | Marque (para controladores tipo PID) | Um degrau da referência não dá mais tranco no sinal de controle |
| ② **PID de dois graus de liberdade** | Muda só a resposta à referência com os pesos *b*, *c* | Marque e mude *b*, *c* | Margens de estabilidade e resposta a perturbações não mudam (seção [10.3](#103-exercício-3-ponderação-da-referência-pid-de-2-graus-de-liberdade)) |
| ③ **Referência r(t)** | Escolhe degrau, rampa, parábola, trapézio, pulso, onda quadrada, senoide ou impulso | Escolha o tipo e defina amplitude, instante de início, período etc. | Fórmulas no apêndice [B](#apêndice-b-sinais-de-referência) |
| ④ **Perturbação d** › **Adicionar perturbação em degrau (na entrada da planta)** | Acrescenta uma perturbação em degrau *d* na entrada da planta a partir de um instante dado | Marque e defina amplitude e instante | Maior desvio e tempo de recuperação (tabela [5.1](#tab-response-metrics)) |
| ⑤ **Ruído de medição n** | Acrescenta ruído branco de desvio padrão σ<sub>n</sub> à saída medida | Marque **Adicionar ruído de medição (na saída medida)** e defina σ<sub>n</sub> | As mesmas configurações dão o mesmo ruído toda vez |
| ⑥ **Saturação do atuador** | Limita o sinal de controle a \|*u*\| ≤ *u*<sub>max</sub> | Marque **Ativar saturação** e mude *u*<sub>max</sub> | *u* se estabiliza no limite mesmo com ganho grande |
| ⑥ **Anti-windup** | Para o integrador durante a saturação | Compare a resposta com e sem ele | Com saturação, um integrador que acumula ultrapassa muito |

<a id="tab-features-menu-system-setup"></a>**Tabela 17.4** Funções do menu “Sistema”

### 17.5 Menu “Análise e projeto”

![Menu “Análise e projeto”](img/ref-ana.pt.webp)

<a id="fig-ref-ana"></a>**Figura 17.5** O menu **Análise e projeto** aberto; os cinco primeiros itens são cartões, os dois últimos mostram ou ocultam painéis. Números: ① Especificações de projeto, ② Sintonia automática, ③ Projeto de compensadores de avanço e atraso, ④ Pré-alimentação e controle em cascata, ⑤ Varredura de parâmetro, ⑥ Critério de Routh–Hurwitz, ⑦ Erro em regime permanente.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Especificações de projeto** | Verifica especificações de sobressinal, tempo de acomodação, tempo de subida, erro em regime permanente, margem de fase, margem de ganho, pico de sensibilidade e coeficiente de amortecimento | Marque as que usar e insira seus valores; **Mostrar as especificações nos gráficos** desenha suas linhas e regiões | As especificações temporais só são verificadas para referências em degrau e trapézio; a região no mapa de polos e zeros usa aproximações de segunda ordem (apêndice [C](#apêndice-c-especificações-de-projeto)) |
| ② **Sintonia automática (regras de sintonia)** | Encontra ganhos PID com uma regra de sintonia | Escolha a regra e o tipo de controlador e depois **Aplicar ao controlador** | Regras diferentes dão respostas muito diferentes (tabela [7.1](#tab-tuning-rules), seção [10.1](#101-exercício-1-controle-pid-de-uma-planta-de-terceira-ordem)) |
| ③ **Projeto de compensadores de avanço e atraso** | Projeta um compensador pela resposta em frequência ou pelo lugar das raízes | Insira a margem de fase alvo, o ganho e a folga (ou ζ e ω<sub>n</sub>), leia os passos e depois **Aplicar ao controlador** | Se a margem de fase final atinge o alvo (seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso)) |
| ④ **Pré-alimentação e controle em cascata** | Compara uma estrutura alterada com a realimentação sozinha | Escolha a **Estrutura** e mude seus parâmetros | Maior desvio, tempo de recuperação e IAE na tabela (seção [7.4](#74-pré-alimentação-e-controle-em-cascata)) |
| ⑤ **Varredura de parâmetro** | Sobrepõe os resultados de até 8 valores de um parâmetro | Marque e escolha o parâmetro e os valores; **Valores em torno da configuração atual** os preenche; pressione uma linha da tabela para usar esse valor | Sobreposto na resposta temporal, nos diagramas de Bode e Nyquist de *L* e nos polos de malha fechada (seção [7.5](#75-varredura-de-parâmetro)) |
| ⑥ **Critério de Routh–Hurwitz** (painel) | Encontra a estabilidade e a faixa estável de *k* com a tabela de Routh | Exibido com o item no fim do menu | Exemplo 1 da seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) |
| ⑦ **Erro em regime permanente** (painel) | Encontra o tipo do sistema e os erros em regime permanente | Exibido com o item no fim do menu | Exemplo 2 da seção [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) |

<a id="tab-features-menu-analysis-design"></a>**Tabela 17.5** Funções do menu “Análise e projeto”

### 17.6 Menu “Exercícios”

![Menu “Exercícios”](img/ref-exer.pt.webp)

<a id="fig-ref-exer"></a>**Figura 17.6** O menu **Exercícios** aberto: os tipos de exercício agrupados por tema na ordem de aprendizado, os temas em colunas lado a lado (uma coluna no celular, onde a lista rola). Números: ① um tema, numerado na ordem de aprendizado, ② um tipo do exercício de estimação, ③ um tipo dos exercícios de autoavaliação, ④ um tipo das tarefas de projeto.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① Temas (de 1. Funções de transferência e diagramas de blocos a 6. Projeto de controladores) | Ordena os exercícios na ordem em que são aprendidos | Avance a partir do primeiro tema | O plano de curso da tabela [12.1](#tab-course-plan) |
| ② **Exercício de estimação** (estimar a planta pela resposta ao degrau ou pelo diagrama de Bode) | Estima os parâmetros de uma planta oculta lidos num gráfico | Escolha o **Número do exercício**, insira as estimativas e pressione **Verificar** | ✓ dentro de 10 %; como estimar na seção [8.1](#81-exercício-de-estimação) |
| ③ **Exercícios de autoavaliação** (13 tipos) | Problemas sobre modelos físicos, diagramas de blocos, sistemas de segunda ordem, polos e respostas, frações parciais, tabelas de Routh, erros em regime permanente, entradas senoidais, assíntotas de Bode, Nyquist, margens, lugares das raízes e o ganho no lugar | Escolha o tipo e o número, insira as respostas e pressione **Verificar** | **Mostrar os passos** dá a solução passo a passo (tabela [8.2](#tab-kinds-self-check-exercise)) |
| ④ **Tarefas de projeto** (7 tipos) | Projetar um controlador para a planta e as especificações de um número | **Preparar a tarefa** → ajustar o controlador → **Avaliar** | **Mostrar um projeto de exemplo** dá um projeto de referência (seção [8.3](#83-tarefas-de-projeto)) |
| **Número do exercício**, **Novo exercício** | Fixa o problema por um número | Insira um número, ou sorteie um com **Novo exercício** | O mesmo número dá a todos o mesmo problema |
| **Usar esta planta** | Torna o sistema do exercício a planta do simulador | Pressione após verificar | A resposta pode ser conferida nos outros gráficos |

<a id="tab-features-menu-exercises"></a>**Tabela 17.6** Funções do menu “Exercícios”

### 17.7 Menu “Exibição”

![Menu “Exibição”](img/ref-view.pt.webp)

<a id="fig-ref-view"></a>**Figura 17.7** O menu **Exibição** aberto; ✓ marca a escolha atual. Números: ① uma coluna (duas colunas e uma linha igualmente), ② Livre, ③ Linhas, ④ Indicadores, ⑤ Redefinir o layout.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① **Disposição** › uma coluna, duas colunas, uma linha | O diagrama de blocos no alto em toda a largura, os outros painéis abaixo | Basta escolher | Uma coluna ou uma linha se lê bem no projetor |
| ② **Disposição** › **Livre (arrastar ⠿)** | Organiza os painéis livremente em até 4 colunas | Arraste o **⠿** de um painel ou seu título | Ponha lado a lado os gráficos a comparar |
| ③ **Disposição** › **Linhas (arrastar ⠿)** | De 1 a 3 painéis lado a lado em cada linha | Arraste **⠿** para outra linha | Os painéis de uma linha têm a mesma altura |
| ④ **Indicadores** › **Cartões**, **Tabela** | Mostra as métricas da resposta como cartões ou tabela | Basta escolher | Uma tabela serve para ver muitas métricas de relance |
| ⑤ **Redefinir o layout** | Volta a disposição e os tamanhos dos gráficos aos iniciais | Pressione | As configurações permanecem |

<a id="tab-features-menu-view-settings"></a>**Tabela 17.7** Funções do menu “Exibição”

### 17.8 Trabalhar nos painéis de gráficos

![Trabalhar nos painéis de gráficos](img/ref-plot.pt.webp)

<a id="fig-ref-plot"></a>**Figura 17.8** O painel do mapa de polos e zeros, com o ponteiro sobre o gráfico. Números: ① botões de zoom, Ajustar e PNG, ② Salvar dados (CSV), ③ ⠿ (move o painel), ④ abas abaixo, ⑤ itens exibidos da aba “Exibição”.

As operações comuns a todos os gráficos, e os itens exibidos e abas de cada painel.

| Função | O que faz | Como usar | O que observar |
|---|---|---|---|
| ① Ampliar e mover | Olha de perto parte de um gráfico | Roda (<span class="kbd">Shift</span>: só horizontal, <span class="kbd">Alt</span>: só vertical), arraste para mover, duplo clique para **Ajustar** | Os botões **＋**, **−**, **Ajustar** e **PNG** aparecem ao passar o ponteiro |
| Ler valores | Lê o valor de uma curva | Passe o ponteiro sobre a curva | Usado para ler gráficos nos exercícios |
| ② **Salvar dados (CSV)**, **PNG** | Salva dados e imagens | Pressione os botões no título do painel | Copiado para a área de transferência onde não se podem salvar arquivos |
| **MATLAB**, **Python** | Copia as funções de transferência como código | Pressione os botões dos painéis de funções de transferência | Para relatórios e outras ferramentas (seção [6.3](#63-salvando-dados-e-imagens)) |
| ③ **⠿**, **×**, borda inferior | Move, oculta ou redimensiona um painel | Arrastar, **×**, arrastar a borda inferior (duplo clique: altura original) | O último painel não pode ser ocultado |
| Aba **Exibição** da resposta temporal | Sobrepõe a resposta da planta sozinha a *r*(*t*) | Marque | O efeito da realimentação (frente à malha aberta) |
| Abas **Aproximação de segunda ordem**, **Modos** | Desenha a resposta aproximada ou o termo de cada polo | Marque a caixa da aba | Figuras [5.3](#fig-time-so2) e [5.4](#fig-time-modes) |
| Aba **Curvas** do diagrama de Bode | Desenha *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub>, *G*<sub>yr</sub>; sobrepõe **Assíntotas de L** e **Fatores das assíntotas** | Escolha com os botões e caixas | Figura [5.8](#fig-bode-asym) |
| **Faixa de frequências** do diagrama de Bode | Define à mão a faixa do eixo de frequências | Insira os valores; **auto** restaura | As margens sempre usam a faixa automática |
| Aba **Opções** do diagrama de Nyquist | Desenha o círculo 1/Ms e os cruzamentos do eixo real à esquerda de −1 | Marque-os | Os ▲ e ▼ dos cruzamentos somam *N* |
| ⑤ Aba **Exibição** do mapa de polos e zeros | Escolhe polos e zeros da planta e do controlador, polos de malha fechada, lugar das raízes, regras de construção, grade de ζ e ω<sub>n</sub>; **Parâmetro** escolhe o parâmetro do lugar | Caixas e menu | Figuras [5.15](#fig-pz-rules) e [5.16](#fig-pz-param) |
| ④ Abas do mapa de polos e zeros (Estabilidade, Faixas de ganho, Regras do lugar, Lista de polos, Nota, Como usar) | Mostra a estabilidade, a faixa estável de *k*, os valores das regras e a lista de polos | Escolha a aba | Clicar no lugar das raízes aplica esse *k* ao controlador |
| Arrastar polos e zeros | Move os polos e zeros da planta | Arraste × ou ○ no mapa de polos e zeros | Como a posição de um polo muda a resposta (seção [4.6](#46-arrastando-polos-e-zeros)) |

<a id="tab-working-plot-panels"></a>**Tabela 17.8** Trabalhar nos painéis de gráficos

### 17.9 Achar uma função pelo que se quer fazer

| Você quer | Use | Veja |
|---|---|---|
| Ver como a resposta muda com um ganho | Mova seu controle deslizante; para comparar vários valores de uma vez, **Varredura de parâmetro** | Capítulo [2](#2-início-rápido), seção [7.5](#75-varredura-de-parâmetro) |
| Comparar antes e depois de uma mudança | **Manter a resposta atual** | Seção [7.6](#76-comparando-respostas) |
| Saber se a malha fechada é estável | **Mapa de polos e zeros**, **Critério de Routh–Hurwitz**, **Diagrama de Nyquist** | Seções [5.5](#55-critério-de-routhhurwitz), [5.8](#58-diagrama-de-nyquist), [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes) |
| Saber até onde o ganho pode ir | Aba **Faixas de ganho** do mapa de polos e zeros, a faixa de *k* da tabela de Routh | Seções [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes), [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) |
| Verificar as especificações | **Especificações de projeto** e **Mostrar as especificações nos gráficos** | Seção [7.1](#71-especificações-de-projeto) |
| Escolher ganhos PID | Um ponto de partida com a **Sintonia automática (regras de sintonia)**, depois ajuste fino com a **varredura** | Seções [7.2](#72-regras-de-sintonia-automática), [10.1](#101-exercício-1-controle-pid-de-uma-planta-de-terceira-ordem) |
| Atingir uma margem de fase alvo | **Projeto de compensadores de avanço e atraso** | Seção [7.3](#73-projeto-de-compensadores-de-avanço-e-atraso) |
| Conferir um diagrama de Bode traçado à mão | **Assíntotas de L**, **Fatores das assíntotas**, aba **Frequências de canto** | Seções [5.7](#57-diagrama-de-bode), [11.9](#119-exemplos-resolvidos-à-mão-e-verificados-no-simulador) |
| Conferir um lugar das raízes traçado à mão | **Regras de construção do lugar das raízes** e a aba **Regras do lugar** | Seções [5.10](#510-mapa-de-polos-e-zeros-e-lugar-das-raízes), [11.7](#117-o-lugar-das-raízes) |
| Pegar o jeito da resposta em frequência | Aba **Entrada senoidal** do diagrama de Bode | Seção [5.7](#57-diagrama-de-bode) |
| Relacionar a margem de fase ao sobressinal | Aba **Frequência e tempo** | Seção [5.7](#57-diagrama-de-bode), tabela [11.2](#tab-damping-ratio-second-order) |
| Ver o efeito de uma perturbação | **Adicionar perturbação em degrau (na entrada da planta)**, *G*<sub>yd</sub>, **Pré-alimentação e controle em cascata** | Seções [4.4](#44-referência-perturbação-e-ruído), [7.4](#74-pré-alimentação-e-controle-em-cascata) |
| Reduzir só o sobressinal à referência | Pesos *b*, *c* do **PID de dois graus de liberdade** | Seção [10.3](#103-exercício-3-ponderação-da-referência-pid-de-2-graus-de-liberdade) |
| Trabalhar com uma planta instável | **Primeira ordem instável**, **pêndulo invertido**, **levitação magnética** | Seções [10.4](#104-exercício-4-estabilizar-uma-planta-instável), [10.7](#107-exercício-7-estabilizar-uma-levitação-magnética), [10.8](#108-exercício-8-estabilizar-um-pêndulo-invertido) |
| Experimentar controle num modelo físico | **Modelos físicos** (motor de corrente contínua, levitação magnética, pêndulo invertido, tanques de água) | Seções [4.1](#41-planta-ps), [10.6](#106-exercício-6-controle-de-ângulo-de-um-motor-de-corrente-contínua) a [10.9](#109-exercício-9-controle-de-nível-de-dois-tanques-de-água) |
| Entender por que uma malha não pode ficar mais rápida | **Fase não mínima (resposta inversa)**, aba **Ganho e fase** | Seções [10.5](#105-exercício-5-uma-planta-de-fase-não-mínima-e-o-limite-de-rapidez), [11.8](#118-sistemas-de-fase-mínima-e-a-relação-ganho-fase-de-bode) |
| Conferir o que entendeu | **Exercícios de autoavaliação**, **Exercício de estimação** | Capítulo [8](#8-exercícios-e-tarefas-de-projeto) |
| Distribuir ou entregar configurações | **Copiar link**, **Salvar em arquivo** | Capítulo [9](#9-salvar-e-compartilhar) |
| Usar gráficos num relatório | **PNG**, **Salvar dados (CSV)**, **MATLAB**, **Python** | Seção [6.3](#63-salvando-dados-e-imagens) |

<a id="tab-finding-feature-from-what"></a>**Tabela 17.9** Achar uma função pelo que se quer fazer

## Apêndice A. Plantas

<!-- BEGIN:plants -->
| Nome | Função de transferência | Parâmetros (padrão, faixa do controle deslizante) |
|---|---|---|
| Primeira ordem | $P(s)=\dfrac{K}{Ts+1}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo $T$ [s]: 1 (0.1–10) |
| Segunda ordem | $P(s)=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$ | Ganho $K$: 1 (0.1–5)<br>Coeficiente de amortecimento $\zeta$: 0.3 (0–2)<br>Frequência natural $\omega_n$ [rad/s]: 1 (0.1–10) |
| Terceira ordem (constantes de tempo iguais) | $P(s)=\dfrac{K}{(Ts+1)^3}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo $T$ [s]: 1 (0.1–10) |
| Primeira ordem + tempo morto | $P(s)=\dfrac{K}{Ts+1}e^{-Ls}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo $T$ [s]: 1 (0.1–10)<br>Tempo morto $L$ [s]: 0.5 (0–5) |
| Integrador + primeira ordem | $P(s)=\dfrac{K}{s(Ts+1)}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo $T$ [s]: 1 (0.1–10) |
| Primeira ordem instável | $P(s)=\dfrac{K}{Ts-1}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo $T$ [s]: 1 (0.1–10) |
| Massa–mola–amortecedor (modelo físico) | $P(s)=\dfrac{1}{ms^2+cs+k}$ | Massa $m$ [kg]: 1 (0.1–10)<br>Coeficiente de amortecimento $c$ [N·s/m]: 1 (0–10)<br>Constante da mola $k$ [N/m]: 2 (0–20) |
| Circuito RLC (modelo físico) | $P(s)=\dfrac{1}{LCs^2+RCs+1}$ | Resistência $R$ [Ω]: 1 (0–10)<br>Indutância $L$ [H]: 0.5 (0.01–5)<br>Capacitância $C$ [F]: 0.5 (0.01–5) |
| Motor de corrente contínua (velocidade) (modelo físico) | $P(s)=\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}$ | Momento de inércia $J$ [kg·m²]: 0.1 (0.01–1)<br>Atrito viscoso $b$ [N·m·s/rad]: 0.05 (0–1)<br>Constante do motor $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Resistência de armadura $R_a$ [Ω]: 2 (0.1–10)<br>Indutância de armadura $L_a$ [H]: 0.1 (0.001–1) |
| Motor de corrente contínua (ângulo) (modelo físico) | $P(s)=\dfrac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}$ | Momento de inércia $J$ [kg·m²]: 0.1 (0.01–1)<br>Atrito viscoso $b$ [N·m·s/rad]: 0.05 (0–1)<br>Constante do motor $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Resistência de armadura $R_a$ [Ω]: 2 (0.1–10)<br>Indutância de armadura $L_a$ [H]: 0.1 (0.001–1) |
| Dois tanques de água em série (modelo físico) | $P(s)=\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}$ | Seção do tanque 1 $A_1$ [m²]: 1 (0.1–10)<br>Seção do tanque 2 $A_2$ [m²]: 2 (0.1–10)<br>Resistência de saída do tanque 1 $R_1$ [s/m²]: 1 (0.1–10)<br>Resistência de saída do tanque 2 $R_2$ [s/m²]: 1 (0.1–10) |
| Pêndulo invertido sobre carrinho (ângulo) (modelo físico) | $P(s)=\dfrac{1}{Mls^2-(M+m)g}$ | Massa do carrinho $M$ [kg]: 1 (0.1–5)<br>Massa do pêndulo $m$ [kg]: 0.1 (0–2)<br>Comprimento do pêndulo $l$ [m]: 0.5 (0.05–2) |
| Levitação magnética (altura da esfera) (modelo físico) | $P(s)=\dfrac{2g/i_0}{s^2-2g/y_0}$ | Folga no ponto de operação $y_0$ [m]: 0.02 (0.002–0.05)<br>Corrente no ponto de operação $i_0$ [A]: 1 (0.1–5) |
| Fase não mínima (resposta inversa) (modelo físico) | $P(s)=\dfrac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}$ | Ganho $K$: 1 (0.1–5)<br>Constante de tempo do zero no semiplano direito $\tau$ [s]: 1 (0–5)<br>Constante de tempo $T_1$ [s]: 2 (0.1–10)<br>Constante de tempo $T_2$ [s]: 0.5 (0.1–10) |
| Inserir função de transferência | numerador e denominador digitados (até grau 10, estritamente própria), com um atraso de transporte $L$ | Tempo morto $L$ [s]: 0.5 (0–5) |
<!-- END:plants -->

## Apêndice B. Sinais de referência

<!-- BEGIN:refs -->
| Nome | Sinal | Parâmetros (padrão, faixa do controle deslizante) |
|---|---|---|
| Degrau | $r(t)=r_0\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Rampa (velocidade constante) | $r(t)=v\,(t-t_0)\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Parábola (aceleração constante) | $r(t)=\tfrac{a}{2}(t-t_0)^2\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Trapézio (rampa, depois constante) | $r(t)=r_0\min\{(t-t_0)/T_w,\,1\}\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Pulso (único) | $r(t)=r_0\quad(t_0\le t<t_0+T_w)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Onda quadrada | $r(t)=\begin{cases}r_0&(0\le\tau<T_p/2)\\0&(T_p/2\le\tau<T_p)\end{cases},\ \tau=(t-t_0)\bmod T_p$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>Período $T_p$ [s]: 5 (0.2–50) |
| Impulso | $r(t)=A\,\delta(t-t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Onda senoidal | $r(t)=A\sin\dfrac{2\pi(t-t_0)}{T_p}\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>Período $T_p$ [s]: 5 (0.2–50) |
<!-- END:refs -->

## Apêndice C. Especificações de projeto

<!-- BEGIN:specs -->
| Especificação | Padrão | Ativa no início |
|---|---|---|
| Sobressinal máximo ≤ | 10 % | ✓ |
| Tempo de acomodação (±2 %) ≤ | 10 s | ✓ |
| Tempo de subida (10–90 %) ≤ | 2 s |  |
| Erro em regime permanente \|e\| ≤ | 0.01 |  |
| Margem de fase ≥ | 45 ° | ✓ |
| Margem de ganho ≥ | 6 dB | ✓ |
| Pico de sensibilidade Ms ≤ | 2 |  |
| Coeficiente de amortecimento ζ dos polos de malha fechada ≥ | 0.5 |  |
<!-- END:specs -->

## Apêndice D. Glossário

| Termo | Japonês | Significado |
|---|---|---|
| planta | 制御対象 | o sistema a controlar, *P*(*s*) |
| controlador | 制御器 | o elemento que calcula o sinal de controle, *C*(*s*) |
| referência | 目標値 | o sinal que a saída deve seguir, *r* |
| sinal de controle | 操作量 | a saída do controlador, *u* |
| perturbação | 外乱 | um sinal somado à entrada da planta, *d* |
| função de transferência de malha aberta (da malha) | 開ループ伝達関数（一巡伝達関数） | *L* = *CP* |
| função de sensibilidade | 感度関数 | *S* = 1/(1+*L*) |
| função de sensibilidade complementar | 相補感度関数 | *T* = *L*/(1+*L*) |
| polo de malha fechada | 閉ループ極 | uma raiz de 1 + *L*(*s*) = 0 |
| polos dominantes | 代表極 | os polos mais próximos do eixo imaginário, que dominam a resposta |
| coeficiente de amortecimento | 減衰係数 | ζ |
| frequência natural | 固有角周波数 | ω<sub>n</sub> |
| sobressinal | オーバーシュート（最大行き過ぎ量） | o maior excesso sobre o valor final |
| tempo de acomodação | 整定時間 | o tempo a partir do qual fica dentro de ±2 % do valor final |
| tempo de subida | 立ち上がり時間 | o tempo de 10 % a 90 % |
| erro em regime permanente | 定常偏差 | *r* − *y* depois de muito tempo |
| tipo do sistema | 系の型 | o número de polos de *L* na origem |
| margem de ganho | ゲイン余裕 | GM |
| margem de fase | 位相余裕 | PM |
| frequência de cruzamento de ganho | ゲイン交差周波数 | ω<sub>gc</sub>, onde \|*L*\| = 1 |
| frequência de cruzamento de fase | 位相交差周波数 | ω<sub>pc</sub>, onde ∠*L* = −180° |
| pico de sensibilidade | 最大感度 | *M*<sub>s</sub> = max \|*S*\| |
| largura de banda | 帯域幅 | ω<sub>BW</sub> |
| frequência de canto | 折れ点周波数 | onde muda a inclinação da assíntota |
| lugar das raízes | 根軌跡 | o caminho dos polos de malha fechada quando o ganho muda |
| sistema de fase mínima | 最小位相系 | um sistema sem zeros nem polos no semiplano direito e sem atraso de transporte |
| atraso de transporte | むだ時間 | a demora *L* antes de uma entrada aparecer na saída |
| aproximação de Padé | パデ近似 | uma aproximação racional de um atraso de transporte |
| anti-windup | アンチワインドアップ | parar o integrador durante a saturação |
| controle de dois graus de liberdade | 2自由度制御 | uma estrutura que ajusta separadamente a resposta à referência e a realimentação |

## Apêndice E. Comparação com outras ferramentas

Muitas outras ferramentas analisam e projetam sistemas de controle realimentado. SigmaOmega é um simulador dedicado ao aprendizado do controle clássico (sistemas de uma entrada e uma saída em tempo contínuo): roda no navegador sem instalação, e cada gráfico é redesenhado assim que um valor muda. A tabela [E.1](#tab-tools-similar-purpose-related) o compara com ferramentas de propósito semelhante e ferramentas relacionadas, e a tabela [E.2](#tab-main-points-compared) compara os pontos principais (segundo o que cada ferramenta publica, em dezembro de 2026; as ferramentas, artigos e páginas web são [17]–[33]).

| Ferramenta | Tipo | Como se usa | Custo e licença | Pontos fortes |
|---|---|---|---|---|
| **SigmaOmega** | simulador no navegador | os controles da página (fórmulas podem ser digitadas) | gratuito (Apache License 2.0) | aprender controle clássico: gráficos ligados, exercícios avaliados, 10 idiomas |
| **MATLAB** com Control System Toolbox [21] | ambiente numérico e sua toolbox de controle | comandos, scripts e aplicativos gráficos (Control System Designer, PID Tuner, …) | comercial (muitas vezes licença de campus; o MATLAB Online (basic), limitado, é gratuito por 20 horas por mês [22]) | o padrão em pesquisa e indústria: multivariável, espaço de estados, tempo discreto, controle robusto, Simulink |
| **GNU Octave** com o pacote control [24][25] | ambiente numérico com quase a sintaxe do MATLAB | comandos e scripts | gratuito (GPL) | substituto do MATLAB em cursos; funções baseadas no SLICOT [26] |
| **Python** com python-control [18][27] | biblioteca Python | scripts (cadernos Jupyter, …) | gratuito (BSD) | combinado com o resto do Python; sintonia no lugar das raízes com cliques no `sisotool` |
| **Julia** com ControlSystems.jl [19][28] | biblioteca Julia | scripts | gratuito (MIT) | cálculo rápido, combinado com otimização e diferenciação automática |
| **Scilab**/Xcos [29] | ambiente numérico e simulador de diagramas de blocos | scripts e diagramas de blocos | gratuito (GPL) | modelagem e simulação como diagramas de blocos |
| **Wolfram Language** (Mathematica) [30] | ambiente simbólico e numérico | cadernos | comercial (as demonstrações rodam no Wolfram Player gratuito) | cálculo simbólico, gráficos interativos com `Manipulate` (Wolfram Demonstrations [31]) |
| **Ferramentas didáticas interativas** (os módulos Sysquake [32] de Guzmán, Åström e outros, …) [17][20] | pequenos programas interativos, um por tema | controles na tela | executáveis gratuitos | um tema, como o controle PID, explorado a fundo movendo os gráficos |
| **Control Tutorials for MATLAB and Simulink** (CTMS) [33] | material de curso na web | lido ao lado do MATLAB, executando seu código | o material é gratuito (é preciso MATLAB para executá-lo) | análise e projeto com exemplos resolvidos (controle de cruzeiro, pêndulo invertido, …) |

<a id="tab-tools-similar-purpose-related"></a>**Tabela E.1** Ferramentas de propósito semelhante e ferramentas relacionadas

| Ponto | SigmaOmega | MATLAB, Octave, Python, Julia, Scilab | Ferramentas didáticas interativas |
|---|---|---|---|
| Para começar | abrir no navegador (também no celular) | instalação ou ambiente online; uma licença (MATLAB) | baixar um executável |
| Operação | controles deslizantes e caixas; todos os gráficos mudam juntos | escrever comandos para desenhar (interativo nos aplicativos) | controles deslizantes e arrastar nos gráficos |
| Sistemas | sistemas lineares de uma entrada e uma saída em tempo contínuo (atraso de transporte, saturação, perturbação, ruído) | também multivariável, espaço de estados, tempo discreto, não linear | um tema por ferramenta |
| Gráficos | resposta temporal, Bode, Nyquist, Nichols, mapa de polos e zeros com lugar das raízes, diagrama de blocos, todos ao mesmo tempo | uma função por gráfico; combinados pelo usuário | os gráficos de cada ferramenta |
| Apoio ao projeto | especificações verificadas, regras de sintonia, projeto de compensadores de avanço e atraso, varredura | muitos (sintonia por otimização, moldagem da malha, …) | depende do tema |
| Exercícios | exercícios de estimação, exercícios de autoavaliação e tarefas de projeto (22 tipos, o mesmo problema pelo número, os passos da solução) | é preciso outro sistema (MATLAB Grader [23], …) | — |
| Idiomas | 10 idiomas, incluindo japonês e inglês | principalmente inglês | principalmente inglês |
| Uso dos resultados | CSV e PNG, cópia como código MATLAB e Python (seção [6.3](#63-salvando-dados-e-imagens)), cenários e links para compartilhá-los (capítulo [9](#9-salvar-e-compartilhar)) | guardados como scripts, para repetir e ampliar | capturas de tela |

<a id="tab-main-points-compared"></a>**Tabela E.2** Comparação dos pontos principais

**Qual usar quando**

- **Ao aprender os conceitos**, uma ferramenta como o SigmaOmega, em que a mudança de um valor mostra na hora seu efeito nos gráficos, é a mais adequada; seus exercícios verificam a compreensão.
- **Para problemas maiores** (multivariável, projeto no espaço de estados, controladores em tempo discreto, identificação a partir de dados, geração de código), são necessárias ferramentas gerais como MATLAB ou Python. O SigmaOmega não faz isso.
- As duas se complementam: um sistema estudado no SigmaOmega vira código para colar com os botões **MATLAB** e **Python** (seção [6.3](#63-salvando-dados-e-imagens)). A tabela [E.3](#tab-features-sigmaomega-functions-matlab) relaciona as principais funções com as funções do MATLAB (Control System Toolbox [21]; Octave quase igual [25]) e do Python (python-control [27]).

| SigmaOmega | MATLAB | Python (python-control) |
|---|---|---|
| inserir uma função de transferência | `tf(num, den)` | `control.tf(num, den)` |
| fechar a malha | `feedback(C*P, 1)` | `control.feedback(C*P, 1)` |
| resposta temporal (degrau) | `step` | `control.step_response` |
| diagrama de Bode | `bode` | `control.bode_plot` |
| diagrama de Nyquist | `nyquist` | `control.nyquist_plot` |
| diagrama de Nichols | `nichols` | `control.nichols_plot` |
| lugar das raízes | `rlocus` | `control.root_locus` |
| margens de estabilidade | `margin` | `control.margin` |
| polos e zeros | `pole`, `zero` | `control.poles`, `control.zeros` |
| sintonia automática | `pidtune`, PID Tuner | — |
| projeto interativo | Control System Designer | `control.sisotool` |

<a id="tab-features-sigmaomega-functions-matlab"></a>**Tabela E.3** As funções do SigmaOmega e as funções do MATLAB e do Python

## Apêndice F. Referências

As obras citadas no texto e livros para aprofundar; o texto as cita como [número]. Os livros-texto [1]–[4] cobrem o controle clássico como um todo, e [5] o controle PID em profundidade. [21]–[33] são os produtos, artigos e páginas web das ferramentas comparadas no apêndice [E](#apêndice-e-comparação-com-outras-ferramentas), e [34]–[36] as fontes da aproximação de Padé do atraso de transporte, do diagrama de Nichols e do controlador PID de dois graus de liberdade.

1. K. J. Åström and R. M. Murray, *Feedback Systems: An Introduction for Scientists and Engineers*, 2nd ed., Princeton University Press, 2021.
2. G. F. Franklin, J. D. Powell and A. Emami-Naeini, *Feedback Control of Dynamic Systems*, 8th ed., Pearson, 2019.
3. K. Ogata, *Modern Control Engineering*, 5th ed., Prentice Hall, 2010.
4. 杉江俊治・藤田政之『フィードバック制御入門』コロナ社, 1999.
5. K. J. Åström and T. Hägglund, *Advanced PID Control*, ISA, 2006.
6. J. G. Ziegler and N. B. Nichols, "Optimum settings for automatic controllers," *Transactions of the ASME*, vol. 64, pp. 759–768, 1942.
7. K. L. Chien, J. A. Hrones and J. B. Reswick, "On the automatic control of generalized passive systems," *Transactions of the ASME*, vol. 74, pp. 175–183, 1952.
8. D. E. Rivera, M. Morari and S. Skogestad, "Internal model control: PID controller design," *Industrial & Engineering Chemistry Process Design and Development*, vol. 25, no. 1, pp. 252–265, 1986.
9. S. Skogestad, "Simple analytic rules for model reduction and PID controller tuning," *Journal of Process Control*, vol. 13, pp. 291–309, 2003.
10. H. Nyquist, "Regeneration theory," *Bell System Technical Journal*, vol. 11, no. 1, pp. 126–147, 1932.
11. H. W. Bode, *Network Analysis and Feedback Amplifier Design*, Van Nostrand, 1945.
12. W. R. Evans, "Graphical analysis of control systems," *Transactions of the AIEE*, vol. 67, pp. 547–551, 1948.
13. E. J. Routh, *A Treatise on the Stability of a Given State of Motion*, Macmillan, 1877.
14. A. Hurwitz, "Ueber die Bedingungen, unter welchen eine Gleichung nur Wurzeln mit negativen reellen Theilen besitzt," *Mathematische Annalen*, vol. 46, pp. 273–284, 1895.
15. C. Moler and C. Van Loan, "Nineteen dubious ways to compute the exponential of a matrix, twenty-five years later," *SIAM Review*, vol. 45, no. 1, pp. 3–49, 2003.
16. I. O. Kerner, "Ein Gesamtschrittverfahren zur Berechnung der Nullstellen von Polynomen," *Numerische Mathematik*, vol. 8, pp. 290–294, 1966.
17. J. L. Guzmán et al., *Automatic Control with Interactive Tools*, Springer, 2023.
18. S. Fuller, B. Greiner, J. Moore, R. M. Murray, R. van Paassen and R. Yorke, "The Python Control Systems Library (python-control)," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, pp. 4875–4881, 2021.
19. F. Bagge Carlson, M. Fält, A. Heimerson and O. Troeng, "ControlSystems.jl: A control toolbox in Julia," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, 2021.
20. M. Johansson, M. Gäfvert and K. J. Åström, "Interactive tools for education in automatic control," *IEEE Control Systems Magazine*, vol. 18, no. 3, pp. 33–40, 1998.
21. MathWorks, *Control System Toolbox*, <https://www.mathworks.com/products/control.html> (acesso em 2 de dezembro de 2026).
22. MathWorks, *MATLAB Online Versions*, <https://www.mathworks.com/products/matlab-online/matlab-online-versions.html> (acesso em 2 de dezembro de 2026).
23. MathWorks, *MATLAB Grader*, <https://www.mathworks.com/products/matlab-grader.html> (acesso em 2 de dezembro de 2026).
24. GNU Octave project, *GNU Octave*, <https://octave.org> (acesso em 2 de dezembro de 2026).
25. GNU Octave project, *Control package for GNU Octave*, <https://gnu-octave.github.io/pkg-control/> (acesso em 2 de dezembro de 2026).
26. P. Benner, V. Mehrmann, V. Sima, S. Van Huffel and A. Varga, "SLICOT — A subroutine library in systems and control theory," in *Applied and Computational Control, Signals, and Circuits*, vol. 1, pp. 505–546, Birkhäuser, 1999.
27. python-control developers, *Python Control Systems Library*, <https://python-control.org> (acesso em 2 de dezembro de 2026).
28. JuliaControl, *ControlSystems.jl Manual*, <https://juliacontrol.github.io/ControlSystems.jl/> (acesso em 2 de dezembro de 2026).
29. Dassault Systèmes, *Scilab and Xcos*, <https://www.scilab.org> (acesso em 2 de dezembro de 2026).
30. Wolfram Research, *Wolfram Control Systems*, <https://www.wolfram.com/language/core-areas/controls/> (acesso em 2 de dezembro de 2026).
31. Wolfram Research, *Wolfram Demonstrations Project*, <https://demonstrations.wolfram.com> (acesso em 2 de dezembro de 2026).
32. Calerga, *Sysquake*, <https://calerga.com> (acesso em 2 de dezembro de 2026).
33. B. Messner, D. Tilbury and R. Hill, *Control Tutorials for MATLAB and Simulink*, <https://ctms.engin.umich.edu/CTMS/> (acesso em 2 de dezembro de 2026).
34. H. Padé, "Sur la représentation approchée d'une fonction par des fractions rationnelles," *Annales scientifiques de l'École Normale Supérieure*, sér. 3, vol. 9, suppl., pp. 3–93, 1892.
35. H. M. James, N. B. Nichols and R. S. Phillips (eds.), *Theory of Servomechanisms*, MIT Radiation Laboratory Series, vol. 25, McGraw-Hill, 1947.
36. M. Araki and H. Taguchi, "Two-degree-of-freedom PID controllers," *International Journal of Control, Automation, and Systems*, vol. 1, no. 4, pp. 401–411, 2003.
