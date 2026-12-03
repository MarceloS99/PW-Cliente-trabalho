# PW-Cliente-trabalho — Descobrir Gaia & Porto

Trabalho Prático de Programação Web – Cliente (ISLA Gaia): Guia turístico e cultural de Vila Nova de Gaia e Porto.

* **Unidade Curricular:** Programação Web – Cliente [15791]
* **Instituição:** ISLA Gaia
* **Docente:** José Augusto de Araújo Monteiro
* **URL Público:** `https://descobrirgaiaporto.vercel.app`
* **Artigo Científico (PDF):** Disponível na raiz do repositório (`Artigo_Acessibilidade_Porto_Gaia.pdf`) e na página `acessibilidade.html`.

---

## 1. Identificação do Grupo

* **Marcelo Sousa** – a22502530 (`MarceloS99`)
* **João Teixeira** – a22509201 (`joaorteixeira12`)
* **Eurico Cunha** – a22509399 (`euricocunha`)
* **Diogo Cruz** – a22506634 (`cruz2z`)

---

## 2. Tema, Proposta e Público-Alvo

* **Tema e Proposta:** Sítio Web informativo e acessível sobre a região de Vila Nova de Gaia e Porto, servindo como guia turístico e cultural de proximidade.
* **Público-Alvo:** Turistas nacionais e estrangeiros, visitantes ocasionais de fim de semana e estudantes universitários que procuram rotas pedonais, monumentos históricos, horários e pontos gastronómicos típicos.

---

## 3. Estrutura do Portal e Arquitetura Técnica

O portal é composto por **7 páginas HTML5 semânticas** (`index.html`, `monumentos.html`, `gastronomia.html`, `roteiros.html`, `contactos.html`, `acessibilidade.html` e `comparacao.html`), complementadas por folhas de estilo personalizadas (`estilos.css` e `bootstrap-custom.css`) e interatividade em JavaScript (`script.js`).

---

## 4. Framework CSS Adotada e Integração (jsDelivr CDN)(Etapa 6)

•⁠  ⁠*Framework:* Bootstrap
•⁠  ⁠*Versão:* v5.3.3
•⁠  ⁠*Método de Integração:* CDN oficial *jsDelivr* (⁠ https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css ⁠ e ⁠ bootstrap.bundle.min.js ⁠), complementada por uma única folha de estilos personalizada (⁠ bootstrap-custom.css ⁠).

#### Justificação Técnica da Escolha do jsDelivr
A integração do Bootstrap v5.3.3 através da rede de distribuição de conteúdos oficial *jsDelivr* fundamenta-se nos seguintes critérios técnicos:

•⁠  ⁠*Fonte Oficial e Estabilidade:* O jsDelivr é o servidor CDN oficial recomendado pela documentação do Bootstrap, garantindo disponibilidade contínua e bloqueio de versão (⁠ @5.3.3 ⁠) para evitar que atualizações futuras quebrem o layout do portal.

•⁠  ⁠*Desempenho e Cache Global:* A entrega dos ficheiros em formato minificado (⁠ .min.css ⁠ e ⁠ .bundle.min.js ⁠) a partir de servidores geograficamente próximos reduz o tempo de carregamento e tira partido da cache partilhada dos navegadores, contribuindo diretamente para pontuações $\ge 90$ no Google Lighthouse.

•⁠  ⁠*Separação de Responsabilidades:* Ao carregar a framework externamente e concentrar todas as regras visuais do grupo num único ficheiro local (⁠ bootstrap-custom.css ⁠), garante-se que o código-fonte original do Bootstrap permanece intacto e o repositório GitHub se mantém leve e organizado.

•⁠  ⁠*Segurança e Integridade (⁠ SRI ⁠):* As etiquetas de importação incluem validação criptográfica Subresource Integrity (⁠ integrity="sha384-..." ⁠), assegurando ao navegador que os ficheiros transferidos são autênticos e não sofreram adulterações.


---

## 5. Funcionalidades JavaScript Implementadas (Etapa E8)

O ficheiro `script.js` implementa quatro funcionalidades interativas sem erros na consola:

1. **Barra Global de Acessibilidade:** Ajuste dinâmico do tamanho da letra (`A-`, `A`, `A+`) e modo de **Alto Contraste** (WCAG AAA) com persistência via `localStorage` em todas as páginas.
2. **Filtro Dinâmico e Pesquisa de Monumentos:** Filtragem instantânea por margem (`Todos`, `Vila Nova de Gaia`, `Porto`) e pesquisa textual na página `monumentos.html` com atualização acessível (`aria-live="polite"`).
3. **Validação Acessível do Formulário de Contactos:** Verificação dinâmica dos campos obrigatórios (`nome`, `email`, `mensagem`) em `contactos.html` com mensagens de erro ou confirmação sem recarregamento da página.
4. **Simulador de Orçamento e Tempo de Roteiro:** Cálculo automático da duração estimada e custo total em `roteiros.html` consoante o número de visitantes e experiências selecionadas.

---

## 6. Instruções de Utilização e Execução

### Acesso Online (Recomendado)
1. Aceder diretamente ao portal publicado em: `https://descobrirgaiaporto.vercel.app`
2. Utilizar a barra superior de **Acessibilidade rápida** (`A-`, `A`, `A+` e **Alto Contraste**) para adaptar a leitura em qualquer página.
3. Na página **Monumentos**, utilizar o campo de pesquisa ou os botões de filtro (`Todos`, `Vila Nova de Gaia`, `Porto`) para filtrar os locais.
4. Na página **Roteiros**, configurar o número de visitantes e experiências para calcular o orçamento e duração estimados.
5. Na página **Acessibilidade**, clicar em **Descarregar Artigo Completo (PDF)** para consultar o artigo científico do projeto.

### Execução Local
1. Clonar o repositório:
   ```bash
   git clone [https://github.com/MarceloS99/PW-Cliente-trabalho.git](https://github.com/MarceloS99/PW-Cliente-trabalho.git)
   ```
2. Abrir a pasta `PW-Cliente-trabalho` no Visual Studio Code e iniciar com a extensão **Live Server** (ou abrir `index.html` diretamente num navegador moderno).

---

## 7. Histórico de Versões (Etapas do Projeto)

* **v1.0 (E1 – E3 — 09/10 a 16/10):** Planeamento inicial, sitemap, wireframes, guia de estilo e estrutura base HTML5 semântica (`index.html`, `monumentos.html`, `gastronomia.html`, `roteiros.html`, `contactos.html`, `acessibilidade.html`).
* **v2.0 (E4 – E5 — 22/10 a 30/10):** Criação da folha de estilos `estilos.css`, arquitetura *Mobile-First*, layouts com Flexbox/CSS Grid e validações W3C HTML/CSS sem erros.
* **v3.0 (E6 – E7 — Novembro):** Integração do **Bootstrap v5.3.3** via CDN com personalização em `bootstrap-custom.css`, criação da página `comparacao.html`, relatório de decisão da framework (`decisao_framework.md`) e auditorias Lighthouse/WAVE.
* **v4.0 (E8 — Entrega Final):** Implementação das funcionalidades JavaScript (`script.js`), integração do artigo científico final em PDF com declaração de utilização de IA, validação final W3C/Lighthouse (pontuação >= 90) e publicação online com tag `E8`.

---

## 8. Metodologia de Trabalho Colaborativo e Contribuições

Todo o portal web e o artigo científico associado (*Avaliação Empírica do Contributo da IA na Geração de Texto Alternativo para Leitores de Ecrã*) foram concebidos, discutidos e desenvolvidos **em conjunto por todos os elementos do grupo**, com partilha contínua de ideias e decisões em todas as partes do projeto. Para efeitos de organização técnica e gestão dos *commits* no repositório Git, a execução principal foi distribuída da seguinte forma:

* **Marcelo Sousa (a22502530):** Implementação da página inicial (`index.html`), planeamento, sitemap, guia de estilo, desenvolvimento da folha de estilos base (`estilos.css`), componentes Bootstrap e organização do `README.md`.
* **João Teixeira (a22509201):** Implementação das páginas `monumentos.html`, `acessibilidade.html` e `comparacao.html`, estrutura *Mobile-First* com Bootstrap e desenvolvimento das funcionalidades JavaScript (`script.js`).
* **Eurico Cunha (a22509399):** Implementação das páginas `gastronomia.html`, `roteiros.html`, formatações responsivas para dispositivos móveis, validações técnicas e documento de decisão da framework (`decisao_framework.md`).
* **Diogo Cruz (a22506634):** Implementação da página `contactos.html`, validações W3C, redação e estruturação do `README.md`, implementação de layouts com Flexbox, integração da grelha e componentes Bootstrap v5.3.3 em `index.html` e `monumentos.html`, elaboração do sitemap e wireframes.
* **Trabalho Conjunto (Todos os Elementos):** Realização de todas as etapas dividindo-as em commits individuais, redação, revisão e validação empírica do artigo científico em PDF, definição da arquitetura global do portal, testes de acessibilidade e revisão cruzada de todas as etapas.