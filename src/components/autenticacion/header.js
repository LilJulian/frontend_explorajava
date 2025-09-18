import headerHtml from './header.html?raw';
import { isAuth, logout, getUserInfo } from "../../helpers/auth.js";
import Swal from "sweetalert2";

export const renderHeader = async (elemento) => {
  elemento.innerHTML = headerHtml;
  await updateHeader(elemento);
};

export const updateHeader = async (elemento) => {
  const autenticado = await isAuth();
  const rol = localStorage.getItem("id_rol") || null;

  // Referencias
  const busqueda = elemento.querySelector("#busqueda-container");
  const menuGuest = elemento.querySelector("#menu-guest");
  const menuViajes = elemento.querySelector("#menu-viajes");
  const menuCiudades = elemento.querySelector("#menu-ciudades");
  const menuCliente = elemento.querySelector("#menu-cliente");
  const menuLogout = elemento.querySelector("#menu-logout");

  // 🔁 Oculta todos los menús primero
  [menuGuest, menuViajes, menuCiudades, menuCliente, menuLogout]
    .forEach(m => m && m.classList.add("oculto"));
    menuViajes.classList.remove("menu-opciones--principal")

  const hash = location.hash;

  if (!autenticado) {
    busqueda.classList.remove("oculto");
    

    // ✅ Solo mostrar login/signup si estamos en #/login o #/registro
    if (hash === "#/login" || hash === "#/registro") {
      if (menuGuest) menuGuest.classList.remove("oculto");
      menuViajes.classList.remove("menu-opciones--principal")
    }
  }

  // 👤 Autenticado
  else {
    busqueda.classList.add("oculto");
    busqueda.classList.add("oculto");
    menuViajes.classList.add("menu-opciones--principal")
    
    // 🧹 Si existe el menú de invitado, lo removemos por completo
    if (menuGuest) menuGuest.remove();

    menuLogout.classList.remove("oculto");

    if ((rol === "1" || rol === "2") && hash === "#/viajes") {
      menuViajes.classList.add("oculto");
      
      menuViajes.classList.remove("contenido-general")
      
    }
    if (rol === "3" && (hash === "#/cliente" || hash === "#/reservasCliente" || hash.startsWith("#/boletos") || hash === "#/reserva" || hash === "#/ticketForm")) {
      menuCiudades.classList.add("oculto");
      menuViajes.classList.add("oculto");
      menuCiudades.classList.remove("menu-opciones--principal")
      menuViajes.classList.remove("menu-opciones--principal")
      menuCliente.classList.add("menu-opciones--principal")
    }
    if (rol === "3" && hash === "#/ticketForm") {
      menuCliente.classList.add("oculto");
      menuCliente.classList.remove("menu-opciones--principal")
    }

    if ((rol === "1" || rol === "2") &&
      (hash === "#/viajes" || hash === "#/transportes" || hash === "#/tablaTransportes" || hash === "#/tablaViajes" || hash === "#/tablaTransportes" || hash === "#/superadmin"  )) {
      menuCiudades.classList.add("oculto");
      menuViajes.classList.add("menu-opciones--principal")
      menuCiudades.classList.remove("menu-opciones--principal")
    }

    if ((rol === "1" || rol === "2") &&
      ( hash === "#/tablaCiudades" || hash === "#/rutaCiudad" || hash === "#/ciudades")) {
      menuCiudades.classList.remove("oculto");
      menuViajes.classList.add("oculto");
      menuViajes.classList.remove("menu-opciones--principal")
      menuCiudades.classList.add("menu-opciones--principal")
    }

    if (rol === "3" && (hash === "#/cliente" || hash === "#/reservasCliente")) {
      menuCliente.classList.remove("oculto");
    }

    const btnLogout = elemento.querySelector("#logout-link");
    if (btnLogout) {
      btnLogout.addEventListener("click", async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
          title: "¿Seguro que deseas cerrar sesión?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Sí, salir",
          cancelButtonText: "Cancelar",
          reverseButtons: true
        });

        if (result.isConfirmed) {
          logout();
          await Swal.fire({
            icon: "success",
            title: "Sesión cerrada correctamente",
            showConfirmButton: false,
            timer: 1500
          });
          location.hash = "#/login";
          updateHeader(elemento);
        }
      });
    }
  }

  // 📌 Listener para búsqueda de ticket
  const formBuscar = elemento.querySelector("#buscar-ticket-form");
  if (formBuscar) {
    formBuscar.addEventListener("submit", (e) => {
      e.preventDefault();
      const valor = (formBuscar.querySelector("[name='ticket']").value || "").trim();
      if (!valor) return alert("Ingresa un ID de ticket");
      if (!/^\d+$/.test(valor)) return alert("El ID debe ser numérico");
      location.hash = `#/ticket/${encodeURIComponent(valor)}`;
    });
  }
};
