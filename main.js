let pontuacao = 0;
let perguntaAtual = 0;
let materiaSelecionada = '';
let dificuldadeSelecionada = '';
let perguntas = [];
let timerInterval;
let tempoRestante;
let powerUps = {
    "5050": { disponivel: 2, usado: 0 },
    "pular": { disponivel: 3, usado: 0 },
    "tempo": { disponivel: 1, usado: 0 }
};
let totalPerguntas = 0;
let acertos = 0;

// Banco de Perguntas Expandido (1º ao 3º ano)
const bancoPerguntas = {
    "Biologia Celular": {
        "Fácil": [
            { pergunta: "Qual é a principal função das mitocôndrias?", opcoes: ["Produção de energia (ATP)", "Síntese de proteínas", "Armazenamento de água", "Digestão celular"], resposta: "Produção de energia (ATP)" },
            { pergunta: "O que é a membrana plasmática?", opcoes: ["Uma parede rígida", "O núcleo da célula", "Uma barreira seletiva", "O citoplasma"], resposta: "Uma barreira seletiva" },
            { pergunta: "Qual organela é responsável pela fotossíntese?", opcoes: ["Mitocôndria", "Cloroplasto", "Complexo de Golgi", "Retículo endoplasmático"], resposta: "Cloroplasto" },
            { pergunta: "O que é o citoplasma?", opcoes: ["A membrana da célula", "O líquido dentro do núcleo", "O material gelatinoso dentro da célula", "O DNA da célula"], resposta: "O material gelatinoso dentro da célula" },
            { pergunta: "Qual a diferença entre célula animal e vegetal?", opcoes: ["Célula vegetal tem cloroplasto", "Célula animal tem parede celular", "Célula vegetal não tem núcleo", "Célula animal tem vacúolo grande"], resposta: "Célula vegetal tem cloroplasto" },
            { pergunta: "O que é o núcleo celular?", opcoes: ["A usina de energia", "O centro de controle da célula", "A barreira protetora", "O sistema digestivo"], resposta: "O centro de controle da célula" },
            { pergunta: "Qual organela faz a digestão intracelular?", opcoes: ["Lisossomo", "Ribossomo", "Mitocôndria", "Vacúolo"], resposta: "Lisossomo" },
            { pergunta: "O que são ribossomos?", opcoes: ["Produtores de ATP", "Fabricantes de proteínas", "Digestores de resíduos", "Transportadores de água"], resposta: "Fabricantes de proteínas" },
            { pergunta: "Qual a função do retículo endoplasmático liso?", opcoes: ["Síntese de lipídios", "Síntese de proteínas", "Produção de ATP", "Fotossíntese"], resposta: "Síntese de lipídios" },
            { pergunta: "O que é o complexo de Golgi?", opcoes: ["Centro de distribuição celular", "Produtor de energia", "Digestor celular", "Barreira protetora"], resposta: "Centro de distribuição celular" }
        ],
        "Médio": [
            { pergunta: "Qual organela é responsável pela síntese de proteínas?", opcoes: ["Lisossomos", "Complexo de Golgi", "Retículo Endoplasmático Rugoso", "Vacúolos"], resposta: "Retículo Endoplasmático Rugoso" },
            { pergunta: "O que acontece na fase da mitose chamada Metáfase?", opcoes: ["Cromossomos se alinham no centro", "Cromátides irmãs se separam", "O núcleo se divide", "A célula cresce"], resposta: "Cromossomos se alinham no centro" },
            { pergunta: "Qual é a função dos centríolos?", opcoes: ["Organizar o fuso mitótico", "Produzir ATP", "Sintetizar proteínas", "Armazenar DNA"], resposta: "Organizar o fuso mitótico" },
            { pergunta: "O que diferencia osmose de difusão simples?", opcoes: ["Osmose envolve água", "Difusão é mais rápida", "Osmose precisa de energia", "Difusão é seletiva"], resposta: "Osmose envolve água" },
            { pergunta: "Qual a principal característica da meiose?", opcoes: ["Forma células diploides", "Reduz cromossomos pela metade", "Produz células idênticas", "Ocorre em células somáticas"], resposta: "Reduz cromossomos pela metade" },
            { pergunta: "O que é a teoria endossimbiótica?", opcoes: ["Explica a origem dos cloroplastos", "Descreve a divisão celular", "Explica a síntese proteica", "Descreve a osmose"], resposta: "Explica a origem dos cloroplastos" },
            { pergunta: "Qual a função dos peroxissomos?", opcoes: ["Degradar peróxido de hidrogênio", "Sintetizar lipídios", "Produzir ATP", "Armazenar DNA"], resposta: "Degradar peróxido de hidrogênio" },
            { pergunta: "O que é citocinese?", opcoes: ["Divisão do citoplasma", "Duplicação do DNA", "Separação dos cromossomos", "Formação do fuso"], resposta: "Divisão do citoplasma" },
            { pergunta: "Qual a diferença entre transporte ativo e passivo?", opcoes: ["Ativo requer energia", "Passivo é mais rápido", "Ativo não usa proteínas", "Passivo é seletivo"], resposta: "Ativo requer energia" },
            { pergunta: "O que são células procarióticas?", opcoes: ["Sem núcleo definido", "Com mitocôndrias", "Com cloroplastos", "Com núcleo organizado"], resposta: "Sem núcleo definido" }
        ],
        "Difícil": [
            { pergunta: "Qual enzima é responsável pela síntese de RNA durante a transcrição?", opcoes: ["RNA polimerase", "DNA polimerase", "Helicase", "Ligase"], resposta: "RNA polimerase" },
            { pergunta: "O que é o ciclo de Krebs e onde ocorre?", opcoes: ["Ciclo de produção de ATP na mitocôndria", "Síntese de proteínas no RE rugoso", "Fotossíntese no cloroplasto", "Digestão no lisossomo"], resposta: "Ciclo de produção de ATP na mitocôndria" },
            { pergunta: "Qual a função da chaperonina?", opcoes: ["Dobrar proteínas corretamente", "Sintetizar DNA", "Degradar lipídios", "Transportar elétrons"], resposta: "Dobrar proteínas corretamente" },
            { pergunta: "O que é apoptose e qual sua importância?", opcoes: ["Morte celular programada", "Divisão celular acelerada", "Mutação genética", "Síntese proteica"], resposta: "Morte celular programada" },
            { pergunta: "Como funciona a bomba de sódio-potássio?", opcoes: ["Transporta 3 Na+ para fora e 2 K+ para dentro", "Transporta 2 Na+ para fora e 3 K+ para dentro", "Transporta íons igualmente", "Não requer ATP"], resposta: "Transporta 3 Na+ para fora e 2 K+ para dentro" },
            { pergunta: "Qual a diferença entre heterocromatina e eucromatina?", opcoes: ["Heterocromatina é condensada", "Eucromatina é inativa", "Heterocromatina é transcrita", "Eucromatina é permanente"], resposta: "Heterocromatina é condensada" },
            { pergunta: "O que são telômeros e qual sua função?", opcoes: ["Protegem as extremidades dos cromossomos", "Ligam os cromossomos", "Produzem ATP", "Sintetizam proteínas"], resposta: "Protegem as extremidades dos cromossomos" },
            { pergunta: "Como ocorre a sinalização celular via receptores acoplados à proteína G?", opcoes: ["Ativação de segundo mensageiro", "Entrada direta na célula", "Fusão com a membrana", "Transcrição imediata"], resposta: "Ativação de segundo mensageiro" },
            { pergunta: "Qual o papel dos microtúbulos no transporte intracelular?", opcoes: ["Atuam como trilhos para vesículas", "Produzem energia", "Sintetizam lipídios", "Degradam proteínas"], resposta: "Atuam como trilhos para vesículas" },
            { pergunta: "O que é o ciclo celular e quais são suas fases principais?", opcoes: ["G1, S, G2 e M", "Mitose, meiose, citocinese", "Transcrição, tradução, replicação", "Interfase, prófase, metáfase"], resposta: "G1, S, G2 e M" }
        ]
    },
    "Genética": {
        "Fácil": [
            { pergunta: "Quem é considerado o pai da genética?", opcoes: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "James Watson"], resposta: "Gregor Mendel" },
            { pergunta: "O que significa a sigla DNA?", opcoes: ["Ácido Desoxirribonucleico", "Ácido Ribonucleico", "Proteína Nuclear", "Nenhuma das anteriores"], resposta: "Ácido Desoxirribonucleico" },
            { pergunta: "O que são genes?", opcoes: ["Unidades de hereditariedade", "Tipos de células", "Organelas celulares", "Moléculas de ATP"], resposta: "Unidades de hereditariedade" },
            { pergunta: "Quantos cromossomos tem uma célula humana normal?", opcoes: ["23", "46", "32", "64"], resposta: "46" },
            { pergunta: "O que é um alelo?", opcoes: ["Versão de um gene", "Tipo de cromossomo", "Célula reprodutiva", "Mutação genética"], resposta: "Versão de um gene" },
            { pergunta: "Homozigoto significa:", opcoes: ["Alelos iguais", "Alelos diferentes", "Sem alelos", "Muitos alelos"], resposta: "Alelos iguais" },
            { pergunta: "Qual a função do RNA mensageiro?", opcoes: ["Leva informação do DNA para os ribossomos", "Faz parte da membrana", "Armazena energia", "Transporta oxigênio"], resposta: "Leva informação do DNA para os ribossomos" },
            { pergunta: "O que é fenótipo?", opcoes: ["Característica observável", "Composição genética", "Tipo de sangue", "Grupo racial"], resposta: "Característica observável" },
            { pergunta: "O que é um genoma?", opcoes: ["Todo o material genético", "Apenas os genes ativos", "Cromossomos sexuais", "DNA mitocondrial"], resposta: "Todo o material genético" },
            { pergunta: "Como se chamam as células reprodutivas?", opcoes: ["Gametas", "Somáticas", "Neuronais", "Epiteliais"], resposta: "Gametas" }
        ],
        "Médio": [
            { pergunta: "O que é um cruzamento-teste?", opcoes: ["Cruzamento com homozigoto recessivo", "Cruzamento entre iguais", "Cruzamento aleatório", "Cruzamento controlado"], resposta: "Cruzamento com homozigoto recessivo" },
            { pergunta: "Qual a primeira lei de Mendel?", opcoes: ["Lei da segregação", "Lei da dominância", "Lei da uniformidade", "Lei da independência"], resposta: "Lei da segregação" },
            { pergunta: "O que é codominância?", opcoes: ["Ambos alelos se expressam", "Um alelo domina outro", "Não há expressão", "Expressão intermediária"], resposta: "Ambos alelos se expressam" },
            { pergunta: "Qual a base química da hereditariedade?", opcoes: ["DNA", "RNA", "Proteínas", "Lipídios"], resposta: "DNA" },
            { pergunta: "O que são mutações gênicas?", opcoes: ["Alterações na sequência de DNA", "Mudanças no fenótipo", "Variações ambientais", "Diferenças entre espécies"], resposta: "Alterações na sequência de DNA" },
            { pergunta: "O que é um caráter ligado ao sexo?", opcoes: ["Gene no cromossomo X ou Y", "Gene autossômico", "Gene mitocondrial", "Gene recessivo"], resposta: "Gene no cromossomo X ou Y" },
            { pergunta: "Qual a diferença entre DNA e RNA?", opcoes: ["DNA tem timina, RNA tem uracila", "DNA é fita simples", "RNA é mais estável", "DNA não tem açúcar"], resposta: "DNA tem timina, RNA tem uracila" },
            { pergunta: "O que é herança quantitativa?", opcoes: ["Vários genes atuam num caráter", "Um gene um caráter", "Herança ligada ao sexo", "Herança mitocondrial"], resposta: "Vários genes atuam num caráter" },
            { pergunta: "Como se chama a cópia do DNA?", opcoes: ["Replicação", "Transcrição", "Tradução", "Mutação"], resposta: "Replicação" },
            { pergunta: "O que é um cariótipo?", opcoes: ["Conjunto de cromossomos de uma célula", "Sequência de DNA", "Tipo sanguíneo", "Grupo de genes"], resposta: "Conjunto de cromossomos de uma célula" }
        ],
        "Difícil": [
            { pergunta: "O que é epistasia e como funciona?", opcoes: ["Um gene inibe a expressão de outro", "Dois genes se complementam", "Herança ligada ao sexo", "Expressão conjunta"], resposta: "Um gene inibe a expressão de outro" },
            { pergunta: "Como funciona a técnica de PCR?", opcoes: ["Amplifica sequências de DNA", "Sequencia DNA", "Corta DNA", "Clona genes"], resposta: "Amplifica sequências de DNA" },
            { pergunta: "O que são transposons?", opcoes: ["Elementos genéticos móveis", "Genes estruturais", "Sequências regulatórias", "Intrões"], resposta: "Elementos genéticos móveis" },
            { pergunta: "Qual a importância da enzima transcriptase reversa?", opcoes: ["Sintetiza DNA a partir de RNA", "Replica DNA", "Traduz RNA", "Repara DNA"], resposta: "Sintetiza DNA a partir de RNA" },
            { pergunta: "O que é imprinting genômico?", opcoes: ["Expressão dependente da origem parental", "Mutação espontânea", "Recombinação genética", "Duplicação gênica"], resposta: "Expressão dependente da origem parental" },
            { pergunta: "Como funcionam os mecanismos de reparo do DNA?", opcoes: ["Corrigem erros na replicação", "Produzem mutações", "Inativam genes", "Ativam oncogenes"], resposta: "Corrigem erros na replicação" },
            { pergunta: "O que são microssatélites e sua aplicação?", opcoes: ["Sequências repetitivas usadas em DNA fingerprinting", "Genes codificantes", "Intrões", "Exões"], resposta: "Sequências repetitivas usadas em DNA fingerprinting" },
            { pergunta: "Qual a diferença entre mutação silenciosa, sem sentido e com sentido?", opcoes: ["Afetam diferentes códons", "Ocorrem em genes diferentes", "São reparadas diferentemente", "Afetam apenas RNA"], resposta: "Afetam diferentes códons" },
            { pergunta: "O que é splicing alternativo?", opcoes: ["Geração de múltiplos RNAs a partir de um gene", "Reparo de DNA", "Recombinação genética", "Transposição"], resposta: "Geração de múltiplos RNAs a partir de um gene" },
            { pergunta: "Como a metilação do DNA regula a expressão gênica?", opcoes: ["Geralmente inativa genes", "Ativa genes", "Causa mutações", "Repara danos"], resposta: "Geralmente inativa genes" }
        ]
    },
    "Ecologia": {
        "Fácil": [
            { pergunta: "O que é um ecossistema?", opcoes: ["Apenas os seres vivos de um local", "Apenas os fatores não-vivos", "A interação entre seres vivos e o ambiente", "Uma cadeia alimentar"], resposta: "A interação entre seres vivos e o ambiente" },
            { pergunta: "O que é uma cadeia alimentar?", opcoes: ["Sequência de quem come quem", "Lista de animais", "Grupo de plantas", "Tipo de bioma"], resposta: "Sequência de quem come quem" },
            { pergunta: "Qual o papel dos produtores em um ecossistema?", opcoes: ["Produzem alimento via fotossíntese", "Decompoem matéria", "Consomem produtores", "Controlam populações"], resposta: "Produzem alimento via fotossíntese" },
            { pergunta: "O que são consumidores primários?", opcoes: ["Animais que comem plantas", "Animais que comem outros animais", "Plantas", "Decompositores"], resposta: "Animais que comem plantas" },
            { pergunta: "O que é biodiversidade?", opcoes: ["Variedade de vida na Terra", "Apenas número de espécies", "Apenas plantas", "Animais em extinção"], resposta: "Variedade de vida na Terra" },
            { pergunta: "O que é fotossíntese?", opcoes: ["Processo que produz alimento nas plantas", "Respiração das plantas", "Digestão animal", "Ciclo da água"], resposta: "Processo que produz alimento nas plantas" },
            { pergunta: "Qual a importância das abelhas no ecossistema?", opcoes: ["Polinização", "Produção de mel", "Controle de pragas", "Decomposição"], resposta: "Polinização" },
            { pergunta: "O que é um bioma?", opcoes: ["Grande comunidade de plantas e animais", "Pequeno ecossistema", "Cadeia alimentar", "Grupo de decompositores"], resposta: "Grande comunidade de plantas e animais" },
            { pergunta: "O que são espécies em extinção?", opcoes: ["Espécies com risco de desaparecer", "Espécies novas", "Espécies dominantes", "Espécies invasoras"], resposta: "Espécies com risco de desaparecer" },
            { pergunta: "O que é reciclagem na natureza?", opcoes: ["Decompositores transformam matéria", "Plantas fazem fotossíntese", "Animais se alimentam", "Água evapora"], resposta: "Decompositores transformam matéria" }
        ],
        "Médio": [
            { pergunta: "O que é sucessão ecológica?", opcoes: ["Mudança nas comunidades ao longo do tempo", "Cadeia alimentar", "Ciclo de nutrientes", "Relação entre espécies"], resposta: "Mudança nas comunidades ao longo do tempo" },
            { pergunta: "Qual a diferença entre habitat e nicho ecológico?", opcoes: ["Habitat é onde vive, nicho é o papel", "São a mesma coisa", "Habitat é o papel, nicho é onde vive", "Ambos são locais"], resposta: "Habitat é onde vive, nicho é o papel" },
            { pergunta: "O que é mutualismo?", opcoes: ["Relação onde ambos se beneficiam", "Um beneficia, outro é prejudicado", "Um beneficia, outro não é afetado", "Competição por recursos"], resposta: "Relação onde ambos se beneficiam" },
            { pergunta: "Como funciona o ciclo do carbono?", opcoes: ["CO2 é fixado por plantas e liberado na respiração", "Só envolve plantas", "Só envolve animais", "Não envolve a atmosfera"], resposta: "CO2 é fixado por plantas e liberado na respiração" },
            { pergunta: "O que é eutrofização?", opcoes: ["Excesso de nutrientes na água", "Falta de oxigênio no ar", "Desertificação", "Diminuição de espécies"], resposta: "Excesso de nutrientes na água" },
            { pergunta: "Qual o impacto do desmatamento?", opcoes: ["Perda de biodiversidade", "Aumento de oxigênio", "Mais chuvas", "Solo mais fértil"], resposta: "Perda de biodiversidade" },
            { pergunta: "O que são espécies pioneiras?", opcoes: ["Primeiras a colonizar áreas", "Espécies raras", "Predadores topo", "Decompositores"], resposta: "Primeiras a colonizar áreas" },
            { pergunta: "Como a camada de ozônio protege a Terra?", opcoes: ["Filtra radiação UV", "Aquece o planeta", "Produz oxigênio", "Retém CO2"], resposta: "Filtra radiação UV" },
            { pergunta: "O que é bioacumulação?", opcoes: ["Acúmulo de substâncias nos organismos", "Acúmulo no solo", "Dispersão de nutrientes", "Ciclo da água"], resposta: "Acúmulo de substâncias nos organismos" },
            { pergunta: "O que é sustentabilidade?", opcoes: ["Usar recursos sem comprometer o futuro", "Explorar ao máximo", "Proteger apenas animais", "Ignorar desenvolvimento"], resposta: "Usar recursos sem comprometer o futuro" }
        ],
        "Difícil": [
            { pergunta: "O que é resiliência ecológica?", opcoes: ["Capacidade de recuperação após perturbação", "Número de espécies", "Tamanho do ecossistema", "Produtividade primária"], resposta: "Capacidade de recuperação após perturbação" },
            { pergunta: "Como funcionam os serviços ecossistêmicos?", opcoes: ["Benefícios que a natureza fornece aos humanos", "Apenas alimentos", "Apenas água", "Apenas ar puro"], resposta: "Benefícios que a natureza fornece aos humanos" },
            { pergunta: "O que é teoria da biogeografia de ilhas?", opcoes: ["Relaciona tamanho e isolamento com número de espécies", "Só sobre ilhas oceânicas", "Sobre migração animal", "Sobre formação de ilhas"], resposta: "Relaciona tamanho e isolamento com número de espécies" },
            { pergunta: "Qual a diferença entre resistência e resiliência em ecologia?", opcoes: ["Resistência é resistir a mudanças, resiliência é recuperar", "São sinônimos", "Resistência é recuperar", "Resiliência é prevenir"], resposta: "Resistência é resistir a mudanças, resiliência é recuperar" },
            { pergunta: "O que é um ecótono e por que é importante?", opcoes: ["Transição entre ecossistemas com alta biodiversidade", "Centro de um bioma", "Área desertificada", "Ecossistema isolado"], resposta: "Transição entre ecossistemas com alta biodiversidade" },
            { pergunta: "Como a fragmentação de habitats afeta as espécies?", opcoes: ["Isola populações e reduz diversidade genética", "Aumenta a biodiversidade", "Não tem efeito", "Só afeta plantas"], resposta: "Isola populações e reduz diversidade genética" },
            { pergunta: "O que é sucessão primária e secundária?", opcoes: ["Primária em áreas sem vida, secundária após distúrbio", "São iguais", "Primária mais rápida", "Secundária sem solo"], resposta: "Primária em áreas sem vida, secundária após distúrbio" },
            { pergunta: "Como o efeito de borda altera ecossistemas?", opcoes: ["Muda microclima e aumenta espécies generalistas", "Não altera", "Só afeta plantas", "Aumenta espécies especialistas"], resposta: "Muda microclima e aumenta espécies generalistas" },
            { pergunta: "O que é capacidade de suporte de um ambiente?", opcoes: ["Máxima população que o ambiente sustenta", "Número de espécies", "Taxa de natalidade", "Taxa de mortalidade"], resposta: "Máxima população que o ambiente sustenta" },
            { pergunta: "Como as mudanças climáticas afetam a fenologia das espécies?", opcoes: ["Alteram tempos de floração e migração", "Não afetam", "Só afetam animais", "Só afetam plantas"], resposta: "Alteram tempos de floração e migração" }
        ]
    },
    "Fisiologia Humana": {
        "Fácil": [
            { pergunta: "Qual órgão bombeia sangue pelo corpo?", opcoes: ["Coração", "Pulmão", "Fígado", "Cérebro"], resposta: "Coração" },
            { pergunta: "Qual o principal órgão do sistema respiratório?", opcoes: ["Pulmões", "Coração", "Estômago", "Rins"], resposta: "Pulmões" },
            { pergunta: "Quantos litros de sangue tem um adulto em média?", opcoes: ["5-6 litros", "2-3 litros", "10-12 litros", "1 litro"], resposta: "5-6 litros" },
            { pergunta: "O que é digestão?", opcoes: ["Quebra dos alimentos", "Circulação do sangue", "Respiração", "Excreção"], resposta: "Quebra dos alimentos" },
            { pergunta: "Qual órgão filtra o sangue?", opcoes: ["Rins", "Coração", "Pulmões", "Estômago"], resposta: "Rins" },
            { pergunta: "O que são neurônios?", opcoes: ["Células nervosas", "Células sanguíneas", "Células musculares", "Células ósseas"], resposta: "Células nervosas" },
            { pergunta: "Qual a função dos ossos?", opcoes: ["Sustentar o corpo", "Bombear sangue", "Respirar", "Digerir"], resposta: "Sustentar o corpo" },
            { pergunta: "O que é a pele?", opcoes: ["Maior órgão do corpo", "Menor órgão", "Tipo de músculo", "Tipo de osso"], resposta: "Maior órgão do corpo" },
            { pergunta: "Qual hormônio controla o açúcar no sangue?", opcoes: ["Insulina", "Adrenalina", "Estrogênio", "Testosterona"], resposta: "Insulina" },
            { pergunta: "O que é anticorpo?", opcoes: ["Proteína que combate doenças", "Tipo de célula sanguínea", "Hormônio", "Nutriente"], resposta: "Proteína que combate doenças" }
        ],
        "Médio": [
            { pergunta: "Qual a diferença entre artéria e veia?", opcoes: ["Artéria leva sangue do coração, veia traz", "Veia leva sangue do coração", "Ambas são iguais", "Artéria tem válvulas"], resposta: "Artéria leva sangue do coração, veia traz" },
            { pergunta: "O que é sinapse?", opcoes: ["Comunicação entre neurônios", "Contração muscular", "Digestão", "Respiração"], resposta: "Comunicação entre neurônios" },
            { pergunta: "Qual a função das plaquetas?", opcoes: ["Coagulação sanguínea", "Transporte de oxigênio", "Defesa imunológica", "Produção de energia"], resposta: "Coagulação sanguínea" },
            { pergunta: "O que é homeostase?", opcoes: ["Equilíbrio interno do corpo", "Crescimento celular", "Digestão de proteínas", "Produção hormonal"], resposta: "Equilíbrio interno do corpo" },
            { pergunta: "Qual glândula é conhecida como 'mestra' do sistema endócrino?", opcoes: ["Hipófise", "Tireoide", "Adrenal", "Pâncreas"], resposta: "Hipófise" },
            { pergunta: "O que é peristaltismo?", opcoes: ["Movimento do tubo digestivo", "Batimento cardíaco", "Respiração pulmonar", "Contração muscular"], resposta: "Movimento do tubo digestivo" },
            { pergunta: "Qual a função da bile?", opcoes: ["Emulsionar gorduras", "Digerir proteínas", "Absorver água", "Produzir insulina"], resposta: "Emulsionar gorduras" },
            { pergunta: "O que são linfócitos?", opcoes: ["Células de defesa do sangue", "Células de transporte de oxigênio", "Células de coagulação", "Células nervosas"], resposta: "Células de defesa do sangue" },
            { pergunta: "Qual hormônio é produzido em situações de estresse?", opcoes: ["Adrenalina", "Insulina", "Estrogênio", "Melatonina"], resposta: "Adrenalina" },
            { pergunta: "O que é mioglobina?", opcoes: ["Proteína que armazena oxigênio nos músculos", "Hormônio muscular", "Tipo de célula muscular", "Enzima digestiva"], resposta: "Proteína que armazena oxigênio nos músculos" }
        ],
        "Difícil": [
            { pergunta: "Como funciona o sistema renina-angiotensina-aldosterona?", opcoes: ["Regula pressão arterial e volume sanguíneo", "Controla glicemia", "Regula temperatura", "Controla respiração"], resposta: "Regula pressão arterial e volume sanguíneo" },
            { pergunta: "O que é potencial de ação em neurônios?", opcoes: ["Despolarização que transmite impulso nervoso", "Repouso da célula", "Sinapse química", "Produção de neurotransmissores"], resposta: "Despolarização que transmite impulso nervoso" },
            { pergunta: "Como ocorre a troca gasosa nos alvéolos pulmonares?", opcoes: ["Difusão simples por gradiente de concentração", "Transporte ativo", "Osmose", "Difusão facilitada"], resposta: "Difusão simples por gradiente de concentração" },
            { pergunta: "Qual a diferença entre imunidade inata e adaptativa?", opcoes: ["Inata é geral, adaptativa é específica", "Adaptativa é inespecífica", "São iguais", "Inata usa linfócitos"], resposta: "Inata é geral, adaptativa é específica" },
            { pergunta: "Como os rins regulam o equilíbrio ácido-base?", opcoes: ["Excretando íons H+ e reabsorvendo bicarbonato", "Produzindo insulina", "Filtrando proteínas", "Secretando adrenalina"], resposta: "Excretando íons H+ e reabsorvendo bicarbonato" },
            { pergunta: "O que é o ciclo de Cori?", opcoes: ["Reciclagem de lactato no fígado", "Ciclo cardíaco", "Ciclo respiratório", "Ciclo menstrual"], resposta: "Reciclagem de lactato no fígado" },
            { pergunta: "Como funciona a contração muscular no nível molecular?", opcoes: ["Deslizamento de actina e miosina", "Bomba de sódio-potássio", "Difusão de oxigênio", "Sinapse elétrica"], resposta: "Deslizamento de actina e miosina" },
            { pergunta: "Qual o papel do sistema complemento na imunidade?", opcoes: ["Cascata de proteínas que auxilia na fagocitose", "Produção de anticorpos", "Memória imunológica", "Produção de citocinas"], resposta: "Cascata de proteínas que auxilia na fagocitose" },
            { pergunta: "O que é ejeção de sódio fracional e sua importância?", opcoes: ["Medida da função renal", "Medida da função cardíaca", "Medida da função hepática", "Medida da função pulmonar"], resposta: "Medida da função renal" },
            { pergunta: "Como os hormônios tireoidianos regulam o metabolismo?", opcoes: ["Aumentam taxa metabólica basal", "Diminuem metabolismo", "Só afetam crescimento", "Só afetam reprodução"], resposta: "Aumentam taxa metabólica basal" }
        ]
    },
    "Evolução": {
        "Fácil": [
            { pergunta: "Quem propôs a teoria da evolução por seleção natural?", opcoes: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "Jean-Baptiste Lamarck"], resposta: "Charles Darwin" },
            { pergunta: "O que é adaptação?", opcoes: ["Característica que aumenta a sobrevivência", "Mutação aleatória", "Comportamento aprendido", "Doença genética"], resposta: "Característica que aumenta a sobrevivência" },
            { pergunta: "O que é fóssil?", opcoes: ["Restos preservados de seres antigos", "Rocha comum", "Animal vivo", "Planta atual"], resposta: "Restos preservados de seres antigos" },
            { pergunta: "O que significa 'sobrevivência do mais apto'?", opcoes: ["Organismos mais adaptados deixam mais descendentes", "Os fortes matam os fracos", "Só os grandes sobrevivem", "Competição constante"], resposta: "Organismos mais adaptados deixam mais descendentes" },
            { pergunta: "O que é seleção natural?", opcoes: ["Natureza 'seleciona' os mais adaptados", "Criação de novas espécies", "Extinção em massa", "Mutação induzida"], resposta: "Natureza 'seleciona' os mais adaptados" },
            { pergunta: "O que são espécies?", opcoes: ["Grupos que podem cruzar entre si", "Qualquer grupo de animais", "Animais do mesmo tamanho", "Plantas da mesma cor"], resposta: "Grupos que podem cruzar entre si" },
            { pergunta: "O que é ancestral comum?", opcoes: ["Espécie da qual outras evoluíram", "Fóssil mais antigo", "Animal extinto", "Planta rara"], resposta: "Espécie da qual outras evoluíram" },
            { pergunta: "O que é variação genética?", opcoes: ["Diferenças no DNA entre indivíduos", "Todas são iguais", "Só entre espécies", "Só em humanos"], resposta: "Diferenças no DNA entre indivíduos" },
            { pergunta: "O que é tempo geológico?", opcoes: ["Escala de tempo da história da Terra", "Duração do dia", "Ano terrestre", "Tempo de vida humano"], resposta: "Escala de tempo da história da Terra" },
            { pergunta: "O que é registro fóssil?", opcoes: ["Coleção de todos os fósseis conhecidos", "Livro sobre evolução", "Teoria evolutiva", "Museu de história natural"], resposta: "Coleção de todos os fósseis conhecidos" }
        ],
        "Médio": [
            { pergunta: "Qual a diferença entre evolução e especiação?", opcoes: ["Evolução é mudança, especiação é formação de espécies", "São sinônimos", "Especiação é mais lenta", "Evolução só em animais"], resposta: "Evolução é mudança, especiação é formação de espécies" },
            { pergunta: "O que é deriva genética?", opcoes: ["Mudança aleatória nas frequências gênicas", "Seleção natural", "Mutação direcionada", "Migração planejada"], resposta: "Mudança aleatória nas frequências gênicas" },
            { pergunta: "O que é seleção sexual?", opcoes: ["Preferência por parceiros com certas características", "Competição por comida", "Luta pela sobrevivência", "Seleção artificial"], resposta: "Preferência por parceiros com certas características" },
            { pergunta: "O que são órgãos homólogos?", opcoes: ["Estruturas com mesma origem embrionária", "Funções iguais", "Só em humanos", "Estruturas sem relação"], resposta: "Estruturas com mesma origem embrionária" },
            { pergunta: "O que é radiocarbono?", opcoes: ["Método de datação de fósseis", "Tipo de fóssil", "Era geológica", "Teoria evolutiva"], resposta: "Método de datação de fósseis" },
            { pergunta: "O que é coevolução?", opcoes: ["Duas espécies evoluem em conjunto", "Evolução isolada", "Extinção mútua", "Competição constante"], resposta: "Duas espécies evoluem em conjunto" },
            { pergunta: "O que é equilíbrio pontuado?", opcoes: ["Evolução com longos períodos estáveis e mudanças rápidas", "Evolução constante e lenta", "Evolução apenas por mutações", "Extinção em massa"], resposta: "Evolução com longos períodos estáveis e mudanças rápidas" },
            { pergunta: "O que é evolução convergente?", opcoes: ["Espécies diferentes desenvolvem características similares", "Mesma espécie diverge", "Evolução reversa", "Extinção convergente"], resposta: "Espécies diferentes desenvolvem características similares" },
            { pergunta: "O que é pool gênico?", opcoes: ["Todos os genes de uma população", "Genes de um indivíduo", "Genes mutantes", "Genes expressos"], resposta: "Todos os genes de uma população" },
            { pergunta: "O que é isolamento reprodutivo?", opcoes: ["Barreira que impede cruzamento entre espécies", "Falta de parceiros", "Doença genética", "Competição"], resposta: "Barreira que impede cruzamento entre espécies" }
        ],
        "Difícil": [
            { pergunta: "O que é teoria neutralista da evolução molecular?", opcoes: ["Muitas mutações são neutras e fixadas por deriva", "Todas as mutações são adaptativas", "Não há mutações neutras", "Seleção natural é sempre forte"], resposta: "Muitas mutações são neutras e fixadas por deriva" },
            { pergunta: "Como funciona a datação por potássio-argônio?", opcoes: ["Data rochas vulcânicas com base no decaimento radioativo", "Data fósseis diretamente", "Usa carbono-14", "Só para materiais orgânicos"], resposta: "Data rochas vulcânicas com base no decaimento radioativo" },
            { pergunta: "O que é seleção em múltiplos níveis?", opcoes: ["Seleção atua em genes, indivíduos e grupos", "Só em indivíduos", "Só em populações", "Só em espécies"], resposta: "Seleção atua em genes, indivíduos e grupos" },
            { pergunta: "O que é evolução por transposons?", opcoes: ["Elementos genéticos móveis que podem causar evolução", "Só causa doenças", "Não afeta evolução", "Só em plantas"], resposta: "Elementos genéticos móveis que podem causar evolução" },
            { pergunta: "Como a epigenética se relaciona com a evolução?", opcoes: ["Mudanças hereditárias sem alteração no DNA", "Só afeta indivíduos", "Não é hereditária", "Substitui mutações"], resposta: "Mudanças hereditárias sem alteração no DNA" },
            { pergunta: "O que é evolução paralela?", opcoes: ["Espécies relacionadas evoluem traços similares independentemente", "Espécies não relacionadas", "Evolução reversa", "Extinção paralela"], resposta: "Espécies relacionadas evoluem traços similares independentemente" },
            { pergunta: "Como a teoria endossimbiótica explica a origem das células eucarióticas?", opcoes: ["Mitocôndrias e cloroplastos eram bactérias independentes", "Todos os organelos surgiram do núcleo", "Por mutações aleatórias", "Por seleção artificial"], resposta: "Mitocôndrias e cloroplastos eram bactérias independentes" },
            { pergunta: "O que é relógio molecular e como é usado?", opcoes: ["Usa taxas de mutação para estimar tempo de divergência", "Data fósseis", "Mede adaptação", "Avalia seleção natural"], resposta: "Usa taxas de mutação para estimar tempo de divergência" },
            { pergunta: "O que é efeito do fundador na evolução?", opcoes: ["Pequeno grupo inicia nova população com genética diferente", "Grande migração", "Extinção local", "Seleção artificial"], resposta: "Pequeno grupo inicia nova população com genética diferente" },
            { pergunta: "Como a teoria do gene egoísta explica a evolução?", opcoes: ["Genes 'buscam' se replicar, organismos são veículos", "Organismos são o foco", "Só em humanos", "Não considera seleção"], resposta: "Genes 'buscam' se replicar, organismos são veículos" }
        ]
    },
    "Microbiologia": {
        "Fácil": [
            { pergunta: "O que são bactérias?", opcoes: ["Seres unicelulares procarióticos", "Seres multicelulares", "Fungos microscópicos", "Vírus"], resposta: "Seres unicelulares procarióticos" },
            { pergunta: "O que são vírus?", opcoes: ["Agentes infecciosos que precisam de hospedeiro", "Bactérias pequenas", "Fungos patogênicos", "Protozoários"], resposta: "Agentes infecciosos que precisam de hospedeiro" },
            { pergunta: "O que é uma vacina?", opcoes: ["Prepara o sistema imune contra doenças", "Antibiótico", "Vitamina", "Hormônio"], resposta: "Prepara o sistema imune contra doenças" },
            { pergunta: "O que é antibiótico?", opcoes: ["Medicamento que mata bactérias", "Mata vírus", "Mata fungos", "Fortalecimento imune"], resposta: "Medicamento que mata bactérias" },
            { pergunta: "O que são fungos?", opcoes: ["Seres eucarióticos como leveduras e cogumelos", "Bactérias", "Vírus", "Protozoários"], resposta: "Seres eucarióticos como leveduras e cogumelos" },
            { pergunta: "O que é fermentação?", opcoes: ["Processo usado por leveduras para produzir álcool", "Respiração aeróbica", "Fotossíntese", "Digestão"], resposta: "Processo usado por leveduras para produzir álcool" },
            { pergunta: "O que é penicilina?", opcoes: ["Primeiro antibiótico descoberto", "Tipo de vírus", "Tipo de fungo", "Vacina"], resposta: "Primeiro antibiótico descoberto" },
            { pergunta: "O que são protozoários?", opcoes: ["Seres unicelulares eucarióticos", "Bactérias grandes", "Vírus complexos", "Fungos unicelulares"], resposta: "Seres unicelulares eucarióticos" },
            { pergunta: "O que é pasteurização?", opcoes: ["Processo de aquecer para matar microrganismos", "Congelamento", "Radiação", "Filtração"], resposta: "Processo de aquecer para matar microrganismos" },
            { pergunta: "O que é microbioma?", opcoes: ["Comunidade de microrganismos em um ambiente", "Um tipo de bactéria", "Doença microbiana", "Antibiótico natural"], resposta: "Comunidade de microrganismos em um ambiente" }
        ],
        "Médio": [
            { pergunta: "Qual a diferença entre bactéria Gram-positiva e Gram-negativa?", opcoes: ["Parede celular diferente", "Tamanho diferente", "Forma diferente", "Movimento diferente"], resposta: "Parede celular diferente" },
            { pergunta: "O que é resistência bacteriana?", opcoes: ["Bactérias tornam-se imunes a antibióticos", "Bactérias mais fortes", "Bactérias maiores", "Bactérias mais rápidas"], resposta: "Bactérias tornam-se imunes a antibióticos" },
            { pergunta: "O que são bacteriófagos?", opcoes: ["Vírus que infectam bactérias", "Bactérias grandes", "Anticorpos", "Antibióticos"], resposta: "Vírus que infectam bactérias" },
            { pergunta: "O que é cultura bacteriana?", opcoes: ["Crescimento de bactérias em meio artificial", "Tipo de bactéria", "Doença bacteriana", "Antibiótico"], resposta: "Crescimento de bactérias em meio artificial" },
            { pergunta: "Como os vírus se reproduzem?", opcoes: ["Usando a maquinaria da célula hospedeira", "Divisão binária", "Esporos", "Fermentação"], resposta: "Usando a maquinaria da célula hospedeira" },
            { pergunta: "O que são esporos bacterianos?", opcoes: ["Formas de resistência em condições adversas", "Formas reprodutivas", "Toxinas", "Anticorpos"], resposta: "Formas de resistência em condições adversas" },
            { pergunta: "O que é antígeno?", opcoes: ["Substância que desencadeia resposta imune", "Anticorpo", "Antibiótico", "Vacina"], resposta: "Substância que desencadeia resposta imune" },
            { pergunta: "O que é microbiota intestinal?", opcoes: ["Bactérias benéficas no intestino", "Bactérias patogênicas", "Fungos intestinais", "Vírus digestivos"], resposta: "Bactérias benéficas no intestino" },
            { pergunta: "O que são príons?", opcoes: ["Proteínas infectantes que causam doenças", "Vírus pequenos", "Bactérias especiais", "Fungos patogênicos"], resposta: "Proteínas infectantes que causam doenças" },
            { pergunta: "O que é bioprospecção microbiana?", opcoes: ["Busca de microrganismos com aplicações úteis", "Estudo de doenças", "Produção de vacinas", "Cultura de bactérias"], resposta: "Busca de microrganismos com aplicações úteis" }
        ],
        "Difícil": [
            { pergunta: "Como funcionam os mecanismos de resistência a antibióticos em bactérias?", opcoes: ["Enzimas que degradam antibióticos, bombas de efluxo", "Só mutação", "Só transferência horizontal", "Só esporulação"], resposta: "Enzimas que degradam antibióticos, bombas de efluxo" },
            { pergunta: "O que é ciclo lítico e lisogênico em bacteriófagos?", opcoes: ["Lítico destrói a célula, lisogênico integra ao genoma", "Ambos destroem", "Ambos integram", "São iguais"], resposta: "Lítico destrói a célula, lisogênico integra ao genoma" },
            { pergunta: "Como ocorre a transferência horizontal de genes em bactérias?", opcoes: ["Conjugação, transformação, transdução", "Só divisão", "Só mutação", "Só recombinação"], resposta: "Conjugação, transformação, transdução" },
            { pergunta: "O que é quorum sensing em bactérias?", opcoes: ["Comunicação bacteriana por moléculas sinalizadoras", "Reprodução", "Movimento", "Resistência"], resposta: "Comunicação bacteriana por moléculas sinalizadoras" },
            { pergunta: "Como os biofilmes bacterianos se formam e sua importância?", opcoes: ["Comunidades aderidas a superfícies, mais resistentes", "Bactérias planctônicas", "Cultura líquida", "Esporos"], resposta: "Comunidades aderidas a superfícies, mais resistentes" },
            { pergunta: "O que é terapia fágica?", opcoes: ["Uso de bacteriófagos para tratar infecções", "Uso de antibióticos", "Uso de vacinas", "Uso de anticorpos"], resposta: "Uso de bacteriófagos para tratar infecções" },
            { pergunta: "Como os retrovírus como HIV se replicam?", opcoes: ["Usam transcriptase reversa para integrar DNA ao hospedeiro", "Divisão direta", "Como bactérias", "Como fungos"], resposta: "Usam transcriptase reversa para integrar DNA ao hospedeiro" },
            { pergunta: "O que é microbioma humano e seu papel na saúde?", opcoes: ["Microrganismos que vivem no corpo, auxiliam digestão, imunidade", "Só causam doenças", "São insignificantes", "Só na pele"], resposta: "Microrganismos que vivem no corpo, auxiliam digestão, imunidade" },
            { pergunta: "O que são archaea e como diferem de bactérias?", opcoes: ["Domínio distinto, diferenças na parede celular e membrana", "São iguais", "Subgrupo de bactérias", "Tipo de fungo"], resposta: "Domínio distinto, diferenças na parede celular e membrana" },
            { pergunta: "Como a engenharia genética é aplicada em microrganismos?", opcoes: ["Produção de insulina, vacinas, enzimas industriais", "Só pesquisa", "Só para doenças", "Não é aplicada"], resposta: "Produção de insulina, vacinas, enzimas industriais" }
        ]
    }
};

// Sistema de Conquistas Expandido
const conquistas = {
    primeiraVitoria: { titulo: "Iniciante Biológico", icone: "🌱", descricao: "Vença seu primeiro quiz.", desbloqueada: false },
    expertGenetica: { titulo: "Mestre da Genética", icone: "🧬", descricao: "Acerte todas as perguntas de um quiz de Genética no nível Difícil.", desbloqueada: false },
    dezAcertos: { titulo: "10 Acertos Consecutivos", icone: "🎯", descricao: "Acerte 10 perguntas seguidas.", desbloqueada: false, contador: 0 },
    mestreCelular: { titulo: "Mestre Celular", icone: "🔬", descricao: "Complete todos os níveis de Biologia Celular.", desbloqueada: false },
    ecologista: { titulo: "Ecologista", icone: "🌿", descricao: "Acerte 90% das questões de Ecologia.", desbloqueada: false },
    fisiologista: { titulo: "Fisiologista", icone: "❤️", descricao: "Complete um quiz de Fisiologia Humana sem errar.", desbloqueada: false },
    evolucionista: { titulo: "Evolucionista", icone: "🦖", descricao: "Acerte todas as questões de Evolução no nível Médio.", desbloqueada: false },
    microbiologista: { titulo: "Microbiologista", icone: "🦠", descricao: "Complete 3 quizzes de Microbiologia.", desbloqueada: false, contador: 0 },
    powerUpMaster: { titulo: "Mestre de Power-ups", icone: "⚡", descricao: "Use todos os power-ups em um único quiz.", desbloqueada: false },
    pontuacaoAlta: { titulo: "Alta Pontuação", icone: "🏆", descricao: "Atinja 200 pontos em um único quiz.", desbloqueada: false },
    rapido: { titulo: "Rápido e Preciso", icone: "⏱️", descricao: "Responda 5 perguntas em menos de 10 segundos cada.", desbloqueada: false, contador: 0 },
    colecionador: { titulo: "Colecionador", icone: "📚", descricao: "Jogue em todas as 6 matérias.", desbloqueada: false, contador: 0 }
};

// Carregar progresso salvo
function carregarProgresso() {
    const progressoSalvo = JSON.parse(localStorage.getItem('bioquiz_conquistas'));
    if (progressoSalvo) {
        Object.keys(progressoSalvo).forEach(key => {
            if (conquistas[key]) {
                conquistas[key] = progressoSalvo[key];
            }
        });
    }
}

// Salvar progresso
function salvarProgresso() {
    localStorage.setItem('bioquiz_conquistas', JSON.stringify(conquistas));
}

// Navegação entre Telas
function abrirTela(idTela) {
    document.querySelectorAll('.tela').forEach(tela => {
        tela.style.display = 'none';
    });
    document.getElementById(idTela).style.display = 'block';
    
    // Atualizar a matéria selecionada na tela de dificuldade
    if (idTela === 'tela-dificuldade' && materiaSelecionada) {
        document.getElementById('materia-selecionada').textContent = materiaSelecionada;
    }
}

// Seleção de Matéria
function selecionarMateria(materia) {
    materiaSelecionada = materia;
    abrirTela('tela-dificuldade');
}

// Iniciar Jogo
function iniciarJogo(dificuldade) {
    dificuldadeSelecionada = dificuldade;
    pontuacao = 0;
    perguntaAtual = 0;
    acertos = 0;
    
    // Resetar power-ups
    powerUps = {
        "5050": { disponivel: 2, usado: 0 },
        "pular": { disponivel: 3, usado: 0 },
        "tempo": { disponivel: 1, usado: 0 }
    };
    
    // Atualizar contadores de power-ups
    document.getElementById('contador-5050').textContent = powerUps["5050"].disponivel;
    document.getElementById('contador-pular').textContent = powerUps["pular"].disponivel;
    document.getElementById('contador-tempo').textContent = powerUps["tempo"].disponivel;
    
    // Verificar se há perguntas para a combinação selecionada
    if (!bancoPerguntas[materiaSelecionada] || !bancoPerguntas[materiaSelecionada][dificuldade]) {
        alert("Não há perguntas para esta combinação de matéria e dificuldade!");
        abrirTela('tela-inicial');
        return;
    }
    
    perguntas = embaralharArray([...bancoPerguntas[materiaSelecionada][dificuldade]]);
    totalPerguntas = perguntas.length;
    
    // Atualizar cabeçalho do quiz
    document.getElementById('materia-atual').textContent = materiaSelecionada;
    document.getElementById('dificuldade-atual').textContent = dificuldade;
    
    // Ajustar cores dos badges
    const materiaBadge = document.getElementById('materia-atual');
    const dificuldadeBadge = document.getElementById('dificuldade-atual');
    
    // Cor da matéria
    if (materiaSelecionada === "Biologia Celular") materiaBadge.style.backgroundColor = "rgba(56, 142, 60, 0.1)";
    else if (materiaSelecionada === "Genética") materiaBadge.style.backgroundColor = "rgba(123, 31, 162, 0.1)";
    else if (materiaSelecionada === "Ecologia") materiaBadge.style.backgroundColor = "rgba(76, 175, 80, 0.1)";
    else if (materiaSelecionada === "Fisiologia Humana") materiaBadge.style.backgroundColor = "rgba(211, 47, 47, 0.1)";
    else if (materiaSelecionada === "Evolução") materiaBadge.style.backgroundColor = "rgba(255, 143, 0, 0.1)";
    else if (materiaSelecionada === "Microbiologia") materiaBadge.style.backgroundColor = "rgba(0, 151, 167, 0.1)";
    
    // Cor da dificuldade
    if (dificuldade === "Fácil") dificuldadeBadge.style.backgroundColor = "rgba(76, 175, 80, 0.1)";
    else if (dificuldade === "Médio") dificuldadeBadge.style.backgroundColor = "rgba(255, 152, 0, 0.1)";
    else if (dificuldade === "Difícil") dificuldadeBadge.style.backgroundColor = "rgba(244, 67, 54, 0.1)";
    
    document.getElementById('pontuacao').innerHTML = `<i class="fas fa-star"></i> Pontos: 0`;
    abrirTela('tela-quiz');
    mostrarPergunta();
}

// Mostrar Pergunta
function mostrarPergunta() {
    if (perguntaAtual < perguntas.length) {
        const p = perguntas[perguntaAtual];
        document.getElementById('pergunta').innerText = p.pergunta;
        
        // Atualizar contador de perguntas
        document.getElementById('contador-perguntas').innerHTML = `<i class="fas fa-question-circle"></i> Questão: ${perguntaAtual + 1}/${totalPerguntas}`;
        
        const opcoesResposta = document.getElementById('opcoes-resposta');
        opcoesResposta.innerHTML = '';
        const opcoesEmbaralhadas = embaralharArray(p.opcoes);

        opcoesEmbaralhadas.forEach(opcao => {
            const botao = document.createElement('button');
            botao.innerText = opcao;
            botao.onclick = () => responder(opcao, botao);
            opcoesResposta.appendChild(botao);
        });

        iniciarTimer();
        
        // Atualizar estado dos power-ups
        atualizarPowerUps();
    } else {
        fimDeJogo();
    }
}

// Responder
function responder(opcaoSelecionada, botao) {
    clearInterval(timerInterval);
    const p = perguntas[perguntaAtual];
    const botoes = document.querySelectorAll('#opcoes-resposta button');

    // Verificar resposta rápida para conquista
    if (tempoRestante > 50) { // Mais de 10 segundos restantes
        conquistas.rapido.contador = (conquistas.rapido.contador || 0) + 1;
    }

    if (opcaoSelecionada === p.resposta) {
        pontuacao += 10; // Ganha 10 pontos por acerto
        acertos++;
        botao.classList.add('correta');
        conquistas.dezAcertos.contador = (conquistas.dezAcertos.contador || 0) + 1;
        
        // Mensagem do mascote para acertos
        const mensagensAcerto = [
            "Excelente! Você é um gênio da biologia!",
            "Correto! Seu conhecimento é impressionante!",
            "Parabéns! Mais um passo para se tornar um expert!",
            "Acertou! Sua mente biológica está afiada!",
            "Perfeito! Você domina este conteúdo!"
        ];
        document.getElementById('mascote-mensagem').textContent = mensagensAcerto[Math.floor(Math.random() * mensagensAcerto.length)];
    } else {
        botao.classList.add('errada');
        conquistas.dezAcertos.contador = 0; // Resetar contador de acertos consecutivos
        
        // Mostra qual era a resposta correta
        botoes.forEach(b => {
            if (b.innerText === p.resposta) {
                b.classList.add('correta');
            }
        });
        
        // Mensagem do mascote para erros
        const mensagensErro = [
            "Não desanime! Continue estudando!",
            "Quase lá! Revise este tópico!",
            "Errou, mas é assim que se aprende!",
            "Esta era difícil! Não se preocupe!",
            "Continue! O próximo você acerta!"
        ];
        document.getElementById('mascote-mensagem').textContent = mensagensErro[Math.floor(Math.random() * mensagensErro.length)];
    }
    
    document.getElementById('pontuacao').innerHTML = `<i class="fas fa-star"></i> Pontos: ${pontuacao}`;

    setTimeout(() => {
        perguntaAtual++;
        mostrarPergunta();
    }, 2000); // Espera 2s antes de ir para a próxima
}

// Timer
function iniciarTimer() {
    tempoRestante = 60; // 60 segundos por pergunta
    const timerEl = document.getElementById('timer');
    timerEl.innerHTML = `<i class="fas fa-clock"></i> Tempo: ${tempoRestante}s`;

    timerInterval = setInterval(() => {
        tempoRestante--;
        timerEl.innerHTML = `<i class="fas fa-clock"></i> Tempo: ${tempoRestante}s`;
        
        // Mudar cor do timer quando estiver acabando
        if (tempoRestante <= 10) {
            timerEl.style.color = "#F44336";
        } else if (tempoRestante <= 30) {
            timerEl.style.color = "#FF9800";
        } else {
            timerEl.style.color = "";
        }
        
        if (tempoRestante <= 0) {
            clearInterval(timerInterval);
            responder(null, null); // Tempo esgotado conta como erro
        }
    }, 1000);
}

// Power-ups
function usarPowerUp(tipo) {
    if (powerUps[tipo].disponivel <= 0) return;
    
    powerUps[tipo].disponivel--;
    powerUps[tipo].usado++;
    
    // Atualizar contador na interface
    document.getElementById(`contador-${tipo}`).textContent = powerUps[tipo].disponivel;
    
    // Desabilitar botão se acabou
    if (powerUps[tipo].disponivel <= 0) {
        document.getElementById(`powerup-${tipo}`).disabled = true;
    }
    
    switch(tipo) {
        case '5050':
            usar5050();
            break;
        case 'pular':
            pularPergunta();
            break;
        case 'tempo':
            adicionarTempo();
            break;
    }
    
    // Verificar conquista de power-ups
    verificarConquistaPowerUps();
}

function usar5050() {
    const p = perguntas[perguntaAtual];
    const botoes = document.querySelectorAll('#opcoes-resposta button');
    const opcoesIncorretas = [];
    
    // Encontrar opções incorretas
    botoes.forEach(botao => {
        if (botao.innerText !== p.resposta) {
            opcoesIncorretas.push(botao);
        }
    });
    
    // Embaralhar e remover duas opções incorretas
    const opcoesRemover = embaralharArray(opcoesIncorretas).slice(0, 2);
    opcoesRemover.forEach(botao => {
        botao.style.display = 'none';
    });
}

function pularPergunta() {
    perguntaAtual++;
    mostrarPergunta();
}

function adicionarTempo() {
    tempoRestante += 15; // Adiciona 15 segundos
    document.getElementById('timer').innerHTML = `<i class="fas fa-clock"></i> Tempo: ${tempoRestante}s`;
}

function atualizarPowerUps() {
    // Atualizar todos os botões de power-up
    for (const tipo in powerUps) {
        const botao = document.getElementById(`powerup-${tipo}`);
        const contador = document.getElementById(`contador-${tipo}`);
        
        if (powerUps[tipo].disponivel <= 0) {
            botao.disabled = true;
        } else {
            botao.disabled = false;
        }
        
        contador.textContent = powerUps[tipo].disponivel;
    }
}

// Fim de Jogo
function fimDeJogo() {
    clearInterval(timerInterval);
    
    // Calcular porcentagem de acertos
    const porcentagemAcertos = totalPerguntas > 0 ? Math.round((acertos / totalPerguntas) * 100) : 0;
    
    // Atualizar tela final
    document.getElementById('pontuacao-final').textContent = `${pontuacao} pontos`;
    document.getElementById('acertos-final').textContent = `${acertos}/${totalPerguntas}`;
    
    // Determinar desempenho
    let desempenho = "";
    if (porcentagemAcertos >= 90) desempenho = "Excelente! 🎉";
    else if (porcentagemAcertos >= 70) desempenho = "Muito Bom! 👍";
    else if (porcentagemAcertos >= 50) desempenho = "Bom! 😊";
    else if (porcentagemAcertos >= 30) desempenho = "Pode Melhorar! 📚";
    else desempenho = "Continue Estudando! 💪";
    
    document.getElementById('desempenho-final').textContent = desempenho;
    
    // Lógica da barra de progresso
    const maxPontos = totalPerguntas * 10;
    const progresso = maxPontos > 0 ? (pontuacao / maxPontos) * 100 : 0;
    document.getElementById('barra-progresso').style.width = `${progresso}%`;
    document.getElementById('porcentagem-progresso').textContent = `${Math.round(progresso)}%`;
    
    // Mensagem do mascote baseada no desempenho
    const mascote = document.getElementById('mascote-animado');
    const mensagem = document.getElementById('mascote-mensagem');
    
    if (progresso >= 90) {
        mascote.textContent = "🏆";
        mensagem.textContent = "Incrível! Você é um verdadeiro mestre da biologia!";
    } else if (progresso >= 70) {
        mascote.textContent = "⭐";
        mensagem.textContent = "Muito bem! Seu conhecimento é impressionante!";
    } else if (progresso >= 50) {
        mascote.textContent = "👍";
        mensagem.textContent = "Bom trabalho! Continue assim!";
    } else if (progresso >= 30) {
        mascote.textContent = "📚";
        mensagem.textContent = "Continue estudando! Você vai melhorar!";
    } else {
        mascote.textContent = "💪";
        mensagem.textContent = "Não desista! A biologia é fascinante!";
    }
    
    verificarConquistas();
    salvarProgresso();
    abrirTela('tela-final');
}

// Função para embaralhar arrays (Algoritmo de Fisher-Yates)
function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Lógica das Conquistas
function verificarConquistas() {
    // Conquista: Primeira Vitória
    if (pontuacao > 0 && !conquistas.primeiraVitoria.desbloqueada) {
        conquistas.primeiraVitoria.desbloqueada = true;
        alert("Conquista Desbloqueada: Iniciante Biológico!");
    }
    
    // Conquista: Expert em Genética
    if (materiaSelecionada === "Genética" && dificuldadeSelecionada === "Difícil" && acertos === totalPerguntas) {
        if(!conquistas.expertGenetica.desbloqueada){
            conquistas.expertGenetica.desbloqueada = true;
            alert("Conquista Desbloqueada: Mestre da Genética!");
        }
    }
    
    // Conquista: 10 Acertos Consecutivos
    if (conquistas.dezAcertos.contador >= 10 && !conquistas.dezAcertos.desbloqueada) {
        conquistas.dezAcertos.desbloqueada = true;
        alert("Conquista Desbloqueada: 10 Acertos Consecutivos!");
    }
    
    // Conquista: Mestre Celular
    if (materiaSelecionada === "Biologia Celular" && acertos === totalPerguntas) {
        if (!conquistas.mestreCelular.desbloqueada) {
            conquistas.mestreCelular.desbloqueada = true;
            alert("Conquista Desbloqueada: Mestre Celular!");
        }
    }
    
    // Conquista: Ecologista
    if (materiaSelecionada === "Ecologia") {
        const porcentagem = (acertos / totalPerguntas) * 100;
        if (porcentagem >= 90 && !conquistas.ecologista.desbloqueada) {
            conquistas.ecologista.desbloqueada = true;
            alert("Conquista Desbloqueada: Ecologista!");
        }
    }
    
    // Conquista: Pontuação Alta
    if (pontuacao >= 200 && !conquistas.pontuacaoAlta.desbloqueada) {
        conquistas.pontuacaoAlta.desbloqueada = true;
        alert("Conquista Desbloqueada: Alta Pontuação!");
    }
    
    // Conquista: Rápido e Preciso
    if (conquistas.rapido.contador >= 5 && !conquistas.rapido.desbloqueada) {
        conquistas.rapido.desbloqueada = true;
        alert("Conquista Desbloqueada: Rápido e Preciso!");
    }
    
    // Conquista: Colecionador
    if (!conquistas.colecionador.desbloqueada) {
        conquistas.colecionador.contador = conquistas.colecionador.contador || 0;
        // Esta conquista é verificada de outra forma (precisa rastrear matérias jogadas)
    }
}

function verificarConquistaPowerUps() {
    // Verificar se usou todos os power-ups
    let todosUsados = true;
    for (const tipo in powerUps) {
        if (powerUps[tipo].usado === 0) {
            todosUsados = false;
            break;
        }
    }
    
    if (todosUsados && !conquistas.powerUpMaster.desbloqueada) {
        conquistas.powerUpMaster.desbloqueada = true;
        alert("Conquista Desbloqueada: Mestre de Power-ups!");
    }
}

function exibirConquistas() {
    const grid = document.getElementById('conquistas-grid');
    grid.innerHTML = '';

    for (const id in conquistas) {
        const c = conquistas[id];
        const div = document.createElement('div');
        div.className = `conquista ${c.desbloqueada ? 'desbloqueada' : ''}`;
        
        div.innerHTML = `
            <div class="icone">${c.icone}</div>
            <div class="titulo">${c.titulo}</div>
            <p>${c.descricao}</p>
            <small>${c.desbloqueada ? "Desbloqueada" : "Bloqueada"}</small>
        `;
        grid.appendChild(div);
    }
}

// Confirmar saída do quiz
function confirmarSaida() {
    if (confirm("Tem certeza que deseja sair do quiz? Seu progresso será perdido.")) {
        abrirTela('tela-inicial');
    }
}

// Inicialização
window.onload = () => {
    carregarProgresso();
};