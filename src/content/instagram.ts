/* ────────────────────────────────────────────────────────────
   POSTS DO INSTAGRAM — É AQUI QUE VOCÊ ADICIONA OS SEUS.

   COMO ADICIONAR UM POST (leva 1 minuto):

   1. Abra o post no Instagram pelo computador.
   2. Copie o link da barra de endereço. Fica assim:
        https://www.instagram.com/p/CÓDIGO/
   3. Salve a imagem do post em  public/instagram/
      (clique com o botão direito na foto → Salvar imagem como).
      Use nome sem espaço e sem acento, ex: automacao-n8n.jpg
   4. Adicione um bloco na lista abaixo, copiando o modelo.

   O bloco tem 4 campos:
     id       — qualquer texto único, só serve de chave interna
     imagem   — o caminho do arquivo que você salvou, começando com /instagram/
     legenda  — a frase que aparece por cima da foto (curta, 1 linha)
     url      — o link do post no Instagram

   A seção some sozinha do site se esta lista estiver vazia, então não fica
   um buraco enquanto você não preenche.

   OBS: não dá para puxar os posts automaticamente sem a API do Instagram,
   que exige app aprovado pela Meta e um token que expira a cada 60 dias.
   Por isso é lista manual: é o caminho que não quebra sozinho.
   ──────────────────────────────────────────────────────────── */

export type PostInstagram = {
  id: string;
  imagem: string;
  legenda: string;
  /* Opcional de proposito: enquanto o post nao existe no Instagram, o card
     nao aponta para lugar nenhum. Assim que existir, cole o link aqui e o
     botao "ver no Instagram" aparece sozinho dentro do visualizador. */
  url?: string;
};

/* As artes vieram da pasta "vraxen designer PT-Br" e foram convertidas para
   webp a 900px de largura: 2,3 MB de PNG e JPEG viraram 549 kB no total.

   O `url` de cada uma está apontando para o PERFIL, e não para o post. Para
   trocar: abra o post no Instagram pelo computador, copie o link da barra de
   endereço (fica https://www.instagram.com/p/CÓDIGO/) e cole no lugar. */
export const postsInstagram: PostInstagram[] = [
  {
    id: 'sistemas-sob-medida',
    imagem: '/instagram/sistemas-sob-medida.webp',
    legenda: 'Sistemas que transformam negócios',
  },
  {
    id: 'automacao-inteligente',
    imagem: '/instagram/automacao-inteligente.webp',
    legenda: 'Automação inteligente, mais tempo para o que importa',
  },
  {
    id: 'sites-que-convertem',
    imagem: '/instagram/sites-que-convertem.webp',
    legenda: 'Sites que geram presença, conversão e resultados',
  },
  {
    id: 'sistemas-inteligentes',
    imagem: '/instagram/sistemas-inteligentes.webp',
    legenda: 'O futuro dos sistemas inteligentes',
  },
  {
    id: 'sistema-de-gestao',
    imagem: '/instagram/sistema-de-gestao.webp',
    legenda: 'Sistemas completos para gerenciar sua empresa',
  },
  {
    id: 'sistemas-que-impulsionam',
    imagem: '/instagram/sistemas-que-impulsionam.webp',
    legenda: 'Sistemas que impulsionam seu negócio',
  },
  {
    id: 'vaga-vendedor',
    imagem: '/instagram/vaga-vendedor.webp',
    legenda: 'Vaga aberta: vendedor de sistemas',
  },
  {
    id: 'fim-das-planilhas',
    imagem: '/instagram/fim-das-planilhas.webp',
    legenda: 'Ainda controla sua empresa em planilhas?',
  },
  {
    id: 'sistema-que-trava',
    imagem: '/instagram/sistema-que-trava.webp',
    legenda: 'Seu sistema trava quando voce mais precisa?',
  },
];
