/**
 * DentalCRM - Lógica Central y Gestión de Estado SPA
 * Desarrollado con modularidad, fidelidad médica y persistencia en LocalStorage.
 */

// ==========================================
// CONSTANTES Y CONFIGURACIÓN INICIAL
// ==========================================

const COUNTRIES_METADATA = {
    "ES": { name: "España", currency: "€", dec: ",", thousand: "." },
    "MX": { name: "México", currency: "$", dec: ".", thousand: "," },
    "CO": { name: "Colombia", currency: "$", dec: ",", thousand: "." },
    "AR": { name: "Argentina", currency: "$", dec: ",", thousand: "." },
    "CL": { name: "Chile", currency: "$", dec: ",", thousand: "." },
    "PE": { name: "Perú", currency: "S/.", dec: ".", thousand: "," },
    "BO": { name: "Bolivia", currency: "Bs.", dec: ",", thousand: "." },
    "EC": { name: "Ecuador", currency: "$", dec: ".", thousand: "," },
    "VE": { name: "Venezuela", currency: "Bs.S", dec: ",", thousand: "." },
    "GT": { name: "Guatemala", currency: "Q", dec: ".", thousand: "," },
    "UY": { name: "Uruguay", currency: "$U", dec: ",", thousand: "." },
    "CR": { name: "Costa Rica", currency: "₡", dec: ",", thousand: "." },
    "PA": { name: "Panamá", currency: "B/.", dec: ".", thousand: "," },
    "HN": { name: "Honduras", currency: "L", dec: ".", thousand: "," },
    "NI": { name: "Nicaragua", currency: "C$", dec: ".", thousand: "," },
    "SV": { name: "El Salvador", currency: "$", dec: ".", thousand: "," },
    "PY": { name: "Paraguay", currency: "₲", dec: ",", thousand: "." },
    "DO": { name: "República Dominicana", currency: "RD$", dec: ".", thousand: "," }
};

const DENTAL_LOGO_PRESETS = {
    "fa-tooth": "text-teal-600",
    "fa-kit-medical": "text-emerald-500",
    "fa-shield-halved": "text-blue-500",
    "fa-face-smile": "text-amber-500",
    "fa-heart": "text-rose-500",
    "fa-sparkles": "text-violet-500"
};

// Procedimientos Dentales Comunes con precios iniciales
const PROCEDURES_PRESET = [
    { id: "proc-1", name: "Limpieza Dental Ultrasonido", price: 600 },
    { id: "proc-2", name: "Resina Estética Directa (Caries)", price: 850 },
    { id: "proc-3", name: "Endodoncia Unirradicular", price: 2800 },
    { id: "proc-4", name: "Corona de Porcelana / Zirconio", price: 6500 },
    { id: "proc-5", name: "Blanqueamiento Dental LED", price: 3200 },
    { id: "proc-6", name: "Extracción Dental Simple", price: 900 },
    { id: "proc-7", name: "Sellador de Fosetas y Fisuras", price: 400 },
    { id: "proc-8", name: "Radiografía Periapical Digital", price: 250 }
];

// Plantillas predefinidas de WhatsApp
const WHATSAPP_TEMPLATES_PRESET = [
    {
        id: "tpl-1",
        name: "Recordatorio de Cita",
        body: "Hola {nombre_paciente}, le recordamos su próxima cita en {nombre_clinica} con el {doctor} el día {fecha} a las {hora}. ¡Le esperamos!"
    },
    {
        id: "tpl-2",
        name: "Confirmación de Cita",
        body: "Estimado/a {nombre_paciente}, su cita para el día {fecha} a las {hora} ha sido confirmada con éxito. Ante cualquier duda, puede contactarnos aquí."
    },
    {
        id: "tpl-3",
        name: "Presupuesto Pendiente",
        body: "Hola {nombre_paciente}, le enviamos el presupuesto dental de {nombre_clinica} elaborado por el {doctor}. Quedamos atentos para iniciar su tratamiento y devolverle su sonrisa."
    },
    {
        id: "tpl-4",
        name: "Saludo de Cumpleaños",
        body: "¡Feliz Cumpleaños {nombre_paciente}! 🎂 De parte de todo el equipo de {nombre_clinica}, le deseamos un excelente día y mucha salud dental. Recuerde que tiene un 10% de descuento este mes."
    },
    {
        id: "tpl-5",
        name: "Seguimiento Post-Tratamiento",
        body: "Hola {nombre_paciente}, ¿cómo se ha sentido después de su tratamiento de hoy? En {nombre_clinica} nos importa su recuperación. Ante cualquier molestia, no dude en escribirnos."
    }
];

// Mock Data Inicial Realista
const INITIAL_MOCK_PATIENTS = [
    {
        id: "pat-1",
        fullname: "Sofía Montenegro",
        identity: "17298310-9",
        phone: "+52 55 1234 5678",
        whatsapp: "5215512345678",
        email: "sofia.montenegro@mail.com",
        allergies: "Alergia severa a la Penicilina",
        notes: "Paciente con sensibilidad gingival y ligera retracción en molares inferiores.",
        anamnesis: "Hipertensión controlada con Losartán 50mg.",
        odontogram: {
            "16": { "Oclusal": "caries", "Mesial": "caries" },
            "11": { "Vestibular": "restored" },
            "36": { "Oclusal": "endodontic" },
            "46": { "Oclusal": "missing" }
        },
        timeline: [
            { date: "2023-10-10", doctor: "Dr. Alejandro Ruiz", note: "Se realiza profilaxis completa. Diagnóstico de caries en pieza 16. Se agenda restauración." },
            { date: "2023-11-02", doctor: "Dr. Alejandro Ruiz", note: "Obturación estética con resina en pieza 11. Recuperación perfecta." }
        ]
    },
    {
        id: "pat-2",
        fullname: "Carlos Mendoza",
        identity: "10983102-1",
        phone: "+52 55 9876 5432",
        whatsapp: "5215598765432",
        email: "carlos.mendoza@mail.com",
        allergies: "Ninguna",
        notes: "Paciente propenso a bruxismo severo. Usa guarda oclusal nocturna.",
        anamnesis: "Sano, deportista de alto rendimiento.",
        odontogram: {
            "18": { "Oclusal": "missing" },
            "28": { "Oclusal": "missing" },
            "38": { "Oclusal": "missing" },
            "48": { "Oclusal": "missing" },
            "45": { "Oclusal": "sealant" }
        },
        timeline: [
            { date: "2023-09-15", doctor: "Dr. Alejandro Ruiz", note: "Extracción quirúrgica de terceros molares completada con éxito. Cicatrización normal." }
        ]
    }
];

const INITIAL_MOCK_APPOINTMENTS = [
    {
        id: "app-1",
        patientId: "pat-1",
        doctor: "Dr. Alejandro Ruiz",
        date: "2023-11-20", // Matches dynamic setting or formatted today
        time: "10:00",
        status: "Confirmada", // Confirmada, En Espera, Atendido, Cancelado
        reason: "Restauración de Resina Pieza 16"
    },
    {
        id: "app-2",
        patientId: "pat-2",
        doctor: "Dr. Alejandro Ruiz",
        date: "2023-11-20",
        time: "12:00",
        status: "En Espera",
        reason: "Evaluación de Guarda Oclusal"
    }
];

const INITIAL_MOCK_BUDGETS = [
    {
        id: "bud-1",
        patientId: "pat-1",
        serial: "PRE-001",
        date: "2023-10-10",
        doctor: "Dr. Alejandro Ruiz",
        status: "Factura Cobrada", // Presupuesto, Factura Cobrada
        items: [
            { name: "Limpieza Dental Ultrasonido", tooth: "General", price: 600 },
            { name: "Resina Estética Directa (Caries)", tooth: "16", price: 850 }
        ]
    },
    {
        id: "bud-2",
        patientId: "pat-2",
        serial: "PRE-002",
        date: "2023-09-15",
        doctor: "Dr. Alejandro Ruiz",
        status: "Presupuesto",
        items: [
            { name: "Corona de Porcelana / Zirconio", tooth: "45", price: 6500 }
        ]
    }
];

// ==========================================
// ESTADO GLOBAL DE LA APLICACIÓN (SPA STATE)
// ==========================================

let state = {
    clinic: {
        name: "Clínica Dental DentalCRM",
        doctor: "Dr. Alejandro Ruiz",
        license: "CED-1234567-D",
        phone: "+52 55 1234 5678",
        whatsapp: "5215512345678",
        address: "Av. Principal Dental 123, Ciudad de México",
        logoPreset: "fa-tooth",
        logoColor: "text-teal-600",
        logoFile: null, // Base64 if uploaded
        country: "MX",
        currencySymbol: "$",
        currencyDec: ".",
        currencyThousand: ","
    },
    patients: [],
    appointments: [],
    budgets: [],
    activeTab: "dashboard",
    selectedPatientId: null,
    selectedBudgetId: null,
    odontogramSelectedStatus: "caries", // caries, restored, endodontic, missing, sealant
    onboardingStep: 1,
    schedulerDate: null // Date object or String YYYY-MM-DD
};

// ==========================================
// FUNCIONES AUXILIARES DE FORMATEO
// ==========================================

function formatCurrency(amount) {
    const symbol = state.clinic.currencySymbol || "$";
    const decSep = state.clinic.currencyDec || ".";
    const thousandSep = state.clinic.currencyThousand || ",";

    let parts = Number(amount).toFixed(2).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep);
    return `${symbol} ${parts.join(decSep)}`;
}

function getTodayString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

// ==========================================
// CARGA Y PERSISTENCIA (LOCAL STORAGE)
// ==========================================

function loadState() {
    const saved = localStorage.getItem("dental_crm_state");
    if (saved) {
        try {
            state = JSON.parse(saved);
            state.schedulerDate = state.schedulerDate || getTodayString();
            return true;
        } catch (e) {
            console.error("Error parsing saved state, resetting defaults", e);
        }
    }

    state.patients = INITIAL_MOCK_PATIENTS;
    const todayStr = getTodayString();
    INITIAL_MOCK_APPOINTMENTS.forEach(a => a.date = todayStr);
    state.appointments = INITIAL_MOCK_APPOINTMENTS;
    state.budgets = INITIAL_MOCK_BUDGETS;
    state.schedulerDate = todayStr;
    return false; // Triggers onboarding
}

function saveState() {
    localStorage.setItem("dental_crm_state", JSON.stringify(state));
}

// ==========================================
// SECUENCIA DE CALIBRACIÓN DE ONBOARDING
// ==========================================

function startOnboardingCalibration() {
    document.getElementById("ob-btn-prev").classList.add("hidden");
    document.getElementById("ob-btn-next").classList.add("hidden");

    const steps = document.querySelectorAll(".onboarding-step");
    steps.forEach(s => s.classList.add("hidden"));
    document.querySelector('.onboarding-step[data-step="4"]').classList.remove("hidden");

    const dots = document.querySelectorAll(".step-dot");
    dots.forEach(d => {
        if(Number(d.getAttribute("data-step")) <= 4) {
            d.classList.remove("bg-teal-400");
            d.classList.add("bg-white");
        }
    });

    const progressBar = document.getElementById("calibration-progress-bar");
    const logText = document.getElementById("calibration-log-text");

    const logs = [
        "Verificando integridad de componentes SPA...",
        "Inicializando base de datos odontológica FDI...",
        "Estructurando matriz anatómica de 52 piezas dentales...",
        "Cargando plantillas de automatización de WhatsApp...",
        "Aplicando parámetros de moneda regionales...",
        "Configurando diseño responsive de clínica dental...",
        "¡Calibración exitosa! Iniciando CRM..."
    ];

    let progress = 0;
    let logIndex = 0;

    const interval = setInterval(() => {
        progress += 4;
        if (progress > 100) progress = 100;

        progressBar.style.width = `${progress}%`;

        if (progress % 15 === 0 && logIndex < logs.length - 1) {
            logIndex++;
            logText.textContent = logs[logIndex];
        }

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                saveState();

                const card = document.getElementById("onboarding-card");
                const overlay = document.getElementById("onboarding-overlay");
                card.classList.add("scale-95", "opacity-0");
                setTimeout(() => {
                    overlay.classList.add("hidden");
                    initSPA();
                }, 300);
            }, 600);
        }
    }, 100);
}

// Ensure first DOM ready is handled
document.addEventListener("DOMContentLoaded", () => {
    const hasData = loadState();

    if (!hasData) {
        const overlay = document.getElementById("onboarding-overlay");
        const card = document.getElementById("onboarding-card");
        overlay.classList.remove("hidden");
        setTimeout(() => {
            card.classList.remove("scale-95", "opacity-0");
        }, 100);

        setupOnboardingListeners();
    } else {
        initSPA();
    }
});

function setupOnboardingListeners() {
    const btnNext = document.getElementById("ob-btn-next");
    const btnPrev = document.getElementById("ob-btn-prev");
    const steps = document.querySelectorAll(".onboarding-step");
    const dots = document.querySelectorAll(".step-dot");

    const countrySelect = document.getElementById("ob-country");
    countrySelect.addEventListener("change", (e) => {
        const option = e.target.options[e.target.selectedIndex];
        document.getElementById("ob-currency-symbol").value = option.getAttribute("data-currency");
        document.getElementById("ob-currency-dec").value = option.getAttribute("data-sep-dec");
        document.getElementById("ob-currency-thousand").value = option.getAttribute("data-sep-thousand");
        updateOnboardingCurrencyPreview();
    });

    ["ob-currency-symbol", "ob-currency-dec", "ob-currency-thousand"].forEach(id => {
        document.getElementById(id).addEventListener("input", updateOnboardingCurrencyPreview);
    });

    function updateOnboardingCurrencyPreview() {
        const sym = document.getElementById("ob-currency-symbol").value;
        const dec = document.getElementById("ob-currency-dec").value;
        const thou = document.getElementById("ob-currency-thousand").value;

        let part1 = "12" + thou + "345";
        let part2 = "67";
        document.getElementById("ob-currency-preview").textContent = `${sym} ${part1}${dec}${part2}`;
    }

    const presets = document.querySelectorAll(".logo-preset");
    presets.forEach(p => {
        p.addEventListener("click", () => {
            presets.forEach(pr => {
                pr.classList.remove("border-teal-500", "bg-teal-50");
                pr.classList.add("border-slate-200");
            });
            p.classList.add("border-teal-500", "bg-teal-50");
            p.classList.remove("border-slate-200");

            state.clinic.logoPreset = p.getAttribute("data-preset-icon");
            state.clinic.logoColor = p.getAttribute("data-preset-color");
            state.clinic.logoFile = null;

            document.getElementById("ob-upload-preview").innerHTML = `
                <i class="fa-solid fa-cloud-arrow-up text-3xl text-slate-400 mb-2"></i>
                <span class="text-xs font-semibold text-slate-700">Subir Logotipo Propio</span>
                <span class="text-[10px] text-slate-400 mt-1">Formatos recomendados: PNG, JPG</span>
            `;
        });
    });

    const logoFileInput = document.getElementById("ob-logo-file");
    logoFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(evt) {
                state.clinic.logoFile = evt.target.result;
                state.clinic.logoPreset = null;

                presets.forEach(pr => {
                    pr.classList.remove("border-teal-500", "bg-teal-50");
                    pr.classList.add("border-slate-200");
                });

                document.getElementById("ob-upload-preview").innerHTML = `
                    <img src="${evt.target.result}" class="h-12 w-auto object-contain rounded mb-1">
                    <span class="text-xs font-bold text-teal-600">Logo cargado con éxito</span>
                    <span class="text-[9px] text-slate-400">Haga clic de nuevo para cambiar</span>
                `;
            };
            reader.readAsDataURL(file);
        }
    });

    btnNext.addEventListener("click", () => {
        if (state.onboardingStep === 2) {
            const name = document.getElementById("ob-clinic-name").value.trim();
            const doctor = document.getElementById("ob-doctor-name").value.trim();
            const license = document.getElementById("ob-clinic-license").value.trim();
            const whatsapp = document.getElementById("ob-clinic-whatsapp").value.trim();

            if (!name || !doctor || !license || !whatsapp) {
                alert("Por favor complete todos los campos obligatorios (*)");
                return;
            }

            state.clinic.name = name;
            state.clinic.doctor = doctor;
            state.clinic.license = license;
            state.clinic.address = document.getElementById("ob-clinic-address").value.trim();
            state.clinic.phone = document.getElementById("ob-clinic-phone").value.trim();
            state.clinic.whatsapp = whatsapp;
        }

        if (state.onboardingStep === 3) {
            state.clinic.country = countrySelect.value;
            state.clinic.currencySymbol = document.getElementById("ob-currency-symbol").value;
            state.clinic.currencyDec = document.getElementById("ob-currency-dec").value;
            state.clinic.currencyThousand = document.getElementById("ob-currency-thousand").value;

            state.onboardingStep = 4;
            startOnboardingCalibration();
            return;
        }

        steps.forEach(s => s.classList.add("hidden"));
        state.onboardingStep++;

        const currentView = document.querySelector(`.onboarding-step[data-step="${state.onboardingStep}"]`);
        currentView.classList.remove("hidden");

        btnPrev.classList.remove("hidden");

        dots.forEach(d => {
            const stepNum = Number(d.getAttribute("data-step"));
            if (stepNum <= state.onboardingStep) {
                d.classList.add("bg-white");
                d.classList.remove("bg-teal-400");
            } else {
                d.classList.add("bg-teal-400");
                d.classList.remove("bg-white");
            }
        });
    });

    btnPrev.addEventListener("click", () => {
        if (state.onboardingStep <= 1) return;

        steps.forEach(s => s.classList.add("hidden"));
        state.onboardingStep--;

        const currentView = document.querySelector(`.onboarding-step[data-step="${state.onboardingStep}"]`);
        currentView.classList.remove("hidden");

        if (state.onboardingStep === 1) {
            btnPrev.classList.add("hidden");
        }

        dots.forEach(d => {
            const stepNum = Number(d.getAttribute("data-step"));
            if (stepNum <= state.onboardingStep) {
                d.classList.add("bg-white");
                d.classList.remove("bg-teal-400");
            } else {
                d.classList.add("bg-teal-400");
                d.classList.remove("bg-white");
            }
        });
    });
}

// ==========================================
// SECCIÓN 1: DASHBOARD REALTIME Y CHART
// ==========================================

function renderDashboardKPIs() {
    document.getElementById("kpi-total-patients").textContent = state.patients.length;

    // Calculate appointments today
    const todayStr = getTodayString();
    const todayApps = state.appointments.filter(a => a.date === todayStr);
    document.getElementById("kpi-today-appointments").textContent = todayApps.length;

    // Calculate monthly earnings
    const monthlyIng = state.budgets
        .filter(b => b.status === "Factura Cobrada" && b.date.startsWith(todayStr.slice(0, 7)))
        .reduce((sum, b) => sum + b.items.reduce((acc, it) => acc + it.price, 0), 0);
    document.getElementById("kpi-monthly-earnings").textContent = formatCurrency(monthlyIng);

    // Calculate pending budgets count
    const pendCount = state.budgets.filter(b => b.status === "Presupuesto").length;
    document.getElementById("kpi-pending-budgets").textContent = pendCount;
}

function renderDashboardChart() {
    const ctx = document.getElementById("dashboard-chart");
    if (!ctx) return;

    // Prevent duplicated chart instantiation on SPA redraw
    if (dashboardChartInstance) {
        dashboardChartInstance.destroy();
    }

    // Calculate statistics based on treatment budgets
    const treatmentCategories = {};
    state.budgets.forEach(b => {
        b.items.forEach(it => {
            treatmentCategories[it.name] = (treatmentCategories[it.name] || 0) + it.price;
        });
    });

    const labels = Object.keys(treatmentCategories);
    const data = Object.values(treatmentCategories);

    dashboardChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels.length > 0 ? labels : ["Sin Datos"],
            datasets: [{
                label: 'Ingresos por Tratamiento',
                data: data.length > 0 ? data : [0],
                backgroundColor: 'rgba(13, 148, 136, 0.7)', // teal-600 with alpha
                borderColor: 'rgb(13 148 136)',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                }
            }
        }
    });
}

function renderTodayActivity() {
    const container = document.getElementById("dashboard-today-list");
    if (!container) return;
    container.innerHTML = "";

    const todayStr = getTodayString();
    const todayApps = state.appointments.filter(a => a.date === todayStr);

    if (todayApps.length === 0) {
        container.innerHTML = `
            <div class="text-center py-6 text-slate-400 text-xs">
                <i class="fa-solid fa-mug-hot text-xl mb-2 block"></i>
                Sin citas agendadas para hoy.
            </div>
        `;
        return;
    }

    todayApps.forEach(app => {
        const patient = state.patients.find(p => p.id === app.patientId) || {};
        const colors = {
            "Confirmada": "bg-blue-100 text-blue-700",
            "En Espera": "bg-amber-100 text-amber-700",
            "Atendido": "bg-emerald-100 text-emerald-700",
            "Cancelado": "bg-rose-100 text-rose-700"
        };
        const badgeColor = colors[app.status] || "bg-slate-100 text-slate-700";

        const div = document.createElement("div");
        div.className = "flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs hover:border-teal-500 transition-all";
        div.innerHTML = `
            <div>
                <span class="font-extrabold text-teal-600 block">${app.time} hrs</span>
                <span class="font-bold text-slate-800">${patient.fullname || 'Paciente Desconocido'}</span>
                <span class="text-slate-400 block">${app.reason}</span>
            </div>
            <span class="px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${badgeColor}">${app.status}</span>
        `;
        container.appendChild(div);
    });
}

// ==========================================
// SPA MODULE ENGINE & NAVIGATION
// ==========================================

let dashboardChartInstance = null;

function initSPA() {
    setupSidebarNavigation();
    setupPatientCRUDListeners();
    setupClinicalRecordListeners();
    setupAppointmentAgendaListeners();
    setupWhatsAppListeners();
    setupBillingListeners();
    setupConfigurationListeners();

    updateSidebarBranding();

    switchTab("dashboard");

    const clock = document.getElementById("topbar-date");
    if (clock) {
        const d = new Date();
        clock.textContent = d.toLocaleDateString("es-ES", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
}

function updateSidebarBranding() {
    document.getElementById("sidebar-clinic-name").textContent = state.clinic.name;
    document.getElementById("sidebar-doctor-name").textContent = state.clinic.doctor;

    const container = document.getElementById("sidebar-logo-container");
    if (state.clinic.logoFile) {
        container.innerHTML = `<img src="${state.clinic.logoFile}" class="w-full h-full object-cover rounded-xl">`;
    } else {
        container.innerHTML = `<i class="fa-solid ${state.clinic.logoPreset || 'fa-tooth'}"></i>`;
        container.className = `w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center ${state.clinic.logoColor || 'text-teal-600'} text-xl`;
    }
}

function switchTab(tabId) {
    state.activeTab = tabId;

    const buttons = document.querySelectorAll(".sidebar-tab-btn");
    buttons.forEach(b => {
        if (b.getAttribute("data-target-tab") === tabId) {
            b.classList.add("active", "bg-teal-700", "text-white");
            b.classList.remove("text-slate-400");
        } else {
            b.classList.remove("active", "bg-teal-700", "text-white");
            b.classList.add("text-slate-400");
        }
    });

    const views = document.querySelectorAll(".tab-view");
    views.forEach(v => v.classList.add("hidden"));

    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.remove("hidden");

    const titles = {
        "dashboard": "Dashboard Clínico & Financiero",
        "patients": "Gestión de Pacientes y Ficha Médica",
        "agenda": "Agenda & Programador de Citas",
        "whatsapp": "Módulo de Mensajería WhatsApp",
        "billing": "Presupuestos, Facturas y Caja",
        "config": "Configuración del Sistema"
    };
    document.getElementById("view-title").textContent = titles[tabId] || "CRM Dental";

    if (tabId === "dashboard") {
        renderDashboardKPIs();
        renderDashboardChart();
        renderTodayActivity();
    } else if (tabId === "patients") {
        renderPatientList();
        showSelectedPatientRecord();
    } else if (tabId === "agenda") {
        renderAgendaVisualGrid();
        renderAgendaUpcomingList();
    } else if (tabId === "whatsapp") {
        renderWhatsAppWorkspace();
    } else if (tabId === "billing") {
        renderBudgetsList();
        showSelectedBudgetInvoice();
    }
}

function setupSidebarNavigation() {
    const buttons = document.querySelectorAll(".sidebar-tab-btn");
    buttons.forEach(b => {
        b.addEventListener("click", () => {
            const target = b.getAttribute("data-target-tab");
            switchTab(target);
        });
    });
}

// ==========================================
// SECCIÓN 2: PACIENTES CRUD & FDI ODONTOGRAMA
// ==========================================

function renderPatientList(filterStr = "") {
    const container = document.getElementById("patient-list-container");
    container.innerHTML = "";

    const filtered = state.patients.filter(p => {
        const query = filterStr.toLowerCase();
        return p.fullname.toLowerCase().includes(query) ||
               p.identity.toLowerCase().includes(query) ||
               p.phone.toLowerCase().includes(query);
    });

    document.getElementById("patient-count-badge").textContent = filtered.length;

    if (filtered.length === 0) {
        container.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Ningún paciente coincide con la búsqueda.</div>`;
        return;
    }

    filtered.forEach(p => {
        const isSelected = p.id === state.selectedPatientId;
        const div = document.createElement("div");
        div.className = `p-4 hover:bg-slate-50 cursor-pointer transition-all border-l-4 ${isSelected ? 'border-teal-600 bg-teal-50/50' : 'border-transparent'}`;
        div.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h4 class="font-bold text-slate-800 text-sm">${p.fullname}</h4>
                    <p class="text-[11px] text-slate-500 mt-0.5">ID / Cédula: ${p.identity}</p>
                    <p class="text-[11px] text-slate-500">Tel: ${p.phone}</p>
                </div>
                ${p.allergies && p.allergies.toLowerCase() !== 'ninguna' ? `
                    <span class="bg-rose-100 text-rose-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">Alergias</span>
                ` : ''}
            </div>
        `;
        div.addEventListener("click", () => {
            state.selectedPatientId = p.id;
            renderPatientList(filterStr);
            showSelectedPatientRecord();
        });
        container.appendChild(div);
    });
}

function showSelectedPatientRecord() {
    const detailCard = document.getElementById("clinical-record-card");
    const emptyState = document.getElementById("cr-empty-state");

    if (!state.selectedPatientId) {
        detailCard.classList.add("hidden");
        emptyState.classList.remove("hidden");
        return;
    }

    const patient = state.patients.find(p => p.id === state.selectedPatientId);
    if (!patient) return;

    detailCard.classList.remove("hidden");
    emptyState.classList.add("hidden");

    document.getElementById("cr-fullname").textContent = patient.fullname;
    document.getElementById("cr-meta-sub").textContent = `ID/Cédula: ${patient.identity} | Tel: ${patient.phone} | Correo: ${patient.email || 'No registrado'}`;
    document.getElementById("cr-avatar").textContent = patient.fullname.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

    const allergiesBox = document.getElementById("cr-allergies-box");
    if (patient.allergies && patient.allergies.toLowerCase() !== "ninguna") {
        allergiesBox.textContent = `Alergias: ${patient.allergies}`;
        allergiesBox.className = "text-sm font-semibold text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded-lg mb-3";
    } else {
        allergiesBox.textContent = `Alergias: Ninguna`;
        allergiesBox.className = "text-sm font-medium text-slate-600 bg-slate-50 border border-slate-100 p-3 rounded-lg mb-3";
    }

    document.getElementById("cr-anamnesis-med").textContent = `Medicamentos / Patologías: ${patient.anamnesis || 'Ninguno registrado'}`;
    document.getElementById("cr-odontology-background").textContent = patient.notes || 'Ninguno registrado';

    renderOdontogram(patient);
    renderTimeline(patient);

    switchSubTab("anamnesis");
}

function switchSubTab(subTab) {
    const subButtons = document.querySelectorAll(".tab-cr-btn");
    subButtons.forEach(btn => {
        if (btn.id === `tab-cr-${subTab}`) {
            btn.classList.add("border-teal-600", "text-teal-600", "font-semibold");
            btn.classList.remove("border-transparent", "text-slate-500", "font-medium");
        } else {
            btn.classList.remove("border-teal-600", "text-teal-600", "font-semibold");
            btn.classList.add("border-transparent", "text-slate-500", "font-medium");
        }
    });

    const panels = ["anamnesis", "odontogram", "timeline"];
    panels.forEach(p => {
        const elem = document.getElementById(`panel-cr-${p}`);
        if (p === subTab) {
            elem.classList.remove("hidden");
        } else {
            elem.classList.add("hidden");
        }
    });
}

function setupPatientCRUDListeners() {
    const searchInput = document.getElementById("patient-search-input");
    searchInput.addEventListener("input", (e) => {
        renderPatientList(e.target.value);
    });

    const btnAddPatientModal = document.getElementById("btn-add-patient-modal");
    btnAddPatientModal.addEventListener("click", () => {
        const modal = document.createElement("div");
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4";
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl p-6 space-y-4">
                <h3 class="text-base font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <i class="fa-solid fa-user-plus text-teal-600"></i> Registrar Nuevo Paciente
                </h3>
                <form id="add-patient-form" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Nombre Completo *</label>
                            <input type="text" id="add-p-fullname" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Cédula / Identificación *</label>
                            <input type="text" id="add-p-identity" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">WhatsApp de Contacto *</label>
                            <input type="text" id="add-p-whatsapp" placeholder="Ej. 5215512345678" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Correo Electrónico</label>
                            <input type="email" id="add-p-email" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Alergias conocidas</label>
                        <input type="text" id="add-p-allergies" placeholder="Penicilina, anestesia, etc. o 'Ninguna'" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Antecedentes Médicos (Anamnesis)</label>
                        <textarea id="add-p-anamnesis" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500"></textarea>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Notas Odontológicas iniciales</label>
                        <textarea id="add-p-notes" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500"></textarea>
                    </div>
                    <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
                        <button type="button" id="add-p-btn-cancel" class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancelar</button>
                        <button type="submit" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-md">Registrar Paciente</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
        document.getElementById("add-p-btn-cancel").addEventListener("click", () => modal.remove());

        document.getElementById("add-patient-form").addEventListener("submit", (evt) => {
            evt.preventDefault();
            const newP = {
                id: "pat-" + Date.now(),
                fullname: document.getElementById("add-p-fullname").value.trim(),
                identity: document.getElementById("add-p-identity").value.trim(),
                phone: "+" + document.getElementById("add-p-whatsapp").value.trim(),
                whatsapp: document.getElementById("add-p-whatsapp").value.trim(),
                email: document.getElementById("add-p-email").value.trim(),
                allergies: document.getElementById("add-p-allergies").value.trim() || "Ninguna",
                anamnesis: document.getElementById("add-p-anamnesis").value.trim(),
                notes: document.getElementById("add-p-notes").value.trim(),
                odontogram: {},
                timeline: [{ date: getTodayString(), doctor: state.clinic.doctor, note: "Registro e ingreso inicial del paciente al CRM." }]
            };
            state.patients.push(newP);
            state.selectedPatientId = newP.id;
            saveState();
            modal.remove();
            renderPatientList();
            showSelectedPatientRecord();
            renderDashboardKPIs();
        });
    });

    const btnEdit = document.getElementById("cr-btn-edit");
    btnEdit.addEventListener("click", () => {
        const patient = state.patients.find(p => p.id === state.selectedPatientId);
        if (!patient) return;

        const modal = document.createElement("div");
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4";
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl p-6 space-y-4">
                <h3 class="text-base font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <i class="fa-solid fa-user-pen text-teal-600"></i> Editar Paciente
                </h3>
                <form id="edit-patient-form" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Nombre Completo *</label>
                            <input type="text" id="edit-p-fullname" value="${patient.fullname}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Cédula / Identificación *</label>
                            <input type="text" id="edit-p-identity" value="${patient.identity}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">WhatsApp de Contacto *</label>
                            <input type="text" id="edit-p-whatsapp" value="${patient.whatsapp}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Correo Electrónico</label>
                            <input type="email" id="edit-p-email" value="${patient.email || ''}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Alergias conocidas</label>
                        <input type="text" id="edit-p-allergies" value="${patient.allergies || ''}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Antecedentes Médicos (Anamnesis)</label>
                        <textarea id="edit-p-anamnesis" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">${patient.anamnesis || ''}</textarea>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Notas Odontológicas iniciales</label>
                        <textarea id="edit-p-notes" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500">${patient.notes || ''}</textarea>
                    </div>
                    <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
                        <button type="button" id="edit-p-btn-cancel" class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancelar</button>
                        <button type="submit" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-md">Guardar Cambios</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
        document.getElementById("edit-p-btn-cancel").addEventListener("click", () => modal.remove());

        document.getElementById("edit-patient-form").addEventListener("submit", (evt) => {
            evt.preventDefault();
            patient.fullname = document.getElementById("edit-p-fullname").value.trim();
            patient.identity = document.getElementById("edit-p-identity").value.trim();
            patient.phone = "+" + document.getElementById("edit-p-whatsapp").value.trim();
            patient.whatsapp = document.getElementById("edit-p-whatsapp").value.trim();
            patient.email = document.getElementById("edit-p-email").value.trim();
            patient.allergies = document.getElementById("edit-p-allergies").value.trim();
            patient.anamnesis = document.getElementById("edit-p-anamnesis").value.trim();
            patient.notes = document.getElementById("edit-p-notes").value.trim();

            saveState();
            modal.remove();
            renderPatientList();
            showSelectedPatientRecord();
        });
    });

    const btnDelete = document.getElementById("cr-btn-delete");
    btnDelete.addEventListener("click", () => {
        if (confirm("¿Está seguro que desea eliminar a este paciente de la base de datos permanentemente?")) {
            state.patients = state.patients.filter(p => p.id !== state.selectedPatientId);
            state.selectedPatientId = null;
            saveState();
            renderPatientList();
            showSelectedPatientRecord();
            renderDashboardKPIs();
        }
    });

    const btnUpdateAnamnesis = document.getElementById("cr-btn-update-anamnesis");
    btnUpdateAnamnesis.addEventListener("click", () => btnEdit.click());

    const btnAddTimeline = document.getElementById("cr-btn-add-timeline-note");
    btnAddTimeline.addEventListener("click", () => {
        const patient = state.patients.find(p => p.id === state.selectedPatientId);
        if (!patient) return;

        const noteText = prompt("Ingrese la nota clínica de la nueva visita:");
        if (noteText && noteText.trim()) {
            patient.timeline.unshift({
                date: getTodayString(),
                doctor: state.clinic.doctor,
                note: noteText.trim()
            });
            saveState();
            renderTimeline(patient);
        }
    });
}

function setupClinicalRecordListeners() {
    const subtabs = ["anamnesis", "odontogram", "timeline"];
    subtabs.forEach(sub => {
        const btn = document.getElementById(`tab-cr-${sub}`);
        btn.addEventListener("click", () => switchSubTab(sub));
    });

    const statusBtns = document.querySelectorAll(".status-selector-btn");
    statusBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            statusBtns.forEach(b => b.classList.remove("border-teal-500"));
            statusBtns.forEach(b => b.classList.add("border-transparent"));
            btn.classList.remove("border-transparent");
            btn.classList.add("border-teal-500");

            state.odontogramSelectedStatus = btn.getAttribute("data-status");
        });
    });
}

// ==========================================
// VECTOR/SVG FDI ODONTOGRAM INTERACTIVE RENDER
// ==========================================

function renderOdontogram(patient) {
    const permUpper = ["18","17","16","15","14","13","12","11","21","22","23","24","25","26","27","28"];
    const permLower = ["48","47","46","45","44","43","42","41","31","32","33","34","35","36","37","38"];

    const pedUpper = ["55","54","53","52","51","61","62","63","64","65"];
    const pedLower = ["85","84","83","82","81","71","72","73","74","75"];

    buildTeethGrid("odontogram-permanent-upper", permUpper, patient);
    buildTeethGrid("odontogram-permanent-lower", permLower, patient);
    buildTeethGrid("odontogram-pediatric-upper", pedUpper, patient);
    buildTeethGrid("odontogram-pediatric-lower", pedLower, patient);
}

function buildTeethGrid(containerId, list, patient) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    list.forEach(toothId => {
        const toothCard = document.createElement("div");
        toothCard.className = "tooth-card flex flex-col items-center justify-center";

        toothCard.innerHTML = `
            <span class="text-[10px] font-bold text-slate-500 mb-1">${toothId}</span>
            <div class="tooth-svg-wrapper">
                <svg viewBox="0 0 100 100" class="w-full h-full">
                    <polygon points="15,15 85,15 65,35 35,35" class="tooth-surface" data-tooth="${toothId}" data-surface="Norte"></polygon>
                    <polygon points="85,15 85,85 65,65 65,35" class="tooth-surface" data-tooth="${toothId}" data-surface="Derecha"></polygon>
                    <polygon points="15,85 85,85 65,65 35,65" class="tooth-surface" data-tooth="${toothId}" data-surface="Sur"></polygon>
                    <polygon points="15,15 15,85 35,65 35,35" class="tooth-surface" data-tooth="${toothId}" data-surface="Izquierda"></polygon>
                    <polygon points="35,35 65,35 65,65 35,65" class="tooth-surface" data-tooth="${toothId}" data-surface="Centro"></polygon>
                </svg>
            </div>
        `;

        const savedTooth = patient.odontogram[toothId] || {};
        const surfaces = ["Norte", "Derecha", "Sur", "Izquierda", "Centro"];

        surfaces.forEach(surf => {
            const status = savedTooth[surf];
            if (status) {
                const poly = toothCard.querySelector(`[data-surface="${surf}"]`);
                if (poly) poly.classList.add(`status-${status}`);
            }
        });

        const polygons = toothCard.querySelectorAll(".tooth-surface");
        polygons.forEach(p => {
            p.addEventListener("click", (e) => {
                const clickedSurf = p.getAttribute("data-surface");
                const currentStatus = savedTooth[clickedSurf];
                const activeDiag = state.odontogramSelectedStatus;

                if (currentStatus === activeDiag) {
                    delete savedTooth[clickedSurf];
                    p.className.baseVal = "tooth-surface";
                } else {
                    p.className.baseVal = "tooth-surface";
                    p.classList.add(`status-${activeDiag}`);
                    savedTooth[clickedSurf] = activeDiag;
                }

                patient.odontogram[toothId] = savedTooth;
                saveState();

                renderDashboardKPIs();
            });
        });

        container.appendChild(toothCard);
    });
}

function renderTimeline(patient) {
    const container = document.getElementById("cr-timeline-container");
    container.innerHTML = "";

    if (!patient.timeline || patient.timeline.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 py-2">No hay visitas o notas clínicas registradas.</p>`;
        return;
    }

    patient.timeline.forEach(item => {
        const div = document.createElement("div");
        div.className = "relative pl-2";
        div.innerHTML = `
            <span class="absolute left-[-23px] top-1.5 w-4.5 h-4.5 rounded-full bg-teal-500 border-4 border-white shadow-sm flex items-center justify-center"></span>
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs">
                <div class="flex justify-between items-center mb-1">
                    <span class="font-bold text-slate-800">${item.doctor}</span>
                    <span class="text-slate-400 font-semibold">${item.date}</span>
                </div>
                <p class="text-slate-600 leading-relaxed">${item.note}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

// ==========================================
// SECCIÓN 3: AGENDA & PROGRAMADOR DE CITAS (CON CONFLICTOS)
// ==========================================

function renderAgendaVisualGrid() {
    const container = document.getElementById("scheduler-slots-container");
    container.innerHTML = "";

    const label = document.getElementById("scheduler-current-date-label");
    label.textContent = state.schedulerDate;

    const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

    const dayAppointments = state.appointments.filter(a => a.date === state.schedulerDate);

    hours.forEach(hr => {
        const matchingApp = dayAppointments.find(a => a.time === hr);
        const hasApp = !!matchingApp;

        let slotContentHTML = `<span class="text-slate-400 italic">Horario disponible</span>`;
        let cardBgColor = "hover:bg-slate-50";

        if (hasApp) {
            const patient = state.patients.find(p => p.id === matchingApp.patientId) || {};
            const statuses = {
                "Confirmada": { bg: "bg-blue-50 border-blue-200 text-blue-800", indicator: "bg-blue-500" },
                "En Espera": { bg: "bg-amber-50 border-amber-200 text-amber-800", indicator: "bg-amber-500" },
                "Atendido": { bg: "bg-emerald-50 border-emerald-200 text-emerald-800", indicator: "bg-emerald-500" },
                "Cancelado": { bg: "bg-rose-50 border-rose-200 text-rose-800", indicator: "bg-rose-500" }
            };
            const col = statuses[matchingApp.status] || { bg: "bg-slate-100", indicator: "bg-slate-400" };
            cardBgColor = col.bg;

            slotContentHTML = `
                <div class="flex items-center justify-between w-full">
                    <div>
                        <span class="inline-flex items-center gap-1.5 font-bold">
                            <span class="w-2 h-2 rounded-full ${col.indicator}"></span>
                            ${patient.fullname || 'Paciente Desconocido'}
                        </span>
                        <p class="text-[11px] text-slate-500 mt-0.5">${matchingApp.reason} (Atiende: ${matchingApp.doctor})</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <select data-app-id="${matchingApp.id}" class="cfg-change-status-select bg-white rounded border border-slate-300 text-[10px] font-semibold px-2 py-1 outline-none">
                            <option value="Confirmada" ${matchingApp.status === 'Confirmada' ? 'selected' : ''}>Confirmada</option>
                            <option value="En Espera" ${matchingApp.status === 'En Espera' ? 'selected' : ''}>En Espera</option>
                            <option value="Atendido" ${matchingApp.status === 'Atendido' ? 'selected' : ''}>Atendido</option>
                            <option value="Cancelado" ${matchingApp.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
                        </select>
                        <button data-delete-id="${matchingApp.id}" class="cfg-delete-app-btn text-red-600 hover:bg-red-100 p-1 rounded transition-all text-[11px]"><i class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>
            `;
        }

        const row = document.createElement("div");
        row.className = `flex items-center p-4 transition-all ${cardBgColor}`;
        row.innerHTML = `
            <div class="w-20 font-extrabold text-slate-700 text-xs flex-shrink-0">${hr}</div>
            <div class="flex-1 text-xs">${slotContentHTML}</div>
        `;
        container.appendChild(row);
    });

    const selects = container.querySelectorAll(".cfg-change-status-select");
    selects.forEach(sel => {
        sel.addEventListener("change", (e) => {
            const appId = sel.getAttribute("data-app-id");
            const targetApp = state.appointments.find(a => a.id === appId);
            if (targetApp) {
                targetApp.status = e.target.value;
                saveState();
                renderAgendaVisualGrid();
                renderAgendaUpcomingList();
                renderDashboardKPIs();
            }
        });
    });

    const delBtns = container.querySelectorAll(".cfg-delete-app-btn");
    delBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const appId = btn.getAttribute("data-delete-id");
            if (confirm("¿Seguro que desea eliminar esta cita programada?")) {
                state.appointments = state.appointments.filter(a => a.id !== appId);
                saveState();
                renderAgendaVisualGrid();
                renderAgendaUpcomingList();
                renderDashboardKPIs();
            }
        });
    });
}

function renderAgendaUpcomingList() {
    const container = document.getElementById("agenda-upcoming-list");
    container.innerHTML = "";

    const list = [...state.appointments].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

    if (list.length === 0) {
        container.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">No hay citas registradas en la agenda.</div>`;
        return;
    }

    list.forEach(app => {
        const patient = state.patients.find(p => p.id === app.patientId) || {};
        const div = document.createElement("div");
        div.className = "bg-white p-3 rounded-lg border border-slate-200 text-xs shadow-sm space-y-1";
        div.innerHTML = `
            <div class="flex justify-between items-center border-b border-slate-100 pb-1">
                <span class="font-bold text-slate-800">${app.date} | ${app.time}</span>
                <span class="text-[9px] font-bold text-teal-600">${app.status}</span>
            </div>
            <p class="font-semibold text-slate-700">${patient.fullname || 'Desconocido'}</p>
            <p class="text-[10px] text-slate-400">${app.reason}</p>
        `;
        container.appendChild(div);
    });
}

function setupAppointmentAgendaListeners() {
    const prev = document.getElementById("scheduler-prev-day");
    const next = document.getElementById("scheduler-next-day");

    prev.addEventListener("click", () => {
        const d = new Date(state.schedulerDate + "T12:00:00");
        d.setDate(d.getDate() - 1);
        state.schedulerDate = d.toISOString().split("T")[0];
        saveState();
        renderAgendaVisualGrid();
    });

    next.addEventListener("click", () => {
        const d = new Date(state.schedulerDate + "T12:00:00");
        d.setDate(d.getDate() + 1);
        state.schedulerDate = d.toISOString().split("T")[0];
        saveState();
        renderAgendaVisualGrid();
    });

    const btnAddApp = document.getElementById("btn-add-appointment");
    btnAddApp.addEventListener("click", () => {
        const modal = document.createElement("div");
        modal.id = "app-schedule-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4";

        let optionsHTML = state.patients.map(p => `<option value="${p.id}">${p.fullname}</option>`).join("");

        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl p-6 space-y-4">
                <h3 class="text-base font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <i class="fa-solid fa-calendar-plus text-teal-600"></i> Programar Nueva Cita Dental
                </h3>
                <form id="new-app-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Paciente *</label>
                        <select id="new-app-patient" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" required>
                            ${optionsHTML}
                        </select>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Fecha *</label>
                            <input type="date" id="new-app-date" value="${state.schedulerDate}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" required>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 mb-1">Hora *</label>
                            <select id="new-app-time" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" required>
                                <option value="08:00">08:00 hrs</option>
                                <option value="09:00">09:00 hrs</option>
                                <option value="10:00" selected>10:00 hrs</option>
                                <option value="11:00">11:00 hrs</option>
                                <option value="12:00">12:00 hrs</option>
                                <option value="13:00">13:00 hrs</option>
                                <option value="14:00">14:00 hrs</option>
                                <option value="15:00">15:00 hrs</option>
                                <option value="16:00">16:00 hrs</option>
                                <option value="17:00">17:00 hrs</option>
                                <option value="18:00">18:00 hrs</option>
                                <option value="19:00">19:00 hrs</option>
                                <option value="20:00">20:00 hrs</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Odontólogo a Cargo</label>
                        <input type="text" id="new-app-doctor" value="${state.clinic.doctor}" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-slate-50 text-slate-500" readonly>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Motivo de la Cita *</label>
                        <input type="text" id="new-app-reason" placeholder="Ej. Limpieza o Diagnóstico" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500" required>
                    </div>

                    <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
                        <button type="button" id="new-app-btn-cancel" class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancelar</button>
                        <button type="submit" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-md">Reservar Slot</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById("new-app-btn-cancel").addEventListener("click", () => modal.remove());

        document.getElementById("new-app-form").addEventListener("submit", (evt) => {
            evt.preventDefault();

            const patId = document.getElementById("new-app-patient").value;
            const dateVal = document.getElementById("new-app-date").value;
            const timeVal = document.getElementById("new-app-time").value;
            const reasonVal = document.getElementById("new-app-reason").value.trim();

            const conflict = state.appointments.find(a => a.date === dateVal && a.time === timeVal && a.status !== "Cancelado");
            if (conflict) {
                alert(`¡ALERTA DE TRASLAPE! El slot del día ${dateVal} a las ${timeVal} ya se encuentra reservado por otro paciente. Por favor elija otra hora o cambie el día.`);
                return;
            }

            const newApp = {
                id: "app-" + Date.now(),
                patientId: patId,
                doctor: state.clinic.doctor,
                date: dateVal,
                time: timeVal,
                status: "Confirmada",
                reason: reasonVal
            };

            state.appointments.push(newApp);
            state.schedulerDate = dateVal;
            saveState();

            modal.remove();
            renderAgendaVisualGrid();
            renderAgendaUpcomingList();
            renderDashboardKPIs();
        });
    });
}

// ==========================================
// SECCIÓN 4: WHATSAPP MESSAGING (WA.ME COMPOSER)
// ==========================================

function renderWhatsAppWorkspace() {
    const listContainer = document.getElementById("wa-templates-list");
    listContainer.innerHTML = "";

    const templates = WHATSAPP_TEMPLATES_PRESET;

    templates.forEach((tpl, index) => {
        const active = index === 0;
        const btn = document.createElement("button");
        btn.className = `wa-tpl-select-btn text-left w-full p-3 rounded-xl text-xs font-semibold border transition-all ${active ? 'border-teal-500 bg-teal-50/50 text-teal-800' : 'border-slate-200 bg-white hover:border-teal-500'}`;
        btn.innerHTML = `
            <span class="block text-slate-800 font-bold mb-0.5">${tpl.name}</span>
            <span class="text-[11px] text-slate-400 font-normal line-clamp-1">${tpl.body}</span>
        `;
        btn.addEventListener("click", () => {
            const btns = listContainer.querySelectorAll(".wa-tpl-select-btn");
            btns.forEach(b => {
                b.classList.remove("border-teal-500", "bg-teal-50/50", "text-teal-800");
                b.classList.add("border-slate-200", "bg-white");
            });
            btn.classList.add("border-teal-500", "bg-teal-50/50", "text-teal-800");
            btn.classList.remove("border-slate-200", "bg-white");

            document.getElementById("wa-message-body").value = tpl.body;
            updateWhatsAppPreview();
        });
        listContainer.appendChild(btn);
    });

    const patientSelect = document.getElementById("wa-patient-select");
    patientSelect.innerHTML = state.patients.map(p => `<option value="${p.id}">${p.fullname} (${p.phone})</option>`).join("");

    patientSelect.addEventListener("change", () => {
        updateWhatsAppAppointmentsOptions();
        updateWhatsAppPreview();
    });

    document.getElementById("wa-message-body").value = templates[0].body;

    updateWhatsAppAppointmentsOptions();
    updateWhatsAppPreview();
}

function updateWhatsAppAppointmentsOptions() {
    const patId = document.getElementById("wa-patient-select").value;
    const appSelect = document.getElementById("wa-appointment-select");
    appSelect.innerHTML = "";

    const patientApps = state.appointments.filter(a => a.patientId === patId);
    if (patientApps.length === 0) {
        appSelect.innerHTML = `<option value="">Sin citas programadas</option>`;
        return;
    }

    appSelect.innerHTML = patientApps.map(a => `<option value="${a.id}">${a.date} @ ${a.time} hrs</option>`).join("");
    appSelect.addEventListener("change", updateWhatsAppPreview);
}

function updateWhatsAppPreview() {
    const rawMessage = document.getElementById("wa-message-body").value;
    const patId = document.getElementById("wa-patient-select").value;
    const appId = document.getElementById("wa-appointment-select").value;

    const patient = state.patients.find(p => p.id === patId) || {};
    const app = state.appointments.find(a => a.id === appId) || { date: "[FECHA]", time: "[HORA]" };

    let formatted = rawMessage
        .replace(/{nombre_paciente}/g, patient.fullname || "[NOMBRE]")
        .replace(/{fecha}/g, app.date)
        .replace(/{hora}/g, app.time)
        .replace(/{nombre_clinica}/g, state.clinic.name)
        .replace(/{doctor}/g, state.clinic.doctor);

    document.getElementById("wa-message-preview").textContent = formatted;
}

function setupWhatsAppListeners() {
    const textarea = document.getElementById("wa-message-body");
    textarea.addEventListener("input", updateWhatsAppPreview);

    const btnSend = document.getElementById("wa-btn-send");
    btnSend.addEventListener("click", () => {
        const patId = document.getElementById("wa-patient-select").value;
        const patient = state.patients.find(p => p.id === patId);

        if (!patient || !patient.whatsapp) {
            alert("El paciente no cuenta con número telefónico registrado para envíos por WhatsApp.");
            return;
        }

        const text = document.getElementById("wa-message-preview").textContent;
        const encoded = encodeURIComponent(text);

        const cleanWhatsapp = patient.whatsapp.replace(/\+/g, "").replace(/\s/g, "");
        const waLink = `https://wa.me/${cleanWhatsapp}?text=${encoded}`;

        window.open(waLink, "_blank");
    });
}

// ==========================================
// SECCIÓN 5: COBROS, PRESUPUESTOS & FACTURACIÓN
// ==========================================

function renderBudgetsList() {
    const container = document.getElementById("billing-budgets-list");
    container.innerHTML = "";

    if (state.budgets.length === 0) {
        container.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">No hay cobros registrados en el CRM.</div>`;
        return;
    }

    state.budgets.forEach(bud => {
        const patient = state.patients.find(p => p.id === bud.patientId) || {};
        const isSelected = bud.id === state.selectedBudgetId;

        const total = bud.items.reduce((sum, item) => sum + item.price, 0);
        const isPaid = bud.status === "Factura Cobrada";

        const card = document.createElement("div");
        card.className = `p-3.5 bg-white border rounded-xl cursor-pointer transition-all ${isSelected ? 'border-teal-500 bg-teal-50/20 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`;
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">${bud.serial}</span>
                <span class="px-2 py-0.5 rounded font-extrabold text-[8px] uppercase tracking-wider ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${bud.status}</span>
            </div>
            <h4 class="font-bold text-slate-800 text-xs mt-1 truncate">${patient.fullname || 'Paciente Desconocido'}</h4>
            <div class="flex justify-between items-center mt-2 pt-2 border-t border-slate-100 text-xs">
                <span class="text-slate-400 font-medium">${bud.date}</span>
                <span class="font-extrabold text-slate-800">${formatCurrency(total)}</span>
            </div>
        `;
        card.addEventListener("click", () => {
            state.selectedBudgetId = bud.id;
            renderBudgetsList();
            showSelectedBudgetInvoice();
        });
        container.appendChild(card);
    });
}

function showSelectedBudgetInvoice() {
    const detailPanel = document.getElementById("invoice-printable-area");
    const emptyPanel = document.getElementById("billing-detail-empty");

    if (!state.selectedBudgetId) {
        detailPanel.classList.add("hidden");
        emptyPanel.classList.remove("hidden");
        return;
    }

    const budget = state.budgets.find(b => b.id === state.selectedBudgetId);
    if (!budget) return;

    detailPanel.classList.remove("hidden");
    emptyPanel.classList.add("hidden");

    const patient = state.patients.find(p => p.id === budget.patientId) || {};

    // Fill printable template details
    document.getElementById("inv-clinic-name").textContent = state.clinic.name;
    document.getElementById("inv-doctor").textContent = `Odontólogo Principal: ${state.clinic.doctor}`;
    document.getElementById("inv-license").textContent = `Registro Cédula: ${state.clinic.license}`;
    document.getElementById("inv-address").textContent = `Dirección: ${state.clinic.address || 'No declarada'}`;

    document.getElementById("inv-serial").textContent = budget.serial;
    document.getElementById("inv-date").textContent = `Fecha Emisión: ${budget.date}`;

    const statusBadge = document.getElementById("inv-status-badge");
    statusBadge.textContent = budget.status;
    if (budget.status === "Factura Cobrada") {
        statusBadge.className = "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700";
        document.getElementById("inv-btn-convert-factura").classList.add("hidden");
    } else {
        statusBadge.className = "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700";
        document.getElementById("inv-btn-convert-factura").classList.remove("hidden");
    }

    document.getElementById("inv-patient-name").textContent = patient.fullname || "Paciente Desconocido";
    document.getElementById("inv-patient-phone").textContent = patient.phone || "Sin contacto";

    // Fill itemized rows
    const tbody = document.getElementById("inv-table-body");
    tbody.innerHTML = "";

    budget.items.forEach(it => {
        const tr = document.createElement("tr");
        tr.className = "border-b border-slate-100 text-xs";
        tr.innerHTML = `
            <td class="py-2.5 font-medium text-slate-800">${it.name}</td>
            <td class="py-2.5 text-center font-bold text-slate-500">${it.tooth}</td>
            <td class="py-2.5 text-right font-semibold text-slate-800">${formatCurrency(it.price)}</td>
        `;
        tbody.appendChild(tr);
    });

    const subtotal = budget.items.reduce((sum, item) => sum + item.price, 0);
    document.getElementById("inv-subtotal").textContent = formatCurrency(subtotal);
    document.getElementById("inv-total").textContent = formatCurrency(subtotal);
}

function setupBillingListeners() {
    // Convert dynamic budgets to Invoice
    const btnConvert = document.getElementById("inv-btn-convert-factura");
    btnConvert.addEventListener("click", () => {
        const budget = state.budgets.find(b => b.id === state.selectedBudgetId);
        if (budget) {
            budget.status = "Factura Cobrada";
            saveState();
            renderBudgetsList();
            showSelectedBudgetInvoice();
            renderDashboardKPIs();
            renderDashboardChart();
            alert("¡Éxito! Presupuesto convertido en Factura Cobrada. Ingreso sumado al flujo financiero del mes.");
        }
    });

    // Print/PDF sheet launcher
    const btnPrint = document.getElementById("inv-btn-print");
    btnPrint.addEventListener("click", () => {
        window.print();
    });

    // Custom itemized billing creator modal
    const btnCreateBudget = document.getElementById("btn-create-budget");
    btnCreateBudget.addEventListener("click", () => {
        const modal = document.createElement("div");
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4";

        let patientsOptionsHTML = state.patients.map(p => `<option value="${p.id}">${p.fullname}</option>`).join("");

        // Load procedures selector options
        let proceduresOptionsHTML = PROCEDURES_PRESET.map(proc => `<option value="${proc.id}" data-price="${proc.price}">${proc.name} - ${formatCurrency(proc.price)}</option>`).join("");

        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl p-6 space-y-4 flex flex-col max-h-[90vh]">
                <h3 class="text-base font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3 flex-shrink-0">
                    <i class="fa-solid fa-file-circle-plus text-teal-600"></i> Diseñar Presupuesto / Plan Dental
                </h3>

                <form id="create-budget-form" class="space-y-4 overflow-y-auto flex-1 pr-1">
                    <div>
                        <label class="block text-xs font-semibold text-slate-600 mb-1">Paciente *</label>
                        <select id="budget-p-select" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-teal-500" required>
                            ${patientsOptionsHTML}
                        </select>
                    </div>

                    <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                        <span class="text-xs font-bold text-slate-500 block">Agregar Tratamiento Dental</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Procedimiento</label>
                                <select id="budget-proc-select" class="w-full rounded border border-slate-300 px-2 py-1 text-xs outline-none">
                                    ${proceduresOptionsHTML}
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Diente / Pieza (FDI) o Gral.</label>
                                <input type="text" id="budget-proc-tooth" placeholder="Ej. 16, 45, o General" value="General" class="w-full rounded border border-slate-300 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-teal-500">
                            </div>
                        </div>
                        <button type="button" id="budget-btn-add-item" class="w-full py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold text-xs transition-all flex items-center justify-center gap-1">
                            <i class="fa-solid fa-plus"></i> Añadir al Presupuesto
                        </button>
                    </div>

                    <!-- Items table preview inside form -->
                    <div class="border rounded-xl overflow-hidden bg-white max-h-40 overflow-y-auto">
                        <table class="w-full text-left text-xs">
                            <thead class="bg-slate-50 text-[10px] text-slate-500 uppercase">
                                <tr>
                                    <th class="p-2">Procedimiento</th>
                                    <th class="p-2 text-center">Pieza</th>
                                    <th class="p-2 text-right">Costo</th>
                                    <th class="p-2 text-center">Acción</th>
                                </tr>
                            </thead>
                            <tbody id="budget-items-tbody" class="divide-y divide-slate-100 text-slate-700">
                                <!-- Interactively loaded -->
                            </tbody>
                        </table>
                    </div>

                    <div class="flex justify-between items-center bg-teal-50 p-3 rounded-lg border border-teal-100 flex-shrink-0">
                        <span class="text-xs font-bold text-teal-800">Total Acumulado:</span>
                        <span id="budget-modal-total-preview" class="text-sm font-extrabold text-teal-600">$ 0.00</span>
                    </div>

                    <div class="flex justify-end gap-2 border-t border-slate-100 pt-4 flex-shrink-0">
                        <button type="button" id="budget-modal-btn-cancel" class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancelar</button>
                        <button type="submit" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-md">Crear Presupuesto</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        const addedItems = [];
        const tbody = document.getElementById("budget-items-tbody");

        document.getElementById("budget-modal-btn-cancel").addEventListener("click", () => modal.remove());

        document.getElementById("budget-btn-add-item").addEventListener("click", () => {
            const select = document.getElementById("budget-proc-select");
            const option = select.options[select.selectedIndex];

            const name = option.text.split(" - ")[0];
            const price = Number(option.getAttribute("data-price"));
            const tooth = document.getElementById("budget-proc-tooth").value.trim() || "General";

            const item = { name, price, tooth };
            addedItems.push(item);

            // Re-render items preview rows
            renderModalItemsTable();
        });

        function renderModalItemsTable() {
            tbody.innerHTML = "";
            let total = 0;

            addedItems.forEach((it, idx) => {
                total += it.price;
                const tr = document.createElement("tr");
                tr.className = "text-xs";
                tr.innerHTML = `
                    <td class="p-2 font-medium">${it.name}</td>
                    <td class="p-2 text-center font-bold text-slate-500">${it.tooth}</td>
                    <td class="p-2 text-right font-semibold">${formatCurrency(it.price)}</td>
                    <td class="p-2 text-center">
                        <button type="button" data-idx="${idx}" class="modal-remove-item-btn text-red-600 hover:bg-red-50 p-1 rounded"><i class="fa-solid fa-trash-can"></i></button>
                    </td>
                `;
                tbody.appendChild(tr);
            });

            document.getElementById("budget-modal-total-preview").textContent = formatCurrency(total);

            // Bind delete row listener
            tbody.querySelectorAll(".modal-remove-item-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    const idx = Number(btn.getAttribute("data-idx"));
                    addedItems.splice(idx, 1);
                    renderModalItemsTable();
                });
            });
        }

        document.getElementById("create-budget-form").addEventListener("submit", (evt) => {
            evt.preventDefault();

            if (addedItems.length === 0) {
                alert("Debe agregar al menos un tratamiento o procedimiento al plan dental.");
                return;
            }

            const patId = document.getElementById("budget-p-select").value;
            const serialNum = "PRE-" + String(state.budgets.length + 1).padStart(3, '0');

            const newBudget = {
                id: "bud-" + Date.now(),
                patientId: patId,
                serial: serialNum,
                date: getTodayString(),
                doctor: state.clinic.doctor,
                status: "Presupuesto",
                items: addedItems
            };

            state.budgets.push(newBudget);
            state.selectedBudgetId = newBudget.id;
            saveState();

            modal.remove();
            renderBudgetsList();
            showSelectedBudgetInvoice();
            renderDashboardKPIs();
            renderDashboardChart();
        });
    });
}

// ==========================================
// SECCIÓN 6: CONFIGURACIÓN GENERAL
// ==========================================

function setupConfigurationListeners() {
    const form = document.getElementById("config-settings-form");

    document.getElementById("cfg-clinic-name").value = state.clinic.name;
    document.getElementById("cfg-doctor-name").value = state.clinic.doctor;
    document.getElementById("cfg-clinic-license").value = state.clinic.license;
    document.getElementById("cfg-clinic-address").value = state.clinic.address;
    document.getElementById("cfg-clinic-phone").value = state.clinic.phone;
    document.getElementById("cfg-clinic-whatsapp").value = state.clinic.whatsapp;

    document.getElementById("cfg-currency-symbol").value = state.clinic.currencySymbol;
    document.getElementById("cfg-currency-dec").value = state.clinic.currencyDec;
    document.getElementById("cfg-currency-thousand").value = state.clinic.currencyThousand;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        state.clinic.name = document.getElementById("cfg-clinic-name").value.trim();
        state.clinic.doctor = document.getElementById("cfg-doctor-name").value.trim();
        state.clinic.license = document.getElementById("cfg-clinic-license").value.trim();
        state.clinic.address = document.getElementById("cfg-clinic-address").value.trim();
        state.clinic.phone = document.getElementById("cfg-clinic-phone").value.trim();
        state.clinic.whatsapp = document.getElementById("cfg-clinic-whatsapp").value.trim();

        state.clinic.currencySymbol = document.getElementById("cfg-currency-symbol").value.trim();
        state.clinic.currencyDec = document.getElementById("cfg-currency-dec").value;
        state.clinic.currencyThousand = document.getElementById("cfg-currency-thousand").value;

        saveState();
        updateSidebarBranding();
        alert("¡Configuración de la clínica dental guardada correctamente!");
        switchTab("dashboard");
    });

    const btnReset = document.getElementById("cfg-btn-reset-demo");
    btnReset.addEventListener("click", () => {
        if (confirm("¿Está seguro que desea reestablecer los valores de demostración iniciales? Esto borrará sus cambios locales.")) {
            localStorage.removeItem("dental_crm_state");
            location.reload();
        }
    });
}
