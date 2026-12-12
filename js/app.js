/* js/app.js */
document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 0. PREFERENCIAS PERSISTENTES DE ACCESIBILIDAD (A-, A+, Alto contraste, Voz)
  // =========================================================================
  const rootHtml = document.documentElement;
  const STORAGE_FONT_KEY = "petroperu_font_scale";
  const STORAGE_CONTRAST_KEY = "petroperu_high_contrast";
  const STORAGE_SPEECH_KEY = "petroperu_read_aloud";

  let fontScale = parseInt(localStorage.getItem(STORAGE_FONT_KEY) || "100", 10);
  let highContrast = localStorage.getItem(STORAGE_CONTRAST_KEY) === "true";
  let readAloudEnabled = localStorage.getItem(STORAGE_SPEECH_KEY) === "true";

  const applyAccessibilityPreferences = () => {
    rootHtml.style.fontSize = `${fontScale}%`;
    rootHtml.classList.toggle("high-contrast", highContrast);

    const btnContrast = document.getElementById("btn-high-contrast");
    if (btnContrast) {
      btnContrast.setAttribute("aria-pressed", String(highContrast));
    }

    const btnRead = document.getElementById("btn-read-aloud");
    if (btnRead) {
      btnRead.setAttribute("aria-pressed", String(readAloudEnabled));
    }
  };

  const speakText = (text) => {
    if (!readAloudEnabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-PE";
    window.speechSynthesis.speak(utterance);
  };

  applyAccessibilityPreferences();

  const btnFontDown = document.getElementById("btn-font-down");
  const btnFontUp = document.getElementById("btn-font-up");
  const btnHighContrast = document.getElementById("btn-high-contrast");
  const btnReadAloud = document.getElementById("btn-read-aloud");

  if (btnFontDown) {
    btnFontDown.addEventListener("click", () => {
      fontScale = Math.max(90, fontScale - 10);
      localStorage.setItem(STORAGE_FONT_KEY, String(fontScale));
      applyAccessibilityPreferences();
      speakText("Letra más pequeña");
    });
  }

  if (btnFontUp) {
    btnFontUp.addEventListener("click", () => {
      fontScale = Math.min(140, fontScale + 10);
      localStorage.setItem(STORAGE_FONT_KEY, String(fontScale));
      applyAccessibilityPreferences();
      speakText("Letra más grande");
    });
  }

  if (btnHighContrast) {
    btnHighContrast.addEventListener("click", () => {
      highContrast = !highContrast;
      localStorage.setItem(STORAGE_CONTRAST_KEY, String(highContrast));
      applyAccessibilityPreferences();
      speakText(highContrast ? "Alto contraste activado" : "Alto contraste desactivado");
    });
  }

  if (btnReadAloud) {
    btnReadAloud.addEventListener("click", () => {
      readAloudEnabled = !readAloudEnabled;
      localStorage.setItem(STORAGE_SPEECH_KEY, String(readAloudEnabled));
      applyAccessibilityPreferences();

      if (readAloudEnabled) {
        const mainEl = document.getElementById("contenido-principal");
        const contentToRead = mainEl ? mainEl.innerText : "Lectura en voz alta activada";
        speakText(contentToRead);
      } else if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    });
  }

  if (readAloudEnabled) {
    const mainEl = document.getElementById("contenido-principal");
    if (mainEl) {
      speakText(mainEl.innerText);
    }
  }

  // =========================================================================
  // 1. LÓGICA DE TRANSPORTISTAS (index.html)
  // =========================================================================
  const btnVerRuta = document.getElementById("btn-ver-ruta");
  const panelRuta = document.getElementById("panel-ruta");
  const btnGuardarOffline = document.getElementById("btn-guardar-offline");
  const msgOffline = document.getElementById("msg-offline");

  const btnPorQue = document.getElementById("btn-por-que");
  const panelPorQue = document.getElementById("panel-por-que");

  const btnCambiarFiltro = document.getElementById("btn-cambiar-filtro");
  const panelFiltro = document.getElementById("panel-filtro");
  const selectFiltroRuta = document.getElementById("select-filtro-ruta");
  const estadoFiltro = document.getElementById("estado-filtro");

  const btnDesactivarIa = document.getElementById("btn-desactivar-ia");
  const btnActivarIa = document.getElementById("btn-activar-ia");
  const bloqueIa = document.getElementById("bloque-ia");
  const panelReactivarIa = document.getElementById("panel-reactivar-ia");

  if (btnVerRuta && panelRuta) {
    btnVerRuta.addEventListener("click", () => {
      const isHidden = panelRuta.classList.toggle("hidden");
      btnVerRuta.textContent = isHidden ? "Ver ruta" : "Ocultar ruta";
    });
  }

  if (btnGuardarOffline && msgOffline) {
    btnGuardarOffline.addEventListener("click", () => {
      msgOffline.classList.remove("hidden");
      btnGuardarOffline.textContent = "Guardado offline ✓";
    });
  }

  if (btnPorQue && panelPorQue) {
    btnPorQue.addEventListener("click", () => {
      const willShow = panelPorQue.classList.contains("hidden");
      panelPorQue.classList.toggle("hidden");
      btnPorQue.setAttribute("aria-expanded", String(willShow));
    });
  }

  if (btnCambiarFiltro && panelFiltro) {
    btnCambiarFiltro.addEventListener("click", () => {
      const willShow = panelFiltro.classList.contains("hidden");
      panelFiltro.classList.toggle("hidden");
      btnCambiarFiltro.setAttribute("aria-expanded", String(willShow));
    });
  }

  if (selectFiltroRuta && estadoFiltro) {
    selectFiltroRuta.addEventListener("change", (event) => {
      const textos = {
        precio: "Precio más bajo.",
        cercania: "Cercanía inmediata.",
        combustible: "Tipo de combustible (Diésel / Gasohol)."
      };
      const valor = event.target.value;
      estadoFiltro.textContent = `Filtro activo: ${textos[valor] || valor}`;
    });
  }

  if (btnDesactivarIa && bloqueIa && panelReactivarIa) {
    btnDesactivarIa.addEventListener("click", () => {
      bloqueIa.classList.add("hidden");
      panelReactivarIa.classList.remove("hidden");
      if (btnActivarIa) btnActivarIa.focus();
    });
  }

  if (btnActivarIa && bloqueIa && panelReactivarIa) {
    btnActivarIa.addEventListener("click", () => {
      panelReactivarIa.classList.add("hidden");
      bloqueIa.classList.remove("hidden");
      if (btnDesactivarIa) btnDesactivarIa.focus();
    });
  }

  // =========================================================================
  // 2. LÓGICA DE EMPRESAS (empresas.html)
  // =========================================================================
  const filtroCriterioEmpresa = document.getElementById("filtro-criterio-empresa");
  const resultadoFiltroEmpresa = document.getElementById("resultado-filtro-empresa");

  if (filtroCriterioEmpresa && resultadoFiltroEmpresa) {
    filtroCriterioEmpresa.addEventListener("change", (event) => {
      const vistas = {
        producto: "Vista por producto: Diésel B5 S-50 (Disponible en Conchán) · Gasohol Premium (Disponible en Callao).",
        planta: "Vista por planta: Planta Conchán (Operativa normal) · Terminal Callao (Operativa normal) · Planta Lurín (Demora 2 h).",
        estado: "Vista por estado: Orden #4082 Programada (5,000 gal) · Orden #4079 Entregada."
      };
      resultadoFiltroEmpresa.textContent = vistas[event.target.value] || "";
    });
  }

  const formPedidoEmpresa = document.getElementById("form-pedido-empresa");
  const msgPedidoConfirmado = document.getElementById("msg-pedido-confirmado");
  const btnVerRequisitos = document.getElementById("btn-ver-requisitos");
  const panelRequisitos = document.getElementById("panel-requisitos");
  const btnAplicarSugerenciaIa = document.getElementById("btn-aplicar-sugerencia-ia");

  if (formPedidoEmpresa && msgPedidoConfirmado) {
    formPedidoEmpresa.addEventListener("submit", (event) => {
      event.preventDefault();
      const producto = document.getElementById("select-producto-empresa")?.value || "";
      const volumen = document.getElementById("input-volumen-galones")?.value || "";
      const planta = document.getElementById("select-planta-empresa")?.value || "";
      msgPedidoConfirmado.textContent = `Pedido confirmado ✓: ${volumen} galones de ${producto} en ${planta}.`;
      msgPedidoConfirmado.classList.remove("hidden");
    });
  }

  if (btnVerRequisitos && panelRequisitos) {
    btnVerRequisitos.addEventListener("click", () => {
      const willShow = panelRequisitos.classList.contains("hidden");
      panelRequisitos.classList.toggle("hidden");
      btnVerRequisitos.setAttribute("aria-expanded", String(willShow));
    });
  }

  if (btnAplicarSugerenciaIa) {
    btnAplicarSugerenciaIa.addEventListener("click", () => {
      const inputVolumen = document.getElementById("input-volumen-galones");
      const selectProd = document.getElementById("select-producto-empresa");
      if (inputVolumen) inputVolumen.value = "5000";
      if (selectProd) selectProd.value = "Diésel B5 S-50 UV";
      if (inputVolumen) inputVolumen.focus();
    });
  }

  // =========================================================================
  // 3. LÓGICA DE INTERFAZ ACCESIBLE (accesible.html)
  // =========================================================================
  const bigChoiceButtons = document.querySelectorAll(".btn-big-choice");
  const estadoOpcionElegida = document.getElementById("estado-opcion-elegida");

  if (bigChoiceButtons.length > 0 && estadoOpcionElegida) {
    bigChoiceButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        bigChoiceButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        const opcion = btn.getAttribute("data-opcion") || btn.textContent.trim();
        const mensaje = `Paso elegido: ${opcion}. Continúa abajo para confirmar tu vehículo.`;
        estadoOpcionElegida.textContent = mensaje;
        estadoOpcionElegida.classList.remove("hidden");
        speakText(mensaje);
      });
    });
  }

  const btnDictarVoz = document.getElementById("btn-dictar-voz");
  const estadoVoz = document.getElementById("estado-voz");
  const inputVehiculo = document.getElementById("input-vehiculo");
  const textoEntendimos = document.getElementById("texto-entendimos");
  const btnCorregir = document.getElementById("btn-corregir");
  const formVehiculoAccesible = document.getElementById("form-vehiculo-accesible");
  const cajaRecomendacion = document.getElementById("caja-recomendacion");

  if (inputVehiculo && textoEntendimos) {
    inputVehiculo.addEventListener("input", () => {
      const val = inputVehiculo.value.trim() || "Sin texto ingresado";
      textoEntendimos.textContent = `Entendimos: ${val}`;
    });
  }

  if (btnDictarVoz && estadoVoz && inputVehiculo && textoEntendimos) {
    btnDictarVoz.addEventListener("click", () => {
      estadoVoz.textContent = "Escuchando simulación de voz...";
      speakText("Escuchando simulación de voz");

      setTimeout(() => {
        const fraseSimulada = "Auto sedán 2020";
        inputVehiculo.value = fraseSimulada;
        textoEntendimos.textContent = `Entendimos: ${fraseSimulada}`;
        estadoVoz.textContent = "Dictado completado. Revisa abajo si es correcto antes de buscar.";
        speakText(`Entendimos: ${fraseSimulada}`);
      }, 600);
    });
  }

  if (btnCorregir && inputVehiculo && textoEntendimos) {
    btnCorregir.addEventListener("click", () => {
      inputVehiculo.value = "";
      textoEntendimos.textContent = "Entendimos: (escribe o dicta tu vehículo)";
      inputVehiculo.focus();
      speakText("Campo listo para corregir");
    });
  }

  if (formVehiculoAccesible && cajaRecomendacion) {
    formVehiculoAccesible.addEventListener("submit", (event) => {
      event.preventDefault();
      cajaRecomendacion.scrollIntoView({ behavior: "smooth" });
      speakText("Mostrando recomendación: Gasohol Regular, apto para tu motor.");
    });
  }

  const btnVerSeguridad = document.getElementById("btn-ver-seguridad");
  const panelSeguridad = document.getElementById("panel-seguridad");

  if (btnVerSeguridad && panelSeguridad) {
    btnVerSeguridad.addEventListener("click", () => {
      const willShow = panelSeguridad.classList.contains("hidden");
      panelSeguridad.classList.toggle("hidden");
      btnVerSeguridad.setAttribute("aria-expanded", String(willShow));
      if (willShow) {
        speakText(panelSeguridad.innerText);
      }
    });
  }

  const btnVerPrivacidad = document.getElementById("btn-ver-privacidad");
  const panelPrivacidad = document.getElementById("panel-privacidad");

  if (btnVerPrivacidad && panelPrivacidad) {
    btnVerPrivacidad.addEventListener("click", () => {
      const willShow = panelPrivacidad.classList.contains("hidden");
      panelPrivacidad.classList.toggle("hidden");
      btnVerPrivacidad.setAttribute("aria-expanded", String(willShow));
      if (willShow) {
        speakText(panelPrivacidad.innerText);
      }
    });
  }
});
