document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const userType = document.getElementById("userType").value;
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (!userType) {
    alert("Selecione o tipo de usuário!");
    return;
  }

  // Simulação temporária de autenticação (substituir depois por chamada ao backend)
  if (userType === "admin" && user === "admin" && pass === "1234") {
    alert("Login de administrador realizado!");
    window.location.href = "/html/menu_admin.html";
  } else if (userType === "aluno" && user === "aluno" && pass === "1234") {
    alert("Login de aluno realizado!");
    window.location.href = "/html/check.html";
  } else {
    alert("Usuário ou senha incorretos.");
  }
});
