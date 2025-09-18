import { renderHeader, updateHeader } from "./components/autenticacion/header.js";
import { router } from "./router/router.js";
import './styles/index.js';

const header = document.querySelector("#header");
const app = document.querySelector("#app");

window.addEventListener("DOMContentLoaded", async () => {
  await renderHeader(header); // Solo una vez
  await updateHeader(header); // Primera actualización para que no parpadee
  router(app); // Luego carga la vista
});

window.addEventListener("hashchange", async () => {
  await updateHeader(header); // Actualiza header según nueva ruta/estado
  router(app); // Después carga la vista correspondiente
});
