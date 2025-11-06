function abrirTela(tela) {
  switch (tela) {
    case 'criarEvento':
      alert("Abrir tela de criação de evento");
      break;
    case 'gerarQr':
      alert("Abrir tela de geração de QR Code");
      break;
    case 'relatorios':
      alert("Abrir tela de relatórios");
      break;
    case 'aprovarCadastros':
      alert("Abrir tela de aprovação de cadastros");
      break;
    case 'historico':
      window.location.href = "historico.html";
      break;
    default:
      alert("Função em desenvolvimento!");
  }
}
