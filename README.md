# 🎴 10 Dates para se Conectar — App em React Native (Expo)

## Contexto do Projeto
Este projeto é a versão mobile do jogo de cartas **“10 Dates para se Conectar”**, um jogo de perguntas para casais que promove momentos de conexão, reflexão e diálogo.

O objetivo do app é **oferecer uma experiência emocional, acolhedora e envolvente**, mantendo o estilo visual **romântico e leve** do jogo físico.

---

## 🎨 Identidade Visual

### Paleta de cores principal
| Função | Descrição | Hex |
|--------|------------|-----|
| Fundo base | Rosa claro suave e acolhedor | `#FADADD` |
| Destaques / Títulos | Roxo lavanda delicado | `#B39DDB` |
| Texto principal | Azul petróleo | `#37474F` |
| Fundo de cards / neutros | Branco | `#FFFFFF` |
| Separadores / bordas | Cinza claro | `#E0E0E0` |

### Cores temáticas das categorias
| Categoria | Cor |
|------------|------|
| Sobre você e sobre mim | `#F48FB1` |
| Metas, sonhos e futuro | `#81D4FA` |
| Sexo e intimidade | `#CE93D8` |
| Trabalho e dinheiro | `#90A4AE` |
| Comunicação e solução de conflitos | `#FFD54F` |
| Tempo de qualidade, limites e compatibilidade | `#A5D6A7` |
| Saúde e estilo de vida | `#4DB6AC` |
| Respeito e compromisso | `#FFAB91` |
| Date surpresa | `#BA68C8` |
| Nossa história | `#7986CB` |

---

## 🔤 Tipografia

- **Títulos e seções:** `Poppins` ou `Montserrat` (negrito / semibold)  
- **Texto corrido:** `Open Sans` ou `Lato`  
- **Numeração / badges:** Bold com espaçamento generoso  
- **Fonte secundária (opcional):** `Raleway` (romântica e leve)

---

## 📱 Estrutura do App

Navegação com `react-navigation`:
1. **Tela Inicial:** logo + frase + botões “Como Jogar” e “Começar o Jogo”.
2. **Tela de Instruções:** cards com texto e ícones explicativos.
3. **Tela de Categorias:** lista de categorias com cores temáticas.
4. **Tela de Perguntas:** exibe uma pergunta por vez em um card central.
5. **Tela Final do Date:** mensagem de encerramento e botão “Voltar ao início”.

---

## 🎨 Estilo de Layout
- Layout em **cards** com uma pergunta por tela.  
- Bordas arredondadas (8–16px), sombras leves.  
- Ícones sutis (corações, estrelas, flores).  
- Transições suaves (fade, slide).  
- Foco total no texto e na conexão, sem poluição visual.

---

## ⚙️ Tecnologias
- `Expo`
- `React Navigation`
- `expo-font` (para carregar as fontes)
- `react-native-reanimated` (animações sutis)
- `Lottie` (animações decorativas opcionais)

---

## 🧠 Diretrizes para o Copilot

Quando gerar componentes, siga estas regras:
- Use a **paleta e tipografia** definidas acima.  
- Mantenha o **estilo emocional, romântico e acolhedor**.  
- Use nomes de componentes claros, ex: `TelaInicial`, `TelaInstrucoes`, `TelaCategorias`, `CardPergunta`.  
- Implemente **animações suaves** (fade, slide, scale).  
- Priorize **legibilidade e conforto visual**.  
- Todos os botões devem ter feedback tátil (press animation).  
- Respeite a hierarquia visual (título → número → texto → botões).  

---

## 🚀 Sugestões de comandos para Copilot Chat

💡 **Para gerar telas:**
> “Crie a tela de categorias do app ‘10 Dates para se Conectar’ em React Native com Expo, seguindo o estilo do projeto.”

💡 **Para gerar componentes de UI:**
> “Crie um componente CardPergunta com título da categoria, número e texto da pergunta, estilizado com a cor temática.”

💡 **Para animações:**
> “Adicione uma animação de fade e slide ao trocar de pergunta, usando react-native-reanimated.”

💡 **Para tipografia:**
> “Adicione suporte para Poppins e Raleway usando expo-font.”

---

## 🧩 Estrutura recomendada de pastas

/src
  /components
    QuestionCard.js        // Reusable component to display a question card
    PrimaryButton.js       // Reusable styled button component
  /screens
    HomeScreen.js          // Welcome screen (“Tela Inicial”)
    HowToPlayScreen.js     // Instructions screen (“Tela Instrucoes”)
    CategoriesScreen.js    // Category selection screen (“Tela Categorias”)
    QuestionScreen.js      // Main game screen showing questions (“Tela Pergunta”)
    FinalScreen.js         // Closing/reflection screen (“Tela Final”)
  /theme
    colors.js              // Color palette (base + category colors)
    fonts.js               // Font configuration (Poppins, Open Sans, etc.)
    styles.js              // Global style helpers or shared styles
App.js                     // Entry point: loads navigation and fonts



---

## ✅ Objetivo final
Construir um app mobile que transforme o jogo físico **“10 Dates para se Conectar”** em uma **experiência digital imersiva, suave e romântica**, mantendo a essência da conexão entre casais.

---

🪄 *Copilot, siga estas instruções sempre que gerar código para este projeto.*
