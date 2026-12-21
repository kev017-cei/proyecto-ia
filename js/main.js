(() => {
  "use strict";

  const alternador = document.querySelector(".navegacion__alternador");
  const navegacion = document.querySelector(".navegacion");
  const consultaMovil = window.matchMedia("(max-width: 768px)");

  const actualizarEstadoActivo = () => {
    if (!navegacion) return;

    const paginaActual = window.location.pathname.split("/").pop() || "index.html";
    navegacion.querySelectorAll(".navegacion__enlace").forEach((enlace) => {
      let destino;
      try {
        destino = new URL(enlace.href, window.location.href);
      } catch (_error) {
        return;
      }

      if (destino.origin !== window.location.origin) return;
      const coincide = (destino.pathname.split("/").pop() || "index.html") === paginaActual;
      enlace.classList.toggle("navegacion__enlace--activo", coincide);
      if (coincide) {
        enlace.setAttribute("aria-current", "page");
      } else {
        enlace.removeAttribute("aria-current");
      }
    });
  };

  if (alternador && navegacion) {
    const estaAbierto = () => alternador.getAttribute("aria-expanded") === "true";

    const cerrarMenu = (devolverFoco = false) => {
      alternador.setAttribute("aria-expanded", "false");
      alternador.setAttribute("aria-label", "Abrir menú");
      alternador.setAttribute("title", "Abrir menú");
      navegacion.classList.remove("navegacion--abierta");
      if (consultaMovil.matches) navegacion.setAttribute("aria-hidden", "true");
      if (devolverFoco) alternador.focus();
    };

    const sincronizarNavegacion = () => {
      if (!consultaMovil.matches) {
        cerrarMenu();
        navegacion.removeAttribute("aria-hidden");
        return;
      }
      if (!estaAbierto()) navegacion.setAttribute("aria-hidden", "true");
    };

    alternador.addEventListener("click", () => {
      const abierto = estaAbierto();
      alternador.setAttribute("aria-expanded", String(!abierto));
      const accion = abierto ? "Abrir menú" : "Cerrar menú";
      alternador.setAttribute("aria-label", accion);
      alternador.setAttribute("title", accion);
      navegacion.classList.toggle("navegacion--abierta", !abierto);
      if (!abierto) {
        navegacion.removeAttribute("aria-hidden");
      } else if (consultaMovil.matches) {
        navegacion.setAttribute("aria-hidden", "true");
      }
    });

    navegacion.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) cerrarMenu();
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && estaAbierto()) cerrarMenu(true);
    });

    if (typeof consultaMovil.addEventListener === "function") {
      consultaMovil.addEventListener("change", sincronizarNavegacion);
    } else {
      consultaMovil.addListener(sincronizarNavegacion);
    }

    sincronizarNavegacion();
  }

  actualizarEstadoActivo();

  document.querySelectorAll(".acordeon:not(details)").forEach((acordeon) => {
    const disparadores = acordeon.querySelectorAll(
      '[data-acordeon-disparador], button[aria-controls], .acordeon__resumen'
    );

    disparadores.forEach((disparador) => {
      if (disparador.tagName.toLowerCase() === "summary") return;

      const panelId = disparador.getAttribute("aria-controls");
      const panel = panelId
        ? document.getElementById(panelId)
        : disparador.nextElementSibling;

      if (!panel) return;
      const abierto = disparador.getAttribute("aria-expanded") === "true";
      disparador.setAttribute("aria-expanded", String(abierto));
      panel.hidden = !abierto;

      disparador.addEventListener("click", () => {
        const ahoraAbierto = disparador.getAttribute("aria-expanded") === "true";
        disparador.setAttribute("aria-expanded", String(!ahoraAbierto));
        panel.hidden = ahoraAbierto;
      });
    });
  });

  const filtroDia = document.querySelector(
    '#filtro-dia, [data-filtro-dia], [name="dia"], [name="día"]'
  );
  const busqueda = document.querySelector(
    '#buscar-line-up, [data-busqueda-lineup], [name="buscar"], .line-up__busqueda'
  );
  const dias = Array.from(document.querySelectorAll(".programacion__dia"));
  const filas = Array.from(document.querySelectorAll(".tabla tbody tr"));
  const artistas = Array.from(document.querySelectorAll(".lineup__artista"));
  const tarjetasLineup = Array.from(document.querySelectorAll(".lineup-card"));

  if (dias.length || filas.length || artistas.length || tarjetasLineup.length) {
    const normalizar = (texto) =>
      String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

    const coincideDia = (texto, seleccionado) => {
      const valor = normalizar(seleccionado);
      if (!valor || valor === "todos" || valor === "todas" || valor === "all") return true;

      const textoNormalizado = normalizar(texto);
      if (textoNormalizado === valor || textoNormalizado.includes(valor)) return true;

      const numeroSeleccionado = valor.match(/\d+/);
      const numeroTexto = textoNormalizado.match(/\d+/);
      return Boolean(
        numeroSeleccionado &&
          numeroTexto &&
          numeroSeleccionado[0] === numeroTexto[0]
      );
    };

    const aplicarFiltros = () => {
      const diaSeleccionado = filtroDia ? filtroDia.value : "";
      const textoBusqueda = normalizar(busqueda ? busqueda.value : "");

      dias.forEach((dia) => {
        const textoDia = dia.dataset.dia || dia.querySelector(".programacion__titulo")?.textContent || "";
        const coincideTexto =
          !textoBusqueda || normalizar(dia.textContent).includes(textoBusqueda);
        dia.hidden = !coincideDia(textoDia, diaSeleccionado) || !coincideTexto;
      });

      filas.forEach((fila) => {
        const textoFila = fila.dataset.dia || fila.textContent;
        const coincideTexto =
          !textoBusqueda || normalizar(fila.textContent).includes(textoBusqueda);
        fila.hidden = !coincideDia(textoFila, diaSeleccionado) || !coincideTexto;
      });

      artistas.forEach((artista) => {
        const textoArtista = artista.dataset.dia || artista.textContent;
        const coincideTexto =
          !textoBusqueda || normalizar(artista.textContent).includes(textoBusqueda);
        artista.hidden =
          !coincideDia(textoArtista, diaSeleccionado) || !coincideTexto;
      });

      tarjetasLineup.forEach((tarjeta) => {
        const coincideTexto =
          !textoBusqueda || normalizar(tarjeta.textContent).includes(textoBusqueda);
        tarjeta.hidden = !coincideTexto;
      });
    };

    if (filtroDia) filtroDia.addEventListener("change", aplicarFiltros);
    if (busqueda) busqueda.addEventListener("input", aplicarFiltros);
  }

  const filtrosEntorno = Array.from(document.querySelectorAll("[data-entorno-filtro]"));
  const tarjetasEntorno = Array.from(document.querySelectorAll("[data-entorno-categoria]"));

  if (filtrosEntorno.length && tarjetasEntorno.length) {
    filtrosEntorno.forEach((filtro) => {
      filtro.addEventListener("click", () => {
        const categoria = filtro.dataset.entornoFiltro;

        filtrosEntorno.forEach((opcion) => {
          const activo = opcion === filtro;
          opcion.classList.toggle("entorno__filtro--activo", activo);
          opcion.setAttribute("aria-pressed", String(activo));
        });

        tarjetasEntorno.forEach((tarjeta) => {
          tarjeta.hidden =
            categoria !== "todos" && tarjeta.dataset.entornoCategoria !== categoria;
        });
      });
    });
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImagen = document.querySelector(".lightbox__imagen");
  const lightboxCerrar = document.querySelector(".lightbox__cerrar");

  if (lightbox && lightboxImagen && lightboxCerrar) {
    const cerrarLightbox = () => {
      if (typeof lightbox.close === "function") {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
      }
    };

    document.querySelectorAll("[data-lightbox-abrir]").forEach((boton) => {
      boton.addEventListener("click", () => {
        const imagen = boton.querySelector("img");
        if (!imagen) return;
        lightboxImagen.src = imagen.currentSrc || imagen.src;
        lightboxImagen.alt = imagen.alt;
        if (typeof lightbox.showModal === "function") {
          lightbox.showModal();
        } else {
          lightbox.setAttribute("open", "");
        }
      });
    });

    lightboxCerrar.addEventListener("click", cerrarLightbox);
    lightbox.addEventListener("click", (evento) => {
      if (evento.target === lightbox) cerrarLightbox();
    });
  }

  const botonesDiaLineup = Array.from(document.querySelectorAll(".lineup-days [data-dia]"));
  if (botonesDiaLineup.length) {
    botonesDiaLineup.forEach((boton) => {
      boton.addEventListener("click", () => {
        botonesDiaLineup.forEach((item) => item.classList.toggle("activo", item === boton));
        const dia = boton.dataset.dia;
        document.querySelectorAll(".lineup-card").forEach((tarjeta) => {
          tarjeta.hidden = dia !== "todos" && tarjeta.dataset.dia !== dia;
        });
      });
    });
  }

  const artistaFicha = document.querySelector(".artista-ficha");
  const artistaFichaCerrar = document.querySelector(".artista-ficha__cerrar");

  if (artistaFicha && artistaFichaCerrar) {
    const cerrarFicha = () => {
      if (typeof artistaFicha.close === "function") {
        artistaFicha.close();
      } else {
        artistaFicha.removeAttribute("open");
      }
    };

    document.querySelectorAll(".lineup-card[data-artista]").forEach((tarjeta) => {
      tarjeta.addEventListener("click", () => {
        document.querySelector("#artista-ficha-nombre").textContent =
          tarjeta.dataset.artista || "";
        document.querySelector("#artista-ficha-origen").textContent =
          tarjeta.dataset.origen || "";
        document.querySelector("#artista-ficha-estilo").textContent =
          tarjeta.dataset.estilo || "";
        document.querySelector("#artista-ficha-info").textContent =
          tarjeta.dataset.info || "";

        if (typeof artistaFicha.showModal === "function") {
          artistaFicha.showModal();
        } else {
          artistaFicha.setAttribute("open", "");
        }
      });
    });

    artistaFichaCerrar.addEventListener("click", cerrarFicha);
    artistaFicha.addEventListener("click", (evento) => {
      if (evento.target === artistaFicha) cerrarFicha();
    });
  }

  const mapa = document.querySelector("[data-mapa]");
  if (mapa) {
    const zoom = mapa.querySelector(".mapa-zoom");
    const info = mapa.querySelector(".viaje-mapa__info");
    let nivel = 1;

    const aplicarZoom = () => {
      if (zoom) zoom.style.transform = `scale(${nivel})`;
      if (zoom) zoom.style.transformOrigin = "50% 50%";
    };

    mapa.querySelectorAll("[data-mapa-accion]").forEach((boton) => {
      boton.addEventListener("click", () => {
        const accion = boton.dataset.mapaAccion;
        if (accion === "zoom-in") nivel = Math.min(1.8, nivel + 0.2);
        if (accion === "zoom-out") nivel = Math.max(0.8, nivel - 0.2);
        if (accion === "reset") nivel = 1;
        aplicarZoom();
      });
    });

    mapa.querySelectorAll(".mapa-punto").forEach((punto) => {
      const mostrarInfo = () => {
        if (!info) return;
        info.querySelector("strong").textContent = punto.dataset.mapaNombre || "";
        info.querySelector("span").textContent = punto.dataset.mapaInfo || "";
      };
      punto.addEventListener("click", mostrarInfo);
      punto.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          mostrarInfo();
        }
      });
    });
  }
})();
