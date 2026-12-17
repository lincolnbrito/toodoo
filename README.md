# TooDoo

Aplicativo de lista de tarefas desenvolvido com **React Native**, **Expo** e **Convex**. O TooDoo permite organizar tarefas do dia a dia, acompanhar o progresso de conclusão e personalizar a aparência da aplicação com temas claro e escuro.

<p align="center">
  <img src="docs/01.png" alt="Tela inicial do TooDoo" width="260" />
  <img src="docs/02.png" alt="Lista de tarefas do TooDoo" width="260" />
  <img src="docs/03.png" alt="Configurações e estatísticas do TooDoo" width="260" />
</p>

## Visão geral

O TooDoo é uma aplicação mobile focada em gerenciamento simples de tarefas. A interface oferece uma lista centralizada de itens, ações rápidas para atualizar cada tarefa e indicadores para visualizar o andamento das atividades.

Os dados são armazenados no **Convex**, que fornece a camada de banco de dados e funções backend. O cliente utiliza as queries e mutations do Convex para manter a interface sincronizada com os dados.

## Funcionalidades

### Tarefas

- Criar tarefas.
- Listar tarefas cadastradas.
- Marcar tarefas como concluídas ou reabrir tarefas concluídas.
- Editar o texto de uma tarefa.
- Excluir tarefas individualmente, com confirmação.
- Exibir um estado vazio quando ainda não existem tarefas.

### Acompanhamento

- Exibir o total de tarefas.
- Exibir quantas tarefas foram concluídas e quantas continuam ativas.
- Mostrar o percentual de conclusão na tela inicial.
- Atualizar os indicadores com base nos dados retornados pelo Convex.

### Preferências e aparência

- Alternar entre tema claro e escuro.
- Persistir a preferência de tema localmente com AsyncStorage.
- Disponibilizar uma área de configurações com estatísticas e preferências.
- Oferecer uma ação para apagar todas as tarefas, mediante confirmação.

> **Nota sobre as preferências:** os controles de notificações e sincronização automática estão presentes na interface, mas atualmente mantêm apenas estado local. Não representam integrações funcionais com notificações push ou uma configuração independente de sincronização.

## Stack tecnológica

| Tecnologia                                                                                    | Utilização                                                            |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [React Native](https://reactnative.dev/)                                                      | Construção da interface mobile.                                       |
| [Expo](https://expo.dev/)                                                                     | Plataforma e ferramentas de desenvolvimento e execução do aplicativo. |
| [Expo Router](https://docs.expo.dev/router/introduction/)                                     | Navegação baseada na estrutura de arquivos.                           |
| [TypeScript](https://www.typescriptlang.org/)                                                 | Tipagem estática do código.                                           |
| [Convex](https://www.convex.dev/)                                                             | Backend, banco de dados e sincronização reativa dos dados.            |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)                   | Persistência local da preferência de tema.                            |
| [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)            | Gradientes utilizados na interface.                                   |
| [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)             | Ícones da aplicação (Ionicons).                                       |
| [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context) | Tratamento das áreas seguras da tela.                                 |

### Principais dependências

As versões exatas estão declaradas em `package.json` e travadas em `package-lock.json`. Entre as dependências centrais estão:

- Expo `~58.1.3`
- React `19.3.0`
- React Native `0.88.2`
- Expo Router `~58.1.0`
- Convex `^1.51.2`
- TypeScript `~6.0.3`

## Arquitetura e organização

O projeto mantém a aplicação mobile e as funções backend Convex no mesmo repositório.

```text
toodoo/
├── assets/
│   ├── images/              # Ícones, splash screen e imagens do app
│   └── styles/              # Estilos das telas
├── convex/
│   ├── _generated/          # Arquivos gerados pelo Convex
│   ├── schema.ts            # Modelo de dados
│   └── todos.ts              # Queries e mutations de tarefas
├── docs/
│   ├── 01.png               # Captura de tela
│   ├── 02.png               # Captura de tela
│   └── 03.png               # Captura de tela
├── src/
│   ├── app/
│   │   ├── (tabs)/          # Telas principais e configurações
│   │   └── _layout.tsx      # Providers e layout raiz
│   ├── components/          # Componentes reutilizáveis
│   └── hooks/
│       └── useTheme.tsx     # Contexto e persistência do tema
├── .env.example
├── app.json
├── package.json
└── tsconfig.json
```

### Modelo de dados

O schema atual do Convex define a tabela `todos` com os seguintes campos:

| Campo         | Tipo      | Descrição                         |
| ------------- | --------- | --------------------------------- |
| `text`        | `string`  | Texto/descrição da tarefa.        |
| `isCompleted` | `boolean` | Indica se a tarefa foi concluída. |

O Convex também mantém os campos de sistema de cada documento, como o identificador `_id`.

### Funções backend

As operações de tarefas estão implementadas em `convex/todos.ts`:

| Função                | Tipo              | Responsabilidade                                                      |
| --------------------- | ----------------- | --------------------------------------------------------------------- |
| `getTodos`            | Query             | Lista as tarefas, ordenadas pelas mais recentes primeiro.             |
| `addTodo`             | Mutation          | Cria uma tarefa como não concluída.                                   |
| `toggleTodo`          | Mutation          | Alterna o estado de conclusão.                                        |
| `updateTodo`          | Mutation          | Atualiza o texto de uma tarefa.                                       |
| `deleteTodo`          | Mutation          | Exclui uma tarefa pelo identificador.                                 |
| `deleteAllTodos`      | Mutation          | Exclui todas as tarefas.                                              |
| `deleteAllTodosBatch` | Internal mutation | Remove tarefas em lotes, agendando novas execuções quando necessário. |

## Pré-requisitos

Antes de começar, tenha instalado:

- [Node.js](https://nodejs.org/) em uma versão compatível com o Expo utilizado pelo projeto.
- npm (incluído com o Node.js).
- Uma conta no [Convex](https://www.convex.dev/).
- Expo Go ou um ambiente de desenvolvimento Android/iOS, conforme a plataforma desejada.

## Configuração e execução

### 1. Clone o repositório

```bash
git clone https://github.com/lincolnbrito/toodoo.git
cd toodoo
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o Convex

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

O projeto utiliza as variáveis abaixo:

| Variável                      | Descrição                                                        |
| ----------------------------- | ---------------------------------------------------------------- |
| `CONVEX_DEPLOYMENT`           | Identificador do deployment usado pela CLI do Convex.            |
| `EXPO_PUBLIC_CONVEX_URL`      | URL pública do deployment Convex, usada pelo aplicativo cliente. |
| `EXPO_PUBLIC_CONVEX_SITE_URL` | URL HTTP do deployment Convex, quando aplicável.                 |

Inicialize o ambiente de desenvolvimento do Convex:

```bash
npx convex dev
```

Na primeira execução, siga as instruções da CLI para autenticar e selecionar ou criar um projeto/deployment. A CLI configura o deployment e disponibiliza as variáveis necessárias. Confirme que `EXPO_PUBLIC_CONVEX_URL` está preenchida antes de iniciar o aplicativo.

> Não versione arquivos de ambiente com credenciais ou configurações específicas do seu deployment.

### 4. Inicie o aplicativo

Em outro terminal, execute:

```bash
npx expo start
```

Use o QR Code com o Expo Go (quando compatível) ou escolha uma das opções de execução:

```bash
npm run android
npm run ios
npm run web
```

## Scripts disponíveis

| Comando                 | Descrição                                        |
| ----------------------- | ------------------------------------------------ |
| `npm start`             | Inicia o servidor de desenvolvimento Expo.       |
| `npm run android`       | Inicia o Expo direcionado ao Android.            |
| `npm run ios`           | Inicia o Expo direcionado ao iOS.                |
| `npm run web`           | Inicia a versão web.                             |
| `npm run lint`          | Executa o comando de lint configurado pelo Expo. |
| `npm run reset-project` | Executa o script de reset do projeto Expo.       |

## Estado atual e possíveis evoluções

O repositório já contém o fluxo principal de gerenciamento de tarefas e a integração com Convex. Algumas possibilidades de evolução:

- Implementar notificações reais para lembretes e tarefas.
- Definir e implementar o comportamento de sincronização automática nas preferências.
- Adicionar autenticação e associação das tarefas a usuários, caso o app passe a oferecer contas individuais.
- Criar testes automatizados para componentes e funções do Convex.
- Adicionar categorias, prioridades, prazos e filtros de tarefas.

Esses itens são sugestões de evolução, não funcionalidades já implementadas.

## Licença

Este projeto está licenciado sob a [MIT License](./LICENSE).
