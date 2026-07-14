# Identidade Visual e Arquivos Coringa

Esta pasta (`pasta coringa`) contém os arquivos essenciais que definem a identidade visual do seu portfólio. Você pode copiar esta pasta para futuros projetos para garantir que todos tenham a mesma cara, estilo, e marca (logo).

## Estrutura da Pasta

- `styles/global.css`: Define as variáveis CSS globais de cores para os temas Claro (Light) e Escuro (Dark), o background, fontes, scrollbar, botões padrão e estilos básicos para a criação da estrutura Bento Box.
- `styles/index.css`: Define a estética complementar focada no seu portfólio, como a seção do "terminal" (estilo Mac) com animações, além das configurações refinadas das colunas, botões pretos (modo claro) e grids de habilidades e projetos.
- `assets/logo.svg`: Sua logo vetorial oficial (letreiro A N inclinado dinamicamente, da cor Azul Royal `#2563eb`).

## 🎨 Paleta de Cores e Temas

A estrutura é toda baseada em variáveis CSS (`--var`). Para acessar essas cores, utilize os arquivos fornecidos. Aqui está o resumo técnico das cores para replicar a estética:

### Modo Claro (Light Theme)
- **Background Principal:** `#ffffff` (Branco puro)
- **Background de Cartões/Superfícies:** `#f4f4f5` (Cinza claro sutil para o estilo Bento Box)
- **Texto Principal:** `#09090b` (Quase preto para evitar contraste agressivo aos olhos)
- **Texto Secundário:** `#52525b` (Cinza médio)
- **Acentos (Botões/Destaques):** `#000000` (Preto puro para autoridade)

### Modo Escuro (Dark Theme)
- **Background Principal:** `#000000` (Preto puro OLED)
- **Background de Cartões/Superfícies:** `#0a0a0a` e `#18181b` (Tons de quase preto/chumbo escuro)
- **Texto Principal:** `#fafafa` (Branco suave)
- **Texto Secundário:** `#a1a1aa` (Cinza zinco)
- **Acentos (Botões/Destaques):** `#ffffff` (Branco no escuro)

### Cores Auxiliares (Tema Mac / Terminal)
Se for usar o mesmo terminal nos projetos futuros:
- **Vermelho (Fechar):** `#ef4444`
- **Amarelo (Minimizar/Aviso):** `#f59e0b` ou `#fbbf24`
- **Verde (Maximizar/Sucesso/Online):** `#10b981` ou `#22c55e`
- **Roxo (IA/Lógica):** `#a855f7`

## 🖋️ Fontes

O projeto utiliza duas famílias principais:
- **Sem serifa (Para textos normais e navegação):** `Geist`, `Inter`, ou `-apple-system, sans-serif`.
- **Monoespaçada (Para tags, terminais e subtítulos "dev"):** `Courier New`, `JetBrains Mono` ou fontes da família `monospace`.

## Como Utilizar em um Novo Projeto
1. Copie o conteúdo da pasta `styles` para o seu diretório de CSS do novo projeto e faça as importações (ex: `import './styles/global.css'`).
2. Copie `logo.svg` para a sua pasta pública ou de assets e utilize a tag `<img src="caminho/logo.svg" />`.
3. Certifique-se de que o corpo do HTML ou os componentes sigam a mesma marcação que utiliza as variáveis CSS criadas no `:root` e no `[data-theme="dark"]`.
