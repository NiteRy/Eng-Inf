const DATA={
    "documents": [
        {
            "filename": "ex-aula2.pdf",
            "title": "Aula 2",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "População, amostra e unidade estatística Uma empresa de desenvolvimento de software possui 850 trabalhadores. Para estudar o tempo diário passado em reuniões online, foram selecionados aleatoriamente 120 trabalhadores. \na) Identifique a população. \nb) Identifique a amostra. \nc) Indique a unidade estatística. \nd) Identifique o atributo em estudo. \ne) O estudo constitui um censo ou um estudo por amostragem? Justifique.",
                    "solution": "\na) População: os 850 trabalhadores da empresa. \nb) Amostra: os 120 trabalhadores selecionados. \nc) Unidade estatística: cada trabalhador. \nd) Atributo: tempo diário passado em reuniões online. \ne) É um estudo por amostragem, porque apenas uma parte da população é observada. Num censo seriam observados os 850 trabalhadores."
                },
                {
                    "number": 2,
                    "prompt": "Atributos e modalidades Numa turma de Engenharia Informática recolheram-se, para cada estudante, as seguintes infor- mações: sistema operativo principal, número de linguagens de programação conhecidas, nível de satisfação com o curso e tempo semanal de estudo. \na) Identifique os quatro atributos. \nb) Apresente três modalidades possíveis para o sistema operativo principal. \nc) Apresente quatro modalidades possíveis para o nível de satisfação, de forma a existir uma ordem natural. \nd) Explique por que razão “3” pode representar coisas estatisticamente diferentes consoante o atributo considerado.",
                    "solution": "a) Sistema operativo principal; número de linguagens conhecidas; nível de satisfação; tempo semanal de estudo. \nb) Por exemplo: Windows, Linux e macOS. \nc) Por exemplo: insatisfeito, pouco satisfeito, satisfeito, muito satisfeito. \nd) O número 3 pode ser uma quantidade efetiva (três linguagens conhecidas) ou apenas um código de uma categoria (por exemplo, 3 = satisfeito). O significado estatístico depende da variável e não apenas do símbolo usado para a representar."
                },
                {
                    "number": 3,
                    "prompt": "Classificação de variáveis Classifique cada variável como qualitativa nominal , qualitativa ordinal , quantitativa discreta ou quantitativa contínua . Variável Classificação Sistema operativo utilizado Número de falhas de uma aplicação num dia Tempo de resposta de uma API (ms) Prioridade de um incidente: baixa, média, alta, crítica Número de dispositivos ligados a uma rede Temperatura do processador Linguagem de programação preferida Espaço ocupado por uma base de dados (Gb)",
                    "solution": "Sistema operativo Qualitativa nominal Número de falhas Quantitativa discreta Tempo de resposta Quantitativa contínua Prioridade do incidente Qualitativa ordinal Número de dispositivos Quantitativa discreta Temperatura do processador Quantitativa contínua Linguagem preferida Qualitativa nominal Espaço ocupado Quantitativa contínua As variáveis discretas resultam tipicamente de contagens; as contínuas, de medições. Nas qualitativas ordinais existe ordem natural entre categorias; nas nominais não existe. 5/8Estatística – Engenharia Informática Aula 2"
                },
                {
                    "number": 4,
                    "prompt": "Discreta ou contínua? Para cada situação, indique se a variável quantitativa é discreta ou contínua e justifique com base na ideia de contagem ou medição . \na) Número de pedidos HTTP recebidos por minuto. \nb) Duração de uma chamada de vídeo. \nc) Número de linhas de código de um programa. \nd) Consumo energético de um servidor durante uma hora. \ne) Número de tentativas de autenticação até ocorrer um acesso válido.",
                    "solution": "a) Discreta: resulta da contagem de pedidos. \nb) Contínua: a duração é uma medição de tempo. \nc) Discreta: resulta da contagem de linhas. \nd) Contínua: o consumo energético é medido e pode assumir valores num intervalo. \ne) Discreta: corresponde à contagem do número de tentativas."
                },
                {
                    "number": 5,
                    "prompt": "Escalas de medida Classifique cada variável segundo a escala nominal , ordinal , intervalar ou de razão . \na) Tipo de ligação: Ethernet, Wi-Fi, 4G, 5G. \nb) Nível de gravidade de um erro: baixo, moderado, elevado, crítico. \nc) Temperatura de um processador em graus Celsius. \nd) Tempo de execução de um algoritmo em segundos. \ne) Número de acessos a uma página Web. f) Ano civil em que uma versão de software foi lançada. g) Tamanho de um ficheiro em MB.",
                    "solution": "a) Nominal: as categorias apenas identificam tipos de ligação. \nb) Ordinal: existe uma ordem natural de gravidade. \nc) Intervalar: diferenças em graus Celsius têm significado, mas 0 ◦ C não representa au- sência de temperatura. \nd) Razão: existe zero absoluto para a duração e as razões são interpretáveis. \ne) Razão: zero acessos significa ausência de acessos e faz sentido comparar por razões. f) Intervalar: diferenças entre anos têm significado, mas o zero da escala não representa ausência de tempo. g) Razão: zero MB representa ausência de tamanho/conteúdo medido e razões são sig- nificativas."
                },
                {
                    "number": 6,
                    "prompt": "Códigos numéricos Num questionário, a variável “satisfação com uma aplicação” é codificada por 1 = Muito insatisfeito , 2 = Insatisfeito , 3 = Neutro , 4 = Satisfeito , 5 = Muito satisfeito . \na) A variável é qualitativa ou quantitativa? \nb) Qual é a sua escala de medida? \nc) O facto de as categorias serem representadas pelos números 1 a 5 torna a variável quantita- tiva? Justifique. \nd) Podemos afirmar que a diferença entre 4 e 5 representa exatamente a mesma variação de satisfação que a diferença entre 1 e 2? 2/8Estatística – Engenharia Informática Aula 2",
                    "solution": "a) Qualitativa ordinal. \nb) Escala ordinal. \nc) Não. Os números funcionam como códigos ordenados das categorias. Não são, por si só, medições quantitativas da satisfação. \nd) Não necessariamente. A escala ordinal garante a ordem, mas não garante que os intervalos entre categorias sejam iguais. 6/8Estatística – Engenharia Informática Aula 2"
                },
                {
                    "number": 7,
                    "prompt": "Estudo de desempenho de uma aplicação Uma equipa pretende estudar o desempenho de uma aplicação móvel com 75 000 utilizadores ativos. Seleciona aleatoriamente 600 utilizadores e regista, para cada um: sistema operativo, número de sessões por dia, duração média de cada sessão, avaliação da aplicação de 1 a 5 e quantidade de dados transferidos por dia. \na) Identifique população, amostra e unidade estatística. \nb) Para cada uma das cinco variáveis, indique o tipo e a escala de medida. \nc) Qual das variáveis poderá assumir o valor 2,73 de forma natural? Justifique. \nd) Qual das variáveis possui modalidades ordenadas mas não garante distâncias iguais entre modalidades?",
                    "solution": "a) População: 75 000 utilizadores ativos; amostra: 600 utilizadores; unidade estatística: cada utilizador. \nb) Sistema operativo: qualitativa nominal, escala nominal. Número de sessões/dia: quan- titativa discreta, escala de razão. Duração média: quantitativa contínua, escala de razão. Avaliação 1–5: qualitativa ordinal, escala ordinal. Dados transferidos/dia: quantitativa contínua, escala de razão. \nc) A duração média ou a quantidade de dados transferidos podem naturalmente assumir valores como 2,73, dependendo da unidade usada, porque são variáveis contínuas. \nd) A avaliação da aplicação de 1 a 5: as categorias estão ordenadas, mas não se garante igualdade das distâncias entre níveis sucessivos."
                },
                {
                    "number": 8,
                    "prompt": "Detetar erros de classificação Um estudante apresentou a seguinte classificação: Variável Tipo indicado Escala indicada Número de erros Quantitativa contínua Razão Temperatura em ◦ C Quantitativa contínua Razão Estado do servidor (ativo/inativo) Qualitativa ordinal Nominal Classificação de serviço (1–5) Quantitativa discreta Razão Tempo de resposta Quantitativa contínua Razão Identifique todas as classificações incorretas e apresente a correção, justificando-a brevemente.",
                    "solution": "• Número de erros : está incorreto quanto ao tipo. É quantitativa discreta , pois resulta de uma contagem. A escala de razão está correta. • Temperatura em ◦ C : o tipo contínuo está correto, mas a escala é intervalar , não de razão, pois 0 ◦ C não é ausência absoluta de temperatura. • Estado do servidor : é qualitativa nominal ; não existe ordem natural entre ativo e inativo. A escala nominal está correta. • Classificação 1–5 : se os números codificam níveis de avaliação/satisfação, deve ser tratada como qualitativa ordinal , em escala ordinal, e não como quantitativa de razão. • Tempo de resposta : quantitativa contínua e escala de razão. A classificação está correta. 7/8Estatística – Engenharia Informática Aula 2"
                },
                {
                    "number": 9,
                    "prompt": "Construção de um estudo Pretende-se estudar a qualidade da rede Wi-Fi utilizada pelos estudantes do ISLA. \na) Defina uma população adequada. \nb) Proponha uma amostra possível. \nc) Indique a unidade estatística. \nd) Proponha quatro atributos relevantes: um qualitativo nominal, um qualitativo ordinal, um quantitativo discreto e um quantitativo contínuo. \ne) Indique a escala de medida de cada atributo proposto.",
                    "solution": "Uma resposta possível é: \na) População: todos os estudantes do ISLA que utilizam a rede Wi-Fi institucional num determinado período. \nb) Amostra: 200 estudantes selecionados de diferentes cursos e anos. \nc) Unidade estatística: cada estudante. \nd) Atributos: dispositivo principal usado (qualitativa nominal); avaliação da qualidade da ligação: má/razoável/boa/muito boa (qualitativa ordinal); número de falhas de li- gação num dia (quantitativa discreta); velocidade de download em Mbps (quantitativa contínua). \ne) Escalas, respetivamente: nominal, ordinal, razão e razão. Outras propostas são válidas desde que respeitem a natureza e a escala solicitadas."
                },
                {
                    "number": 10,
                    "prompt": "Problema integrador Uma empresa gere 2 400 servidores. Para avaliar a infraestrutura, selecionou 150 servidores e reco- lheu os seguintes dados durante 24 horas: sistema operativo; número de interrupções; tempo total de indisponibilidade (minutos); temperatura média ( ◦ \nc); estado final (operacional, degradado, indisponível); e nível de criticidade (1 = baixo, 2 = médio, 3 = alto, 4 = crítico). \na) Identifique a população, a amostra e a unidade estatística. \nb) Classifique cada atributo quanto ao tipo de variável. 3/8Estatística – Engenharia Informática Aula 2 \nc) Indique a escala de medida de cada atributo. \nd) Para quais atributos o valor zero representa uma ausência efetiva da quantidade medida/contada? \ne) Explique por que motivo “temperatura média = 40 ◦ C” não pode ser interpretada como o dobro de “temperatura média = 20 ◦ C”. f) O nível de criticidade está registado com números. Explique por que motivo isso não implica uma escala de razão. 4/8Estatística – Engenharia Informática Aula 2",
                    "solution": "a) População: 2 400 servidores; amostra: 150 servidores; unidade estatística: cada servi- dor. \nb) Sistema operativo: qualitativa nominal. Número de interrupções: quantitativa dis- creta. Tempo de indisponibilidade: quantitativa contínua. Temperatura média: quan- titativa contínua. Estado final: qualitativa nominal. Criticidade: qualitativa ordinal. \nc) Sistema operativo: nominal. Número de interrupções: razão. Tempo de indisponibi- lidade: razão. Temperatura em ◦ C: intervalar. Estado final: nominal. Criticidade: ordinal. \nd) Número de interrupções e tempo total de indisponibilidade têm um zero que representa ausência da ocorrência/quantidade. O mesmo raciocínio não se aplica à temperatura em Celsius. \ne) A escala Celsius não possui zero absoluto. Assim, embora a diferença 40 − 20 = 20 graus tenha significado, a razão 40 / 20 = 2 não traduz “duas vezes mais temperatura”. f) Os valores 1, 2, 3 e 4 são códigos que preservam uma ordem de criticidade. Não garantem intervalos iguais nem um zero absoluto; logo, a escala é ordinal. 8/8"
                }
            ]
        },
        {
            "filename": "ex-aula3.pdf",
            "title": "Aula 3",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "Conceitos fundamentais Numa turma de 40 estudantes registou-se a linguagem de programação preferida. Obtiveram- se os resultados: 14 preferem Python, 10 Java, 8 C#, 5 JavaScript e 3 C++. \na) Identifique a variável em estudo e classifique-a. \nb) Construa uma tabela com as modalidades, F i e f i . \nc) Verifique as propriedades fundamentais das frequências. \nd) Faz sentido calcular F a e f a neste caso? Justifique. \ne) Qual a representação gráfica mais adequada? Indique pelo menos uma opção.",
                    "solution": "a) Variável: linguagem de programação preferida. É qualitativa nominal . \nb) Como n = 40 , f i = F i / 40 : Linguagem F i f i Python 14 0,350 Java 10 0,250 C# 8 0,200 JavaScript 5 0,125 C++ 3 0,075 Total 40 1,000 \nc) Verifica-se ∑ F i = 40 = n e ∑ f i = 1 (100%). \nd) Não existe uma ordem natural entre as linguagens. Por isso, frequências acumuladas dependeriam de uma ordenação arbitrária e não têm interpretação estatística útil. \ne) Um gráfico de barras é particularmente adequado; também pode usar-se um gráfico de setores se o objetivo for salientar a composição do total."
                },
                {
                    "number": 2,
                    "prompt": "Da lista de dados à tabela de frequências Durante 20 execuções de um programa registou-se o número de erros detetados: 2 , 1 , 0 , 3 , 2 , 1 , 4 , 2 , 0 , 1 , 2 , 3 , 1 , 0 , 2 , 4 , 1 , 2 , 3 , 2 . \na) Organize os dados por ordem crescente. \nb) Construa a tabela de distribuição de frequências contendo F i , f i , F a e f a . \nc) Determine a percentagem de execuções sem erros. \nd) Determine a percentagem de execuções com, no máximo, 2 erros. \ne) Quantas execuções apresentaram mais de 2 erros?",
                    "solution": "Ordenação: 0 , 0 , 0 , 1 , 1 , 1 , 1 , 1 , 2 , 2 , 2 , 2 , 2 , 2 , 2 , 3 , 3 , 3 , 4 , 4 . A tabela é: x i F i f i F a f a 0 3 0,15 3 0,15 1 5 0,25 8 0,40 2 7 0,35 15 0,75 3 3 0,15 18 0,90 4 2 0,10 20 1,00 Total 20 1,00 Sem erros: 3 / 20 = 15% . No máximo 2 erros: f a (2) = 0 , 75 = 75% . Mais de 2 erros: 3 + 2 = 5 execuções, ou 25%."
                },
                {
                    "number": 3,
                    "prompt": "Completar uma tabela O número de pedidos simultâneos recebidos por um pequeno servidor foi observado em 50 instantes. Complete a tabela. Pedidos x i F i f i F a f a 0 5 1 10 2 15 0,60 3 0,24 4 8 Responda ainda: \na) Qual a percentagem de instantes com pelo menos 3 pedidos simultâneos? \nb) Qual a percentagem de instantes com menos de 2 pedidos? 1",
                    "solution": "Como n = 50 , para x = 3 : F i = 0 , 24 × 50 = 12 . Assim: x i F i f i F a f a 0 5 0,10 5 0,10 1 10 0,20 15 0,30 2 15 0,30 30 0,60 3 12 0,24 42 0,84 4 8 0,16 50 1,00 4a) Pelo menos 3 pedidos: (12 + 8) / 50 = 0 , 40 , isto é, 40% . \nb) Menos de 2 pedidos: (5 + 10) / 50 = 0 , 30 , isto é, 30% ."
                },
                {
                    "number": 4,
                    "prompt": "Frequências acumuladas e interpretação A tabela seguinte apresenta parcialmente a distribuição do número de incidentes de segurança registados por dia durante 30 dias. x i 0 1 2 3 4 F a 6 15 23 28 30 \na) Determine F i para cada valor de x i . \nb) Determine f i e f a . \nc) Em quantos dias se registaram, no máximo, 2 incidentes? \nd) Qual a percentagem de dias com mais de 1 incidente?",
                    "solution": "As frequências absolutas simples obtêm-se por diferenças sucessivas das acumuladas: 6 , 15 − 6 = 9 , 23 − 15 = 8 , 28 − 23 = 5 , 30 − 28 = 2 . x i F i f i F a f a 0 6 0,200 6 0,200 1 9 0,300 15 0,500 2 8 0,267 23 0,767 3 5 0,167 28 0,933 4 2 0,067 30 1,000 (Valores relativos arredondados a três casas decimais.) No máximo 2 incidentes: 23 dias. Mais de 1 incidente: 30 − 15 = 15 dias, isto é, 50% ."
                },
                {
                    "number": 5,
                    "prompt": "Dados contínuos agrupados em classes Os tempos de resposta, em milissegundos, de 24 pedidos a uma API foram: 42 , 47 , 51 , 55 , 58 , 61 , 63 , 66 , 68 , 71 , 73 , 75 , 78 , 81 , 84 , 87 , 90 , 94 , 97 , 102 , 108 , 112 , 118 , 124 . Considere as classes [40 , 60[ , [60 , 80[ , [80 , 100[ , [100 , 120[ , [120 , 140[ . \na) Determine a amplitude total dos dados. \nb) Indique a amplitude de cada classe. \nc) Construa uma tabela com classe, centro de classe, F i , f i , F a e f a . \nd) Que percentagem dos pedidos teve tempo de resposta inferior a 100 ms? \ne) Que percentagem apresentou tempo de resposta igual ou superior a 80 ms?",
                    "solution": "a) Amplitude total: 124 − 42 = 82 ms. \nb) Cada classe tem amplitude 20 ms. Contagens: 5, 8, 6, 4 e 1. Logo: Classe Centro F i f i F a f a [40 , 60[ 50 5 0,2083 5 0,2083 [60 , 80[ 70 8 0,3333 13 0,5417 [80 , 100[ 90 6 0,2500 19 0,7917 [100 , 120[ 110 4 0,1667 23 0,9583 [120 , 140[ 130 1 0,0417 24 1,0000 Inferior a 100 ms: 19 / 24 ≈ 79 , 17% . Igual ou superior a 80 ms: 11 / 24 ≈ 45 , 83% ."
                },
                {
                    "number": 6,
                    "prompt": "Escolha do número de classes Uma aplicação produziu n = 120 observações de tempo de processamento, com mínimo 12,4 ms e máximo 89,6 ms. \na) Use a regra de Sturges, k ≈ 1 + 3 , 322 log 10 ( n ) , para sugerir um número de classes. \nb) Determine a amplitude total. \nc) Sugira uma amplitude de classe conveniente. \nd) Proponha intervalos de classe que cubram todos os dados. \ne) Explique por que razão a regra de Sturges deve ser entendida como orientação e não como obrigação.",
                    "solution": "a) k ≈ 1 + 3 , 322 log 10 (120) ≈ 7 , 91 . Uma escolha razoável é 8 classes . \nb) A = 89 , 6 − 12 , 4 = 77 , 2 ms. \nc) A/k ≈ 77 , 2 / 8 = 9 , 65 ms. É conveniente usar amplitude 10 ms . \nd) Por exemplo: [10 , 20[ , [20 , 30[ , . . . , [80 , 90] . A última classe é fechada à direita para incluir 89,6. \ne) Sturges é uma regra heurística. A escolha deve considerar dimensão da amostra, forma da distribuição, resolução dos dados e finalidade da análise. Diferentes amplitudes podem revelar ou esconder padrões. 5"
                },
                {
                    "number": 7,
                    "prompt": "Escolher o gráfico adequado Para cada situação, indique uma representação gráfica adequada e justifique brevemente. \na) Sistema operativo utilizado por 500 estudantes. 2b) Número de falhas por dia durante um mês. \nc) Tempos de resposta de 2 000 pedidos, agrupados em classes. \nd) Percentagem acumulada de pedidos com tempo de resposta até determinado limite. \ne) Distribuição dos níveis de satisfação: Muito insatisfeito, Insatisfeito, Neutro, Satisfeito, Muito satisfeito. Indique também em quais das situações um histograma seria inadequado.",
                    "solution": "a) Sistema operativo: gráfico de barras (ou setores). Variável qualitativa nominal. \nb) Falhas por dia: gráfico de barras para a distribuição das contagens; se o objetivo for mostrar evolução temporal, um gráfico de linhas por dia também pode ser informativo. \nc) Tempos agrupados em classes: histograma . \nd) Percentagem acumulada: ogiva (curva de frequências acumuladas). \ne) Satisfação: barras ordenadas segundo a ordem natural das categorias. O histograma é inadequado para \na) e \ne), e não é a representação natural de \nb) quando se representam valores discretos individuais."
                },
                {
                    "number": 8,
                    "prompt": "Barras ou histograma? Um estudante representou a variável “número de erros por execução”, com valores 0, 1, 2, 3 e 4, através de cinco retângulos contíguos, sem qualquer espaço entre eles. Outro estudante representou os tempos de resposta agrupados em [0 , 10[ , [10 , 20[ , [20 , 30[ através de barras se- paradas. \na) Comente criticamente as duas representações. \nb) Explique a diferença conceptual entre um gráfico de barras e um histograma. \nc) Se as classes de um histograma tiverem amplitudes diferentes, é suficiente usar F i como altura dos retângulos? Justifique.",
                    "solution": "a) Para “número de erros”, variável quantitativa discreta, um gráfico de barras com sepa- ração entre barras comunica melhor que os valores são isolados. Para tempos contínuos agrupados em classes, as barras do histograma devem ser contíguas, pois representam intervalos adjacentes. \nb) No gráfico de barras, cada barra representa uma categoria ou valor discreto. No histo- grama, cada retângulo representa um intervalo de valores de uma variável quantitativa contínua; a área do retângulo representa frequência. \nc) Não necessariamente. Com amplitudes diferentes, deve usar-se densidade de frequên- cia na altura, por exemplo F i /h i , de modo que a área seja proporcional à frequência."
                },
                {
                    "number": 9,
                    "prompt": "Leitura crítica de uma apresentação de dados Uma empresa compara o número mensal de falhas de dois sistemas: Sistema A = 98 falhas e Sistema B = 102 falhas. Num gráfico de barras, o eixo vertical começa em 95 e termina em 103. \na) Qual é a diferença absoluta e relativa entre os dois valores? Use o Sistema A como referência na diferença relativa. \nb) Por que razão o gráfico pode criar uma impressão visual exagerada da diferença? \nc) Como apresentaria os dados de forma mais transparente? \nd) É sempre errado truncar um eixo? Discuta brevemente.",
                    "solution": "a) Diferença absoluta: 102 − 98 = 4 falhas. Diferença relativa, tomando A como referência: 4 / 98 × 100 ≈ 4 , 08% . \nb) Um eixo de 95 a 103 faz com que uma diferença de apenas 4 unidades ocupe metade da escala visível, amplificando a impressão visual. \nc) Num gráfico de barras, uma solução transparente é iniciar o eixo em zero; também se podem apresentar diretamente os valores e a diferença relativa. \nd) Não. Em gráficos de linhas ou quando se pretende analisar pequenas variações em torno de um nível elevado, um eixo truncado pode ser útil, desde que esteja claramente assinalado e não induza o leitor em erro. Em barras, o zero é especialmente importante porque o comprimento da barra codifica magnitude."
                },
                {
                    "number": 10,
                    "prompt": "Problema integrador: desempenho de uma rede O número de interrupções de ligação registado em 30 sessões foi: 0 , 1 , 0 , 2 , 1 , 3 , 0 , 1 , 2 , 0 , 4 , 1 , 1 , 2 , 0 , 3 , 2 , 1 , 0 , 1 , 2 , 4 , 0 , 1 , 3 , 2 , 1 , 0 , 2 , 1 . \na) Identifique e classifique a variável. \nb) Construa a distribuição de frequências completa com F i , f i , F a e f a . \nc) Determine a percentagem de sessões com, no máximo, uma interrupção. \nd) Determine a percentagem com pelo menos duas interrupções. \ne) Represente a distribuição através de um gráfico adequado. f) Um colega propõe um histograma. Considera essa a melhor escolha? Justifique. g) Escreva duas conclusões objetivas que possam ser retiradas da distribuição, sem recorrer ainda a medidas de tendência central. 3",
                    "solution": "A variável é o número de interrupções por sessão: quantitativa discreta , em escala de razão. As contagens são 8 , 10 , 7 , 3 , 2 para 0,1,2,3,4 interrupções, respetivamente. 6x i F i f i F a f a 0 8 0,2667 8 0,2667 1 10 0,3333 18 0,6000 2 7 0,2333 25 0,8333 3 3 0,1000 28 0,9333 4 2 0,0667 30 1,0000 \nc) No máximo uma interrupção: 18 / 30 = 60% . \nd) Pelo menos duas interrupções: (7 + 3 + 2) / 30 = 40% . \ne) Um gráfico de barras é adequado, com x i no eixo horizontal e F i (ou f i ) no vertical. f) O histograma não é a melhor escolha porque a variável é discreta e assume valores isolados. As barras separadas tornam essa natureza explícita. g) Exemplos de conclusões: (i) 60% das sessões apresentam no máximo uma interrupção; (ii) apenas 5 / 30 ≈ 16 , 7% apresentam três ou mais interrupções. Estatística – Engenharia Informática – ISLA 7"
                }
            ]
        },
        {
            "filename": "ex-aula4.pdf",
            "title": "Aula 4",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "Os tempos de execução (em ms) de sete tarefas foram: 12 , 15 , 14 , 11 , 18 , 15 , 13 . \na) Calcule a média, a mediana e a moda. \nb) Interprete cada medida no contexto. \nc) Se todos os tempos aumentarem 3 ms, determine as novas média e mediana sem refazer todos os cálculos.",
                    "solution": "a) Média = (12+15+14+11+18+15+13)/7 = 14 ms. Ordenando: 11,12,13,14,15,15,18; mediana = 14 ms; moda = 15 ms. \nb) São, respetivamente, o tempo médio, o valor central e o tempo mais frequente. \nc) Média = 17 ms e mediana = 17 ms: somar uma constante a todos os dados soma-a também a estas medidas."
                },
                {
                    "number": 2,
                    "prompt": "Um sistema apresentou as latências (ms): 20 , 21 , 22 , 23 , 24 , 25 , 180 . \na) Determine média e mediana. \nb) Substitua 180 por 30 e recalcule ambas. \nc) Qual das duas medidas descreveria melhor a latência típica? Justifique.",
                    "solution": "a) Média = (20+21+22+23+24+25+180)/7 = 315/7 = 45 ms; mediana = 23 ms. \nb) Com 30 em vez de 180, média = 165/7 ≈ 23,57 ms e mediana = 23 ms. \nc) A mediana representa melhor a latência típica, pois é pouco afetada pelo valor extremo 180."
                },
                {
                    "number": 3,
                    "prompt": "Num teste, a nota final é formada por projeto (40%), prova escrita (50%) e participação (10%). Um estudante obteve, respetivamente, 16 , 12 e 18 valores. \na) Determine a média ponderada. \nb) Qual seria a média aritmética simples? \nc) Explique qual é apropriada. 1ISLA | Estatística Aula 4 | 19/10/2026",
                    "solution": "a) Média ponderada = 0,40×16 + 0,50×12 + 0,10×18 = 14,2 valores. \nb) Média simples = (16+12+18)/3 ≈ 15,33. \nc) A ponderada é apropriada porque as componentes têm pesos diferentes."
                },
                {
                    "number": 4,
                    "prompt": "O número de falhas por dia numa aplicação, observado em 20 dias, apresenta a seguinte tabela: x i 0 1 2 3 4 F i 3 6 7 3 1 \na) Complete as linhas f i , F a e f a . \nb) Determine média, mediana e moda. \nc) Interprete a mediana e a moda.",
                    "solution": "a) Para n=20: fi = 0,15; 0,30; 0,35; 0,15; 0,05. Fa = 3; 9; 16; 19; 20. fa = 0,15; 0,45; 0,80; 0,95; 1. \nb) Média = (0×3+1×6+2×7+3×3+4×1)/20 = 1,65. Mediana = (1+2)/2 = 1,5. Moda = 2. \nc) Metade dos dias tem até 1,5 falhas (na definição de mediana); 2 falhas é o valor mais frequente."
                },
                {
                    "number": 5,
                    "prompt": "Os números de pedidos recebidos por minuto foram 4 , 6 , 7 , 8 , 10 , 12 , 13 , 16 , 18 . \na) Calcule Q 1 , Q 2 , Q 3 e P 90 , segundo a convenção indicada. \nb) Interprete Q 3 e P 90 .",
                    "solution": "Com h=1+(n−1)p e os dados já ordenados: Q1 (p=.25), posição 3, logo 7; Q2 = mediana = 10; Q3, posição 7, logo 13; P90, posição 8,2: 16+0,2(18−16)=16,4. Q3 indica que cerca de 75% dos minutos observados tiveram até 13 pedidos; P90 indica cerca de 90% até 16,4 pedidos/minuto (quantil interpolado)."
                },
                {
                    "number": 6,
                    "prompt": "Para a variável “tamanho de ficheiros” (Mb), os dados ordenados são 2 , 3 , 3 , 4 , 6 , 8 , 9 , 11 , 15 , 19 . \na) Determine P 10 , P 25 , P 50 , P 75 e P 90 . \nb) Compare P 50 com a mediana. \nc) Explique por que razão diferentes programas podem apresentar quartis ligeiramente diferen- tes.",
                    "solution": "Aplicando h=1+9p e interpolando: P10=2,9; P25=3,25; P50=7; P75=12; P90=15,4 MB. P50 coincide com a mediana. Os programas podem usar convenções distintas de posição/interpolação para quantis, produzindo valores diferentes."
                },
                {
                    "number": 7,
                    "prompt": "Uma equipa mediu os tempos de resposta de uma API (ms), agrupando-os: Classe [0 , 10[ [10 , 20[ [20 , 30[ [30 , 40[ F i 4 10 8 3 \na) Determine os centros de classe e estime a média. \nb) Determine a classe mediana e estime a mediana por interpolação linear, admitindo distribuição uniforme no interior da classe. \nc) Explique por que motivo os resultados são aproximados.",
                    "solution": "Centros: 5, 15, 25, 35 ms. Média estimada = (5×4+15×10+25×8+35×3)/25 = 19 ms. A classe mediana é [10,20[, pois Fa passa de 12,5 nessa classe. Mediana estimada = 10 + ((12,5−4)/10)×10 = 18,5 ms. São aproximações porque se substituem os valores pelos centros e se supõe uniformidade dentro da classe."
                },
                {
                    "number": 8,
                    "prompt": "Demonstre as propriedades da média: ∑ n i =1 ( x i − ¯ x ) = 0 e, para a, b ∈ R , aX + b = a ¯ x + b . Verifique ambas para X = (2 , 4 , 6) , a = 2 e b = 1 . 2ISLA | Estatística Aula 4 | 19/10/2026",
                    "solution": "Se x̄=(1/n)Σxi, então Σ(xi−x̄)=Σxi−n x̄=0. Para Y=aX+b, média(Y)=(1/n)Σ(axi+b)=a x̄+b. Em X=(2,4,6), x̄=4 e desvios −2,0,2 somam 0. Transformando em (5,9,13), a média é 9 = 2×4+1."
                },
                {
                    "number": 9,
                    "prompt": "Considere X = (1 , 2 , 4 , 5 , 8) . Calcule ∑ i ( x i − c ) 2 para c = 3 , c = 4 e c = 5 . Mostre algebricamente que o valor de c que minimiza essa soma é ¯ x .",
                    "solution": "x̄=4. Para c=3, a soma dos quadrados é 4+1+1+4+25=35; para c=4 é 9+4+0+1+16=30; para c=5 é 16+9+1+0+9=35. Identidade: Σ(xi−c)²=Σ(xi−x̄)²+n(c−x̄)², pois Σ(xi−x̄)=0. O segundo termo é não negativo e é mínimo quando c=x̄."
                },
                {
                    "number": 10,
                    "prompt": "Uma plataforma registou o número de erros por sessão em 30 sessões: x i 0 1 2 3 4 5 F i 5 8 9 4 3 1 \na) Calcule média, mediana, moda, Q 1 e Q 3 . \nb) Indique o significado de Q 3 neste contexto. \nc) Se numa sessão extraordinária surgirem 40 erros, explique o efeito sobre média, mediana e moda (não é necessário recalcular os quantis). 3",
                    "solution": "Frequências para x=0,…,5: Fi=(5,8,9,4,3,1), Fa=(5,13,22,26,29,30), fi=(.1667,.2667,.3000,.1333,.1000,.0333), fa=(.1667,.4333,.7333,.8667,.9667,1). Média =55/30≈1,83; mediana=2; moda=2. Q1=1 e Q3=2 pela convenção h=1+(n−1)p. Q3 significa que cerca de 75% das sessões tiveram até 2 erros. Com uma sessão de 40 erros, média=(55+40)/31≈3,06; mediana e moda mantêm-se em 2."
                }
            ]
        },
        {
            "filename": "ex-aula6.pdf",
            "title": "Aula 6",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "Experiência e espaço amostral Considere o lançamento de uma moeda e, em seguida, a leitura de um bit (0 ou 1). (a) Defina Ω . (b) Identifique os acontecimentos A : \"sai cara\"e B : \"o bit é 1\". (c) Determine A ∩ B .",
                    "solution": "Ω= {(cara,0),(cara,1),(coroa,0),(coroa,1)}. A= {(cara,0),(cara,1)}; B= {(cara,1),(coroa,1)}. A∩B= {(cara,1)}."
                },
                {
                    "number": 2,
                    "prompt": "Acontecimentos e operações No espaço Ω = { 1 , 2 , 3 , 4 , 5 , 6 } , sejam A = { 2 , 4 , 6 } e B = { 4 , 5 , 6 } . Determine A ∪ B , A ∩ B , A c , A \\ B e ( A ∪ B ) c .",
                    "solution": "A∪B= {2,4,5,6}; A∩B= {4,6}; Aᶜ= {1,3,5}; A\\B= {2}; (A∪b)ᶜ= {1,3}."
                },
                {
                    "number": 3,
                    "prompt": "Leis de De Morgan Para os acontecimentos do exercício 2, calcule A c ∩ B c e A c ∪ B c . Verifique ambas as leis de De Morgan. Traduza ( A ∩ B ) c para linguagem corrente.",
                    "solution": "Aᶜ= {1,3,5}, Bᶜ= {1,2,3}; Aᶜ∩Bᶜ= {1,3}=(A∪b)ᶜ. Aᶜ∪Bᶜ= {1,2,3,5}=(A∩b)ᶜ. A frase “não ocorre A e B simultaneamente”."
                },
                {
                    "number": 4,
                    "prompt": "Probabilidade de códigos binários Um código de 3 bits é escolhido uniformemente entre os oito possíveis. Sejam A : \"o primeiro bit é 1\"e B : \"exatamente dois bits são 1\". Determine P ( A ) , P ( B ) , P ( A ∩ B ) e P ( A ∪ B ) .",
                    "solution": "Ω= {000,001,010,011,100,101,110,111}. A tem 4 resultados, B= {011,101,110} tem 3, A∩B= {101,110} tem 2. Assim P(A)=1/2, P(b)=3/8, P(A∩b)=1/4 e P(A∪b)=1/2+3/8−1/4=5/8."
                },
                {
                    "number": 5,
                    "prompt": "Alertas de segurança Num pedido a uma plataforma, A indica alerta de autenticação e B alerta de tráfego. Sabe-se que P ( A ) = 0 , 18 , P ( B ) = 0 , 14 e P ( A ∩ B ) = 0 , 06 . Calcule: (a) P ( A ∪ B ) ; (b) P ( A \\ B ) ; (c) probabilidade de nenhum alerta; (d) probabilidade de exatamente um alerta.",
                    "solution": "a) P(A∪b)=.18+.14−.06=.26. \nb) P(A\\b)=.18−.06=.12. \nc) Nenhum alerta: 1−.26=.74. \nd) Exatamente um: .12+(.14−.06)=.20."
                },
                {
                    "number": 6,
                    "prompt": "Axiomas e propriedades Partindo dos axiomas de Kolmogorov, demonstre que (a) P ( ∅ ) = 0 ; (b) P ( A c ) = 1 − P ( A ) ; (c) se A ⊆ B , então P ( A ) ≤ P ( B ) .",
                    "solution": "a) P(∅)=0: Ω e ∅ são disjuntos e Ω∪∅=Ω; pela aditividade, P(Ω)=P(Ω)+P(∅). \nb) A e Aᶜ particionam Ω, portanto P(A)+P(Aᶜ)=1. \nc) Se A⊆B, B=A∪(B\\A), união disjunta, logo P(b)=P(A)+P(B\\A)≥P(A)."
                },
                {
                    "number": 7,
                    "prompt": "Verificação de consistência Para dois acontecimentos, um relatório apresenta P ( A ) = 0 , 55 , P ( B ) = 0 , 65 e P ( A ∩ B ) = 0 , 10 . Verifique se os valores podem definir um modelo probabilístico. Se não, identifique a contradição e indique o intervalo admissível para P ( A ∩ B ) , mantendo P ( A ) e P ( B ) .",
                    "solution": "Não é válido: P(A∪b)=.55+.65−.10=1.10>1. Também P(A∩b) deve estar entre max(0,.55+.65−1)=.20 e min(.55,.65)=.55. O valor .10 viola o limite inferior."
                },
                {
                    "number": 8,
                    "prompt": "Três tipos de falha Considere A , B e C como três categorias de falhas, com P ( A ) = 0 , 20 , P ( B ) = 0 , 15 , P ( C ) = 0 , 10 , P ( A ∩ B ) = 0 , 05 , P ( A ∩ C ) = 0 , 03 , P ( B ∩ C ) = 0 , 02 e P ( A ∩ B ∩ C ) = 0 , 01 . Determine a probabilidade de pelo menos uma falha e a de nenhuma falha.",
                    "solution": "P(A∪b)=.20+.15+.10−.05−.03−.02+.01=.36, pela inclusão-exclusão. P(nenhuma)=1−.36=.64."
                },
                {
                    "number": 9,
                    "prompt": "Estados de um serviço Um serviço encontra-se nos estados normal, degradado e indisponível, com probabilidades 0 , 82 , 0 , 13 e 0 , 05 . (a) Justifique que se trata de uma distribuição válida. (b) Calcule a probabilidade de o serviço não estar normal. (c) É correto usar P ( A ) = | A | / | Ω | neste caso? 1ISLA — Estatística Aula 6 — 02/11/2026",
                    "solution": "a) É válida: probabilidades entre 0 e 1 e soma .82+.13+.05=1. \nb) Não normal = .13+.05=.18. \nc) Não em geral: a fórmula |A|/|Ω| exige resultados elementares equiprováveis; essas probabilidades não são iguais."
                },
                {
                    "number": 10,
                    "prompt": "Problema integrador: testes de software Numa execução de testes, A representa \"erro de interface\"e B \"erro de base de dados\". Sabe-se que P ( A ∪ B ) = 0 , 28 , P ( A \\ B ) = 0 , 12 e P ( B \\ A ) = 0 , 09 . Determine P ( A ∩ B ) , P ( A ) , P ( B ) e P ( A c ∩ B c ) . Interprete os resultados. 2",
                    "solution": "P(A∪b) é a soma das três regiões disjuntas: só A + só B + ambos. Logo P(A∩b)=.28−.12−.09=.07. P(A)=.12+.07=.19; P(b)=.09+.07=.16; P(Aᶜ∩Bᶜ)=1−.28=.72. Em 28% das execuções ocorre pelo menos um tipo de erro; 7% têm ambos."
                }
            ]
        },
        {
            "filename": "Miniteste1.pdf",
            "title": "Miniteste 1",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "Estatística Uma empresa de desenvolvimento de software pretende analisar o número de erros detetados por módulo durante os testes de uma aplicação informática. A aplicação possui 120 módulos, tendo sido selecionados aleatoriamente 20 para análise. Os resultados obtidos foram: Número de erros por módulo Amostra A: 2, 3, 1, 4, 2, 0, 3, 2, 5, 1, 3, 4, 2, 1, 3, 0, 2, 4, 1, 2 Amostra B: 0, 1, 2, 3, 5, 5, 4, 2, 3, 1, 0, 4, 1, 2, 2, 1, 0, 3, 1, 5 Responda às seguintes questões, justificando os cálculos. \na) Identifique a população, a amostra, a unidade estatística e a variável em estudo. Classifique a variável quanto à sua natureza e escala de medida. (0,2 valores) \nb) Construa a tabela de distribuição de frequências, indicando as frequências absolutas 𝐹 𝑖 relativas 𝑓 𝑖 , absolutas acumuladas 𝐹 𝑎 e relativas acumuladas 𝑓 𝑎 . (0,3 valores) \nc) Determine a média aritmética, a mediana e a moda do número de erros por módulo. (0,3 valores) \nd) Indique a percentagem de módulos da amostra que apresentam no máximo 2 erros e interprete o resultado. (0,2 valores)",
                    "solution": "\na) População: 120 módulos; amostra: 20 módulos escolhidos; unidade: módulo; variável: número de erros por módulo, quantitativa discreta, escala de razão. \nb) Tabela (x: FiA, fiA, FaA, faA | FiB, fiB, FaB, fab): 0: 2,.10,2,.10 | 3,.15,3,.15; 1: 4,.20,6,.30 | 5,.25,8,.40; 2: 6,.30,12,.60 | 4,.20,12,.60; 3: 4,.20,16,.80 | 3,.15,15,.75; 4: 3,.15,19,.95 | 2,.10,17,.85; 5: 1,.05,20,1 | 3,.15,20,1. \nc) Nas duas amostras a soma é 45, logo média=2,25; mediana=2. Moda A=2 e moda B=1. \nd) Em ambas, 12/20=60% têm no máximo 2 erros. Interpretação: 60% dos módulos observados em cada amostra apresentaram até 2 erros."
                }
            ]
        },
        {
            "filename": "Miniteste2.pdf",
            "title": "Miniteste 2",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "Uma empresa desenvolveu uma plataforma digital que utiliza três mecanismos de proteção contra incidentes de segurança: A: o sistema de deteção de intrusões identifica uma ameaça; B: a firewall bloqueia uma tentativa de acesso suspeita; C: o sistema de autenticação identifica uma tentativa de acesso indevido. Durante um período de monitorização, foram estimadas as seguintes probabilidades:\n__T1__\nA probabilidade de atuação simultânea dos três mecanismos é P(A∩B∩C)=0,15. Admite-se que as probabilidades indicadas são válidas e que não é necessário assumir independência entre os acontecimentos.\nQuestões:\na) (0,15) Represente os três acontecimentos num diagrama de Venn e determine a probabilidade de cada uma das oito regiões disjuntas do espaço amostral.\nb) (0,20) Determine: i. a probabilidade de pelo menos um dos três mecanismos atuar; ii. a probabilidade de exatamente um mecanismo atuar; iii. a probabilidade de exatamente dois mecanismos atuarem.\nc) (0,15) Sabendo que a firewall bloqueou uma tentativa, determine a probabilidade de o sistema de deteção de intrusões também ter identificado a ameaça.\nd) (0,15) Sabendo que pelo menos um mecanismo atuou, determine a probabilidade de terem atuado pelo menos dois mecanismos.\ne) (0,15) Investigue se A e B são independentes. Determine se os três acontecimentos são mutuamente independentes, justificando.\nf) (0,20) Uma tentativa está sujeita a proteção reforçada quando atuam pelo menos dois dos três mecanismos. Sabendo que Cᶜ (o sistema de autenticação não identificou a tentativa), determine a probabilidade de estar sujeita a proteção reforçada. Interprete no contexto da segurança informática.",
                    "solution": "a) Regiões disjuntas: apenas A 0,20; apenas B 0,15; apenas C 0,10; A∩B sem C 0,15; A∩C sem B 0,10; B∩C sem A 0,05; A∩B∩C 0,15; nenhum 0,10. Soma=1.\n__S1__\nb) i. P(A∪B∪C)=1−0,10=0,90. ii. Exatamente um: 0,20+0,15+0,10=0,45. iii. Exatamente dois: 0,15+0,10+0,05=0,30.\nc) P(A|B)=P(A∩B)/P(B)=0,30/0,50=0,60.\nd) P(pelo menos dois | pelo menos um)=(0,30+0,15)/0,90=0,45/0,90=0,50.\ne) P(A∩B)=0,30=P(A)P(B)=0,60×0,50, logo A e B são independentes. Para independência mútua de três é necessário P(A∩B∩C)=P(A)P(B)P(C)=0,60×0,50×0,40=0,12; o valor atual é 0,15, logo não são mutuamente independentes. Nota: A e C também não são independentes (0,25≠0,60×0,40=0,24); B e C são (0,20=0,50×0,40).\nf) Proteção reforçada D = exatamente dois + três = 0,30+0,15=0,45. D∩Cᶜ é só a região A∩B sem C, 0,15. P(D|Cᶜ)=0,15/(1−0,40)=0,15/0,60=0,25. Interpretação: dado que a autenticação não atuou, há 25% de chance de proteção reforçada; isto é menor do que os 45% no geral, porque a ausência de C elimina as regiões em que C participou."
                }
            ]
        },
        {
            "filename": "Miniteste3.pdf",
            "title": "Miniteste 3",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "O número de falhas detetadas diariamente num servidor informático é representado pela variável aleatória X, cuja função de probabilidade é:\n__T1__\na) (0,15) Determine k.\nb) (0,15) Determine F_X(x)=P(X≤x).\nc) (0,15) Calcule a probabilidade de ocorrerem pelo menos duas falhas num dia.\nd) (0,15) Determine E(X) e Var(X).",
                    "solution": "a) Somando: 0,20+k+0,30+0,15+0,05=0,70+k=1, logo k=0,30.\n__S1__\nb) F_X(x)=0 para x<0; 0,20 para 0≤x<1; 0,50 para 1≤x<2; 0,80 para 2≤x<3; 0,95 para 3≤x<4; 1 para x≥4.\nc) P(X≥2)=1−F_X(1)=1−0,50=0,50 (ou 0,30+0,15+0,05).\nd) E(X)=0(0,20)+1(0,30)+2(0,30)+3(0,15)+4(0,05)=1,55. E(X²)=0+0,30+1,20+1,35+0,80=3,65. Var(X)=3,65−1,55²=3,65−2,4025=1,2475."
                },
                {
                    "number": 2,
                    "prompt": "O tempo de resposta de uma aplicação informática, em segundos, é representado pela variável aleatória contínua Y, cuja função de densidade é:\nf_Y(y)=ky, se 0<y<2; 0, nos outros casos.\na) (0,10) Determine k.\nb) (0,15) Calcule P(0,5<Y<1,5).\nc) (0,15) Determine o tempo médio de resposta.",
                    "solution": "a) ∫₀² ky dy=k[y²/2]₀²=2k=1, logo k=0,5. Assim f_Y(y)=0,5y em (0,2).\nb) P(0,5<Y<1,5)=∫₀,5^1,5 0,5y dy=0,25[y²]₀,5^1,5=0,25(2,25−0,25)=0,50.\nc) E(Y)=∫₀² y(0,5y)dy=0,5[y³/3]₀²=0,5(8/3)=4/3≈1,333 s."
                }
            ]
        },
        {
            "filename": "variaveis.pdf",
            "title": "Variáveis Aleatórias",
            "exercises": [
                {
                    "number": 1,
                    "prompt": "O número X de falhas de autenticação detetadas por minuto tem função de probabilidade dada por:\n__T1__\nSabe-se que P(X<2)=0,30, P(X>3)=0,36 e P(X=2)=P(X=3).\na) Determine a, b e c e verifique a validade da função de probabilidade.\nb) Determine F_X(x)=P(X≤x), para todo o x∈R.\nc) Calcule P(1<X≤4) e P(X≥3).\nd) Admitindo independência entre minutos consecutivos, calcule a probabilidade de ocorrerem pelo menos quatro falhas em cada um de dois minutos.",
                    "solution": "a) P(X<2)=a+2a=3a=0,30 ⇒ a=0,10. P(X>3)=2c+c=3c=0,36 ⇒ c=0,12. A soma dá 3a+2b+3c=1 ⇒ 0,30+2b+0,36=1 ⇒ b=0,17. Verificação: 0,10+0,20+0,17+0,17+0,24+0,12=1.\n__S1__\nb) F_X(x)=0 para x<0; 0,10 para 0≤x<1; 0,30 para 1≤x<2; 0,47 para 2≤x<3; 0,64 para 3≤x<4; 0,88 para 4≤x<5; 1 para x≥5.\nc) P(1<X≤4)=F_X(4)−F_X(1)=0,88−0,30=0,58. P(X≥3)=1−F_X(2)=1−0,47=0,53.\nd) P(X≥4)=0,24+0,12=0,36. Com independência entre minutos, P(ambos com ≥4)=0,36²=0,1296."
                },
                {
                    "number": 2,
                    "prompt": "O número de erros X encontrado numa compilação apresenta a seguinte distribuição:\n__T2__\na) Determine k.\nb) Escreva a função de distribuição F_X.\nc) Calcule P(X≤4) e P(X≥3).\nd) Determine E(X), a moda e a mediana.\ne) Em 40 compilações com esta distribuição, qual é o número esperado de compilações com pelo menos três erros?",
                    "solution": "a) A soma das probabilidades dá 0,06+k+0,32+0,18+0,08+0,04+0,02=0,70+k=1 ⇒ k=0,30.\n__S2__\nb) F_X(x)=0 para x<0; 0,06 para 0≤x<1; 0,36 para 1≤x<2; 0,68 para 2≤x<3; 0,86 para 3≤x<4; 0,94 para 4≤x<5; 0,98 para 5≤x<6; 1 para x≥6.\nc) P(X≤4)=0,94. P(X≥3)=1−F_X(2)=1−0,68=0,32.\nd) E(X)=0(0,06)+1(0,30)+2(0,32)+3(0,18)+4(0,08)+5(0,04)+6(0,02)=2,12. A moda é 2 (probabilidade 0,32). A mediana é 2, pois F_X(1)=0,36<0,5 e F_X(2)=0,68≥0,5.\ne) 40×0,32=12,8 compilações esperadas com pelo menos três erros."
                },
                {
                    "number": 3,
                    "prompt": "O número X de pedidos urgentes recebidos por intervalo de tempo tem função de probabilidade P(X=x)=k3^x/x!, para x∈{0,1,2,3}.\na) Determine k.\nb) Calcule P(X≥2).\nc) Determine E(X) e Var(X).\nd) Se o servidor suporta no máximo dois pedidos urgentes, determine a probabilidade de sobrecarga.",
                    "solution": "a) A soma é k(1+3+9/2+27/6)=k(1+3+4,5+4,5)=13k=1 ⇒ k=1/13.\nb) P(X≥2)=1−P(X=0)−P(X=1)=1−1/13−3/13=9/13≈0,6923.\nc) E(X)=k(0+3+2·9/2+3·27/6)=k(3+9+13,5)=25,5/13=51/26≈1,9615. E(X²)=k(0+3+4·9/2+9·27/6)=k(3+18+40,5)=61,5/13=123/26≈4,7308. Var(X)=123/26−(51/26)²=(3198−2601)/676=597/676≈0,8831.\nd) Sobrecarga = P(X>2)=P(X=3)=(27/6)/13=4,5/13=9/26≈0,3462."
                },
                {
                    "number": 4,
                    "prompt": "Um estudante executa um teste automatizado que devolve aleatoriamente um inteiro de 1 a 6, com resultados equiprováveis. Recebe, em euros, um prémio igual ao número obtido.\na) Defina a variável aleatória X correspondente ao prémio e a sua função de probabilidade.\nb) Calcule o valor esperado e a variância de X.\nc) Qual deve ser o custo de participação para que o jogo seja equitativo?",
                    "solution": "a) X assume os valores 1,...,6 com probabilidade 1/6 cada (uniforme discreta, m=6).\nb) E(X)=(1+6)/2=3,5 euros. Var(X)=(m²−1)/12=(36−1)/12=35/12≈2,9167 euros².\nc) O jogo é equitativo quando o custo de participação iguala o prémio esperado: 3,5 euros."
                },
                {
                    "number": 5,
                    "prompt": "Dois testes produzem, independentemente, números inteiros equiprováveis entre 1 e 6. Um participante recebe 18 euros se a soma dos resultados for superior a 9; caso contrário, nada recebe.\na) Determine a função de probabilidade do ganho bruto G.\nb) Determine E(G) e Var(G).\nc) Qual é o maior valor de entrada que o participante deverá aceitar, segundo o critério do valor esperado não negativo?",
                    "solution": "a) Há 36 resultados equiprováveis. As somas >9 são (4,6),(5,5),(5,6),(6,4),(6,5),(6,6): 6 casos. Logo P(G=18)=6/36=1/6 e P(G=0)=5/6.\nb) E(G)=18(1/6)=3. E(G²)=324(1/6)=54. Var(G)=54−3²=54−9=45.\nc) Com custo c, o ganho líquido tem esperança 3−c. Para ser não negativa, c≤3; o maior valor de entrada é 3 euros."
                },
                {
                    "number": 6,
                    "prompt": "O número X de unidades de armazenamento adicionais utilizadas por um cliente tem função de probabilidade P(X=x)=(4−x)/6, para x=1,2,3. O custo total Y é de 6 euros se X=1, 11 euros se X=2 e 15 euros se X=3.\na) Determine a função de probabilidade de Y.\nb) Calcule E(Y) e Var(Y).\nc) Se todos os preços aumentarem 8%, determine a nova esperança e a nova variância.",
                    "solution": "a) P(X=1)=3/6=0,5; P(X=2)=2/6=1/3; P(X=3)=1/6. Logo P(Y=6)=0,5, P(Y=11)=1/3, P(Y=15)=1/6.\nb) E(Y)=6(0,5)+11(1/3)+15(1/6)=3+22/6+15/6=3+37/6=55/6≈9,1667. E(Y²)=36(0,5)+121(1/3)+225(1/6)=18+121/3+225/6=(108+242+225)/6=575/6≈95,8333. Var(Y)=575/6−(55/6)²=(3450−3025)/36=425/36≈11,8056.\nc) Um aumento de 8% multiplica Y por 1,08. E(1,08Y)=1,08(55/6)=9,9. Var(1,08Y)=1,08²(425/36)=1,1664×11,8056≈13,77."
                },
                {
                    "number": 7,
                    "prompt": "Um servidor pode registar X∈{0,1,2,3} interrupções num dia, com P(X=x)=k(x+1).\na) Determine k e a função de distribuição.\nb) Calcule P(X≥2 | X≥1).\nc) Determine E(X), E(X²) e Var(X).\nd) O custo diário de manutenção é C=20+15X euros. Determine E(C) e Var(C).",
                    "solution": "a) A soma é k(1+2+3+4)=10k=1 ⇒ k=0,1. P(X=0)=0,1; P(X=1)=0,2; P(X=2)=0,3; P(X=3)=0,4. F_X(x)=0 para x<0; 0,1 para 0≤x<1; 0,3 para 1≤x<2; 0,6 para 2≤x<3; 1 para x≥3.\nb) P(X≥2 | X≥1)=P(X≥2)/P(X≥1)=(0,3+0,4)/(1−0,1)=0,7/0,9=7/9≈0,7778.\nc) E(X)=0(0,1)+1(0,2)+2(0,3)+3(0,4)=2,0. E(X²)=0+0,2+1,2+3,6=5,0. Var(X)=5−4=1.\nd) E(C)=20+15E(X)=20+30=50. Var(C)=15²Var(X)=225."
                },
                {
                    "number": 8,
                    "prompt": "Um programa de análise identifica cada uma de quatro vulnerabilidades distintas, independentemente, com probabilidade p=0,75. Seja X o número de vulnerabilidades identificadas.\na) Identifique a distribuição de X e escreva a função de probabilidade.\nb) Determine P(X≥3) e P(X=2 | X≥2).\nc) Calcule E(X) e Var(X).",
                    "solution": "a) X~Bin(n=4,p=0,75), com P(X=x)=C(4,x)(0,75)^x(0,25)^(4−x), x=0,...,4.\nb) P(X≥3)=P(3)+P(4)=4(0,75)³(0,25)+(0,75)⁴=0,421875+0,31640625=0,73828125. P(X=2)=C(4,2)(0,75)²(0,25)²=6(0,5625)(0,0625)=0,2109375. P(X=2 | X≥2)=0,2109375/(0,2109375+0,73828125)=0,2109375/0,94921875=2/9≈0,2222.\nc) E(X)=np=4(0,75)=3. Var(X)=np(1−p)=4(0,75)(0,25)=0,75."
                },
                {
                    "number": 9,
                    "prompt": "Sejam X o número de alertas de firewall e Y o número de alertas do sistema de deteção, num intervalo de monitorização. A função de probabilidade conjunta é:\n__T3__\na) Verify que se trata de uma distribuição conjunta válida.\nb) Determine as distribuições marginais de X e de Y.\nc) Calcule P(X≥1, Y≤1) e P(X=2 | Y=1).\nd) Determine E(X) e E(Y).\ne) Investigate se X e Y são independentes.",
                    "solution": "a) Todos os valores são ≥0 e a soma é 0,34+0,42+0,24=1, logo é uma distribuição conjunta válida.\n__S3__\nc) P(X≥1,Y≤1)=0,14+0,08+0,20+0,12=0,54. P(X=2|Y=1)=0,12/0,42=2/7≈0,2857.\nd) E(X)=0(0,28)+1(0,44)+2(0,28)=1,00. E(Y)=0(0,34)+1(0,42)+2(0,24)=0,90.\ne) Não são independentes: por exemplo, P(X=0,Y=0)=0,12, mas P(X=0)P(Y=0)=0,28×0,34=0,0952; os valores diferem."
                },
                {
                    "number": 10,
                    "prompt": "Sejam X∈{1,2,3} e Y∈{1,2}, com P(X=x,Y=y)=k(x+y).\na) Determine k.\nb) Obtenha as funções de probabilidade marginais.\nc) Calcule P(Y=2 | X=3) e P(X>Y).\nd) Verify se X e Y são independentes.",
                    "solution": "a) A soma de x+y sobre x=1,2,3 e y=1,2 é 5+7+9=21, logo k=1/21.\nb) P(X=x)=k(2x+3): P(X=1)=5/21, P(X=2)=7/21, P(X=3)=9/21. P(Y=y)=k(6+2y): P(Y=1)=8/21, P(Y=2)=10/21.\nc) P(Y=2|X=3)=P(3,2)/P(X=3)=(5/21)/(9/21)=5/9. P(X>Y)=P(2,1)+P(3,1)+P(3,2)=(3+4+5)/21=12/21=4/7.\nd) Não são independentes: P(X=1,Y=1)=2/21, mas P(X=1)P(Y=1)=(5/21)(8/21)=40/441≈0,0907, e 2/21≈0,0952."
                },
                {
                    "number": 11,
                    "prompt": "Sejam X o número de testes de integração falhados e Y o número de serviços indisponíveis. A distribuição conjunta é:\n__T4__\na) Determine as funções de probabilidade marginais de X e de Y.\nb) Calcule P(X=2 | Y≥1).\nc) Determine E(XY), Cov(X,Y) e o coeficiente de correlação linear.\nd) Interprete o sinal e a intensidade da associação obtida.",
                    "solution": "a) Marginais de X: 0,30; 0,40; 0,30. Marginais de Y: 0,45; 0,35; 0,20.\n__S4__\nb) P(X=2|Y≥1)=P(X=2,Y≥1)/P(Y≥1)=(0,10+0,10)/(0,35+0,20)=0,20/0,55=4/11≈0,3636.\nc) E(XY)=0,95. E(X)=1,00; E(Y)=0,75. Cov=0,95−(1)(0,75)=0,20. Var(X)=0,60; Var(Y)=0,5875; ρ=0,20/√(0,60×0,5875)=0,20/√0,3525≈0,337.\nd) Covariância e correlação positivas e moderadas: há uma tendência clara para que valores mais altos de X acompanhem valores mais altos de Y."
                },
                {
                    "number": 12,
                    "prompt": "As variáveis X∈{0,1,2} e Y∈{0,1} representam, respetivamente, o número de pedidos em fila e a ocorrência de um alerta. A função conjunta é P(X=x,Y=y)=(x+1)(y+1)/18.\na) Verify a normalização.\nb) Determine as marginais e conclua se as variáveis são independentes.\nc) Calcule P(X≥1 | Y=1).\nd) Determine F_{X,Y}(1,0) e F_{X,Y}(1,1).",
                    "solution": "a) ∑_{x=0}²∑_{y=0}¹(x+1)(y+1)=(1+2+3)(1+2)=18; 18/18=1, normalizada.\nb) P(X=x)=(x+1)/6: 1/6, 2/6, 3/6. P(Y=y)=(y+1)/3: 1/3, 2/3. O produto das marginais é ((x+1)/6)((y+1)/3)=(x+1)(y+1)/18, igual à conjunta; logo são independentes.\nc) P(X≥1|Y=1)=P(X≥1,Y=1)/P(Y=1)=(10/18)/(12/18)=5/6≈0,8333.\nd) F(1,0)=P(0,0)+P(1,0)=1/18+2/18=3/18=1/6. F(1,1)=P(0,0)+P(0,1)+P(1,0)+P(1,1)=1/18+2/18+2/18+4/18=9/18=1/2."
                },
                {
                    "number": 13,
                    "prompt": "Seja (X,Y) uma variável aleatória discreta com a seguinte função de probabilidade conjunta:\n__T5__\na) Determine F_{X,Y}(x,y)=P(X≤x,Y≤y), explicitando os diferentes intervalos de x e y.\nb) Calcule F_{X,Y}(0,1) e P(X=1,Y=1) utilizando diferenças de valores da função de distribuição.\nc) Determine P(Y=1 | X=1) e discuta a independência.",
                    "solution": "a) F=0 se x<0 ou y<0. Para 0≤x<1 e 0≤y<1: 0,20. Para 0≤x<1 e 1≤y<2: 0,30. Para 1≤x<2 e 0≤y<1: 0,50. Para 1≤x<2 e 1≤y<2: 1,00. Fora dos intervalos, F assume 0 ou 1 conforme os limites.\n__S5__\nb) F(0,1)=P(0,0)+P(0,1)=0,20+0,10=0,30. P(1,1)=F(1,1)−F(0,1)−F(1,0)+F(0,0)=1−0,30−0,50+0,20=0,40.\nc) P(Y=1|X=1)=0,40/P(X=1)=0,40/0,70=4/7≈0,5714. Como 0,40≠P(X=1)P(Y=1)=0,70×0,50=0,35, X e Y não são independentes."
                },
                {
                    "number": 14,
                    "prompt": "Numa empresa de software, X representa o número de licenças vendidas e Y o número de contratos de suporte vendidos por dia. Considere:\n__T6__\na) Calcule E(X) e E(Y).\nb) Determine Cov(X,Y) e o coeficiente de correlação.\nc) Investigue a independência de X e Y.\nd) Se a receita diária for R=40X+25Y, determine E(R) e Var(R).",
                    "solution": "a) Marginais de X: 0,22; 0,38; 0,40. Marginais de Y: 0,40; 0,36; 0,24. E(X)=0(0,22)+1(0,38)+2(0,40)=1,18. E(Y)=0(0,40)+1(0,36)+2(0,24)=0,84.\n__S6__\nb) E(XY)=1,00. Cov=1,00−(1,18)(0,84)=1,00−0,9912=0,0088. Var(X)=0,5876; Var(Y)=0,6144; ρ=0,0088/√(0,5876×0,6144)≈0,0146.\nc) Não são independentes: P(X=0,Y=0)=0,10, mas P(X=0)P(Y=0)=0,22×0,40=0,088; os valores diferem.\nd) E(R)=40(1,18)+25(0,84)=47,2+21=68,2. Var(R)=40²(0,5876)+25²(0,6144)+2(40)(25)(0,0088)=940,16+384+17,6=1341,76."
                },
                {
                    "number": 15,
                    "prompt": "Para duas variáveis aleatórias X e Y, sabe-se que E(X)=3, E(Y)=8, Var(X)=4, Var(Y)=9 e Cov(X,Y)=−2.\na) Determine E(W) e Var(W) para W=5X+2Y−4.\nb) Calcule Cov(X−Y,X+Y) e justifique a identidade utilizada.\nc) Discuta se a covariância negativa permite concluir que X e Y são independentes.",
                    "solution": "a) E(W)=5(3)+2(8)−4=15+16−4=27. Var(W)=25(4)+4(9)+2(5)(2)(−2)=100+36−40=96.\nb) Cov(X−Y,X+Y)=Cov(X,X)+Cov(X,Y)−Cov(Y,X)−Cov(Y,Y)=Var(X)−Var(Y)=4−9=−5. Os termos cruzados de covariância se anulam.\nc) Não. Covariância negativa indica associação linear negativa, mas não garante independência; variáveis podem ser dependentes e ter covariância zero ou positiva/negativa conforme a relação."
                },
                {
                    "number": 16,
                    "prompt": "O tempo de resposta T (em segundos) de uma API tem função de densidade f_T(t)=k(2−t), para 0<t<2, e 0 caso contrário.\na) Determine k e a função de distribuição F_T.\nb) Calcule P(T>1) e P(0,5<T<1,5).\nc) Determine E(T) e Var(T).",
                    "solution": "a) ∫₀² k(2−t)dt=k[2t−t²/2]₀²=k(4−2)=2k=1 ⇒ k=0,5. F_T(t)=0 para t≤0; t−t²/4 para 0<t<2; 1 para t≥2.\nb) P(T>1)=1−F_T(1)=1−(1−0,25)=0,25. P(0,5<T<1,5)=F_T(1,5)−F_T(0,5)=(1,5−0,5625)−(0,5−0,0625)=0,9375−0,4375=0,50.\nc) E(T)=∫₀² t(0,5)(2−t)dt=0,5∫₀²(2t−t²)dt=0,5[t²−t³/3]₀²=0,5(4−8/3)=2/3. E(T²)=∫₀² t²(0,5)(2−t)dt=0,5∫₀²(2t²−t³)dt=0,5[2t³/3−t⁴/4]₀²=0,5(16/3−4)=2/3. Var(T)=2/3−(2/3)²=2/3−4/9=2/9."
                },
                {
                    "number": 17,
                    "prompt": "A duração T de uma sessão (em minutos) tem densidade f_T(t)=λe^{−λt}, para t>0, com λ=1/20.\na) Determine F_T(t).\nb) Calcule P(T>30) e P(T>50 | T>20).\nc) Determine a duração média de uma sessão.",
                    "solution": "a) F_T(t)=1−e^{−t/20} para t>0; 0 para t≤0.\nb) P(T>30)=e^{−30/20}=e^{−1,5}≈0,2231. P(T>50|T>20)=e^{−(50−20)/20}=e^{−1,5}≈0,2231 (propriedade sem memória).\nc) E(T)=1/λ=20 minutos."
                },
                {
                    "number": 18,
                    "prompt": "A fração U de utilização de CPU durante um intervalo de observação tem densidade f_U(u)=6u(1−u), para 0<u<1, e 0 caso contrário.\na) Verify que f_U é uma densidade.\nb) Determine F_U(u) e P(U>0,8).\nc) Calcule E(U) e Var(U).",
                    "solution": "a) ∫₀¹6u(1−u)du=6(1/2−1/3)=6(1/6)=1; a densidade é não negativa.\nb) F_U(u)=∫₀ᵘ6t(1−t)dt=6(u²/2−u³/3)=3u²−2u³. P(U>0,8)=1−F_U(0,8)=1−(3(0,64)−2(0,512))=1−(1,92−1,024)=0,104.\nc) E(U)=∫₀¹u6u(1−u)du=6(1/3−1/4)=6(1/12)=0,5. E(U²)=∫₀¹u²6u(1−u)du=6(1/4−1/5)=6(1/20)=0,3. Var(U)=0,3−0,5²=0,05."
                },
                {
                    "number": 19,
                    "prompt": "Sejam X e Y os tempos de latência (em unidades normalizadas) de duas ligações, com densidade conjunta f_{X,Y}(x,y)=k(x+y), para 0<x<1 e 0<y<1, e 0 caso contrário.\na) Determine k.\nb) Calcule as densidades marginais de X e de Y.\nc) Determine P(X<1/2, Y>1/2).\nd) Verify se as variáveis são independentes.",
                    "solution": "a) ∫₀¹∫₀¹(x+y)dy dx=∫₀¹(x+1/2)dx=1, logo k=1.\nb) f_X(x)=∫₀¹(x+y)dy=x+1/2; f_Y(y)=y+1/2, em (0,1).\nc) P(X<1/2,Y>1/2)=∫₀^0,5∫0,5^1(x+y)dy dx=∫₀^0,5(0,5x+0,375)dx=0,25.\nd) Não são independentes: f_X(x)f_Y(y)=(x+1/2)(y+1/2)=xy+0,5x+0,5y+0,25, que não é igual a x+y."
                },
                {
                    "number": 20,
                    "prompt": "O tempo de funcionamento T de um componente eletrónico tem esperança E(T)=1500 horas e desvio-padrão 200 horas. Não se conhece a distribuição de T.\na) Utilize a desigualdade de Chebyshev para obter um limite inferior para P(1100<T<1900).\nb) Um técnico afirma que P(1100<T<1900)=0,90. A informação disponível permite confirmar ou refutar esta afirmação? Justifique.",
                    "solution": "a) A distância máxima é 400=2×200=2σ. Chebyshev: P(|T−1500|<2σ)≥1−1/2²=1−1/4=0,75. Logo P(1100<T<1900)≥0,75.\nb) A informação só permite garantir pelo menos 0,75; não confirma 0,90, mas também não o refuta. Sem assumir uma distribuição concreta, não é possível determinar o valor exato."
                }
            ]
        }
    ]
};
