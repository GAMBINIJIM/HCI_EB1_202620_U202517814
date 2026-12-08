// ==========================================================================
// CONECTA PARQUES — INTERACTIVIDAD MÓVIL Y SIMULACIÓN IA (SIN DEPENDENCIAS)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const state = {
    bookings: [
      {
        id: "init-1",
        title: "Mañana 18:00 — Parque Central, Cancha 2",
        detail: "Fútbol • Confirmada (Dato demostrativo)"
      }
    ],
    s1: { zone: "Mi zona", time: "Hoy 18-20 h", sport: "Fútbol" },
    s2: { budget: 20, people: 6, access: "si" },
    s3: { step: 1, activity: null, time: null, aiEnabled: true, confirmed: false }
  };

  function showPhoneToast(phoneNum, msg) {
    const el = document.getElementById(`toast${phoneNum}`);
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("hidden"), 3600);
  }

  // --------------------------------------------------------------------------
  // MODO DE VISUALIZACIÓN EN PC: 1 PANTALLA VS LAS 3 PANTALLAS JUNTAS
  // --------------------------------------------------------------------------
  const phonesStage = document.getElementById("phonesStage");
  const btnViewSingle = document.getElementById("btnViewSingle");
  const btnViewAll = document.getElementById("btnViewAll");

  btnViewSingle.addEventListener("click", () => {
    phonesStage.classList.add("single-mode");
    btnViewSingle.classList.add("active");
    btnViewAll.classList.remove("active");
  });

  btnViewAll.addEventListener("click", () => {
    phonesStage.classList.remove("single-mode");
    btnViewAll.classList.add("active");
    btnViewSingle.classList.remove("active");
  });

  // --------------------------------------------------------------------------
  // MENÚ INTERNO DE CADA TELÉFONO PARA CAMBIAR ENTRE LAS 3 INTERFACES
  // --------------------------------------------------------------------------
  document.querySelectorAll(".mobile-menu-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openMenu;
      document.getElementById(`drawer${id}`).classList.toggle("hidden");
    });
  });

  document.querySelectorAll(".close-drawer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.closeMenu;
      document.getElementById(`drawer${id}`).classList.add("hidden");
    });
  });

  document.querySelectorAll(".drawer-profile-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.targetPhone;
      document.querySelectorAll(".phone-mockup").forEach((p) => p.classList.remove("active-phone"));
      const targetPhone = document.getElementById(targetId);
      targetPhone.classList.add("active-phone");
      document.querySelectorAll(".mobile-drawer").forEach((d) => d.classList.add("hidden"));
      targetPhone.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // Navegación inferior dentro de cada teléfono (Inicio, Explorar, Reservas)
  document.querySelectorAll(".phone-bottom-nav").forEach((nav) => {
    const phoneId = nav.dataset.phone;
    const phoneEl = document.getElementById(phoneId);
    const buttons = nav.querySelectorAll(".p-nav-btn");
    const views = phoneEl.querySelectorAll(".tab-view");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabName = btn.dataset.tab;
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        views.forEach((v) => v.classList.toggle("active", v.dataset.tabContent === tabName));
        if (tabName === "reservas") renderAllBookingsAreas();
      });
    });
  });

  function renderAllBookingsAreas() {
    document.querySelectorAll(".bookings-render-area").forEach((area) => {
      if (state.bookings.length === 0) {
        area.innerHTML = `<div class="m-card"><p class="m-text">No hay reservas activas.</p></div>`;
        return;
      }
      area.innerHTML = state.bookings
        .map(
          (b) => `
          <div class="m-card m-card-confirmed">
            <div class="m-card-head"><span class="confirmed-tag">✔ Confirmada</span></div>
            <p class="m-text"><strong>${b.title}</strong><br><small>${b.detail}</small></p>
          </div>`
        )
        .join("");
    });
  }

  // --------------------------------------------------------------------------
  // PANTALLA 1: TRABAJADORES CON TIEMPO LIMITADO
  // --------------------------------------------------------------------------
  const zones = ["Mi zona", "Zona Centro", "Zona Norte"];
  const times = ["Hoy 18-20 h", "Hoy 19-21 h", "Mañana 18-20 h"];
  const sports = ["Fútbol", "Básquet", "Tenis"];

  function refreshS1() {
    document.getElementById("zoneLabel").textContent = state.s1.zone;
    document.getElementById("timeLabel").textContent = state.s1.time;
    document.getElementById("sportLabel").textContent = state.s1.sport;

    const isNorte = state.s1.zone === "Zona Norte";
    const park = isNorte ? "Parque Norte" : "Parque Central";
    const dist = isNorte ? "20 min" : state.s1.zone === "Zona Centro" ? "8 min" : "10 min";

    document.getElementById("venueTitleS1").textContent = `${park} — Cancha 1`;
    document.getElementById("venueDistS1").textContent = dist;
    document.getElementById("venueSportS1").textContent = state.s1.sport;
    document.getElementById("aiTextS1").innerHTML =
      `Recomendamos <strong>${park}</strong> porque está a <strong>${dist}</strong> y tiene disponibilidad hoy para <strong>${state.s1.sport}</strong>.`;
  }

  document.getElementById("btnZone").addEventListener("click", () => {
    state.s1.zone = zones[(zones.indexOf(state.s1.zone) + 1) % zones.length];
    refreshS1();
  });

  document.getElementById("btnTime").addEventListener("click", () => {
    state.s1.time = times[(times.indexOf(state.s1.time) + 1) % times.length];
    refreshS1();
  });

  document.getElementById("btnSport").addEventListener("click", () => {
    state.s1.sport = sports[(sports.indexOf(state.s1.sport) + 1) % sports.length];
    refreshS1();
  });

  document.getElementById("btnSearchS1").addEventListener("click", () => {
    document.getElementById("aiCardS1").classList.remove("hidden");
    refreshS1();
    showPhoneToast(1, `Buscando ${state.s1.sport} en ${state.s1.zone}`);
  });

  document.getElementById("btnRecentSearch").addEventListener("click", () => {
    state.s1 = { zone: "Mi zona", time: "Hoy 18-20 h", sport: "Fútbol" };
    document.getElementById("aiCardS1").classList.remove("hidden");
    refreshS1();
    showPhoneToast(1, "Búsqueda reciente aplicada: Fútbol cerca");
  });

  document.getElementById("btnEditAiS1").addEventListener("click", () => {
    document.getElementById("aiEditPanelS1").classList.toggle("hidden");
  });

  document.getElementById("saveCriteriaS1").addEventListener("click", () => {
    state.s1.zone = document.getElementById("selectZoneS1").value;
    state.s1.sport = document.getElementById("selectSportS1").value;
    refreshS1();
    document.getElementById("aiEditPanelS1").classList.add("hidden");
    showPhoneToast(1, "Criterios IA actualizados");
  });

  document.getElementById("btnDismissAiS1").addEventListener("click", () => {
    document.getElementById("aiCardS1").classList.add("hidden");
    showPhoneToast(1, "Sugerencia de IA descartada");
  });

  const btnReserve19 = document.getElementById("btnReserve19");
  btnReserve19.addEventListener("click", () => {
    state.bookings.push({
      id: "r-" + Date.now(),
      title: `${document.getElementById("venueTitleS1").textContent} — Hoy 19:00`,
      detail: `${state.s1.sport} • S/ 5.00 • Reserva rápida`
    });
    btnReserve19.textContent = "✔ Reservado 19:00";
    btnReserve19.disabled = true;
    document.getElementById("extraBookingsS1").innerHTML =
      `<p class="m-text" style="color:#1B4332;">🆕 <strong>Hoy 19:00</strong> — ${document.getElementById("venueTitleS1").textContent}</p>`;
    showPhoneToast(1, "¡Cancha reservada para las 19:00!");
  });

  const btnCancelBooking = document.getElementById("btnCancelBooking");
  btnCancelBooking.addEventListener("click", () => {
    const idx = state.bookings.findIndex((b) => b.id === "init-1");
    if (idx !== -1) {
      state.bookings.splice(idx, 1);
      document.getElementById("existingBookingText").innerHTML =
        `<span style="color:#B91C1C;">Cancelada: Mañana 18:00 — Cancha 2</span>`;
      btnCancelBooking.textContent = "Restaurar demo";
      showPhoneToast(1, "Reserva cancelada correctamente");
    } else {
      state.bookings.unshift({
        id: "init-1",
        title: "Mañana 18:00 — Parque Central, Cancha 2",
        detail: "Fútbol • Confirmada (Dato demostrativo)"
      });
      document.getElementById("existingBookingText").innerHTML =
        `<strong>Mañana 18:00</strong> — Parque Central, <strong>Cancha 2</strong>`;
      btnCancelBooking.textContent = "Cancelar reserva";
      showPhoneToast(1, "Reserva demo restaurada");
    }
  });

  // --------------------------------------------------------------------------
  // PANTALLA 2: ORGANIZADORES DE SALIDAS FAMILIARES O GRUPALES
  // --------------------------------------------------------------------------
  document.getElementById("btnEditAiS2").addEventListener("click", () => {
    document.getElementById("aiEditPanelS2").classList.toggle("hidden");
  });

  document.getElementById("applyCriteriaS2").addEventListener("click", () => {
    const budget = Number(document.getElementById("inputBudgetS2").value) || 0;
    const people = Number(document.getElementById("inputPeopleS2").value) || 1;
    const access = document.getElementById("selectAccessS2").value;
    state.s2 = { budget, people, access };

    document.getElementById("budgetText").textContent = `Presupuesto: S/ ${budget}`;
    document.getElementById("peopleText").textContent = `${people} personas`;
    document.getElementById("accessText").textContent = `Acceso físico: ${access === "si" ? "Sí" : "Opcional"}`;

    document.getElementById("aiTextS2").innerHTML =
      `Recomendamos <strong>Parque Central</strong> porque es <strong>apto para todos</strong>: entra en tu presupuesto de S/ ${budget} para ${people} personas y tiene rampas y juegos.`;
    document.getElementById("aiEditPanelS2").classList.add("hidden");
    showPhoneToast(2, "Planificador IA recalculado");
  });

  document.getElementById("btnAlternativesS2").addEventListener("click", () => {
    document.getElementById("aiTextS2").innerHTML =
      `Alternativas: <strong>Parque Central</strong> (Gratis, rampas, todas las edades) vs. <strong>Parque Norte</strong> (S/ 10/pers., sin rampas, >12 años).`;
    showPhoneToast(2, "Mostrando alternativas en comparador");
  });

  document.getElementById("chkCentral").addEventListener("change", (e) => {
    document.getElementById("colParqueCentral").classList.toggle("chosen", e.target.checked);
  });

  document.getElementById("chkNorte").addEventListener("change", (e) => {
    document.getElementById("colParqueNorte").classList.toggle("chosen", e.target.checked);
  });

  document.getElementById("btnChooseCentral").addEventListener("click", () => {
    state.bookings.push({
      id: "grp-" + Date.now(),
      title: `Salida Grupal (${state.s2.people} pers.) — Parque Central`,
      detail: "Acceso universal • Gratis"
    });
    showPhoneToast(2, "✔ Parque Central elegido para tu grupo");
  });

  document.getElementById("btnShareLink").addEventListener("click", async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(window.location.href);
    } catch (_) {}
    document.getElementById("copyFeedback").classList.remove("hidden");
    showPhoneToast(2, "Enlace actualizado copiado");
  });

  // --------------------------------------------------------------------------
  // PANTALLA 3: VECINOS CON BAJA FAMILIARIDAD DIGITAL
  // --------------------------------------------------------------------------
  const voiceTextInput = document.getElementById("voiceTextInput");
  const aiResponseS3 = document.getElementById("aiResponseS3");

  document.querySelectorAll(".big-act-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".big-act-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      voiceTextInput.value = `Quiero hacer ${btn.dataset.act.toLowerCase()} hoy`;
      handleSimpleAi(voiceTextInput.value);
    });
  });

  function handleSimpleAi(txt) {
    if (!state.s3.aiEnabled) return;
    const val = txt.trim().toLowerCase();
    if (!val) {
      aiResponseS3.classList.add("hidden");
      return;
    }
    const isYoga = val.includes("yoga") || val.includes("norte");
    const choice = isYoga ? "Yoga en Parque Norte" : "Caminar en Parque Central";
    aiResponseS3.innerHTML = `💡 Te sugiero <strong>${choice}</strong>. Puedes corregir tu texto arriba o elegir abajo.`;
    aiResponseS3.classList.remove("hidden");
    setWizardActivity(choice);
  }

  voiceTextInput.addEventListener("input", () => handleSimpleAi(voiceTextInput.value));

  const btnVoiceSpeak = document.getElementById("btnVoiceSpeak");
  btnVoiceSpeak.addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      voiceTextInput.focus();
      showPhoneToast(3, "Escribe tu solicitud en el cuadro de texto");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = "es-PE";
    btnVoiceSpeak.textContent = "🎙️ Escuchando...";
    rec.onresult = (ev) => {
      voiceTextInput.value = ev.results[0][0].transcript;
      handleSimpleAi(voiceTextInput.value);
    };
    rec.onend = () => {
      btnVoiceSpeak.textContent = "🎤 Hablar por voz";
    };
    rec.start();
  });

  document.getElementById("btnToggleAiS3").addEventListener("click", (e) => {
    state.s3.aiEnabled = !state.s3.aiEnabled;
    document.getElementById("aiControlsS3").classList.toggle("hidden", !state.s3.aiEnabled);
    e.target.textContent = state.s3.aiEnabled ? "Desactivar la IA" : "Activar la IA";
    showPhoneToast(3, state.s3.aiEnabled ? "IA activada" : "IA desactivada");
  });

  // Wizard 3 pasos
  const btnContinueS3 = document.getElementById("btnContinueS3");

  function setWizardActivity(choice) {
    state.s3.activity = choice;
    state.s3.confirmed = false;
    document.querySelectorAll(".choice-row-btn").forEach((c) => {
      c.classList.toggle("selected", c.dataset.choice === choice);
    });
    updateWizard();
  }

  document.querySelectorAll(".choice-row-btn").forEach((btn) => {
    btn.addEventListener("click", () => setWizardActivity(btn.dataset.choice));
  });

  document.querySelectorAll(".time-row-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.s3.time = btn.dataset.time;
      state.s3.confirmed = false;
      document.querySelectorAll(".time-row-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      updateWizard();
    });
  });

  function updateWizard() {
    const s = state.s3.step;
    document.getElementById("step1Content").classList.toggle("hidden", s !== 1);
    document.getElementById("step2Content").classList.toggle("hidden", s !== 2);
    document.getElementById("step3Content").classList.toggle("hidden", s !== 3);
    document.getElementById("progressFillS3").style.width = `${(s / 3) * 100}%`;

    if (s === 1) {
      document.getElementById("stepTextIndicator").textContent = "Paso 1 de 3: Elige actividad";
      btnContinueS3.textContent = "Continuar";
      btnContinueS3.disabled = !state.s3.activity;
    } else if (s === 2) {
      document.getElementById("stepTextIndicator").textContent = "Paso 2 de 3: Elige horario";
      document.getElementById("selectedActDisplay").textContent = state.s3.activity;
      btnContinueS3.textContent = "Continuar";
      btnContinueS3.disabled = !state.s3.time;
    } else {
      document.getElementById("stepTextIndicator").textContent = "Paso 3 de 3: Confirmar";
      document.getElementById("confirmActVal").textContent = state.s3.activity;
      document.getElementById("confirmTimeVal").textContent = state.s3.time;
      btnContinueS3.textContent = state.s3.confirmed ? "✔ Confirmado" : "Confirmar reserva";
      btnContinueS3.disabled = state.s3.confirmed;
      document.getElementById("finalSuccessS3").classList.toggle("hidden", !state.s3.confirmed);
    }
  }

  btnContinueS3.addEventListener("click", () => {
    if (state.s3.step === 1 && state.s3.activity) {
      state.s3.step = 2;
      updateWizard();
    } else if (state.s3.step === 2 && state.s3.time) {
      state.s3.step = 3;
      updateWizard();
    } else if (state.s3.step === 3 && !state.s3.confirmed) {
      state.s3.confirmed = true;
      state.bookings.push({
        id: "easy-" + Date.now(),
        title: `${state.s3.activity} — ${state.s3.time}`,
        detail: "Reserva fácil guiada • Gratis"
      });
      updateWizard();
      showPhoneToast(3, "¡Reserva confirmada con éxito!");
    }
  });

  document.getElementById("btnBackS3").addEventListener("click", () => {
    if (state.s3.step > 1) {
      state.s3.step -= 1;
      updateWizard();
      showPhoneToast(3, "Paso anterior (datos guardados)");
    }
  });

  // Modales
  const infoModal = document.getElementById("infoModal");
  document.getElementById("btnHelpS3").addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = "Ayuda Paso a Paso";
    document.getElementById("modalBody").innerHTML =
      `<p>1. Toca una actividad (ej. <strong>Caminar en Parque Central</strong>).</p>
       <p>2. Presiona el botón naranja <strong>Continuar</strong>.</p>
       <p>3. Nada se reserva sin tu confirmación final.</p>`;
    infoModal.classList.remove("hidden");
  });

  document.querySelectorAll(".drawer-hci-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("modalTitle").textContent = "Principios HCI Aplicados";
      document.getElementById("modalBody").innerHTML =
        `<p><strong>Arquitectura:</strong> Principio de elecciones, divulgación progresiva (3 pasos) y clasificación múltiple.</p>
         <p><strong>Usabilidad:</strong> Consistencia visual, reconocimiento antes que recuerdo, control y libertad del usuario.</p>
         <p><strong>Diseño Inclusivo e Interacción:</strong> Uso equitativo, contraste alto (60/30/10), feedback inmediato, affordance y restricciones visibles.</p>`;
      infoModal.classList.remove("hidden");
    });
  });

  document.getElementById("closeModalBtn").addEventListener("click", () => infoModal.classList.add("hidden"));
  document.getElementById("okModalBtn").addEventListener("click", () => infoModal.classList.add("hidden"));

  refreshS1();
  updateWizard();
  renderAllBookingsAreas();
});
