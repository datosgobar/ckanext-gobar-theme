/**
 * gobar-apis.js
 * Filtros de la página /apis: origen (grupo) y tipo (REST o geoservicios).
 * Sin JS el panel queda oculto (atributo hidden) y se ve la lista completa.
 */
(function () {
  var panel = document.querySelector('[data-gobar-apis-filtros]');
  if (!panel) return;
  var estado = { grupo: '', tipo: '' };
  var resultado = panel.querySelector('[data-gobar-apis-resultado]');
  var vacio = document.querySelector('[data-gobar-apis-vacio]');
  var grupos = document.querySelectorAll('.gobar-apis-grupo');

  function aplicar() {
    var total = 0;
    grupos.forEach(function (g) {
      var visiblesGrupo = 0;
      var grupoOk = !estado.grupo || g.getAttribute('data-grupo') === estado.grupo;
      g.querySelectorAll('.gobar-api').forEach(function (api) {
        var ok = grupoOk && (!estado.tipo || api.getAttribute('data-tipo') === estado.tipo);
        api.hidden = !ok;
        if (ok) visiblesGrupo++;
      });
      g.hidden = visiblesGrupo === 0;
      total += visiblesGrupo;
    });
    resultado.textContent = total === 1 ? 'Mostrando 1 API' : 'Mostrando ' + total + ' APIs';
    if (vacio) vacio.hidden = total !== 0;
  }

  panel.addEventListener('change', function (e) {
    var sel = e.target.closest('select[data-filtro]');
    if (!sel) return;
    estado[sel.getAttribute('data-filtro')] = sel.value;
    aplicar();
  });

  panel.hidden = false;
  aplicar();
})();
