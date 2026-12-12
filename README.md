# SerBank

Aplicativo bancário mobile desenvolvido com React Native e Expo, como projeto de estudo e portfólio. O app simula a experiência de um banco digital: criação de conta, login, tela inicial com saldo e metas, histórico de transações e fluxo completo de Pix.

🌐 **Versão web:** https://andrezzacoelho.github.io/SerBank/

> ⚠️ Projeto de estudo: não é um banco de verdade. Todos os dados (cadastro, saldo e transações) ficam salvos localmente no próprio aparelho/navegador, sem servidor e sem conexão com nenhum sistema bancário real.

## Funcionalidades

- **Cadastro e login** de usuário, com os dados salvos localmente (AsyncStorage)
- **Tela inicial** com saldo, ações rápidas, lista de metas e transações recentes
- **Histórico** de transações
- **Fluxo de Pix**: escolha do contato, valor, leitura de QR Code e comprovante da transferência

## Tecnologias

- [React Native](https://reactnative.dev/) 0.76
- [Expo](https://expo.dev/) SDK 52 (incluindo a versão web com `react-native-web`)
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) (navegação em pilha)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para persistência local

## Como rodar localmente

Pré-requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
# Clone o repositório
git clone https://github.com/AndrezzaCoelho/SerBank.git
cd SerBank

# Instale as dependências
npm install

# Inicie o app
npx expo start
```

Com o Expo iniciado, você pode abrir o app no celular com o **Expo Go** (escaneando o QR Code), em um emulador Android/iOS ou direto no navegador pressionando `w`.

Para gerar a versão web de produção (a mesma publicada no GitHub Pages):

```bash
npx expo export --platform web
```

## Deploy

A versão web é publicada automaticamente no **GitHub Pages** a cada push na branch `main`, via GitHub Actions (`.github/workflows/deploy.yml`): instala as dependências, roda o export web do Expo e publica a pasta `dist`.

## Estrutura do projeto

```
src/
  app/          # Componente raiz do app
  components/   # Componentes reutilizáveis (saldo, transações, metas etc.)
  screens/      # Telas (login, cadastro, home, histórico e fluxo Pix)
Navigation.tsx  # Configuração das rotas
assets/         # Imagens e ícones
```

---

Desenvolvido por [Andrezza Coelho](https://github.com/AndrezzaCoelho).
