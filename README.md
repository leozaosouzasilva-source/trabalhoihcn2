# Trabalho N2 de IHC – Redesenho da inscrição em uma oficina acadêmica
Protótipo de inscrição no HackaRun 2026

Protótipo navegável do Trabalho Avaliativo N2 da disciplina de Interface Humano Computador (IHC), curso de Análise e Desenvolvimento de Sistemas, FASEC (Faculdade Serra do Carmo).

Protótipo online: https://leozaosouzasilva-source.github.io/trabalhoihcn2/

Protótipo acadêmico. Todos os dados são fictícios e nada é enviado a um servidor.

O que o projeto faz

A pessoa quer se inscrever no HackaRun 2026, mas não sabe se a inscrição é para competir ou para assistir. O protótipo resolve isso com um fluxo de quatro telas:

Escolha da participação: duas opções lado a lado, "Inscrição para competir" e "Inscrição para assistir", cada uma com uma frase explicando o que significa.
Detalhes: o que inclui a opção escolhida (data, local, equipe, desafio, comprovante).
Formulário: nome completo, e-mail institucional e turma.
Confirmação: tela "Inscrição confirmada" com o tipo de participação, o evento, a data, o local e um protocolo fictício.
Tratamento de erro

Se um campo estiver errado, o protótipo:

avisa que a inscrição ainda não foi enviada;
mostra a mensagem ao lado do campo (por exemplo, "Falta o @. Ex.: nome@faculdade.edu");
leva o foco ao primeiro campo com erro;
mantém tudo o que a pessoa já digitou;
troca o botão para "Corrigir e enviar".

A tela "Minhas inscrições" lista as inscrições feitas no navegador (guardadas em localStorage, só neste aparelho).

Estrutura
.
├── index.html      # telas e formulário
├── css/
│   └── style.css   # visual (tema HackaRun)
└── js/
    └── script.js   # navegação, validação e confirmação
Como usar

Não precisa instalar nada.

Online: abra o endereço do protótipo acima.
No computador: baixe a pasta e abra o index.html no navegador.

Para testar o erro, preencha o e-mail sem "@" e toque em "Confirmar inscrição".

Tecnologias

HTML, CSS e JavaScript puros, sem bibliotecas nem etapa de build.

Acessibilidade

O protótipo considera três critérios da WCAG 2.2:

3.3.1 Identificação de erros: mensagem de erro junto ao campo, com texto específico.
2.4.7 Foco visível: contorno ciano de 2 px nos campos e mudança de cor nos botões.
2.5.8 Tamanho do alvo: botões principais com altura de 40 a 48 px.

Ponto ainda em aberto: o link "Minhas inscrições" do cabeçalho tem menos de 24 px de altura.

Autores
Leonardo de Souza Silva
Maria Antonia

Orientador: Prof. Me. Sósthenes Oliveira Lima
