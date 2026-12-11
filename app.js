/* ============ INICIALIZACAO ============ */
const estadoRestaurado = carregarEstado();
atualizarMarcaUI();
atualizarControlesPeriodo();
if (estadoRestaurado) {
  atualizarDatasDoMes();
} else {
  atualizarStatusPeriodo();
  dadosParcial.push(novoParcial());
  dadosParcial.push(novoParcial());
  dadosParcial.push(novoParcial());
}
renderParcial();
renderFechamento();
switchTab(modo);
window.addEventListener("beforeunload", salvarEstado);
