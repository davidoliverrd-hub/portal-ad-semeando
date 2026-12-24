# Portal Assembleia de Deus Semeando a Verdade

Este é o código-fonte oficial do site institucional da Assembleia de Deus Semeando a Verdade, localizada em Brejo da Madre de Deus - PE.

## Estrutura de Arquivos

- `index.html`: Página Inicial.
- `sobre.html`: História, Missão, Visão e Valores (Placeholder p/ desenvolvimento final).
- `congregacoes.html`: Listagem de localidades e endereços oficiais.
- `programacao.html`, `leitura.html`, `visitante.html`: Bases criadas para integração futura.
- `/admin/`: Área reservada para o painel de administração da equipe de mídia.
- `/assets/`: CSS, JS e Imagens.

## Instruções Imediatas
1. **Adicionar Logo:** Você anexou uma imagem de logo (`1000228379.png`). Copie essa imagem para a pasta `assets/img/` e renomeie-a exatamente para `logo.png`.
2. **Visualizar:** Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Safari). Não requer servidor local para o design base.

## Hospedagem (Deploy) no Firebase Hosting
1. Instale o Node.js.
2. Instale o CLI do Firebase: `npm install -g firebase-tools`.
3. Navegue até a pasta do projeto no terminal e faça login: `firebase login`.
4. Inicialize: `firebase init hosting`.
5. Selecione a pasta atual como raiz pública (ou mova os arquivos para a pasta gerada `public`).
6. Publique: `firebase deploy`.

## Sobre o Painel Administrativo
A interface base para administração dos eventos e planos de leitura bíblica começará na pasta `/admin`. Para ativá-la, será necessário criar um projeto no **Firebase Console**, ativar o *Authentication (Email/Senha)* e o *Firestore Database*, e inserir as chaves de API no arquivo `assets/js/firebase-config.js`.
