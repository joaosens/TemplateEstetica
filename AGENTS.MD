# Regras de Desenvolvimento - Template

## Stack
- Vite + React + TypeScript + Tailwind CSS (Mobile-first).
- Deploy na Vercel, performance com foco em nota 100 no Lighthouse.

## Arquitetura Obrigatória (Sem Exceções)
- O site deve ser gerado a partir de um único arquivo de dados: `src/config/siteConfig.ts`.
- NENHUM componente visual pode ter textos, imagens ou links fixos (hardcoded).
- Todos os componentes devem ler suas propriedades diretamente de `siteConfig.ts`.

## Regras de SEO Técnico e Performance
- Todo componente de imagem (`<img>`) DEVE conter a propriedade `alt` obrigatória puxando descrições semânticas.
- O componente principal deve renderizar apenas um elemento `<h1>` na página inteira, contendo a palavra-chave principal e a cidade (Ex: siteConfig.company.segment + " em " + siteConfig.company.city).
- Use tags estruturais do HTML5: os blocos devem ser envolvidos em `<section>`, o topo em `<header>` e o rodapé em `<footer>`. Não use `<div>` para separar seções principais.
- Adicione meta tags básicas de Open Graph (og:title, og:description) no arquivo index.html ou configure o componente correspondente para compartilhamento amigável no WhatsApp.

## Comportamento da IA
- Escreva código TypeScript limpo, direto e componentizado.
- Evite bibliotecas externas desnecessárias. Use Tailwind puro para transições e animações.


