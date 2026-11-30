/* ==========================================================================
   Portal "Descobrir Gaia e Porto" — Funcionalidades JavaScript (Etapa E8)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    iniciarBarraAcessibilidade();
    iniciarFiltroCartoes();
    iniciarValidacaoContactos();
    iniciarCalculadoraRoteiro();
});

/* --------------------------------------------------------------------------
   Controlos de Acessibilidade (Tamanho de Letra e Contraste)
   Atua globalmente em todas as páginas e guarda estado no localStorage.
   -------------------------------------------------------------------------- */
function iniciarBarraAcessibilidade() {
    const header = document.querySelector("header");
    if (!header) return;

    // 1. Injeta as regras de Alto Contraste de forma limpa e abrangente
    const estiloContraste = document.createElement("style");
    estiloContraste.textContent = `
        /* 1. Fundos principais, cartões, formulários e caixas de destaque */
        body.alto-contraste,
        body.alto-contraste main,
        body.alto-contraste section,
        body.alto-contraste article,
        body.alto-contraste footer,
        body.alto-contraste form,
        body.alto-contraste section div,
        body.alto-contraste div.bg-white,
        body.alto-contraste .card,
        body.alto-contraste .method-box,
        body.alto-contraste .bg-white,
        body.alto-contraste .bg-light,
        body.alto-contraste .alert,
        body.alto-contraste [class*="dica"],
        body.alto-contraste [class*="callout"],
        body.alto-contraste [class*="box"],
        body.alto-contraste [class*="destaque"] {
            background-color: #000000 !important;
            background-image: none !important;
            color: #FFFFFF !important;
        }

        body.alto-contraste section,
        body.alto-contraste article,
        body.alto-contraste form,
        body.alto-contraste div.bg-white,
        body.alto-contraste .card,
        body.alto-contraste .method-box,
        body.alto-contraste .alert {
            border: 1px solid #FFD700 !important;
        }

        /* 2. Tabelas Bootstrap e personalizadas */
        body.alto-contraste table,
        body.alto-contraste thead,
        body.alto-contraste tbody,
        body.alto-contraste tr,
        body.alto-contraste th,
        body.alto-contraste td {
            --bs-table-bg: #000000 !important;
            --bs-table-striped-bg: #121212 !important;
            --bs-table-hover-bg: #1A1A1A !important;
            --bs-table-color: #FFFFFF !important;
            background-color: #000000 !important;
            color: #FFFFFF !important;
            border-color: #FFD700 !important;
        }
        body.alto-contraste thead th {
            background-color: #1A1A1A !important;
            color: #FFD700 !important;
        }

        /* 3. Acordeões (Perguntas Frequentes) */
        body.alto-contraste .accordion-item,
        body.alto-contraste .accordion-body,
        body.alto-contraste .accordion-collapse {
            background-color: #000000 !important;
            color: #FFFFFF !important;
            border-color: #FFD700 !important;
        }
        body.alto-contraste .accordion-button {
            background-color: #121212 !important;
            color: #FFD700 !important;
            border-bottom: 1px solid #FFD700 !important;
        }

        /* 4. Títulos, labels do formulário a AMARELO, textos e links */
        body.alto-contraste h1,
        body.alto-contraste h2,
        body.alto-contraste h3,
        body.alto-contraste h4,
        body.alto-contraste h5,
        body.alto-contraste caption,
        body.alto-contraste strong,
        body.alto-contraste label,
        body.alto-contraste .form-label,
        body.alto-contraste .form-check-label,
        body.alto-contraste a:not(.btn):not(.nav-link) {
            color: #FFD700 !important;
        }
        body.alto-contraste p,
        body.alto-contraste li,
        body.alto-contraste span:not(.badge),
        body.alto-contraste address,
        body.alto-contraste .text-muted,
        body.alto-contraste div {
            color: #FFFFFF !important;
        }

        body.alto-contraste input,
        body.alto-contraste textarea,
        body.alto-contraste select,
        body.alto-contraste .form-control,
        body.alto-contraste .form-select {
            background-color: #121212 !important;
            color: #FFFFFF !important;
            border: 1px solid #FFD700 !important;
        }
        body.alto-contraste input::placeholder,
        body.alto-contraste textarea::placeholder {
            color: #CBD5E0 !important;
            opacity: 1 !important;
        }
    `;
    document.head.appendChild(estiloContraste);

    // 2. Cria a barra no topo do cabeçalho
    const barra = document.createElement("div");
    barra.setAttribute("role", "region");
    barra.setAttribute("aria-label", "Ferramentas de acessibilidade");
    barra.style.backgroundColor = "#1A202C";
    barra.style.color = "#FFFFFF";
    barra.style.padding = "0.4rem 0";
    barra.style.fontSize = "0.875rem";

    barra.innerHTML = `
        <div class="container d-flex flex-wrap justify-content-end align-items-center gap-2">
            <span class="me-auto small">Acessibilidade rápida:</span>
            <button type="button" id="btn-diminuir-texto" class="btn btn-sm btn-outline-light" aria-label="Diminuir tamanho do texto">A-</button>
            <button type="button" id="btn-repor-texto" class="btn btn-sm btn-outline-light" aria-label="Repor tamanho normal do texto">A</button>
            <button type="button" id="btn-aumentar-texto" class="btn btn-sm btn-outline-light" aria-label="Aumentar tamanho do texto">A+</button>
            <button type="button" id="btn-contraste" class="btn btn-sm btn-warning fw-bold text-dark" aria-pressed="false">Alto Contraste</button>
        </div>
    `;

    header.prepend(barra);

    const htmlEl = document.documentElement;
    let tamanhoAtual = parseInt(localStorage.getItem("dg_font_size"), 10) || 100;
    let altoContraste = localStorage.getItem("dg_high_contrast") === "true";

    const aplicarPreferencias = () => {
        htmlEl.style.fontSize = `${tamanhoAtual}%`;
        const btnContraste = document.getElementById("btn-contraste");

        if (altoContraste) {
            document.body.classList.add("alto-contraste");
            if (btnContraste) btnContraste.setAttribute("aria-pressed", "true");
        } else {
            document.body.classList.remove("alto-contraste");
            if (btnContraste) btnContraste.setAttribute("aria-pressed", "false");
        }
    };

    aplicarPreferencias();

    document.getElementById("btn-aumentar-texto")?.addEventListener("click", () => {
        if (tamanhoAtual < 125) {
            tamanhoAtual += 5;
            localStorage.setItem("dg_font_size", String(tamanhoAtual));
            aplicarPreferencias();
        }
    });

    document.getElementById("btn-diminuir-texto")?.addEventListener("click", () => {
        if (tamanhoAtual > 85) {
            tamanhoAtual -= 5;
            localStorage.setItem("dg_font_size", String(tamanhoAtual));
            aplicarPreferencias();
        }
    });

    document.getElementById("btn-repor-texto")?.addEventListener("click", () => {
        tamanhoAtual = 100;
        localStorage.setItem("dg_font_size", "100");
        aplicarPreferencias();
    });

    document.getElementById("btn-contraste")?.addEventListener("click", () => {
        altoContraste = !altoContraste;
        localStorage.setItem("dg_high_contrast", String(altoContraste));
        aplicarPreferencias();
    });
}

/* --------------------------------------------------------------------------
   Filtro de Cartões por Localização e Pesquisa Textual
   Ativa-se automaticamente se existir o contentor #zona-filtros na página.
   -------------------------------------------------------------------------- */
function iniciarFiltroCartoes() {
    const zonaFiltros = document.getElementById("zona-filtros");
    const cartoes = document.querySelectorAll(".item-filtravel");
    if (!zonaFiltros || cartoes.length === 0) return;

    const botoesFiltro = zonaFiltros.querySelectorAll("[data-filtro]");
    const campoPesquisa = document.getElementById("campo-pesquisa");
    const contadorResultados = document.getElementById("contador-resultados");

    let categoriaAtiva = "todos";
    let termoPesquisa = "";

    const atualizarLista = () => {
        let visiveis = 0;

        cartoes.forEach((cartao) => {
            const local = (cartao.getAttribute("data-local") || "").toLowerCase();
            const texto = (cartao.textContent || "").toLowerCase();

            const correspondeCategoria = categoriaAtiva === "todos" || local.includes(categoriaAtiva);
            const correspondeTexto = termoPesquisa === "" || texto.includes(termoPesquisa);

            if (correspondeCategoria && correspondeTexto) {
                cartao.classList.remove("d-none");
                visiveis++;
            } else {
                cartao.classList.add("d-none");
            }
        });

        if (contadorResultados) {
            contadorResultados.textContent = visiveis === 1
                ? "1 resultado encontrado."
                : ` ${visiveis} resultados encontrados. ⁠`;
        }
    };

    botoesFiltro.forEach((btn) => {
        btn.addEventListener("click", () => {
            botoesFiltro.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
            categoriaAtiva = (btn.getAttribute("data-filtro") || "todos").toLowerCase();
            atualizarLista();
        });
    });

    if (campoPesquisa) {
        campoPesquisa.addEventListener("input", (e) => {
            termoPesquisa = e.target.value.trim().toLowerCase();
            atualizarLista();
        });
    }

    atualizarLista();
}

/* --------------------------------------------------------------------------
   Validação Acessível do Formulário de Contactos
   Ativa-se em contactos.html (#form-contacto).
   -------------------------------------------------------------------------- */
function iniciarValidacaoContactos() {
    const form = document.getElementById("form-contacto");
    if (!form) return;

    const feedback = document.getElementById("feedback-formulario");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = form.querySelector("[name='nome']")?.value.trim() || "";
        const email = form.querySelector("[name='email']")?.value.trim() || "";
        const mensagem = form.querySelector("[name='mensagem']")?.value.trim() || "";

        const erros = [];
        if (nome.length < 3) erros.push("Indique o seu nome completo (mínimo 3 caracteres).");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push("Introduza um endereço de e-mail válido.");
        if (mensagem.length < 10) erros.push("A mensagem deve ter pelo menos 10 caracteres.");

        if (!feedback) return;

        if (erros.length > 0) {
            feedback.className = "alert alert-danger mt-3";
            feedback.innerHTML = `<strong>Corrija os seguintes campos:</strong><ul class="mb-0 mt-1">${erros.map((err) => `<li>${err}</li>`).join("")}</ul>`;
            feedback.focus();
        } else {
            feedback.className = "alert alert-success mt-3";
            feedback.textContent = `Obrigado, ${nome}! A sua mensagem foi registada com sucesso pela equipa Descobrir Gaia e Porto. ⁠`;
            form.reset();
            feedback.focus();
        }
    });
}

/* --------------------------------------------------------------------------
   Simulador de Orçamento e Tempo de Visita (Roteiros)
   Ativa-se em roteiros.html (#simulador-roteiro).
   -------------------------------------------------------------------------- */
function iniciarCalculadoraRoteiro() {
    const simulador = document.getElementById("simulador-roteiro");
    if (!simulador) return;

    const btnCalcular = document.getElementById("btn-calcular-roteiro");
    const resultadoBox = document.getElementById("resultado-roteiro");

    btnCalcular?.addEventListener("click", () => {
        const pessoas = Math.max(1, parseInt(document.getElementById("num-pessoas")?.value, 10) || 1);
        const incluirCaves = document.getElementById("opt-caves")?.checked || false;
        const incluirTeleferico = document.getElementById("opt-teleferico")?.checked || false;
        const incluirCruzeiro = document.getElementById("opt-cruzeiro")?.checked || false;

        let custoPorPessoa = 0;
        let horasEstimadas = 2.5; // Passeio base a pé Gaia <-> Porto

        if (incluirCaves) {
            custoPorPessoa += 18;
            horasEstimadas += 1.5;
        }
        if (incluirTeleferico) {
            custoPorPessoa += 9;
            horasEstimadas += 0.5;
        }
        if (incluirCruzeiro) {
            custoPorPessoa += 15;
            horasEstimadas += 1.0;
        }

        const total = custoPorPessoa * pessoas;

        if (resultadoBox) {
            resultadoBox.className = "alert alert-info mt-3 mb-0";
            resultadoBox.innerHTML = `
                <strong>Estimativa do Roteiro (${pessoas} ${pessoas === 1 ? "pessoa" : "pessoas"}):</strong><br>
                Duração aproximada: <strong>${horasEstimadas.toFixed(1)} horas</strong> |
                Custo estimado de entradas/transportes: <strong>${total.toFixed(2)} €</strong>
            `;
        }
    });
}