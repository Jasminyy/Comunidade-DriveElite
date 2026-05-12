const API_URL = "http://localhost:3000";
const DEFAULT_AVATAR = "https://api.dicebear.com/9.x/initials/svg?seed=Drive%20Elite&backgroundColor=633bbc&textColor=ffffff";
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80";

let currentTipo = "";
let currentPage = 1;
let totalPages = 4;
let isLoginMode = true;
let usuarioLogado = JSON.parse(localStorage.getItem("usuarioDriveElite") || "null");
let curtidasUsuario = carregarCurtidasUsuario();

const postsDemo = [
    {
        id: 1,
        nome: "Gustavo Silva",
        avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Gustavo%20Silva&backgroundColor=111827&textColor=ffffff",
        tipo: "CARROS",
        criado: "2026-05-04T14:32:00.000Z",
        titulo: "Novo projeto concluido! Audi RS7",
        descricao: "Muito feliz com o resultado desse projeto. Cada detalhe pensado para performance e elegancia. O que acharam?",
        imagem: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80",
        likes: 32,
        comentarios: 8,
        tags: "#audi #rs7 #projeto"
    },
    {
        id: 2,
        nome: "Rafa Oliveira",
        avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Rafa%20Oliveira&backgroundColor=991b1b&textColor=ffffff",
        tipo: "EVENTOS",
        criado: "2026-05-04T12:15:00.000Z",
        titulo: "Encontro noturno em Floripa",
        descricao: "Que encontro incrivel! Obrigado a todos que participaram. Ate o proximo!",
        imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
        likes: 21,
        comentarios: 5,
        tags: "#encontro #florianopolis"
    },
    {
        id: 3,
        nome: "Leo Martins",
        avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Leo%20Martins&backgroundColor=374151&textColor=ffffff",
        tipo: "DICAS",
        criado: "2026-05-04T10:05:00.000Z",
        titulo: "Dica: cuidados com os pneus",
        descricao: "Manter a calibragem em dia faz toda a diferenca na seguranca e no consumo do seu carro.",
        imagem: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80",
        likes: 18,
        comentarios: 3,
        tags: "#dicas #pneus #manutencao"
    },
    {
        id: 4,
        nome: "Juliana Costa",
        avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Juliana%20Costa&backgroundColor=78350f&textColor=ffffff",
        tipo: "AVALIAÇÕES",
        criado: "2026-05-04T08:45:00.000Z",
        titulo: "Avaliacao: Jeep Compass 2025",
        descricao: "Dirigi o novo Compass e trouxe minha opiniao sincera sobre desempenho, conforto e tecnologia.",
        imagem: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
        likes: 27,
        comentarios: 12,
        tags: "#jeep #compass #avaliacao"
    }
];

function normalizarUsuario(usuario) {
    if (!usuario) return null;

    return {
        id: usuario.id || usuario.idusuarios,
        nome: usuario.nome,
        email: usuario.email,
        avatar: usuario.avatar || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(usuario.nome || usuario.email)}&backgroundColor=633bbc&textColor=ffffff`
    };
}

function chaveCurtidas() {
    const id = usuarioLogado?.id || "visitante";
    return `curtidasDriveElite:${id}`;
}

function carregarCurtidasUsuario() {
    const id = usuarioLogado?.id || "visitante";
    const curtidas = JSON.parse(localStorage.getItem(`curtidasDriveElite:${id}`) || "[]");
    return new Set(curtidas.map(String));
}

function salvarCurtidasUsuario() {
    localStorage.setItem(chaveCurtidas(), JSON.stringify([...curtidasUsuario]));
}

function abrirAuth(modo = "login") {
    isLoginMode = modo !== "cadastro";
    atualizarAuthUI();
    document.getElementById("auth-overlay").classList.remove("hidden");
    document.getElementById("auth-overlay").setAttribute("aria-hidden", "false");
}

function fecharAuth() {
    document.getElementById("auth-overlay").classList.add("hidden");
    document.getElementById("auth-overlay").setAttribute("aria-hidden", "true");
}

async function executarAuth() {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const nome = document.getElementById("nome-cadastro").value.trim();

    if (!email || !senha || (!isLoginMode && !nome)) {
        alert("Preencha todos os campos!");
        return;
    }

    const rota = isLoginMode ? "/login" : "/cadastrar";
    const payload = isLoginMode ? { email, senha } : { nome, email, senha };

    try {
        const response = await fetch(`${API_URL}${rota}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) {
            if (isLoginMode && response.status === 401) {
                alert("usuario não existe");
                return;
            }

            alert(data.message || "Erro na operação");
            return;
        }

        if (isLoginMode) {
            usuarioLogado = normalizarUsuario(data.usuario);
            localStorage.setItem("usuarioDriveElite", JSON.stringify(usuarioLogado));
            curtidasUsuario = carregarCurtidasUsuario();
            fecharAuth();
            iniciarSite();
            return;
        }

        alert("Cadastro realizado com sucesso! Agora faça login.");
        abrirAuth("login");
        document.getElementById("email").value = email;
        document.getElementById("senha").value = "";
    } catch (error) {
        console.error("Erro na requisição:", error);
        alert("Erro ao conectar com o servidor. Confira se o backend está rodando em http://localhost:3000.");
    }
}

async function carregarFeed(tipo = currentTipo) {
    try {
        const query = tipo ? `?tipo=${encodeURIComponent(tipo)}` : "";
        const response = await fetch(`${API_URL}/acoes${query}`);

        if (!response.ok) throw new Error("Não foi possível buscar ações");

        const acoes = await response.json();
        renderizarPosts(acoes.length ? acoes : postsDemo.filter(post => !tipo || post.tipo === tipo));
    } catch (error) {
        console.warn("Usando feed demonstrativo porque o backend não respondeu:", error);
        renderizarPosts(postsDemo.filter(post => !tipo || post.tipo === tipo));
    }
}

function renderizarPosts(acoes) {
    const feed = document.getElementById("feed-container");

    if (!acoes.length) {
        feed.innerHTML = "<div class='empty-state'>Nenhuma postagem encontrada para este filtro.</div>";
        return;
    }

    feed.innerHTML = acoes.map(post => {
        const id = post.id || post.idacoes;
        const idTexto = String(id);
        const curtido = curtidasUsuario.has(idTexto) || post.curtiu === true;
        const tipo = post.tipo || "CARROS";
        const badgeClass = `badge-${tipo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace("ç", "c")}`;
        const data = post.criado
            ? new Date(post.criado).toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            })
            : "agora";

        return `
            <article class="post-card">
                <div class="post-container">
                    <img src="${post.avatar || DEFAULT_AVATAR}" class="author-thumb" alt="Foto de ${post.nome || "usuario"}">
                    <div class="post-body">
                        <div class="post-meta">
                            <strong>${post.nome || "Usuario Drive Elite"}</strong>
                            <span class="category-badge ${badgeClass}">${tipo}</span>
                            <span class="category-info">${data}</span>
                        </div>
                        <div class="post-main-content">
                            <img src="${post.imagem || DEFAULT_IMAGE}" class="post-image" alt="Imagem da publicacao ${post.titulo || "Drive Elite"}">
                            <div class="post-text">
                                <h4>${post.titulo}</h4>
                                <p>${post.descricao}</p>
                                <div class="tags">${post.tags || "#driveelite #comunidade"}</div>
                                <div class="comment-box hidden" id="comment-box-${idTexto}">
                                    <input id="comentario-${idTexto}" type="text" placeholder="Escreva um comentário...">
                                    <button class="btn-main" type="button" onclick="comentar('${idTexto}')">Enviar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="post-actions">
                        <button class="action-btn like ${curtido ? "liked" : ""}" 
        type="button" 
        id="like-Btn-${idTexto}" 
        onclick="curtir('${idTexto}')">
    
    <img class="action-icon" 
         id="like-img-${idTexto}" 
         src="img/${curtido ? "coracao-vermelho.svg" : "coracao.svg"}" alt="">
    
    <span id="like-count-${idTexto}">${post.likes || 0}</span>
</button>
                        <button class="action-btn comment" type="button" onclick="abrirComentario('${idTexto}')" aria-label="Comentar">
                            <img class="action-icon" src="img/comentario.svg" alt="">
                            <span>${post.comentarios || 0}</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function exigirLogin() {
    if (usuarioLogado) return true;
    alert("usuario não existe");
    return false;
}

async function curtir(acaoId) {
    if (!exigirLogin()) return;

    try {
        const response = await fetch(`${API_URL}/like`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "usuario-id": usuarioLogado.id
            },
            body: JSON.stringify({ acaoId })
        });

        if (!response.ok) throw new Error("Erro ao curtir");

        const data = await response.json();
        if (data.like) {
            curtidasUsuario.add(String(acaoId));
        } else {
            curtidasUsuario.delete(String(acaoId));
        }
        salvarCurtidasUsuario();
        carregarFeed();
    } catch (error) {
        alert("Não foi possível curtir agora.");
    }
}

function abrirComentario(acaoId) {
    if (!exigirLogin()) return;
    document.getElementById(`comment-box-${acaoId}`).classList.toggle("hidden");
}

async function comentar(acaoId) {
    if (!exigirLogin()) return;

    const input = document.getElementById(`comentario-${acaoId}`);
    const conteudo = input.value.trim();
    if (!conteudo) return alert("Digite um comentário.");

    try {
        await fetch(`${API_URL}/comentario`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "usuario-id": usuarioLogado.id
            },
            body: JSON.stringify({ acaoId, conteudo })
        });
        input.value = "";
        carregarFeed();
    } catch (error) {
        alert("Não foi possível comentar agora.");
    }
}

function mostrarModalAcao(mostrar = true) {
    if (!exigirLogin()) return;
    document.getElementById("new-post-card").classList.toggle("hidden", !mostrar);
}

async function criarAcao() {
    if (!exigirLogin()) return;

    const titulo = document.getElementById("acao-titulo").value.trim();
    const descricao = document.getElementById("acao-descricao").value.trim();
    const tipo = document.getElementById("acao-tipo").value;
    const imagem = document.getElementById("acao-imagem").value.trim() || DEFAULT_IMAGE;

    if (!titulo || !descricao) return alert("Preencha título e descrição.");

    try {
        const response = await fetch(`${API_URL}/acao`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "usuario-id": usuarioLogado.id
            },
            body: JSON.stringify({ titulo, descricao, tipo, imagem })
        });

        if (!response.ok) throw new Error("Erro ao publicar");

        document.getElementById("acao-titulo").value = "";
        document.getElementById("acao-descricao").value = "";
        document.getElementById("acao-imagem").value = "";
        mostrarModalAcao(false);
        carregarFeed();
    } catch (error) {
        alert("Não foi possível publicar agora.");
    }
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    atualizarAuthUI();
}

function atualizarAuthUI() {
    document.getElementById("auth-title").innerText = isLoginMode ? "Login" : "Cadastro";
    document.getElementById("auth-description").innerText = isLoginMode
        ? "Entre para curtir, comentar e registrar suas ações."
        : "Crie sua conta e entre automaticamente no banco de dados.";
    document.getElementById("btn-auth").innerText = isLoginMode ? "Entrar" : "Criar conta";
    document.getElementById("nome-cadastro").style.display = isLoginMode ? "none" : "block";

    const helper = document.getElementById("text-helper");
    const toggle = document.getElementById("link-toggle");
    if (helper) helper.innerText = isLoginMode ? "Não possui conta?" : "Já possui conta?";
    if (toggle) toggle.innerText = isLoginMode ? "Cadastre-se" : "Fazer login";
}

function iniciarSite() {
    usuarioLogado = normalizarUsuario(usuarioLogado);

    if (usuarioLogado) {
        document.getElementById("guest-card").classList.add("hidden");
        document.getElementById("user-card").classList.remove("hidden");
        document.getElementById("top-logout").classList.remove("hidden");
        curtidasUsuario = carregarCurtidasUsuario();
        document.getElementById("user-nome").innerText = usuarioLogado.nome || "Usuário";
        document.getElementById("user-avatar").src = usuarioLogado.avatar;
    } else {
        document.getElementById("guest-card").classList.remove("hidden");
        document.getElementById("user-card").classList.add("hidden");
        document.getElementById("top-logout").classList.add("hidden");
        curtidasUsuario = carregarCurtidasUsuario();
    }

    carregarFeed();
}

function logout() {
    localStorage.removeItem("usuarioDriveElite");
    usuarioLogado = null;
    iniciarSite();
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", (event) => {
        document.querySelector(".filter-btn.active")?.classList.remove("active");
        event.currentTarget.classList.add("active");
        currentTipo = event.currentTarget.dataset.tipo || "";
        currentPage = 1;
        carregarFeed(currentTipo, currentPage);
    });
});


async function carregarFeed(tipo = currentTipo, page = currentPage) {
    try {
        const query = new URLSearchParams();

        if (tipo) {
            query.append("tipo", tipo);
        }

        query.append("page", page);

        const response = await fetch(`${API_URL}/acoes?${query.toString()}`);

        if (!response.ok) {
            throw new Error("Erro ao carregar feed");
        }

        const data = await response.json();

        const acoes = data.acoes || [];
        totalPages = data.pagination?.TotalPages || 1;
        currentPage = data.pagination?.CurrentPage || 1;

        if (acoes.length === 0) {

    document.getElementById("feed-container").innerHTML = `
    
        <div class="empty-feed">
            <h2>Nenhuma publicação encontrada</h2>
            <p>Não existem ações cadastradas nesta página.</p>
        </div>
    
    `;

} else {

    renderizarPosts(acoes);

}

        atualizarPaginacao();

    } catch (error) {
        console.error("Erro no feed:", error);

        const postsFiltrados = postsDemo.filter(post =>
            !tipo || post.tipo === tipo
        );

        totalPages = 1;
        currentPage = 1;

        renderizarPosts(postsFiltrados);

        atualizarPaginacao();
    }
}
function atualizarPaginacao() {
    const pageInfo = document.getElementById("page-info");
    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");

    pageInfo.innerText = `Página ${currentPage} de ${totalPages}`;

    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
}

function mudarPagina(direcao) {
    const novaPagina = currentPage + direcao;

    if (novaPagina < 1 || novaPagina > totalPages) {
        return;
    }

    carregarFeed(currentTipo, novaPagina);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function irParaPagina(pagina) {
    currentPage = pagina;

    carregarFeed(currentTipo, currentPage);

    atualizarBotoesPaginacao();
}

function atualizarBotoesPaginacao() {

    const botoes = document.querySelectorAll(".btn-pag");

    botoes.forEach(btn => {

        const numero = Number(btn.innerText);

        if (!isNaN(numero)) {

            btn.classList.remove("active");

            if (numero === currentPage) {
                btn.classList.add("active");
            }
        }
    });

    document.getElementById(
        "page-info"
    ).innerText = `Página ${currentPage} de 4`;
}

function mudarPagina(pagina) {

    if (pagina < 1 || pagina > 4) return;

    currentPage = pagina;

    carregarFeed(currentTipo, currentPage);

    atualizarBotoesPaginacao();
}

iniciarSite();
