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
  url: string;
};

export const postsInstagram: PostInstagram[] = [
  // ─── MODELO, é só copiar e preencher (e apagar esta linha de exemplo) ───
  // {
  //   id: 'automacao-n8n',
  //   imagem: '/instagram/automacao-n8n.jpg',
  //   legenda: 'Como a automação de WhatsApp gera lead sozinha',
  //   url: 'https://www.instagram.com/p/SEU_CODIGO_AQUI/',
  // },
];
