---
name: cro
description: Diretrizes de copywriting e otimização de conversão para Landing Pages
version: 1.0.0
---

# Skill: Engenharia de Conversão (CRO) e Copywriting Persuasivo

## Objetivo
Garantir que a estrutura visual gerada pelo Codex CLI maximize a taxa de cliques (CTR) e conversão (leads agendados no WhatsApp), aplicando gatilhos psicológicos validados e arquitetura de leitura escaneável.

## Referências Teóricas Integradas
1. **Robert Cialdini (Persuasão):** Aplicação prática de Autoridade, Prova Social, Escassez e Reciprocidade nas seções corretas.
2. **Eugene Schwartz (Níveis de Consciência):** Design focado em público de tráfego pago (Consciente do Problema ou Consciente da Solução).

## Diretrizes de Layout para Alta Conversão (CRO)

### 1. Acima da Dobra (Hero Section) - Foco em Atenção e Autoridade
- A Headline deve ter tamanho de destaque massivo (`text-3xl md:text-5xl`) e focar estritamente no Desejo ou na Solução de um Problema, nunca em termos genéricos.
- O botão de CTA principal deve possuir um sutil efeito dinâmico de pulsar do Tailwind (`animate-pulse` ou transições suaves de escala) para atrair o olho do usuário imediatamente.
- Elemento de micro-copy logo abaixo do CTA reforçando segurança e privacidade (Gatilho da Quebra de Objeção Imediata).

### 2. Seção de Dor e Conexão (Pain Section)
- Organizar as dores em listas escaneáveis (Bullet Points elegantes), usando ícones de atenção discretos (da biblioteca Lucide, como `AlertCircle` ou `CheckCircle` suaves).
- O design desta seção deve contrastar levemente com a Hero para marcar a quebra de narrativa emocional.

### 3. Prova Social e Validação (Social Proof)
- Blocos de "Antes e Depois" devem ter um tratamento visual lado a lado perfeitamente simétrico em telas grandes, empilhando em mobile (`grid-cols-1 md:grid-cols-2`).
- Depoimentos textuais em itálico com citações em destaque (`text-neutral-700 italic`), aplicando bordas suaves para isolar o depoimento como um elemento de alta confiança.

### 4. Oferta Irrecusável e Ancoragem (Offer)
- O preço ou a listagem dos tratamentos deve parecer um "Contrato de Valor". Use grids limpos com efeitos de hover que destacam o card de maior interesse (Gatilho da Afinidade).

### 5. FAQ Dinâmico (Quebra de Objeções)
- O acordeão deve abrir e fechar com transições suaves de opacidade do Tailwind (`transition-all duration-300`). 
- Os títulos das perguntas frequentes devem ser destacados em negrito para facilitar a leitura rápida de usuários apressados.
