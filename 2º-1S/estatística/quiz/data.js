// Dados extraídos dos PDFs da pasta exercícios.
const DATA = {
  "documents": [
    {
      "filename": "ex-aula2.pdf",
      "title": "Exercícios da aula 2",
      "exercises": [
        {
          "number": 1,
          "prompt": "Uma empresa de desenvolvimento de software possui 850 trabalhadores. Para estudar o tempo diário passado em reuniões online, foram selecionados aleatoriamente 120 trabalhadores. a) Identifique a população. b) Identifique a amostra. c) Indique a unidade estatística. d) Identifique o atributo em estudo. e) O estudo constitui um censo ou um estudo por amostragem? Justifique.",
          "solution": "Resolução Aula 2 a) População: os 850 trabalhadores da empresa. b) Amostra: os 120 trabalhadores selecionados. c) Unidade estatística: cada trabalhador. d) Atributo: tempo diário passado em reuniões online. e) É um estudo por amostragem, porque apenas uma parte da população é observada. Num censo seriam observados os 850 trabalhadores."
        },
        {
          "number": 2,
          "prompt": "Numa turma de Engenharia Informática recolheram-se, para cada estudante, as seguintes infor- mações: sistema operativo principal, número de linguagens de programação conhecidas, nível de satisfação com o curso e tempo semanal de estudo. a) Identifique os quatro atributos. b) Apresente três modalidades possíveis para o sistema operativo principal. c) Apresente quatro modalidades possíveis para o nível de satisfação, de forma a existir uma ordem natural. d) Explique por que razão “3” pode representar coisas estatisticamente diferentes consoante o atributo considerado.",
          "solution": "Resolução a) Sistema operativo principal; número de linguagens conhecidas; nível de satisfação; tempo semanal de estudo. b) Por exemplo: Windows, Linux e macOS. c) Por exemplo: insatisfeito, pouco satisfeito, satisfeito, muito satisfeito. d) O número 3 pode ser uma quantidade efetiva (três linguagens conhecidas) ou apenas um código de uma categoria (por exemplo, 3 = satisfeito). O significado estatístico depende da variável e não apenas do símbolo usado para a representar."
        },
        {
          "number": 3,
          "prompt": "Classifique cada variável como qualitativa nominal, qualitativa ordinal, quantitativa dis- creta ou quantitativa contínua. Estatística – Engenharia Informática Aula 2 Variável Sistema operativo utilizado Número de falhas de uma aplicação num dia Tempo de resposta de uma API (ms) Prioridade de um incidente: baixa, média, alta, crítica Número de dispositivos ligados a uma rede Temperatura do processador Linguagem de programação preferida Espaço ocupado por uma base de dados (GB)",
          "solution": "Resolução Sistema operativo Número de falhas Tempo de resposta Prioridade do incidente Número de dispositivos Temperatura do processador Quantitativa contínua Linguagem preferida Espaço ocupado Qualitativa nominal Quantitativa discreta Quantitativa contínua Qualitativa ordinal Quantitativa discreta Qualitativa nominal Quantitativa contínua As variáveis discretas resultam tipicamente de contagens; as contínuas, de medições. Nas qualitativas ordinais existe ordem natural entre categorias; nas nominais não existe. Estatística – Engenharia Informática"
        },
        {
          "number": 4,
          "prompt": "Classificação Para cada situação, indique se a variável quantitativa é discreta ou contínua e justifique com base na ideia de contagem ou medição. a) Número de pedidos HTTP recebidos por minuto. b) Duração de uma chamada de vídeo. c) Número de linhas de código de um programa. d) Consumo energético de um servidor durante uma hora. e) Número de tentativas de autenticação até ocorrer um acesso válido.",
          "solution": "Resolução a) Discreta: resulta da contagem de pedidos. b) Contínua: a duração é uma medição de tempo. c) Discreta: resulta da contagem de linhas. d) Contínua: o consumo energético é medido e pode assumir valores num intervalo. e) Discreta: corresponde à contagem do número de tentativas. Aula 2"
        },
        {
          "number": 5,
          "prompt": "Classifique cada variável segundo a escala nominal, ordinal, intervalar ou de razão. a) Tipo de ligação: Ethernet, Wi-Fi, 4G, 5G. b) Nível de gravidade de um erro: baixo, moderado, elevado, crítico. c) Temperatura de um processador em graus Celsius. d) Tempo de execução de um algoritmo em segundos. e) Número de acessos a uma página Web. f) Ano civil em que uma versão de software foi lançada. g) Tamanho de um ficheiro em MB.",
          "solution": "Resolução a) Nominal: as categorias apenas identificam tipos de ligação. b) Ordinal: existe uma ordem natural de gravidade. c) Intervalar: diferenças em graus Celsius têm significado, mas 0◦C não representa au- sência de temperatura. d) Razão: existe zero absoluto para a duração e as razões são interpretáveis. e) Razão: zero acessos significa ausência de acessos e faz sentido comparar por razões. f) Intervalar: diferenças entre anos têm significado, mas o zero da escala não representa ausência de tempo. g) Razão: zero MB representa ausência de tamanho/conteúdo medido e razões são sig- nificativas."
        },
        {
          "number": 6,
          "prompt": "Num questionário, a variável “satisfação com uma aplicação” é codificada por 1 = Muito insatisfeito, 2 = Insatisfeito, 3 = Neutro, 4 = Satisfeito, 5 = Muito satisfeito. a) A variável é qualitativa ou quantitativa? b) Qual é a sua escala de medida? c) O facto de as categorias serem representadas pelos números 1 a 5 torna a variável quantita- tiva? Justifique. d) Podemos afirmar que a diferença entre 4 e 5 representa exatamente a mesma variação de satisfação que a diferença entre 1 e 2? Estatística – Engenharia Informática",
          "solution": "Resolução a) Qualitativa ordinal. b) Escala ordinal. c) Não. Os números funcionam como códigos ordenados das categorias. Não são, por si só, medições quantitativas da satisfação. d) Não necessariamente. A escala ordinal garante a ordem, mas não garante que os intervalos entre categorias sejam iguais. Estatística – Engenharia Informática"
        },
        {
          "number": 7,
          "prompt": "Aula 2 Uma equipa pretende estudar o desempenho de uma aplicação móvel com 75 000 utilizadores ativos. Seleciona aleatoriamente 600 utilizadores e regista, para cada um: sistema operativo, número de sessões por dia, duração média de cada sessão, avaliação da aplicação de 1 a 5 e quantidade de dados transferidos por dia. a) Identifique população, amostra e unidade estatística. b) Para cada uma das cinco variáveis, indique o tipo e a escala de medida. c) Qual das variáveis poderá assumir o valor 2,73 de forma natural? Justifique. d) Qual das variáveis possui modalidades ordenadas mas não garante distâncias iguais entre modalidades?",
          "solution": "Resolução Aula 2 a) População: 75 000 utilizadores ativos; amostra: 600 utilizadores; unidade estatística: cada utilizador. b) Sistema operativo: qualitativa nominal, escala nominal. Número de sessões/dia: quan- titativa discreta, escala de razão. Duração média: quantitativa contínua, escala de razão. Avaliação 1–5: qualitativa ordinal, escala ordinal. Dados transferidos/dia: quantitativa contínua, escala de razão. c) A duração média ou a quantidade de dados transferidos podem naturalmente assumir valores como 2,73, dependendo da unidade usada, porque são variáveis contínuas. d) A avaliação da aplicação de 1 a 5: as categorias estão ordenadas, mas não se garante igualdade das distâncias entre níveis sucessivos."
        },
        {
          "number": 8,
          "prompt": "Um estudante apresentou a seguinte classificação: Variável Número de erros Temperatura em ◦C Estado do servidor (ativo/inativo) Qualitativa ordinal Nominal Classificação de serviço (1–5) Tempo de resposta Tipo indicado Quantitativa contínua Razão Quantitativa contínua Razão Escala indicada Quantitativa discreta Razão Quantitativa contínua Razão Identifique todas as classificações incorretas e apresente a correção, justificando-a brevemente.",
          "solution": "Resolução • Número de erros: está incorreto quanto ao tipo. É quantitativa discreta, pois resulta de uma contagem. A escala de razão está correta. • Temperatura em ◦C: o tipo contínuo está correto, mas a escala é intervalar, não de razão, pois 0◦C não é ausência absoluta de temperatura. • Estado do servidor: é qualitativa nominal; não existe ordem natural entre ativo e inativo. A escala nominal está correta. • Classificação 1–5: se os números codificam níveis de avaliação/satisfação, deve ser tratada como qualitativa ordinal, em escala ordinal, e não como quantitativa de razão. • Tempo de resposta: quantitativa contínua e escala de razão. A classificação está correta. Estatística – Engenharia Informática"
        },
        {
          "number": 9,
          "prompt": "Pretende-se estudar a qualidade da rede Wi-Fi utilizada pelos estudantes do ISLA. a) Defina uma população adequada. b) Proponha uma amostra possível. c) Indique a unidade estatística. d) Proponha quatro atributos relevantes: um qualitativo nominal, um qualitativo ordinal, um quantitativo discreto e um quantitativo contínuo. e) Indique a escala de medida de cada atributo proposto.",
          "solution": "Aula 2 Resolução Uma resposta possível é: a) População: todos os estudantes do ISLA que utilizam a rede Wi-Fi institucional num determinado período. b) Amostra: 200 estudantes selecionados de diferentes cursos e anos. c) Unidade estatística: cada estudante. d) Atributos: dispositivo principal usado (qualitativa nominal); avaliação da qualidade da ligação: má/razoável/boa/muito boa (qualitativa ordinal); número de falhas de li- gação num dia (quantitativa discreta); velocidade de download em Mbps (quantitativa contínua). e) Escalas, respetivamente: nominal, ordinal, razão e razão. Outras propostas são válidas desde que respeitem a natureza e a escala solicitadas."
        },
        {
          "number": 10,
          "prompt": "Uma empresa gere 2 400 servidores. Para avaliar a infraestrutura, selecionou 150 servidores e reco- lheu os seguintes dados durante 24 horas: sistema operativo; número de interrupções; tempo total de indisponibilidade (minutos); temperatura média (◦C); estado final (operacional, degradado, indisponível); e nível de criticidade (1 = baixo, 2 = médio, 3 = alto, 4 = crítico). a) Identifique a população, a amostra e a unidade estatística. b) Classifique cada atributo quanto ao tipo de variável. Estatística – Engenharia Informática Aula 2 c) Indique a escala de medida de cada atributo. d) Para quais atributos o valor zero representa uma ausência efetiva da quantidade medida/contada? e) Explique por que motivo “temperatura média = 40◦C” não pode ser interpretada como o dobro de “temperatura média = 20◦C”. f) O nível de criticidade está registado com números. Explique por que motivo isso não implica uma escala de razão. Estatística – Engenharia Informática",
          "solution": "Resolução a) População: 2 400 servidores; amostra: 150 servidores; unidade estatística: cada servi- dor. b) Sistema operativo: qualitativa nominal. Número de interrupções: quantitativa dis- creta. Tempo de indisponibilidade: quantitativa contínua. Temperatura média: quan- titativa contínua. Estado final: qualitativa nominal. Criticidade: qualitativa ordinal. c) Sistema operativo: nominal. Número de interrupções: razão. Tempo de indisponibi- lidade: razão. Temperatura em ◦C: intervalar. Estado final: nominal. Criticidade: ordinal. d) Número de interrupções e tempo total de indisponibilidade têm um zero que representa ausência da ocorrência/quantidade. O mesmo raciocínio não se aplica à temperatura em Celsius. e) A escala Celsius não possui zero absoluto. Assim, embora a diferença 40 − 20 = 20 graus tenha significado, a razão 40/20 = 2 não traduz “duas vezes mais temperatura”. f) Os valores 1, 2, 3 e 4 são códigos que preservam uma ordem de criticidade. Não garantem intervalos iguais nem um zero absoluto; logo, a escala é ordinal."
        }
      ]
    },
    {
      "filename": "ex-aula3.pdf",
      "title": "Exercícios da aula 3",
      "exercises": [
        {
          "number": 1,
          "prompt": "Numa turma de 40 estudantes registou-se a linguagem de programação preferida. Obtiveram- se os resultados: 14 preferem Python, 10 Java, 8 C#, 5 JavaScript e 3 C++. a) Identifique a variável em estudo e classifique-a. b) Construa uma tabela com as modalidades, Fi e fi. c) Verifique as propriedades fundamentais das frequências. d) Faz sentido calcular Fa e fa neste caso? Justifique. e) Qual a representação gráfica mais adequada? Indique pelo menos uma opção.",
          "solution": "a) Variável: linguagem de programação preferida. É qualitativa nominal. b) Como n = 40, fi = Fi/40: Linguagem Fi fi Python 14 0,350 Java C# JavaScript 5 0,125 C++ Total 10 0,250 8 0,200 3 0,075 40 1,000 ∑ ∑ c) Verifica-se d) Não existe uma ordem natural entre as linguagens. Por isso, frequências acumuladas dependeriam de uma ordenação arbitrária e não têm interpretação estatística útil. e) Um gráfico de barras é particularmente adequado; também pode usar-se um gráfico de setores se o objetivo for salientar a composição do total. Fi=40=ne fi = 1 (100%)."
        },
        {
          "number": 2,
          "prompt": "Durante 20 execuções de um programa registou-se o número de erros detetados: 2, 1, 0, 3, 2, 1, 4, 2, 0, 1, 2, 3, 1, 0, 2, 4, 1, 2, 3, 2. a) Organize os dados por ordem crescente. b) Construa a tabela de distribuição de frequências contendo Fi, fi, Fa e fa. c) Determine a percentagem de execuções sem erros. d) Determine a percentagem de execuções com, no máximo, 2 erros. e) Quantas execuções apresentaram mais de 2 erros?",
          "solution": "Ordenação: A tabela é: 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 4, 4. xi Fi fi Fa fa 0 3 0,15 3 0,15 1 5 0,25 8 0,40 2 7 0,35 15 0,75 3 3 0,15 18 0,90 4 2 0,10 20 1,00 Total 20 1,00 Sem erros: 3/20 = 15%. No máximo 2 erros: fa(2) = 0, 75 = 75%. Mais de 2 erros: 3 + 2 = 5 execuções, ou 25%."
        },
        {
          "number": 3,
          "prompt": "O número de pedidos simultâneos recebidos por um pequeno servidor foi observado em 50 instantes. Complete a tabela. Pedidos xi Fi fi Fa fa 0,60 0,24 Responda ainda: a) Qual a percentagem de instantes com pelo menos 3 pedidos simultâneos? b) Qual a percentagem de instantes com menos de 2 pedidos?",
          "solution": "Como n = 50, para x = 3: Fi = 0, 24 × 50 = 12. Assim: xi Fi fi Fa fa 0 5 0,10 5 0,10 1 10 0,20 15 0,30 2 15 0,30 30 0,60 3 12 0,24 42 0,84 4 8 0,16 50 1,00 a) Pelo menos 3 pedidos: (12 + 8)/50 = 0, 40, isto é, 40%. b) Menos de 2 pedidos: (5 + 10)/50 = 0, 30, isto é, 30%."
        },
        {
          "number": 4,
          "prompt": "A tabela seguinte apresenta parcialmente a distribuição do número de incidentes de segurança registados por dia durante 30 dias. xi01 2 3 4 Fa 6 15 23 28 30 a) Determine Fi para cada valor de xi. b) Determine fi e fa. c) Em quantos dias se registaram, no máximo, 2 incidentes? d) Qual a percentagem de dias com mais de 1 incidente?",
          "solution": "As frequências absolutas simples obtêm-se por diferenças sucessivas das acumuladas: 6, 15 − 6 = 9, 23 − 15 = 8, 28 − 23 = 5, 30 − 28 = 2. xi Fi fi Fa fa 0 6 0,200 6 0,200 1 9 0,300 15 0,500 2 8 0,267 23 0,767 3 5 0,167 28 0,933 4 2 0,067 30 1,000 (Valores relativos arredondados a três casas decimais.) No máximo 2 incidentes: 23 dias. Mais de 1 incidente: 30 − 15 = 15 dias, isto é, 50%."
        },
        {
          "number": 5,
          "prompt": "Os tempos de resposta, em milissegundos, de 24 pedidos a uma API foram: 42, 47, 51, 55, 58, 61, 63, 66, 68, 71, 73, 75, 78, 81, 84, 87, 90, 94, 97, 102, 108, 112, 118, 124. Considere as classes [40, 60[, [60, 80[, [80, 100[, [100, 120[, [120, 140[. a) Determine a amplitude total dos dados. b) Indique a amplitude de cada classe. c) Construa uma tabela com classe, centro de classe, Fi, fi, Fa e fa. d) Que percentagem dos pedidos teve tempo de resposta inferior a 100 ms? e) Que percentagem apresentou tempo de resposta igual ou superior a 80 ms?",
          "solution": "a) Amplitude total: 124 − 42 = 82 ms. b) Cada classe tem amplitude 20 ms. Contagens: 5, 8, 6, 4 e 1. Logo: Classe Centro Fi [40, 60[ 50 5 0,2083 5 0,2083 [60, 80[ 70 8 0,3333 13 0,5417 [80, 100[ 90 6 0,2500 19 0,7917 [100, 120[ 110 4 0,1667 23 0,9583 [120, 140[ 130 1 0,0417 24 1,0000 fi Fa fa Inferior a 100 ms: 19/24 ≈ 79, 17%. Igual ou superior a 80 ms: 11/24 ≈ 45, 83%."
        },
        {
          "number": 6,
          "prompt": "Uma aplicação produziu n = 120 observações de tempo de processamento, com mínimo 12,4 ms e máximo 89,6 ms. a) Use a regra de Sturges, k ≈ 1 + 3, 322 log10(n), para sugerir um número de classes. b) Determine a amplitude total. c) Sugira uma amplitude de classe conveniente. d) Proponha intervalos de classe que cubram todos os dados. e) Explique por que razão a regra de Sturges deve ser entendida como orientação e não como obrigação.",
          "solution": "a) k ≈ 1 + 3, 322 log10(120) ≈ 7, 91. Uma escolha razoável é 8 classes. b) A = 89, 6 − 12, 4 = 77, 2 ms. c) A/k ≈ 77, 2/8 = 9, 65 ms. É conveniente usar amplitude 10 ms. d) Por exemplo: [10, 20[, [20, 30[, . . . , [80, 90]. A última classe é fechada à direita para incluir 89,6. e) Sturges é uma regra heurística. A escolha deve considerar dimensão da amostra, forma da distribuição, resolução dos dados e finalidade da análise. Diferentes amplitudes podem revelar ou esconder padrões."
        },
        {
          "number": 7,
          "prompt": "Para cada situação, indique uma representação gráfica adequada e justifique brevemente. a) Sistema operativo utilizado por 500 estudantes. b) Número de falhas por dia durante um mês. c) Tempos de resposta de 2 000 pedidos, agrupados em classes. d) Percentagem acumulada de pedidos com tempo de resposta até determinado limite. e) Distribuição dos níveis de satisfação: Muito insatisfeito, Insatisfeito, Neutro, Satisfeito, Muito satisfeito. Indique também em quais das situações um histograma seria inadequado.",
          "solution": "a) Sistema operativo: gráfico de barras (ou setores). Variável qualitativa nominal. b) Falhas por dia: gráfico de barras para a distribuição das contagens; se o objetivo for mostrar evolução temporal, um gráfico de linhas por dia também pode ser informativo. c) Tempos agrupados em classes: histograma. d) Percentagem acumulada: ogiva (curva de frequências acumuladas). e) Satisfação: barras ordenadas segundo a ordem natural das categorias. O histograma é inadequado para a) e e), e não é a representação natural de b) quando se representam valores discretos individuais."
        },
        {
          "number": 8,
          "prompt": "Um estudante representou a variável “número de erros por execução”, com valores 0, 1, 2, 3 e 4, através de cinco retângulos contíguos, sem qualquer espaço entre eles. Outro estudante representou os tempos de resposta agrupados em [0, 10[, [10, 20[, [20, 30[ através de barras se- paradas. a) Comente criticamente as duas representações. b) Explique a diferença conceptual entre um gráfico de barras e um histograma. c) Se as classes de um histograma tiverem amplitudes diferentes, é suficiente usar Fi como altura dos retângulos? Justifique.",
          "solution": "a) Para “número de erros”, variável quantitativa discreta, um gráfico de barras com sepa- ração entre barras comunica melhor que os valores são isolados. Para tempos contínuos agrupados em classes, as barras do histograma devem ser contíguas, pois representam intervalos adjacentes. b) No gráfico de barras, cada barra representa uma categoria ou valor discreto. No histo- grama, cada retângulo representa um intervalo de valores de uma variável quantitativa contínua; a área do retângulo representa frequência. c) Não necessariamente. Com amplitudes diferentes, deve usar-se densidade de frequên- cia na altura, por exemplo Fi/hi, de modo que a área seja proporcional à frequência."
        },
        {
          "number": 9,
          "prompt": "Uma empresa compara o número mensal de falhas de dois sistemas: Sistema A = 98 falhas e Sistema B = 102 falhas. Num gráfico de barras, o eixo vertical começa em 95 e termina em 103. a) Qual é a diferença absoluta e relativa entre os dois valores? Use o Sistema A como referência na diferença relativa. b) Por que razão o gráfico pode criar uma impressão visual exagerada da diferença? c) Como apresentaria os dados de forma mais transparente? d) É sempre errado truncar um eixo? Discuta brevemente.",
          "solution": "a) Diferença absoluta: 102 − 98 = 4 falhas. Diferença relativa, tomando A como referência: 4/98 × 100 ≈ 4, 08%. b) Um eixo de 95 a 103 faz com que uma diferença de apenas 4 unidades ocupe metade da escala visível, amplificando a impressão visual. c) Num gráfico de barras, uma solução transparente é iniciar o eixo em zero; também se podem apresentar diretamente os valores e a diferença relativa. d) Não. Em gráficos de linhas ou quando se pretende analisar pequenas variações em torno de um nível elevado, um eixo truncado pode ser útil, desde que esteja claramente assinalado e não induza o leitor em erro. Em barras, o zero é especialmente importante porque o comprimento da barra codifica magnitude."
        },
        {
          "number": 10,
          "prompt": "O número de interrupções de ligação registado em 30 sessões foi: 0, 1, 0, 2, 1, 3, 0, 1, 2, 0, 4, 1, 1, 2, 0, 3, 2, 1, 0, 1, 2, 4, 0, 1, 3, 2, 1, 0, 2, 1. a) Identifique e classifique a variável. b) Construa a distribuição de frequências completa com Fi, fi, Fa e fa. c) Determine a percentagem de sessões com, no máximo, uma interrupção. d) Determine a percentagem com pelo menos duas interrupções. e) Represente a distribuição através de um gráfico adequado. f) Um colega propõe um histograma. Considera essa a melhor escolha? Justifique. g) Escreva duas conclusões objetivas que possam ser retiradas da distribuição, sem recorrer ainda a medidas de tendência central.",
          "solution": "A variável é o número de interrupções por sessão: quantitativa discreta, em escala de razão. As contagens são 8, 10, 7, 3, 2 para 0,1,2,3,4 interrupções, respetivamente. xi Fi 0 8 0,2667 8 0,2667 1 10 0,3333 18 0,6000 2 7 0,2333 25 0,8333 3 3 0,1000 28 0,9333 4 2 0,0667 30 1,0000 fi Fa fa c) No máximo uma interrupção: 18/30 = 60%. d) Pelo menos duas interrupções: (7 + 3 + 2)/30 = 40%. e) Um gráfico de barras é adequado, com xi no eixo horizontal e Fi (ou fi) no vertical. f) O histograma não é a melhor escolha porque a variável é discreta e assume valores isolados. As barras separadas tornam essa natureza explícita. g) Exemplos de conclusões: (i) 60% das sessões apresentam no máximo uma interrupção; (ii) apenas 5/30 ≈ 16, 7% apresentam três ou mais interrupções. Estatística – Engenharia Informática – ISLA"
        }
      ]
    },
    {
      "filename": "ex-aula4.pdf",
      "title": "Exercícios da aula 4",
      "exercises": [
        {
          "number": 1,
          "prompt": "Os tempos de execução (em ms) de sete tarefas foram: 12, 15, 14, 11, 18, 15, 13. a) Calcule a média, a mediana e a moda. b) Interprete cada medida no contexto. c) Se todos os tempos aumentarem 3 ms, determine as novas média e mediana sem refazer todos os cálculos.",
          "solution": ""
        },
        {
          "number": 2,
          "prompt": "Um sistema apresentou as latências (ms): 20, 21, 22, 23, 24, 25, 180. a) Determine média e mediana. b) Substitua 180 por 30 e recalcule ambas. c) Qual das duas medidas descreveria melhor a latência típica? Justifique.",
          "solution": ""
        },
        {
          "number": 3,
          "prompt": "Num teste, a nota final é formada por projeto (40%), prova escrita (50%) e participação (10%). Um estudante obteve, respetivamente, 16, 12 e 18 valores. a) Determine a média ponderada. b) Qual seria a média aritmética simples? c) Explique qual é apropriada. ISLA | Estatística Aula 4 | 19/10/2026",
          "solution": ""
        },
        {
          "number": 4,
          "prompt": "O número de falhas por dia numa aplicação, observado em 20 dias, apresenta a seguinte tabela: xi01234 Fi36731 a) Complete as linhas fi, Fa e fa. b) Determine média, mediana e moda. c) Interprete a mediana e a moda.",
          "solution": ""
        },
        {
          "number": 5,
          "prompt": "Os números de pedidos recebidos por minuto foram 4, 6, 7, 8, 10, 12, 13, 16, 18. a) Calcule Q1, Q2, Q3 e P90, segundo a convenção indicada. b) Interprete Q3 e P90.",
          "solution": ""
        },
        {
          "number": 6,
          "prompt": "Para a variável “tamanho de ficheiros” (MB), os dados ordenados são 2, 3, 3, 4, 6, 8, 9, 11, 15, 19. a) Determine P10, P25, P50, P75 e P90. b) Compare P50 com a mediana. c) Explique por que razão diferentes programas podem apresentar quartis ligeiramente diferen- tes.",
          "solution": ""
        },
        {
          "number": 7,
          "prompt": "Uma equipa mediu os tempos de resposta de uma API (ms), agrupando-os: Classe [0, 10[ [10, 20[ [20, 30[ [30, 40[ Fi 4 10 8 3 a) Determine os centros de classe e estime a média. b) Determine a classe mediana e estime a mediana por interpolação linear, admitindo distribuição uniforme no interior da classe. c) Explique por que motivo os resultados são aproximados.",
          "solution": ""
        },
        {
          "number": 8,
          "prompt": "Demonstre as propriedades da média: ∑ni=1(xi −x¯) = 0 e, para a, b ∈ R, aX + b = ax¯+b. Verifique ambas para X = (2, 4, 6), a = 2 e b = 1. ISLA | Estatística Aula 4 | 19/10/2026",
          "solution": ""
        },
        {
          "number": 9,
          "prompt": "Considere X = (1, 2, 4, 5, 8). Calcule ∑i(xi − c)2 para c = 3, c = 4 e c = 5. Mostre algebricamente que o valor de c que minimiza essa soma é x¯.",
          "solution": ""
        },
        {
          "number": 10,
          "prompt": "Uma plataforma registou o número de erros por sessão em 30 sessões: xi012345 Fi589431 a) Calcule média, mediana, moda, Q1 e Q3. b) Indique o significado de Q3 neste contexto. c) Se numa sessão extraordinária surgirem 40 erros, explique o efeito sobre média, mediana e moda (não é necessário recalcular os quantis).",
          "solution": ""
        }
      ]
    },
    {
      "filename": "ex-aula6.pdf",
      "title": "Exercícios da aula 6",
      "exercises": [
        {
          "number": 1,
          "prompt": "Considere o lançamento de uma moeda e, em seguida, a leitura de um bit (0 ou 1). (a) Defina Ω. (b) Identifique os acontecimentos A: \"sai cara\"e B: \"o bit é 1\". (c) Determine A ∩ B.",
          "solution": ""
        },
        {
          "number": 2,
          "prompt": "No espaço Ω = {1, 2, 3, 4, 5, 6}, sejam A = {2, 4, 6} e B = {4, 5, 6}. Determine A ∪ B, A ∩ B, Ac, A \\ B e (A ∪ B)c.",
          "solution": ""
        },
        {
          "number": 3,
          "prompt": "Para os acontecimentos do exercício 2, calcule Ac ∩ Bc e Ac ∪ Bc. Verifique ambas as leis de De Morgan. Traduza (A ∩ B)c para linguagem corrente.",
          "solution": ""
        },
        {
          "number": 4,
          "prompt": "Um código de 3 bits é escolhido uniformemente entre os oito possíveis. Sejam A: \"o primeiro bit é 1\"e B: \"exatamente dois bits são 1\". Determine P(A), P(B), P(A ∩ B) e P(A ∪ B).",
          "solution": ""
        },
        {
          "number": 5,
          "prompt": "Num pedido a uma plataforma, A indica alerta de autenticação e B alerta de tráfego. Sabe-se que P(A) = 0,18, P(B) = 0,14 e P(A ∩ B) = 0,06. Calcule: (a) P(A ∪ B); (b) P(A \\ B); (c) probabilidade de nenhum alerta; (d) probabilidade de exatamente um alerta.",
          "solution": ""
        },
        {
          "number": 6,
          "prompt": "Partindo dos axiomas de Kolmogorov, demonstre que (a) P(∅) = 0; (b) P(Ac) = 1 − P(A); (c) se A ⊆ B, então P(A) ≤ P(B).",
          "solution": ""
        },
        {
          "number": 7,
          "prompt": "Para dois acontecimentos, um relatório apresenta P(A) = 0,55, P(B) = 0,65 e P(A ∩ B) = 0,10. Verifique se os valores podem definir um modelo probabilístico. Se não, identifique a contradição e indique o intervalo admissível para P(A ∩ B), mantendo P(A) e P(B).",
          "solution": ""
        },
        {
          "number": 8,
          "prompt": "Considere A, B e C como três categorias de falhas, com P(A) = 0,20, P(B) = 0,15, P(C) = 0,10, P(A ∩ B) = 0,05, P(A ∩ C) = 0,03, P(B ∩ C) = 0,02 e P(A ∩ B ∩ C) = 0,01. Determine a probabilidade de pelo menos uma falha e a de nenhuma falha.",
          "solution": ""
        },
        {
          "number": 9,
          "prompt": "Um serviço encontra-se nos estados normal, degradado e indisponível, com probabilidades 0,82, 0,13 e 0,05. (a) Justifique que se trata de uma distribuição válida. (b) Calcule a probabilidade de o serviço não estar normal. (c) É correto usar P(A) = |A|/|Ω| neste caso? ISLA — Estatística Aula 6 — 02/11/2026",
          "solution": ""
        },
        {
          "number": 10,
          "prompt": "Numa execução de testes, A representa \"erro de interface\"e B \"erro de base de dados\". Sabe-se que P(A ∪ B) = 0,28, P(A \\ B) = 0,12 e P(B \\ A) = 0,09. Determine P(A ∩ B), P(A), P(B) e P(Ac ∩ Bc). Interprete os resultados.",
          "solution": ""
        }
      ]
    },
    {
      "filename": "Miniteste1.pdf",
      "title": "Miniteste 1",
      "exercises": [
        {
          "number": 1,
          "prompt": "Uma empresa de desenvolvimento de software pretende analisar o número de erros detetados por módulo durante os testes de uma aplicação informática. A aplicação possui 120 módulos, tendo sido selecionados aleatoriamente 20 para análise. Os resultados obtidos foram: Número de erros por módulo Amostra A: 2, 3, 1, 4, 2, 0, 3, 2, 5, 1, 3, 4, 2, 1, 3, 0, 2, 4, 1, 2 Amostra B: 0, 1, 2, 3, 5, 5, 4, 2, 3, 1, 0, 4, 1, 2, 2, 1, 0, 3, 1, 5 Responda às seguintes questões, justificando os cálculos. a) Identifique a população, a amostra, a unidade estatística e a variável em estudo. Classifique a variável quanto à sua natureza e escala de medida. (0,2 valores) b) Construa a tabela de distribuição de frequências, indicando as frequências absolutas 𝐹𝑖 relativas 𝑓𝑖, absolutas acumuladas 𝐹𝑎 e relativas acumuladas 𝑓𝑎. (0,3 valores) c) Determine a média aritmética, a mediana e a moda do número de erros por módulo. (0,3 valores) d) Indique a percentagem de módulos da amostra que apresentam no máximo 2 erros e interprete o resultado. (0,2 valores) Material de consulta: não permitido. Calculadora simples: permitida.",
          "solution": ""
        }
      ]
    },
    {
      "filename": "Miniteste2.pdf",
      "title": "Miniteste 2",
      "exercises": [
        {
          "number": 1,
          "prompt": "Enunciado Uma empresa desenvolveu uma plataforma digital que utiliza três mecanismos de proteção contra incidentes de segurança: • A: o sistema de deteção de intrusões identifica uma ameaça; • B: a firewall bloqueia uma tentativa de acesso suspeita; • C: o sistema de autenticação identifica uma tentativa de acesso indevido. Durante um período de monitorização, foram estimadas as seguintes probabilidades: 𝑷(𝑨) 0,60 𝑷(𝑨 ∩ 𝑩) 0,30 A probabilidade de atuação simultânea dos três mecanismos é 𝑃(𝐴 ∩ 𝐵 ∩ 𝐶) = 0,15 Admite-se que as probabilidades indicadas são válidas e que não é necessário assumir independência entre os acontecimentos. 𝑷(𝑩) 0,50 𝑷(𝑪) 0,40 𝑷(𝑨 ∩ 𝑪) 0,25 𝑷(𝑩 ∩ 𝑪) 0,2 Questões a) (0,15 valores) Represente os três acontecimentos através de um diagrama de Venn e determine a probabilidade correspondente a cada uma das oito regiões disjuntas do espaço amostral. b) (0,20 valores) Determine a probabilidade de, perante uma tentativa de acesso: i. Pelo menos um dos três mecanismos atuar. ii. Exatamente um mecanismo atuar. iii. Exatamente dois mecanismos atuarem. c) (0,15 valores) Sabendo que a firewall bloqueou uma tentativa de acesso, determine a probabilidade de o sistema de deteção de intrusões também ter identificado a ameaça. d) (0,15 valores) Sabendo que pelo menos um dos mecanismos atuou, determine a probabilidade de terem atuado pelo menos dois mecanismos. e) (0,15 valores) Investigue se os acontecimentos A e B são independentes. Em seguida, determine se os três acontecimentos são mutuamente independentes, justificando cuidadosamente a resposta. f) (0,20 valores) A empresa considera que uma tentativa de acesso está sujeita a proteção reforçada quando atuam pelo menos dois dos três mecanismos. Sabendo que uma tentativa de acesso não foi identificada pelo sistema de autenticação 𝐶𝑐, determine a probabilidade de ter estado sujeita a proteção reforçada. Interprete o resultado no contexto da segurança informática. Material de consulta: não permitido. Calculadora simples: permitida.",
          "solution": ""
        }
      ]
    },
    {
      "filename": "Miniteste3.pdf",
      "title": "Miniteste 3",
      "exercises": [
        {
          "number": 1,
          "prompt": "O número de falhas detetadas diariamente num servidor informático é representado pela variável aleatória X, cuja função de probabilidade é dada por: X 0 1 2 3 4 f_X(x) 0,20 k 0,30 0,15 0,05 a) Determine o valor da constante k. (0,15 valores) b) Determine a função de distribuição F_X(x). (0,15 valores) c) Calcule a probabilidade de, num determinado dia, ocorrerem pelo menos duas falhas. (0,15 valores) d) Determine o valor esperado e a variância de X. (0,15 valores)",
          "solution": ""
        },
        {
          "number": 2,
          "prompt": "O tempo de resposta de uma aplicação informática, em segundos, é representado pela variável aleatória contínua Y, cuja função de densidade de probabilidade é dada por: 𝑓𝑌(𝑦) = {𝑘𝑦, 0 < 𝑦 < 2, 0, outros valores. a) Determine o valor da constante k. (0,10 valores) b) Calcule a probabilidade de o tempo de resposta estar compreendido entre 0,5 e 1,5 segundos. (0,15 valores) c) Determine o tempo médio de resposta da aplicação informática. (0,15 valores) Material de consulta: não permitido. Calculadora simples: permitida.",
          "solution": ""
        }
      ]
    },
    {
      "filename": "variaveis.pdf",
      "title": "Variáveis aleatórias",
      "exercises": [
        {
          "number": 1,
          "prompt": "O número X de falhas de autenticação detetadas por minuto tem função de probabilidade dada por x 0 123 45 P(X =x) a 2a b b 2c c Sabe-se que P(X < 2) = 0, 30, P(X > 3) = 0, 36 e P(X = 2) = P(X = 3). a) Determine a, b e c e verifique a validade da função de probabilidade. b) Determine FX(x) = P(X ≤ x), para todo o x ∈ R. c) Calcule P(1 < X ≤ 4) e P(X ≥ 3). d) Admitindo independência entre minutos consecutivos, calcule a probabilidade de ocorrerem pelo menos quatro falhas em cada um de dois minutos.",
          "solution": ""
        },
        {
          "number": 2,
          "prompt": "O número de erros X encontrados numa compilação apresenta a seguinte distribuição: x P(X = x) 0, 06 k 0, 32 0, 18 0, 08 0, 04 0, 02 a) Determine k. b) Escreva a função de distribuição FX. c) Calcule P(X ≤ 4) e P(X ≥ 3). d) Determine E(X), a moda e a mediana. e) Em 40 compilações com esta distribuição, qual é o número esperado de compilações com pelo menos três erros?",
          "solution": ""
        },
        {
          "number": 3,
          "prompt": "O número X de pedidos urgentes recebidos por intervalo de tempo tem função de probabilidade P(X = x) = k3x , x ∈ {0, 1, 2, 3}. x! a) Determine k. b) Calcule P(X ≥ 2). c) Determine E(X) e Var(X). d) Se o servidor suporta no máximo dois pedidos urgentes, determine a probabilidade de sobre- carga. ISLA Santarém - Universidade Politécnica | Estatística Engenharia Informática",
          "solution": ""
        },
        {
          "number": 4,
          "prompt": "Um estudante executa um teste automatizado que devolve aleatoriamente um inteiro de 1 a 6, com resultados equiprováveis. Recebe, em euros, um prémio igual ao número obtido. a) Defina a variável aleatória X correspondente ao prémio e a sua função de probabilidade. b) Calcule o valor esperado e a variância de X. c) Qual deve ser o custo de participação para que o jogo seja equitativo?",
          "solution": ""
        },
        {
          "number": 5,
          "prompt": "Dois testes produzem, independentemente, números inteiros equiprováveis entre 1 e 6. Um parti- cipante recebe 18 euros se a soma dos resultados for superior a 9; caso contrário, nada recebe. a) Determine a função de probabilidade do ganho bruto G. b) Determine E(G) e Var(G). c) Qual é o maior valor de entrada que o participante deverá aceitar, segundo o critério do valor esperado não negativo?",
          "solution": ""
        },
        {
          "number": 6,
          "prompt": "O número X de unidades de armazenamento adicionais utilizadas por um cliente tem função de probabilidade P(X=x)= 4−x 6 , x=1,2,3. O custo total Y é de 6 euros se X = 1, 11 euros se X = 2 e 15 euros se X = 3. a) Determine a função de probabilidade de Y . b) Calcule E(Y ) e Var(Y ). c) Se todos os preços aumentarem 8%, determine a nova esperança e a nova variância.",
          "solution": ""
        },
        {
          "number": 7,
          "prompt": "Um servidor pode registar X ∈ {0, 1, 2, 3} interrupções num dia, com P(X = x) = k(x + 1). a) Determine k e a função de distribuição. b) Calcule P(X ≥ 2 | X ≥ 1). c) Determine E(X), E(X2) e Var(X). d) O custo diário de manutenção é C = 20 + 15X euros. Determine E(C) e Var(C).",
          "solution": ""
        },
        {
          "number": 8,
          "prompt": "Um programa de análise identifica cada uma de quatro vulnerabilidades distintas, independente- mente, com probabilidade p = 0, 75. Seja X o número de vulnerabilidades identificadas. a) Identifique a distribuição de X e escreva a função de probabilidade. b) Determine P(X ≥ 3) e P(X = 2 | X ≥ 2). c) Calcule E(X) e Var(X). ISLA Santarém - Universidade Politécnica | Estatística Engenharia Informática Parte II Variáveis aleatórias discretas bidimensionais",
          "solution": ""
        },
        {
          "number": 9,
          "prompt": "Sejam X o número de alertas de firewall e Y o número de alertas do sistema de deteção, num intervalo de monitorização. A função de probabilidade conjunta é dada por: X=0 X=1 X=2 P(Y =y) Y = 0 0, 12 0, 14 0, 08 Y = 1 0, 10 0, 20 0, 12 Y = 2 0, 06 0, 10 0, 08 P(X = x) a) Verifique que se trata de uma distribuição conjunta válida. b) Determine as distribuições marginais de X e de Y . c) Calcule P(X ≥ 1, Y ≤ 1) e P(X = 2 | Y = 1). d) Determine E(X) e E(Y ). e) Investigue se X e Y são independentes.",
          "solution": ""
        },
        {
          "number": 10,
          "prompt": "Sejam X ∈ {1, 2, 3} e Y ∈ {1, 2}, com P(X = x,Y = y) = k(x + y). a) Determine k. b) Obtenha as funções de probabilidade marginais. c) Calcule P(Y = 2 | X = 3) e P(X > Y ). d) Verifique se X e Y são independentes.",
          "solution": ""
        },
        {
          "number": 11,
          "prompt": "Sejam X o número de testes de integração falhados e Y o número de serviços indisponíveis. A distribuição conjunta é Y =0 Y =1 Y =2 X = 0 0, 15 0, 10 0, 05 X = 1 0, 20 0, 15 0, 05 X = 2 0, 10 0, 10 0, 10 a) Determine as funções de probabilidade marginais de X e Y . b) Calcule P(X = 2 | Y ≥ 1). c) Determine E(XY ), Cov(X, Y ) e o coeficiente de correlação linear. d) Interprete o sinal e a intensidade da associação obtida.",
          "solution": ""
        },
        {
          "number": 12,
          "prompt": "As variáveis X ∈ {0, 1, 2} e Y ∈ {0, 1} representam, respetivamente, o número de pedidos em fila e a ocorrência de um alerta. A função conjunta é P(X = x,Y = y) = (x + 1)(y + 1). ISLA Santarém - Universidade Politécnica | Estatística Engenharia Informática a) Verifique a normalização. b) Determine as marginais e conclua se as variáveis são independentes. c) Calcule P(X ≥ 1 | Y = 1). d) Determine FX,Y (1, 0) e FX,Y (1, 1).",
          "solution": ""
        },
        {
          "number": 13,
          "prompt": "Seja (X, Y ) uma variável aleatória discreta com a seguinte função de probabilidade conjunta: Y =0 Y =1 X = 0 0, 20 0, 10 X = 1 0, 30 0, 40 a) Determine FX,Y (x, y) = P(X ≤ x, Y ≤ y), explicitando os diferentes intervalos de x e y. b) Calcule FX,Y (0, 1) e P(X = 1, Y = 1) utilizando diferenças de valores da função de distribuição. c) Determine P(Y = 1 | X = 1) e discuta a independência.",
          "solution": ""
        },
        {
          "number": 14,
          "prompt": "Numa empresa de software, X representa o número de licenças vendidas e Y o número de contratos de suporte vendidos por dia. Considere X=0 X=1 X=2 Y = 0 0, 10 0, 12 0, 18 Y = 1 0, 08 0, 16 0, 12 Y = 2 0, 04 0, 10 0, 10 a) Calcule E(X) e E(Y ). b) Determine Cov(X, Y ) e o coeficiente de correlação. c) Investigue a independência de X e Y . d) Se a receita diária for R = 40X + 25Y , determine E(R) e Var(R).",
          "solution": ""
        },
        {
          "number": 15,
          "prompt": "Para duas variáveis aleatórias X e Y , sabe-se que E(X) = 3, E(Y ) = 8, Var(X) = 4, Var(Y ) = 9 e Cov(X, Y ) = −2. a) Determine E(W) e Var(W) para W = 5X + 2Y − 4. b) Calcule Cov(X − Y, X + Y ) e justifique a identidade utilizada. c) Discuta se a covariância negativa permite concluir que X e Y são independentes. Parte III Introdução às variáveis aleatórias contínuas (aprofunda- mento)",
          "solution": ""
        },
        {
          "number": 16,
          "prompt": "O tempo de resposta T (em segundos) de uma API tem função de densidade { k(2 − t), 0 < t < 2, fT (t) = 0, caso contrário. ISLA Santarém - Universidade Politécnica | Estatística Engenharia Informática a) Determine k e a função de distribuição FT . b) Calcule P(T > 1) e P(0, 5 < T < 1, 5). c) Determine E(T) e Var(T).",
          "solution": ""
        },
        {
          "number": 17,
          "prompt": "A duração T de uma sessão (em minutos) tem densidade fT (t) = λe−λt, t > 0, λ = 1 20. a) Determine FT (t). b) Calcule P(T > 30) e P(T > 50 | T > 20). c) Determine a duração média de uma sessão.",
          "solution": ""
        },
        {
          "number": 18,
          "prompt": "A fração U de utilização de CPU durante um intervalo de observação tem densidade { 6u(1 − u), 0 < u < 1, fU(u) = 0, a) Verifique que fU é uma densidade. b) Determine FU(u) e P(U > 0, 8). c) Calcule E(U) e Var(U). caso contrário.",
          "solution": ""
        },
        {
          "number": 19,
          "prompt": "Sejam X e Y os tempos de latência (em unidades normalizadas) de duas ligações, com densidade conjunta { k(x+y), 0<x<1, 0<y<1, fX,Y (x, y) = 0, a) Determine k. b) Calcule as densidades marginais de X e Y . c) Determine P(X < 1/2, Y > 1/2). d) Verifique se as variáveis são independentes. caso contrário.",
          "solution": ""
        },
        {
          "number": 20,
          "prompt": "O tempo de funcionamento T de um componente eletrónico tem esperança E(T) = 1500 horas e desvio-padrão 200 horas. Não se conhece a distribuição de T. a) Utilize a desigualdade de Chebyshev para obter um limite inferior para P(1100 < T < 1900). b) Um técnico afirma que P(1100 < T < 1900) = 0, 90. A informação disponível permite confir- mar ou refutar esta afirmação? Justifique. Nota: Os exercícios 1–15 centram-se em variáveis aleatórias discretas; os exercícios 16–20 são de extensão para o estudo das variáveis contínuas.",
          "solution": ""
        }
      ]
    }
  ]
};
