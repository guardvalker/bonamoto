// Modo día/noche y color de la app. Se carga en el <head> para pintar bien desde el primer cuadro.
(function () {
  const colores = [
    { id: "verde", nombre: "Verde azulado", dia: "#0f6b70", noche: "#a6efe3" },
    { id: "azul", nombre: "Azul", dia: "#1552c4", noche: "#a9cbff" },
    { id: "violeta", nombre: "Violeta", dia: "#7126d6", noche: "#dcc2ff" },
    { id: "rojo", nombre: "Rojo", dia: "#b80c32", noche: "#ffafc3" },
    { id: "naranja", nombre: "Naranja", dia: "#a34400", noche: "#ffc49a" },
  ];
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");
  const leer = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  let modo = leer("bonamoto-modo") || "auto";
  let color = leer("bonamoto-color") || "verde";
  const oscuro = () => (modo === "auto" ? sistema.matches : modo === "noche");

  function aplicar() {
    const raiz = document.documentElement, osc = oscuro();
    const c = colores.find((x) => x.id === color) || colores[0];
    raiz.dataset.theme = osc ? "dark" : "light";
    raiz.style.setProperty("--accent", osc ? c.noche : c.dia);
    window.dispatchEvent(new Event("tema"));
  }
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  sistema.addEventListener("change", aplicar);
  window.Tema = {
    colores, oscuro,
    modo: () => modo,
    color: () => color,
    ponerModo(v) { modo = v; guardar("bonamoto-modo", v); aplicar(); },
    ponerColor(v) { color = v; guardar("bonamoto-color", v); aplicar(); },
  };
  aplicar();
})();
