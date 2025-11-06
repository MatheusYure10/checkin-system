document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const aluno = {
    nomeCompleto: document.getElementById("nomeCompleto").value,
    matricula: document.getElementById("matricula").value,
    emailInstitucional: document.getElementById("emailInstitucional").value,
    login: document.getElementById("login").value,
    senha: document.getElementById("senha").value,
  };

  console.log("Dados enviados:", aluno);

  alert("Cadastro enviado! Aguarde aprovação do administrador.");
  e.target.reset();
  window.location.href = "index.html";
});
