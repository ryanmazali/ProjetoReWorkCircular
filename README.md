# ♻️ ReWork Circular  
### Plataforma Educacional e de Impacto Socioambiental para Cooperativas e Trabalhadores Requalificados

---

## 📘 Descrição Geral do Projeto

O **ReWork Circular** é uma plataforma digital que simula a conexão entre **trabalhadores requalificados**, **cooperativas de reciclagem** e **empresas comprometidas com ESG**.  
Seu objetivo é **promover inclusão social**, **capacitação profissional**, além de facilitar a **gestão de operações sustentáveis** dentro das cooperativas.

O projeto contém:

- Simulações completas de cadastro (usuário e cooperativa)
- Dashboards funcionais (trabalhador e cooperativa)
- Páginas institucionais completas
- Conteúdo educativo alinhado às **ODS da ONU**
- Design totalmente **responsivo (Mobile First)**
- Gráficos construídos com **CSS puro**
- Fluxos realistas que simulam plataformas profissionais

---

## 🛠️ Tecnologias Utilizadas

### **Front-end**
- HTML5  
- CSS3 (mobile-first, breakpoints 810px e 1200px)  
- JavaScript Puro (ES6)  
- Flexbox, Grid, Conic-Gradient  
- Lucide Icons (biblioteca de ícones)

### **Apoio**
- Placehold.co (avatares simulados)  
- Google Fonts  
- Estrutura simples, sem frameworks, totalmente didática

---

## 👥 Integrantes do Grupo — Turma 1TDSPR

| Integrante | RM | GitHub | LinkedIn | Foto |
|-----------|------|---------|-----------|-------|
| **Ryan Mazali** | 567168 | https://github.com/ryanmazali | https://linkedin.com/in/ryanmazali/ | ![](assets/foto-ryan.jpeg) |
| **Diego Paulino** | 566841 | https://github.com/DiegoCPaulino | https://www.linkedin.com/in/diego-paulino-9bb31b36a/ | ![](assets/foto-diego.jpg) |
| **Guilherme Dabul** | 559901 | https://github.com/guidabuul | https://www.linkedin.com/in/guilhermedabul/ | ![](assets/foto-guilherme.jpg) |

---

## 🎯 Objetivo do Projeto

O ReWork Circular surgiu para resolver desafios reais enfrentados nas cooperativas:

### **Problemas identificados**
- Falta de tecnologia para gerenciamento operacional  
- Dificuldade no acompanhamento de **indicadores ambientais e sociais (ESG)**  
- Pouca capacitação dos trabalhadores  
- Ausência de padronização em operações como triagem e logística reversa  

### **O que o ReWork oferece**
✔ Capacitação por meio de cursos simulados  
✔ Dashboard com métricas ambientais  
✔ Gestão de colaboradores e candidatos  
✔ Conteúdo alinhado às ODS da ONU  
✔ Inclusão social e oportunidade de melhoria de renda  

---

## 🌱 ODS que o projeto atende

As páginas do projeto apresentam que o ReWork Circular contribui com:

- **ODS 8 – Trabalho Decente e Crescimento Econômico**  
- **ODS 9 – Indústria, Inovação e Infraestrutura**  
- **ODS 12 – Consumo e Produção Responsáveis**  
- **ODS 13 – Ação Contra a Mudança Global do Clima**  
- **ODS 16 – Paz, Justiça e Instituições Eficazes**  
- **ODS 17 – Parcerias e Meios de Implementação**

Cada ODS possui uma explicação detalhada dentro da página dedicada **ods.html**.

---

## 📂 Estrutura de Pastas do Projeto

```text
ProjetoReWorkCircular/
│
├── index.html                     # Página inicial
├── sobre.html                     # Sobre o Projeto
├── faq.html                       # Perguntas Frequentes
├── contato.html                   # Formulário de contato
├── integrantes.html               # Página de integrantes
├── ods.html                       # Página explicando as ODS
├── simulacao_cadastro.html        # Página inicial da simulação
│
├── cadastro_usuario.html          # Cadastro do trabalhador
├── cadastro_cooperativa.html      # Cadastro da cooperativa
│
├── dashboard_trabalhador.html     # Dashboard do usuário
├── dashboard_cooperativa.html     # Dashboard da cooperativa
│
├── /assets
│   ├── logos
│   ├── ícones
│   ├── fotos dos integrantes
│   └── imagens ilustrativas
│
├── /css
│   ├── global.css
│   ├── header.css
│   ├── footer.css
│   ├── index.css
│   ├── sobre.css
│   ├── contato.css
│   ├── faq.css
│   ├── ods.css
│   ├── integrantes.css
│   ├── simulacao.css
│   ├── cadastro_usuario.css
│   ├── cadastro_cooperativa.css
│   ├── dashboard_usuario.css
│   └── dashboard_cooperativa.css
│
└── /js
    └── main.js        # Menu mobile, validações, FAQ e redirecionamentos

## ▶️ Como abrir o projeto
Nenhuma instalação é necessária.

### **1. Clonar o repositório**
git clone https://github.com/ryanmazali/ProjetoReWorkCircular

### **2. Abrir o projeto**
Basta abrir o arquivo **index.html** diretamente no navegador.

✔ Funciona **100% offline**  
✔ Não requer instalação  
✔ Nenhuma dependência externa  
✔ Funciona em qualquer navegador moderno

---

## 🖼️ Imagens, Ícones e Gráficos

O projeto utiliza diversos elementos visuais importantes para reforçar a experiência:

- **Logo oficial** (`/assets/logo_rework-final.png`)
- Avatares simulados para candidatos e colaboradores
- Gráficos totalmente criados com **CSS puro**, utilizando:
  - `conic-gradient` (para gráficos de rosca)
  - `flex` e `grid` (para barras, preenchimentos e alinhamentos)
- Ícones dinâmicos da biblioteca **Lucide (JS)**

---

## 🔧 Guia Técnico

O ReWork Circular foi projetado com foco total em:

### **Princípios de desenvolvimento**
- 🎯 **Mobile First** (todas as telas começam no mobile)
- 🧩 CSS modular e organizado por página
- 🚫 Sem frameworks — propósito didático e técnico
- ⚡ JavaScript simples, claro e sem dependências
- 🧱 Estrutura de pastas limpa e padronizada

### **Funções implementadas no `main.js`**
- Abertura e fechamento do menu hambúrguer  
- Sistema de FAQ com animação de expandir/recolher  
- Validação do formulário de contato (nome, e-mail, assunto, mensagem)  
- Mostra/oculta mensagens de erro em tempo real  
- Função de **redirecionamento** para dashboards após cadastro  
- Geração e *log* de JSON simulando envio para API  
- Tratamento de eventos e controle DOM centralizado

---

## 🔗 Acesse o projeto

👉 [Clique aqui para acessar o repositório no GitHub](https://github.com/ryanmazali/ProjetoReWorkCircular)

---

## 📝 Considerações Finais

Este projeto foi desenvolvido para a disciplina de **Front-End** da FIAP**, com foco em:**

- Criação de interfaces reais e funcionais  
- Aplicação prática de responsividade (mobile → desktop)  
- Domínio de HTML, CSS e JavaScript puro  
- Clareza e padronização visual  
- Estrutura de navegação coerente  
- Adoção de diretrizes baseadas nas **ODS da ONU**

O **ReWork Circular** demonstra como o design e a tecnologia podem promover **inclusão social, qualificação profissional e impacto positivo** dentro do contexto das cooperativas e da economia circular.

---
