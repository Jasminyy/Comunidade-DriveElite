import API from "./api.js";

export async function login(email, senha) {
 const response = await fetch(`${API}/login`,{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
 });
 const data = await response.json();

 if (!response.ok) {
    alert(data.message || "usuario não existe");
    return;
 }

 localStorage.setItem("usuario", JSON.stringify(data.usuario));
}
