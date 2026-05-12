const API = "http://localhost:3000";

function getUser() {
  return JSON.parse(localStorage.getItem("usuarioDriveElite"));
}

// ❤️ LIKE
function requireUser() {
  const user = getUser();
  if (user) return user;
  alert("Faça login para curtir 💜");
  return null;
}

window.curtir = async (acaoId) => {
  const user = requireUser();
  if (!user) return;

  try {
    const response = await fetch(`${API}/like`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "usuario-id": user.id
      },
      body: JSON.stringify({ acaoId })
    });

    const data = await response.json();

    const likeBtn = document.querySelector(`#like-Btn-${acaoId}`);
    const likeImg = document.querySelector(`#like-img-${acaoId}`);
    const likeCount = document.querySelector(`#like-count-${acaoId}`);

    let total = parseInt(likeCount.innerText);

    if (data.like) {
      likeImg.src = ".";
      likeBtn.classList.add("liked");
      likeCount.innerText = total + 1;
    } else {
      likeImg.src = "./img/coracao.svg";
      likeBtn.classList.remove("liked");
      likeCount.innerText = total - 1;
    }
  } catch (error) {
    console.error(error);
    alert("Erro ao curtir");
  };
};
// 💬 COMENTÁRIO
window.comentar = async (acaoId) => {
  const user = requireUser();
  if (!user) return;

  const input = document.getElementById(`comentario-${acaoId}`);
  const conteudo = input.value.trim();

  if (!conteudo) return alert("Digite um comentário.");

  await fetch(`${API}/comentario`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "usuario-id": user.id
    },
    body: JSON.stringify({ acaoId, conteudo })
  });

  input.value = "";
  location.reload();
};

window.criarAcao = async () => {
  const user = requireUser();
  if (!user) return;

  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const tipo = document.getElementById("tipo")?.value || "CARROS";
  const imagem = document.getElementById("imagem")?.value || "";
  if (!titulo || !descricao) return alert("Preencha tudo!");

  await fetch(`${API}/acao`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "usuario-id": user.id
    },
    body: JSON.stringify({ titulo, descricao, tipo, imagem })
  });

  location.reload();
};