# English Learning App — Guia de instalação

Faça tudo com a sua **conta institucional**.

---

# ✅ Como trocar um arquivo sem erro (vale para todas as atualizações)

1. No editor do Apps Script, abra o arquivo e **clique dentro do código**.
2. **Ctrl+A**: o texto todo fica azul, **até a última linha**.
3. **Delete**: confira que sobrou só a linha 1, vazia.
4. Cole a versão nova (abra o arquivo do computador no Bloco de Notas, Ctrl+A, Ctrl+C).
5. **Ctrl+S** e confira que nenhum arquivo ficou com a **bolinha laranja** (= não salvo).
6. **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** (só salvar não basta: os links usam a versão implantada) → **F5** nas páginas.

**Erro "Identifier '…' has already been declared"** = o conteúdo ficou colado **duas vezes** (o Delete não apagou tudo). Repita os passos 1 a 4 nesse arquivo.

**Tamanho de cada arquivo nesta versão** (número de linhas no editor; pode variar 1 para mais):

| Arquivo | Linhas | Arquivo | Linhas | Arquivo | Linhas |
|---|---|---|---|---|---|
| Aluno.html | 1645 | CorrecaoIa.gs | 333 | ProfGrupos.html | 279 |
| AlunoTeste.gs | 104 | Desempenho.gs | 116 | ProfJogos.html | 641 |
| Caso.html | 14 | Diarias.gs | 428 | ProfRelJogos.html | 335 |
| CasoEstilo.html | 257 | Dificuldades.gs | 277 | ProfRelatorios.html | 316 |
| CasoMotor.html | 889 | Estilo.html | 109 | ProfTda.html | 1170 |
| Casos.gs | 958 | Fichas.gs | 444 | Professor.html | 1298 |
| CasosAno.gs | 396 | Gerador.gs | 621 | Questionarios.gs | 655 |
| CasosAno6.gs | 579 | Grupos.gs | 131 | Recuperacao.gs | 772 |
| CasosAno7.gs | 550 | Habilidades.gs | 368 | Reescrita.gs | 323 |
| CasosAno8.gs | 540 | Manual.html | 466 | Relatorios.gs | 219 |
| CasosAno9.gs | 561 | Medicao.html | 60 | RelatoriosJogos.gs | 481 |
| CasosBase.gs | 762 | ProfAlunoTeste.html | 87 | Tda.gs | 677 |
| CasosPadrao.gs | 287 | ProfDesempenho.html | 101 | Teste.gs | 222 |
| Ciclos.gs | 329 | ProfDiarias.html | 355 | Virada.gs | 245 |
| Codigo.gs | 721 | ProfDificuldades.html | 352 |  |  |

**Atualizando de uma versão bem antiga?** É mais simples trocar **todos** os arquivos da tabela e criar os que ainda não existem no editor (**+ > Script** para `.gs`, **+ > HTML** para `.html`, com o nome sem a extensão).

---

# 📦 Virada de ano (para o início de 2027)

| Arquivo no editor | O que fazer |
|---|---|
| `Virada` | **novo**: + > Script, nome `Virada`, cole o Virada.gs |
| `Questionarios` | apague tudo e cole a nova versão (.gs) |
| `Professor` | apague tudo e cole a nova versão (.html) |

## Como usar (só depois de fechar as notas de 2026: a virada apaga os registros do ano e não tem como desfazer)
1. Cadastre as turmas de 2027 na aba **Turmas** da planilha.
2. No app, aba **Configurações › 📦 Virada de ano**, **Passo 1 — 📦 Arquivar 2026**: cria a planilha "English Learning App – Arquivo 2026 (…)" com cópia de todas as abas, na mesma pasta do app.
3. **Passo 2 — Promoção**: cada aluno já vem com a turma sugerida (mesma letra na série seguinte; 9º = 🚪 sai). Ajuste o que precisar (ou use "todos para…" por turma) e **Salvar**. Nenhum aluno pode ficar sem turma.
4. **Passo 3 — 🔄 Virar para 2027**, no **mesmo dia** do arquivo (ele vale 24 h): o botão só fica ativo com o checklist todo ✅; digite **VIRAR 2027** para confirmar.
5. O que acontece: os alunos vão para a turma nova (quem sai é removido; o Aluno Teste fica); respostas, notas, grupos, entregas, reescritas, recuperações, entregas diárias, ciclos, jogadas, fichas lidas, rascunhos, aberturas e medições são limpos; todas as TDAs e questionários voltam a **rascunho**. Ficam: configurações, turmas, casos, fichas, habilidades criadas e pacotes da recuperação.
6. Depois: os novos 6º anos se cadastram pelo link de sempre e você reabre as TDAs/questionários que for usar.

**Correção junto:** "Encerrar tudo" agora fecha também as turmas abertas por tempo.

---

# 🎨 Cor por TDA/questionário e filtro por tipo

| Arquivo no editor | O que fazer |
|---|---|
| `Codigo`, `Questionarios`, `Tda` | apague tudo e cole as novas versões (.gs) |
| `Estilo`, `Professor`, `Aluno` | apague tudo e cole as novas versões (.html) |

## Como usar
1. **Cor:** no editor (Editar ou + Novo questionário), em **Cor na lista**, escolha um dos 8 tons suaves (azul, verde, amarelo, laranja, rosa, lilás, ciano, cinza) ou **✕** para sem cor, e **Salvar**. A linha fica colorida na sua lista (aba Questionários) e o cartão fica colorido nas listas do aluno (Tarefas e Questionários). A planilha ganha a coluna **cor** na aba Questionarios.
2. **Filtro:** na aba Questionários, ao lado da série, escolha **TDAs e questionários**, **Só TDAs** ou **Só questionários**. A escolha fica lembrada neste navegador.

---

# 🧩 Habilidades novas, 📖 ficha e treinos pelo claude.ai (para 2027)

| Arquivo no editor | O que fazer |
|---|---|
| `Codigo`, `Habilidades`, `Questionarios`, `Recuperacao`, `Tda` | apague tudo e cole as novas versões (.gs) |
| `Professor`, `ProfTda`, `ProfDificuldades` | apague tudo e cole as novas versões (.html) |

## Como usar
1. **Criar uma habilidade:** no editor da TDA, **+ Nova habilidade** (nome e código BNCC; já fica marcada), ou na aba **Habilidades › 🧩 Habilidades da série** (com palavras-chave opcionais, ex.: `should, advice`). Ela entra em todo o app: editor da TDA, recuperação, Meu reforço, fichas, correção com IA e relatórios. Só dá para excluir as criadas por você e não usadas em nenhuma TDA. A planilha ganha a aba **HabilidadesExtras**.
2. **Ficha e exercícios:** na mesma tabela aparecem 📖 ficha (✅ / falta) e 🧩 exercícios de treino de cada habilidade. Clique em **📋 Pedido** e, de novo, em **👉 Copiar pedido**; cole numa conversa NOVA do claude.ai, copie a resposta inteira e clique em **Importar material**. A ficha entra na hora (dá para editar em 📖 Fichas); os 10 exercícios entram **ocultos** (dá para conferir em Jogos › Criar com IA, pacote "Study · …") até você clicar em **✅ Liberar**.
3. **Recuperação:** a tabela da 2ª chance avisa em vermelho quando uma habilidade da TDA está sem ficha ou com menos de 2 exercícios liberados (sem exercícios, o treino dela não abre para o aluno).
4. **Importar JSON:** a TDA pode trazer `"habilidades"` (id, nome ou código BNCC, ou `{ "codigo", "nome" }`); elas entram marcadas e as que não existem são criadas, com aviso.
5. **Catálogo:** entraram 6º Imperative (EF06LI21) e Classroom language and greetings (EF06LI01); 7º Present continuous (review) e Bilingual dictionary. O catálogo já cobre todo o Mapa de Progressão 2026.
6. **Planejamento mensal:** o plugin "Planejamento joinville ingles" (claude.ai, versão 15) passou a gerar o JSON das TDAs com as habilidades. O pacote fica em `Lindomar/Skills/planejamento-joinville-ingles.zip` (para reenviar no plugin, se precisar).

---

# 🛡️ Travamentos do armazenamento do Google e ajustes de tela

| Arquivo no editor | O que fazer |
|---|---|
| `Codigo`, `Casos`, `Ciclos`, `Tda`, `Questionarios`, `Recuperacao`, `Reescrita`, `Desempenho`, `CorrecaoIa`, `AlunoTeste` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `Professor` | apague tudo e cole as novas versões (.html) |

## O que muda
1. **Sem esperas de ~2 minutos:** o app não lê mais o armazenamento do Google a cada clique (era ele que travava e falhava com **DEADLINE_EXCEEDED**). Se o Google falhar mesmo assim, a página abre (a medição conta como desligada).
2. **Mais rápido:** cabeçalhos das abas conferidos a cada 6 h; indicar/liberar a 2ª chance e salvar correção leem cada aba uma vez.
3. **Lista de TDAs do aluno:** o selo **🔁 2ª chance até HH:mm** só aparece na TDA com a 2ª chance liberada agora.
4. **Lista de questionários:** os botões quebram em duas linhas (antes ficavam cortados).
5. **Se aparecer "DEADLINE_EXCEEDED":** é falha do Google; espere alguns segundos e aperte F5. Nas **Execuções** do editor, falhas com duração **0 s** são do Google, antes do código do app.

---

# 👀 Equipe diretiva (acesso só para ver)

| Arquivo no editor | O que fazer |
|---|---|
| `Codigo`, `Questionarios`, `Tda`, `Recuperacao`, `Diarias`, `Relatorios`, `RelatoriosJogos` | apague tudo e cole as novas versões (.gs) |
| `Professor`, `ProfTda` | apague tudo e cole as novas versões (.html) |

## Como liberar
1. **Configurações › Equipe diretiva (só ver)**: escreva os e-mails, separados por vírgula, e clique em **Salvar**.
2. Logo abaixo do campo aparece o **link da equipe** (o endereço do app com `?equipe` no fim). Clique em **Copiar** e envie à equipe.
3. Quem está na lista abre o painel em **modo só ver**, com uma faixa azul: Turmas, Alunos, Questionários e TDAs (só Resultados; o botão vira **👁 Ver correção**), Entregas diárias, Relatórios e Relatórios de jogos.
4. Ficam de fora: Grupos, Jogos, Habilidades, Aluno teste, ⚡ Desempenho, Configurações, todos os botões que alteram dados e as exportações para planilha (a planilha seria criada no seu Drive). O servidor também recusa qualquer alteração vinda da equipe.
5. Quem **não** está na lista e abre o link `?equipe` vê **"Acesso não autorizado"**, nunca o cadastro de aluno. A planilha ganha a linha **equipe** na aba Config (criada sozinha ao salvar).

---

# ✍️ Reescrita da TDA (1ª chance) e 🔁 2ª chance (as 10 questões)

| Arquivo no editor | O que fazer |
|---|---|
| `Reescrita` | **arquivo novo:** **+ > Script**, nome `Reescrita`, cole **Reescrita.gs** |
| `Codigo`, `Tda`, `Questionarios`, `Recuperacao`, `CorrecaoIa`, `AlunoTeste` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `ProfTda`, `ProfDesempenho`, `Manual` | apague tudo e cole as novas versões (.html) |

## Como funciona
1. **Quem pode reescrever:** quem teve a TDA corrigida com nota **menor que 10** (individual ou em grupo). O aluno vê o selo **✍️ Reescrever** e, dentro da TDA, o cartão **✍️ Reescrita**.
2. **Abrir:** em **Resultados da TDA**, botão **✍️ Reescrita** (no topo): marque a(s) turma(s) (a turma TESTE aparece por último), escolha os minutos (padrão 60) e clique em **Abrir reescrita** (ou **Encerrar agora**).
3. **O aluno:** o editor começa com o **texto original**, com a correção e o feedback na mesma tela. Salva sozinho no servidor (continua de qualquer Chromebook) e pode **atualizar até você corrigir**. Não dá para colar texto e as saídas da tela ficam registradas, como na TDA (o **Aluno Teste** pode colar, para testar).
4. **Texto do papel:** na tela de correção de quem não tem entrega online, **✍️ Digitar o texto entregue no papel** (pode colar). Ele vira a 1ª entrega do aluno, marcada "professor (texto do papel)", e pode ser editado depois.
5. **Corrigir a reescrita:** no cartão, **✍️ Corrigir a reescrita**. A tela mostra a correção da 1ª entrega em cima e **a 1ª entrega e a reescrita lado a lado**; a rubrica já vem com os níveis da 1ª correção. Os botões no topo trocam entre a correção da reescrita e a da 1ª entrega. **Vale a maior nota** (entra nas médias e relatórios); corrigida, a reescrita fecha para o aluno (**Apagar correção da reescrita** reabre).
6. **Com IA:** no cartão 🤖 Corrigir com IA, escolha **✍️ Reescritas**. O pedido leva a 1ª versão, a sua correção e a reescrita; a IA cobra **só o que foi apontado** na 1ª correção e não dá nível menor que o da 1ª. Cole a resposta no mesmo campo: o app reconhece que é de reescrita. (Só TDAs individuais.)
7. **O aluno vê** as duas notas e qual vale; a 1ª correção fica em **"Ver a 1ª correção"**.
8. **2ª chance (as 10 questões):** a tabela **🔁 2ª chance: recuperação** ganha a coluna **✍️ Reescrita**. Dá para indicar quem continua abaixo de 10 (inclusive quem não reescreveu); **quem enviou a reescrita e ainda não foi corrigido não pode ser indicado** (corrija antes). Vale a maior nota entre TDA, reescrita e recuperação.
9. As confirmações de envio do aluno ("Enviar a TDA?" e "✅ Entrega enviada") passam a ser janelas do próprio app, sem o endereço do Google no topo.
10. A planilha ganha a aba **Reescritas** e a coluna **origem** na aba Entregas (criadas sozinhas).

---

# ⚡ Desempenho: medir e acelerar o app

| Arquivo no editor | O que fazer |
|---|---|
| `Desempenho` | **arquivo novo:** **+ > Script**, nome `Desempenho`, cole **Desempenho.gs** |
| `Medicao` | **arquivo novo:** **+ > HTML**, nome `Medicao`, cole **Medicao.html** |
| `ProfDesempenho` | **arquivo novo:** **+ > HTML**, nome `ProfDesempenho`, cole **ProfDesempenho.html** |
| `Codigo`, `Casos`, `Ciclos`, `Tda`, `Questionarios`, `Recuperacao`, `CorrecaoIa`, `Dificuldades`, `Fichas`, `AlunoTeste` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `Caso`, `CasoMotor`, `Professor`, `ProfTda` | apague tudo e cole as novas versões (.html) |

## Como usar
1. Aba **⚡ Desempenho**: **Ligar** a medição e recarregar (F5) as páginas dos alunos. O app cronometra cada ação (sem nomes nem e-mails) e envia em pacotes.
2. A tabela mostra, por ação: **Típico**, **Lentas (90%)**, **Pior**, **Erros** (com o motivo) e **Fila**. O **ping** é só a rede + o Google.
3. **🔎 Por dentro** (ações do professor): quanto o servidor gastou em cada parte (ler cada aba da planilha, cache, esperar a trava).
4. **Apagar medições** limpa a tabela; **Desligar** quando não precisar mais.
5. O que já foi acelerado: cópia das abas que mudam pouco por até 1 minuto, painel do aluno em duas partes (as missões chegam logo depois), ações do professor devolvendo só os alunos afetados, recuperações gravadas em bloco e Resultados da TDA sem o texto inteiro de cada entrega (ele vem ao abrir a correção).
6. A planilha ganha a aba **Desempenho** (criada sozinha).

---

# 📊 Entregas diárias: planilha por turma

| Arquivo no editor | O que fazer |
|---|---|
| `Diarias` | apague tudo e cole a nova versão (.gs) |
| `ProfDiarias` | apague tudo e cole a nova versão (.html) |

Na aba **Entregas diárias**, escolha o período e clique em **📊 Planilha por turma**: cria uma planilha nova no seu Drive com **uma aba por turma** (sem as turmas TESTE), **uma coluna por aula** (E entregou · N não entregou · D dispensado · vazio pendente, com cores) e os totais (entregues, aulas válidas, %, cor e bônus). Pode gerar quantas vezes quiser; não fecha o período.

---

# ⏱ Abertura com tempo, por turma (questionários e TDAs)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Codigo`, `Questionarios`, `Tda` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `Professor`, `Manual` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** → **F5**.

## Como funciona
1. **No editor** (questionário ou TDA): **⏱ Tempo de abertura (minutos)**. Os novos vêm com **60**; **0** = sem limite. Os que já existiam ficam sem limite até você mudar.
2. **Na lista de questionários**, os que têm tempo mostram a situação de cada turma ("⏱ 60 min · 🟢 7A até 10:35") e o botão **▶ Abrir / encerrar por turma**: marque as turmas e clique em **▶ Abrir agora** (abre por N minutos a partir de agora) ou **■ Encerrar agora**. Pode reabrir numa outra aula. **Encerrar tudo** fecha de vez.
3. **Questionário:** só os alunos das turmas abertas veem; eles têm a contagem regressiva e, quando o tempo acaba, o app **envia sozinho** o que foi marcado (em branco = erro). Quem já respondeu não responde de novo. O envio vale até 2 minutos depois do horário (internet lenta).
4. **TDA:** fora do horário, o aluno vê "⏳ abre na aula". Aberta, o trabalho é **salvo no servidor** sozinho e os anexos sobem para o Drive na hora. Quando o tempo acaba, **nada é enviado**: o trabalho fica salvo e o aluno **continua na próxima abertura, de qualquer Chromebook**. Em grupo, o rascunho é um só para o grupo (vale o último salvamento).
5. A planilha ganha a coluna **tempo_min** na aba Questionarios e as abas **Aberturas** e **RascunhosEntrega** (criadas sozinhas).

---

# 🧪 Aluno Teste do professor (grava resultados)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `AlunoTeste` | **arquivo novo:** **+ > Script**, nome `AlunoTeste`, cole **AlunoTeste.gs** (é diferente do arquivo `Teste`, que continua lá) |
| `Codigo`, `Ciclos`, `Grupos`, `Recuperacao`, `Relatorios`, `RelatoriosJogos` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `Caso`, `CasoMotor`, `Professor`, `ProfAlunoTeste`, `ProfRelatorios` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** → **F5**.

## Como usar
1. Aba **Aluno teste** → cartão **🧪 Entrar como Aluno Teste** → **Aluno Teste 6º, 7º, 8º ou 9º ↗**. Abre o app do aluno numa nova aba, com a **sua conta**, e uma faixa amarela no topo ("Você está como Aluno Teste 7º · Sair do Aluno Teste").
2. Na primeira vez, o app cria sozinho as turmas **TESTE 6º… TESTE 9º** e os 4 alunos (e-mails fictícios `aluno.teste.N@teste.invalid`, que não são contas Google).
3. **Tudo grava de verdade:** entregas de TDA (você corrige à mão ou com IA na turma TESTE da série), recuperação completa (com **🔄 Zerar recuperação** para repetir), questionários, casos e ciclos (crie um ciclo para a turma TESTE), Meu reforço e tarefas diárias.
4. Só a sua conta de professor consegue entrar como Aluno Teste, e só nesses 4 alunos.

## Onde ele aparece e onde fica de fora
- **Aparece:** TDAs, correção com IA, recuperação, jogos (ciclos e resultados), entregas diárias, Habilidades e as abas Turmas e Alunos.
- **Fica de fora:** cadastro de alunos (as turmas TESTE não aparecem nem são aceitas), relatórios, exportação, relatórios de jogos, médias e níveis somados, formação de grupos e o total de "alunos cadastrados".

O link de demonstração para colegas (`?modo=teste`, mais abaixo) continua igual: não grava nada.

---

# 🤖 Correção de TDA com apoio da IA (opcional)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `CorrecaoIa` | **arquivo novo:** **+ > Script**, nome `CorrecaoIa`, cole **CorrecaoIa.gs** |
| `Codigo`, `Fichas`, `Gerador`, `Questionarios`, `Tda` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `Manual`, `Professor`, `ProfTda` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** → **F5**.

Só para **TDAs individuais**. O aluno nunca usa IA: quem cola o pedido no claude.ai é você, e nada chega ao aluno sem a sua revisão.

## Passo a passo
1. **No editor da TDA** (opcional):
   - **🤖 Observações para a correção com IA**: orientações que vão em todos os pedidos desta TDA (ex.: "seja exigente com o simple past");
   - ☐ **Mostrar a versão corrigida ao aluno**;
   - na rubrica, ☐ **👩‍🏫 só o professor avalia** nos critérios que a IA não consegue ver pelo texto (apresentação oral, cartaz no Canva, trabalho em sala). Eles não vão no pedido, chegam no rascunho **sem nível** e o app só publica depois que você marcar. Pode ser marcado mesmo em TDA já corrigida.
2. **Resultados da TDA → 🤖 Corrigir com IA → Abrir.** Aparecem os alunos **sem correção** da turma. Quem não tem texto no editor (só Canva, anexo ou papel) ou escreveu menos de 5 palavras fica marcado "corrija à mão".
3. Marque os alunos → **Preparar lotes** (até 10 por lote) → **📋 Copiar lote 1**. O pedido leva a TDA, a rubrica com os 4 níveis, as suas observações, as habilidades e cada texto com o **primeiro nome** e um código (sem e-mail, sobrenome ou turma).
4. Cole numa **conversa nova** do claude.ai, copie a resposta inteira, cole no campo e clique em **Importar rascunhos**. O app confere a resposta e avisa o que ignorou. Repita para cada lote. **👁 ver** mostra o rascunho.
5. **Revisar e publicar:** clique em **Corrigir** no aluno com 🤖 rascunho. O texto do aluno fica à esquerda; à direita, a rubrica já marcada e os blocos editáveis (porquê de cada nível, 💪 pontos fortes, 🎯 correções, 📚 o que estudar, ✍️ versão corrigida). O **Comentário** continua sendo a sua mensagem.
   - **👁 Como o aluno verá** mostra a prévia;
   - **Descartar rascunho** apaga o rascunho (corrija à mão ou peça outro lote);
   - **Publicar para o aluno** grava a nota e o feedback.
6. **Rever correção** reabre o feedback publicado para editar. Correções publicadas nunca são trocadas por um rascunho da IA.

## O que o aluno vê
Na TDA corrigida, abaixo da rubrica: 📝 por que ficou em cada nível, 💪 pontos fortes, 🎯 "Abaixo seguem algumas correções:", 📚 o que estudar (com **📖 Abrir a ficha** e **💪 Ir para o Meu reforço**) e ✍️ "Seu texto ficaria melhor assim:" com o que mudou em verde (se a TDA permitir).

---

# Recuperação das TDAs (por ciclo) e 📖 Study

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Fichas` | **arquivo novo:** **+ > Script**, nome `Fichas`, cole **Fichas.gs** |
| `Recuperacao` | **arquivo novo:** **+ > Script**, nome `Recuperacao`, cole **Recuperacao.gs** |
| `Codigo`, `Casos`, `Dificuldades`, `Questionarios`, `Relatorios`, `RelatoriosJogos`, `Tda`, `Teste` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `CasoMotor`, `CasoEstilo`, `Manual`, `Professor`, `ProfDificuldades`, `ProfRelatorios`, `ProfTda` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** → **F5**.

O Tutor IA (Gemini) e a reescrita foram retirados: a rede bloqueia IA para os alunos nos Chromebooks.

## 📖 Study (fichas teóricas)
- Antes de cada treino do 💪 Meu reforço, o aluno vê uma ficha de cada habilidade: regra em português, exemplos em inglês, erro comum e um ✅ Check sem nota. Na 1ª vez em cada habilidade, o START só libera depois de rolar até o fim.
- Para revisar ou editar as fichas: aba **Habilidades** → cartão **📖 Fichas teóricas**. **Restaurar** volta ao texto original.

## Recuperação: passo a passo
1. **No editor da TDA**, marque de **1 a 3 habilidades** que ela cobra (🔁 Habilidades que a TDA cobra) e salve. A recuperação é montada com elas.
2. **Pacote das atividades** (uma vez por TDA): **Questionários → Resultados da TDA → 🔁 Recuperação → 📦 Pacote de recuperação**.
   - **📋 Copiar pedido para o claude.ai** → cole numa conversa nova do claude.ai → copie a resposta inteira → cole no campo → **Importar**.
   - O app confere as regras (15 questões, 4 opções, só as habilidades da TDA, pelo menos 2 por habilidade). Se recusar, ele diz o motivo: peça a correção ao claude.ai na mesma conversa.
   - **👁 Ver questões** mostra as respostas e o "por quê". Confira antes de liberar. Importar de novo substitui o pacote (quem já começou continua com as questões sorteadas).
3. **Indicar:** na tabela aparecem os alunos da turma com nota abaixo de 10 (só os já corrigidos). Marque quem vai fazer e clique em **Indicar**. O aluno vê o selo 🔁 na TDA.
4. **Na aula**, marque os presentes e clique em **▶ Liberar agora (1 h)**. A liberação fecha sozinha em 1 hora ou quando você clicar em **■ Encerrar**.
5. **O aluno:**
   - **Treinos (sem nota):** ficha 📖 + treino de 4 cadeados por habilidade, com dicas. Meta: 70 pontos; até 2 tentativas; abaixo disso, segue e você vê ⚠️. Os treinos continuam na próxima liberação.
   - **10 atividades (0 a 10):** 10 das 15 questões do pacote, sorteadas e com as opções embaralhadas para cada aluno. Uma resposta por questão, sem voltar, sem dicas, com monitor de saída de tela. Se a liberação acabar no meio, o que faltou vale zero.
6. **Acompanhar:** **↻ Atualizar** no painel mostra treinos (✅/⚠️), atividades (📝 7/10), saídas da tela (🚪) e a **Nota final**.
7. **Nota:** vale a **maior** entre a TDA e a recuperação. Níveis, relatórios e planilha já usam essa nota; a correção da TDA continua mostrando a original. Uma recuperação por TDA.

**👁 Ver respostas:** ao lado de cada aluno que já respondeu alguma das 10 atividades, mostra cada questão com o que ele marcou (✔/✘), a resposta certa, a explicação e a habilidade. O aluno vê a mesma correção assim que termina (e depois pelo botão "👁 Ver as respostas" no cartão da recuperação).

**↩ Reabrir atividades:** se a liberação acabou (ou você encerrou) antes de o aluno responder as 10 questões, aparece este botão ao lado dele. As respostas já dadas continuam valendo, a nota da recuperação fica em aberto e, depois de **▶ Liberar agora**, ele faz só as que faltaram. Pode reabrir quantas vezes precisar; quem respondeu as 10 não pode ser reaberto.

**Tirar indicação** só funciona antes de o aluno começar. Apagar a correção da TDA tira a indicação de quem ainda não começou.

## Relatórios
- **Relatórios → 🔁 Recuperações:** todas as TDAs, por turma: nota da TDA, treinos, atividades, nota da recuperação, final, situação e saídas da tela, com um resumo (quantos concluíram, quantos melhoraram, média antes e depois).
- **Exportar para planilha:** nova aba **Recuperações** com as mesmas colunas.
- **Evolução por aluno:** a TDA recuperada aparece com "🔁 recuperação" e as duas notas.

---

# Manual do aluno

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Manual` | **arquivo novo:** **+ > HTML**, nome `Manual`, cole **Manual.html** (é um arquivo grande, com as imagens; abra no Bloco de Notas, Ctrl+A, Ctrl+C) |
| `Aluno` | apague tudo e cole a nova versão (.html) |
| `Codigo` | apague tudo e cole a nova versão (.gs) |

Depois: **Salvar** → **Nova versão** → **F5**.

- No painel do aluno aparece o botão **❓ Como funciona**, que abre o manual (só carrega quando o aluno clica).
- O arquivo **Manual-do-aluno.pdf** é a versão para imprimir, projetar ou mandar no grupo da turma.

---

# Aluno teste (demonstração para colegas e direção)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Teste` | **arquivo novo:** **+ > Script**, nome `Teste`, cole **Teste.gs** |
| `ProfAlunoTeste` | **arquivo novo:** **+ > HTML**, nome `ProfAlunoTeste`, cole **ProfAlunoTeste.html** |
| `Casos`, `Codigo`, `Dificuldades` | apague tudo e cole as novas versões (.gs) |
| `Aluno`, `CasoMotor`, `Professor` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Nova versão** → **F5** no painel.

## Como usar
- Aba **Aluno teste** no painel: copie o link (termina em `?modo=teste`) e envie aos colegas e à direção. O botão **Abrir como Aluno teste** abre para você também.
- Quem abre escolhe a série (6º ao 9º) e experimenta casos do ano (qualquer degrau, inclusive rascunhos), Trilha Base liberada, Meu reforço, questionários e TDAs abertos.
- Nada vale nota nem aparece em relatórios. Questionários e TDAs são conferidos na hora, sem gravar. As jogadas ficam marcadas como TESTE; cada visitante pode **Recomeçar do zero**, e você pode **Apagar todos os dados de teste**.
- Alunos cadastrados não conseguem usar o link. Use **Desligar** quando não estiver demonstrando.

---

# Etapa 5 · Parte A · Criar com IA (sem custo)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Gerador` | **arquivo novo:** **+ > Script**, nome `Gerador`, cole **Gerador.gs** |
| `ProfJogos` | apague tudo e cole a nova versão (.html) |
| `Casos` | apague tudo e cole a nova versão (.gs) |
| `Dificuldades` | apague tudo e cole a nova versão (.gs) |

Depois: **Salvar** → **Nova versão** → **F5** no painel.

## Como usar
1. Aba **Jogos** → cartão **🤖 Criar com IA** → **+ Criar caso ou exercícios**.
2. Escolha: caso completo ou exercícios curtos, série, período do Mapa, tema (opcional) e observações (opcional) → **Montar pedido** → **Copiar pedido**.
3. Abra o **claude.ai** (conta gratuita), cole o pedido numa conversa nova e espere a resposta terminar.
4. Copie a resposta inteira, cole no campo 3 e clique em **Importar e validar**.
   - Se o app recusar, ele mostra onde está o problema: clique em **Copiar pedido de correção**, cole na **mesma conversa** do claude.ai e importe a nova resposta.
5. **Caso:** entra como Rascunho, com selo 🤖 IA na lista de casos. Teste ★, ★★ e ★★★ antes de abrir ou colocar num ciclo.
6. **Exercícios:** aparecem no cartão 🤖. Teste e clique em **Liberar para o reforço**; só então entram no 💪 Meu reforço. **Recolher** tira de novo.

---

# Etapa 5 · Parte B · Relatórios de jogos

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `RelatoriosJogos` | **arquivo novo:** **+ > Script**, nome `RelatoriosJogos`, cole **RelatoriosJogos.gs** |
| `ProfRelJogos` | **arquivo novo:** **+ > HTML**, nome `ProfRelJogos`, cole **ProfRelJogos.html** |
| `Dificuldades` | apague tudo e cole a nova versão (.gs) |
| `Professor` | apague tudo e cole a nova versão (.html) |

Depois: **Salvar** → **Nova versão** → **F5** no painel.

Na primeira exportação, o Google pode pedir autorização para criar planilhas no seu Drive: aceite com a conta institucional.

## O que entra
Nova aba **Relatórios de jogos** no painel do professor:
- **Turma por caso:** quem jogou, versão (★/★★/★★★), pontos, erros, dicas e respostas reveladas; cadeados com menor acerto marcados "retomar em aula".
- **Evolução do aluno:** degrau mês a mês, notas dos ciclos, Trilha Base, Meu reforço e habilidades (começo × agora).
- **Resumo para coordenação:** por trimestre (datas ajustáveis em **Datas dos trimestres**), por série e por turma, com botão **Imprimir / PDF**.
- **Exportar dados dos jogos:** cria uma planilha nova no seu Drive (abas Jogadas, Cadeados, Ciclos e Habilidades).

---

# Etapa 4 · Banco do ano (9º ano)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `CasosAno9` | **arquivo novo:** **+ > Script**, nome `CasosAno9`, cole **CasosAno9.gs** |
| `Habilidades` | apague tudo e cole a nova versão (.gs) |

Depois: **Salvar** → **Nova versão** → **F5** → aba **Jogos** → **Carregar casos do ano**.

Entram 10 casos do 9º (saga *Fact Checkers HQ*: março, abril, junho, agosto, outubro e novembro, 2 por período), cada um em ★ ★★ ★★★, como **Rascunho**, e exercícios avulsos de leitura e gramática para o **Meu reforço**.

---

# Etapa 4 · Banco do ano (8º ano)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `CasosAno8` | **arquivo novo:** **+ > Script**, nome `CasosAno8`, cole **CasosAno8.gs** |
| `Habilidades` | apague tudo e cole a nova versão (.gs) |

Depois: **Salvar** → **Nova versão** → **F5** → aba **Jogos** → **Carregar casos do ano**.

Entram 10 casos do 8º (saga *Future Lab 2050*: março, abril, junho, agosto, outubro e novembro, 2 por período), cada um em ★ ★★ ★★★, como **Rascunho**, e exercícios avulsos de leitura e gramática para o **Meu reforço**.

---

# Etapa 4 · Banco do ano (7º ano)

**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `CasosAno7` | **arquivo novo:** **+ > Script**, nome `CasosAno7`, cole **CasosAno7.gs** |
| `Habilidades` | apague tudo e cole a nova versão (.gs) |

Depois: **Salvar** → **Nova versão** → **F5** → aba **Jogos** → **Carregar casos do ano**.

Entram 10 casos do 7º (março, abril, junho, agosto, outubro e novembro, 2 por período), cada um em ★ ★★ ★★★, como **Rascunho**, e exercícios avulsos de leitura e gramática para o **Meu reforço**.

---

# Etapa 4 · Banco do ano (6º ano)

## A. Atualizar o código
**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `CasosAno6` | **arquivo novo:** **+ > Script**, nome `CasosAno6`, cole **CasosAno6.gs** |
| `CasosAno`, `CasosBase`, `CasosPadrao`, `Casos` | apague tudo e cole as novas versões (.gs) |

Depois: **Salvar** → **Nova versão** → **F5** → aba **Jogos** → **Carregar casos do ano** e **Carregar Trilha Base** (a situação Aberto/Rascunho de cada caso é mantida).

## B. O que entra
- 6º ano: 2 casos por período do Mapa (março, abril, maio, agosto, outubro, novembro), cada um em ★ ★★ ★★★. Os casos novos chegam como **Rascunho**: use-os em ciclos ou abra como treino livre.
- Exercícios avulsos de leitura e gramática, que não aparecem nas listas e só alimentam o **Meu reforço**.
- As opções e os blocos de todos os casos agora aparecem em ordem embaralhada (fixa): a resposta certa não fica sempre em primeiro.

---

# Etapa 3 · Habilidades, dificuldades e reforço individual

## A. Atualizar o código
**Antes de colar, deixe cada arquivo totalmente vazio (Ctrl+A, Delete).**

| Arquivo no editor | O que fazer |
|---|---|
| `Habilidades` | **arquivo novo:** **+ > Script**, nome `Habilidades`, cole **Habilidades.gs** |
| `Dificuldades` | **arquivo novo:** **+ > Script**, nome `Dificuldades`, cole **Dificuldades.gs** |
| `ProfDificuldades` | **arquivo novo:** **+ > HTML**, nome `ProfDificuldades`, cole **ProfDificuldades.html** |
| `Casos`, `Ciclos`, `Codigo` | apague tudo e cole as novas versões (.gs) |
| `Professor`, `ProfJogos`, `Aluno`, `CasoMotor` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Nova versão** → **F5**. Não precisa rodar `instalar` (a aba Ciclos ganha as colunas novas sozinha).

## B. Usar
1. **Aba Habilidades:** escolha a turma. A tabela mostra o acerto de cada aluno em cada habilidade do Mapa (vermelho = dificuldade: abaixo de 60% com pelo menos 3 itens). Clique no nome do aluno para ver a ficha. Embaixo, os **grupos de reforço** sugeridos.
2. **Ciclo misto:** ao criar ou editar um ciclo, escolha **Reforço individual: 0, 1 ou 2 casos**. Na primeira vez que o aluno abre o painel, o sistema escolhe para ele casos da série (de meses anteriores ou do mês) que treinam as habilidades em que ele mais erra. Esses casos também valem nota.
3. **Meu reforço:** o aluno vê em Missions o cartão **💪 Meu reforço** com as habilidades a treinar e o botão **TRAIN**: sessões de 4 cadeados curtos, sem nota, que podem ser repetidas.

**De onde vêm os dados:** questões do diagnóstico e dos mensais (respondidas online ou lançadas com letras), rubricas das TDAs, cadeados dos casos, da Trilha Base e do Meu reforço. O mais recente pesa mais. As questões são ligadas às habilidades automaticamente pelo tópico; questões novas já entram etiquetadas.

---

# Ajuste da Etapa 2 · nota só entra no nível ao concluir o ciclo

Substitua **Ciclos** (.gs), **Aluno** e **ProfJogos** (.html) → Salvar → Nova versão → F5.

---

# Etapa 2 · Ciclos com nota e casos do ano em degraus

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `Ciclos` | **arquivo novo:** **+ > Script**, nome `Ciclos`, cole **Ciclos.gs** |
| `CasosAno` | **arquivo novo:** **+ > Script**, nome `CasosAno`, cole **CasosAno.gs** |
| `Casos`, `CasosPadrao`, `Codigo`, `Relatorios` | apague tudo e cole as novas versões (.gs) |
| `CasoMotor`, `ProfJogos`, `Aluno`, `Professor` | apague tudo e cole as novas versões (.html) |

Depois: **Salvar** → **Implantar > Gerenciar implantações > ✏️ > Nova versão > Implantar** → abra o app e aperte **F5**. Não precisa rodar `instalar` (a aba **Ciclos** é criada sozinha).

## B. Usar
1. Aba **Jogos** → **Carregar casos do ano**: entram outubro e novembro, cada caso com ★, ★★ e ★★★.
2. Se você tinha deixado o caso de outubro "Aberto" na Etapa 1, a coluna **Treino livre** vai mostrar **Misto**: escolha **Rascunho** (só no ciclo) ou **Aberto** (treino para todos).
3. **+ Novo ciclo**: escolha a série, marque as turmas, o título, o mês, o prazo e de 1 a 3 casos. É criado um ciclo para cada turma.
4. O aluno vê o ciclo no topo de **🕵️ Missions**, com o prazo, e joga a versão do seu degrau. Dentro do jogo aparece "vale nota até…".
5. **Resultados** do ciclo: degrau e pontos de cada caso (✔ no prazo, ⏰ fora do prazo), a **nota** e o botão **Prazo** para prorrogar só para um aluno.
6. **Fechar** o ciclo congela as notas. Reabrir volta a aceitar conclusões dentro do prazo.

**Regras da nota:** média dos casos do ciclo (todas as versões valem 100). A nota só entra no nível quando o aluno **conclui todos os casos no prazo** ou quando você **fecha o ciclo** (aí quem fez só parte recebe 0 nos casos que faltaram; quem não fez nenhum fica sem nota). Antes disso o aluno vê só a média parcial. **Feche o ciclo depois do prazo.** A nota tem o mesmo peso de um questionário mensal e aparece nos Relatórios como "Jogos".

---

# Trilha Base · Detective Academy (reposição de aprendizagem)

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `CasosBase` | **arquivo novo:** **+ > Script**, nome `CasosBase`, cole **CasosBase.gs** |
| `Casos` | apague tudo e cole **Casos.gs** |
| `CasoMotor` | apague tudo e cole **CasoMotor.html** |
| `CasoEstilo` | apague tudo e cole **CasoEstilo.html** |
| `ProfJogos` | apague tudo e cole **ProfJogos.html** |
| `Aluno` | apague tudo e cole **Aluno.html** |

Depois: **Salvar** → **Implantar > Gerenciar implantações > ✏️ > Nova versão > Implantar**. Não precisa rodar `instalar`. Se a tela não mudar, recarregue com **F5**.

## B. Usar
1. Aba **Jogos** → **Carregar Trilha Base** → **Abrir a trilha inteira**.
2. Teste: na linha de cada missão, os botões **Tutorial / ★ / ★★ / ★★★** abrem cada degrau.
3. O aluno vê em **🕵️ Missions** a **Detective Academy**: começa pela **Mission 0** (tutorial guiado) e cada missão libera a seguinte.
4. O degrau é automático: Iniciante ou sem nível = ★, Básico/Intermediário = ★★, Avançado = ★★★. Sobe com 80+ pontos em 2 missões seguidas e desce abaixo de 40.
5. **Resultados** de cada missão mostram, por turma, o degrau atual do aluno, o degrau que ele jogou, quantas missões já fez e os pontos por cadeado.

A Trilha Base **não vale nota**. Os casos do ano continuam na mesma aba, logo abaixo.

---

# Jogos investigativos — Etapa 1 (motor dos casos)

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `Casos.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Casos` e cole **Casos.gs** |
| `CasosPadrao.gs` | **arquivo novo:** **+ > Script**, nome `CasosPadrao`, cole **CasosPadrao.gs** |
| `Caso.html` | **arquivo novo:** **+ > HTML**, nome `Caso`, cole **Caso.html** |
| `CasoEstilo.html` | **arquivo novo:** **+ > HTML**, nome `CasoEstilo`, cole **CasoEstilo.html** |
| `CasoMotor.html` | **arquivo novo:** **+ > HTML**, nome `CasoMotor`, cole **CasoMotor.html** |
| `ProfJogos.html` | **arquivo novo:** **+ > HTML**, nome `ProfJogos`, cole **ProfJogos.html** |
| `Codigo.gs`, `Professor.html`, `Aluno.html` | apague tudo e cole as novas versões |

Depois:
1. Execute **instalar**. Ela cria as abas **Casos** e **Jogadas**.
2. Publique em **Implantar > Gerenciar implantações > ✏️ > Nova versão**.

## B. Usar
1. No painel, abra a aba **Jogos** e clique em **Carregar casos padrão**. Entram 4 casos de outubro, um por série, todos como **Rascunho**.
2. Clique em **Testar** para jogar como aluno. As suas jogadas de teste não aparecem nos resultados. Dentro do jogo, **PLAY AGAIN** recomeça.
3. Mude a situação para **Aberto**. O caso aparece para os alunos da série no cartão **🕵️ Missions**.
4. Em **Resultados**, escolha a turma e veja os pontos de cada aluno por cadeado (verde = cheio, amarelo = perdeu pontos, vermelho = 0 ou revelado), as dicas, os erros e a frase final. **Zerar** apaga as jogadas do aluno nesse caso, e ele joga de novo valendo.

**Regras:** cada caso vale 100 pontos, divididos entre os cadeados. Cada dica custa 5 pontos e cada tentativa errada custa 4. Na 3ª tentativa errada, a resposta aparece e o cadeado vale 0. Resposta incompleta não custa nada. Só a **1ª jogada** vale; as seguintes são treino. A correção é feita no servidor: a resposta certa nunca vai para o computador do aluno.

**Frase final:** é um bônus, sem nota. Se a chave da API do Claude estiver cadastrada em Configurações, o aluno recebe um comentário curto em português. Sem a chave, aparece só "Obrigado! O professor vai ler", e você lê a frase em Resultados.

**Nesta etapa os jogos ainda não entram no nível.** Os ciclos com prazo por turma e a nota mensal chegam na Etapa 2.

**Voz e Chromebook:** o áudio usa a voz em inglês do Chrome, a mesma do English Kids App. O botão **📄 TEXT** mostra a transcrição.

---

# Exceção do monitoramento de tela (uso do Canva)

Substitua **Codigo.gs, Questionarios.gs, Tda.gs, Professor.html e Aluno.html**. Depois execute **instalar**, que acrescenta a coluna `monitorar` na aba Questionarios, e publique uma **nova versão**.

No editor de cada questionário ou TDA aparece a caixa **"Monitorar saídas da tela"**:
- **marcada (padrão):** o aluno é avisado e você vê as saídas nos Resultados;
- **desmarcada:** o aluno pode usar o Canva ou outros sites nessa atividade, sem aviso e sem registro.

As atividades já existentes continuam monitoradas. O sistema não tem como liberar só um site específico, porque o navegador não informa para onde o aluno foi.

---

# Entregas diárias (bônus)

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `Diarias.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Diarias` e cole **Diarias.gs** |
| `ProfDiarias.html` | **arquivo novo:** clique em **+ > HTML**, dê o nome `ProfDiarias` e cole **ProfDiarias.html** |
| `Codigo.gs`, `Professor.html`, `Aluno.html` | apague tudo e cole as novas versões |

Depois faça o seguinte:
1. Execute **instalar**. Ela cria as abas **Periodos**, **Aulas** e **EntregasDiarias** e as faixas do bônus em Config.
2. Publique em **Implantar > Gerenciar implantações > ✏️ > Nova versão**.

## B. Usar
1. **Crie o período:** em **Entregas diárias > Períodos**, dê um nome (ex.: "3º trimestre") e as datas de início e fim. Os períodos não podem se sobrepor.
2. **Registre a aula:** escolha a turma e clique em **+ Aula**. Informe a data e, se quiser, a tarefa do dia.
3. **Marque as entregas:** clique na célula do aluno para alternar entre ✅ entregou, ❌ não entregou, ➖ dispensado (falta justificada, por exemplo) e vazio. O botão **✅ todos** marca como entregue quem ainda está em branco naquela aula. Tudo é salvo sozinho em cerca de 1 segundo.
4. **Acompanhe o bônus:** ao lado de cada aluno aparecem as entregas, o percentual e o bônus na cor da faixa.
5. **Feche o período:** o botão **Fechar período e gerar planilha** bloqueia as marcações de todas as turmas e cria no seu Drive a planilha com o bônus de cada aluno. Você pode reabrir se precisar corrigir.

**Regra do bônus:** conta o percentual de tarefas entregues no período. As aulas com ➖ ou em branco não entram na conta. As faixas são editáveis em Configurações.

| Cor | Bônus | Faixa padrão |
|---|---|---|
| 🟢 Verde | 1,0 | 100% |
| 🟡 Amarelo | 0,5 | 80–99% |
| 🟠 Laranja | 0,2 | 50–79% |
| 🔴 Vermelho | 0 | abaixo de 50% |

**O que o aluno vê**, em "Minhas tarefas diárias":
- a barra na cor da faixa e o bônus atual;
- quantas tarefas entregou;
- o que falta para a próxima cor;
- a lista das aulas com ✅, ❌, ➖ e ⏳ (aguardando o professor).

O bônus **não** altera o nível nem os grupos.

---

# TDAs (Tarefas de Desempenho Autêntico)

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `Tda.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Tda` e cole **Tda.gs** |
| `ProfTda.html` | **arquivo novo:** clique em **+ > HTML**, dê o nome `ProfTda` e cole **ProfTda.html** |
| `Codigo.gs`, `Questionarios.gs`, `Relatorios.gs` | apague tudo e cole as novas versões |
| `Professor.html`, `Aluno.html`, `ProfRelatorios.html` | apague tudo e cole as novas versões |

Depois faça o seguinte:
1. Execute a função **instalar**. Ela cria a aba **Entregas** na planilha.
2. Autorize o **Google Drive** quando o Google pedir. É onde ficam os anexos dos alunos.
3. Publique em **Implantar > Gerenciar implantações > ✏️ > Nova versão**.

## B. Cadastrar a TDA do mês
Só a TDA da **entrega final**, a da última aula, vai para o sistema. As TDAs das aulas anteriores são etapas feitas em sala.

- **Pela skill de planejamento:** peça "gere também o JSON das TDAs para o English Learning App" e cole o resultado em **Questionários > Importar JSON**. Se vierem várias TDAs, o sistema importa **só a última**.
- **À mão:** clique em **+ Novo questionário**, escolha o tipo **TDA** e preencha a situação-problema, o produto final, as tarefas, os critérios e a rubrica.
- **Modo:** escolha **Individual** ou **Em grupo**. No modo grupo, a TDA usa os grupos do mês.

## C. Aplicar
- **No sistema:** clique em **Liberar para alunos**. O aluno vê a TDA em "Tarefas (TDA)" e envia texto, **link** (Canva, Padlet…) e/ou até **3 anexos** (foto, PDF, Word, PowerPoint). Ele pode atualizar a entrega até você corrigir. No modo grupo, qualquer integrante envia, e a entrega vale para o grupo todo.
- **No papel:** use **Imprimir TDA**, na tela da TDA ou no editor.
- **Onde ficam os anexos:** na pasta **"English Learning App – Anexos das TDAs"** do seu Drive.

## D. Corrigir
1. Clique em **Resultados** na TDA e escolha a turma.
2. Clique em **Corrigir** no aluno ou no grupo. Aparecem a entrega (texto, link e anexos) e a rubrica.
3. Clique no nível de cada critério e escreva o comentário.
4. **No modo grupo**, a nota vale para os integrantes marcados. O botão **Ajustar** muda a nota de um aluno específico.
5. **Trabalho feito no papel:** corrija do mesmo jeito, mesmo sem entrega online.

**Nota** = soma dos níveis ÷ (4 × número de critérios). Ela entra na média do nível com o **mesmo peso** de um questionário.

## E. O que o aluno vê
Depois da correção, o aluno vê a **nota**, o **seu comentário** e a **rubrica com o nível alcançado em cada critério destacado**. A partir daí, a entrega não pode mais ser alterada. Se precisar reabrir, use **Apagar correção**.

---

# Etapa 4 — Relatórios

## A. Atualizar o código

| Arquivo no editor | O que fazer |
|---|---|
| `Relatorios.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Relatorios` e cole **Relatorios.gs** |
| `ProfRelatorios.html` | **arquivo novo:** clique em **+ > HTML**, dê o nome `ProfRelatorios` e cole **ProfRelatorios.html** |
| `Professor.html` | apague tudo e cole o novo **Professor.html** |
| os outros | não mudaram |

Salve e depois publique em **Implantar > Gerenciar implantações > ✏️ > Nova versão > Implantar**.

## B. Usar
Abra a aba **Relatórios**. Ela tem três visões:
- **Comparativo das turmas:** para cada turma, os avaliados, a média e a barra colorida dos 4 níveis, com o total por série. Embaixo aparece a **média por mês** de cada turma.
- **Tópicos com mais erros:** escolha a série e veja os tópicos do menor para o maior acerto. Vermelho indica menos de 50%, amarelo de 50% a 69% e azul 70% ou mais. Serve para planejar retomadas de conteúdo.
- **Evolução por aluno:** escolha a turma e o aluno. Aparecem o nível atual, a média, um gráfico com a nota de cada avaliação e a média acumulada sobre as faixas de nível, a lista de avaliações e o desempenho por tópico.

Botões:
- **Imprimir / PDF:** imprime a visão aberta. Para salvar em PDF, escolha "Salvar como PDF" na janela de impressão.
- **Exportar para planilha:** cria uma planilha nova no seu Google Drive com as abas Turmas, Alunos (nota de cada questionário), Tópicos e Grupos. É a forma pronta de enviar os dados à coordenação.

O detalhe por tópico só existe para as respostas online e para as provas impressas lançadas **com letras**. Lançamentos feitos só com o número de acertos entram na média, mas não na análise por tópico.

---

# Etapa 3 — Grupos

## A. Atualizar o código
No editor do Apps Script:

| Arquivo no editor | O que fazer |
|---|---|
| `Grupos.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Grupos` e cole **Grupos.gs** |
| `ProfGrupos.html` | **arquivo novo:** clique em **+ > HTML**, dê o nome `ProfGrupos` e cole **ProfGrupos.html** |
| `Professor.html` | apague tudo e cole o novo **Professor.html** |
| os outros | não mudaram |

Salve e depois publique em **Implantar > Gerenciar implantações > ✏️ > Nova versão > Implantar**.

## B. Formar os grupos (todo mês)
1. Abra a aba **Grupos** e escolha o **mês**. A tabela mostra a situação de cada turma:
   - **Definido:** os grupos do mês já foram aplicados.
   - **Pendente:** ainda estão valendo os grupos de um mês anterior.
   - **Sem grupos:** a turma ainda não tem grupos.
2. Clique em **Abrir** na turma e escolha uma das opções:
   - **Manter grupos atuais neste mês:** repete os grupos do mês anterior.
   - **✨ Gerar sugestão:** monta grupos novos, e cada clique gera uma combinação diferente.
3. Ajuste o que quiser pelo **"Mover para…"** de cada aluno: outro grupo, um **grupo novo** ou **fora dos grupos**.
4. Clique em **Aplicar grupos**. Os alunos passam a ver o novo grupo na hora.
5. **Imprimir grupos** gera a lista para a sala, só com os nomes, sem níveis.

**Como a sugestão é montada:** os alunos são ordenados pela média e distribuídos em serpentina (1→7, 7→1…), o que coloca em cada grupo alunos com mais e com menos conhecimento. Depois, o sistema troca alunos de **mesmo nível** entre os grupos até que as médias dos grupos fiquem parecidas. Nenhum grupo passa de 5 alunos.

**Alunos sem avaliação** ficam em "Fora dos grupos" até fazerem o teste. Depois de avaliados, encaixe-os com "Mover para…" ou gere uma nova sugestão.

---

# Etapa 2 — Questionários e diagnóstico

A Etapa 2 inclui:
- a aba **Questionários**, onde você cria, edita, importa e libera questionários;
- a geração de questões com IA, que é opcional;
- a impressão da prova, da folha de respostas e do gabarito;
- o lançamento das provas impressas;
- os resultados por turma e o acerto por questão;
- o **nível** de cada aluno na aba Alunos;
- na tela do aluno, a lista de questionários pendentes para responder online.

## A. Atualizar o código
No editor do Apps Script (**Extensões > Apps Script** na planilha):

| Arquivo no editor | O que fazer |
|---|---|
| `Código.gs` | apague tudo e cole o novo **Codigo.gs** |
| `Questionarios.gs` | **arquivo novo:** clique em **+ > Script**, dê o nome `Questionarios` e cole **Questionarios.gs** |
| `Professor.html` | apague tudo e cole o novo **Professor.html** |
| `Aluno.html` | apague tudo e cole o novo **Aluno.html** |
| `Estilo.html` | não mudou |

Depois de colar, clique no **disquete** para salvar.

## B. Autorizar
1. Selecione a função **instalar** e clique em **▶ Executar**.
2. O Google vai pedir uma **nova permissão**, que serve para o sistema conectar-se à IA. Clique em **Revisar permissões > Avançado > Acessar > Permitir**.

## C. Publicar a nova versão
Clique em **Implantar > Gerenciar implantações > ✏️ (Editar) > Versão: Nova versão > Implantar**. O link continua o mesmo.

## D. Importar os diagnósticos
1. Abra o painel e vá em **Questionários > Importar JSON**.
2. Abra o arquivo **diagnosticos-2026.json** no Bloco de Notas, aperte **Ctrl+A** e depois **Ctrl+C**, cole no painel e clique em **Importar**.
3. Os 4 diagnósticos (6º ao 9º ano, com 15 questões cada) aparecem como **Rascunho**.
4. Clique em **Editar** para revisar as questões. Você pode mudar qualquer questão até o primeiro aluno responder.

## E. Aplicar
- **Online:** clique em **Liberar para alunos**. Os alunos da série veem o diagnóstico ao abrir o link e respondem uma única vez. A correção é automática.
- **Impresso:** clique em **Resultados > Imprimir prova**. A última página é a folha de respostas; o gabarito sai em **Imprimir gabarito**. Para lançar as notas, abra **Resultados**, escolha a turma e digite na coluna "Lançar impresso" as letras marcadas pelo aluno, em ordem (ex.: `BCADBBACDBCDAAC`, com `-` para questão em branco), ou só o número de acertos. Depois clique em **Salvar lançamentos**.
- **Encerrar:** clique em **Encerrar** quando o prazo terminar. Isso impede novas respostas online.

## F. Níveis
Na aba **Alunos**, cada aluno aparece com o **nível** (Iniciante, Básico, Intermediário ou Avançado) e a **média**. A média é simples, de todos os questionários: o diagnóstico mais os mensais. Os alunos não veem nível nem nota.

## Gerar questões com IA (opcional)
- **Com chave da API:** cadastre a chave em **Configurações > Geração de questões com IA**. A chave é criada em console.anthropic.com e o uso é pago por uso. Depois, no editor do questionário, preencha o **Conteúdo do mês** e clique em **✨ Gerar questões com IA**.
- **Sem chave:** me envie o conteúdo aqui no chat. Eu gero as questões e você cola em **Colar questões (JSON)** ou em **Importar JSON**.

---

# Etapa 1 — Instalação inicial (já feita)

## 1. Criar a planilha
1. No Google Drive, crie uma planilha em branco com o nome **Sistema de Grupos – Inglês**.
2. Abra o menu **Extensões > Apps Script**.

## 2. Colar o código

| Arquivo no editor | Como criar | Conteúdo |
|---|---|---|
| `Código.gs` | já existe; apague o conteúdo | cole **Codigo.gs** |
| `Questionarios.gs` | **+ > Script**, com o nome `Questionarios` | cole **Questionarios.gs** |
| `Estilo` | **+ > HTML**, com o nome `Estilo` | cole **Estilo.html** |
| `Professor` | **+ > HTML**, com o nome `Professor` | cole **Professor.html** |
| `Aluno` | **+ > HTML**, com o nome `Aluno` | cole **Aluno.html** |

## 3. Instalar
Selecione a função **instalar**, clique em **Executar** e autorize o acesso.

## 4. Publicar
1. Clique em **Implantar > Nova implantação > ⚙ > App da Web**.
2. Preencha:
   - **Executar como:** *Eu*
   - **Quem pode acessar:** *Qualquer pessoa em edu.joinville.sc.gov.br*

## Quando eu enviar uma nova versão do código
1. Substitua os arquivos e clique em **Salvar**.
2. Execute **instalar**.
3. Vá em **Implantar > Gerenciar implantações > ✏️ > Nova versão > Implantar**.

## Observações
- Os dados ficam só na sua planilha. Não edite os cabeçalhos da linha 1.
- Para dar acesso ao painel a outro professor, acrescente o e-mail dele em **Configurações**.
- Excluir um aluno remove apenas o cadastro. As respostas antigas ficam guardadas.
