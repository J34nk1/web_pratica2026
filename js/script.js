document.addEventListener("DOMContentLoaded", () => {
    console.log("Sitio cargando correctamente");

    // ============================================
    // 1. BOTÓN FLECHA HACIA ARRIBA
    // ============================================
    const btnTop = document.getElementById("btnTop");

    if (btnTop) {
        // Estilos del botón
        btnTop.style.position = "fixed";
        btnTop.style.bottom = "30px";
        btnTop.style.right = "30px";
        btnTop.style.width = "55px";
        btnTop.style.height = "55px";
        btnTop.style.backgroundColor = "#7E4621";
        btnTop.style.color = "white";
        btnTop.style.border = "none";
        btnTop.style.borderRadius = "50%";
        btnTop.style.cursor = "pointer";
        btnTop.style.fontSize = "32px";
        btnTop.style.fontWeight = "bold";
        btnTop.style.transition = "all 0.3s ease";
        btnTop.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
        btnTop.style.zIndex = "800";
        btnTop.style.display = "none";
        btnTop.innerHTML = "▲";
        btnTop.style.display = "flex";
        btnTop.style.alignItems = "center";
        btnTop.style.justifyContent = "center";

        // Efecto hover
        btnTop.addEventListener("mouseenter", () => {
            btnTop.style.backgroundColor = "#5a3418";
            btnTop.style.transform = "translateY(-3px) scale(1.05)";
        });

        btnTop.addEventListener("mouseleave", () => {
            btnTop.style.backgroundColor = "#7E4621";
            btnTop.style.transform = "translateY(0) scale(1)";
        });

        // Mostrar/ocultar al hacer scroll
        window.addEventListener("scroll", () => {
            btnTop.style.display = window.scrollY > 400 ? "flex" : "none";
        });

        // Función al hacer clic
        btnTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    } else {
        console.log("Botón #btnTop no encontrado en esta página");
    }

    // ============================================
    // 2. MENÚ LATERAL
    // ============================================
    const menuBtn = document.createElement("button");
    menuBtn.innerHTML = "☰";
    menuBtn.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: #7E4621;
        color: white;
        border: none;
        width: 45px;
        height: 45px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 24px;
        z-index: 1001;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;

    const sidebar = document.createElement("div");
    sidebar.style.cssText = `
        position: fixed;
        top: 0;
        left: -250px;
        width: 250px;
        height: 100%;
        background: #2c2c2c;
        color: white;
        transition: 0.3s;
        z-index: 1000;
        padding-top: 60px;
        box-shadow: 2px 0 10px rgba(0,0,0,0.3);
    `;

    sidebar.innerHTML = `
        <div style="padding: 0 20px 20px 20px; border-bottom: 1px solid #444;">
            <h3 style="color: white; margin: 0;">📋 Menú</h3>
        </div>
        <ul style="list-style: none; padding: 0; margin: 0;">
            <li style="padding: 15px 20px; border-bottom: 1px solid #444;">
                <a href="index.html" style="color: white; text-decoration: none;">🏠 Inicio</a>
            </li>
            <li style="padding: 15px 20px; border-bottom: 1px solid #444;">
                <a href="sobre.html" style="color: white; text-decoration: none;">👤 Sobre Mí</a>
            </li>
            <li style="padding: 15px 20px; border-bottom: 1px solid #444;">
                <a href="clientes.html" style="color: white; text-decoration: none;">👥 Clientes</a>
            </li>
            <li style="padding: 15px 20px; border-bottom: 1px solid #444;">
                <a href="contacto.html" style="color: white; text-decoration: none;">📞 Contacto</a>
            </li>
        </ul>
    `;

    document.body.appendChild(menuBtn);
    document.body.appendChild(sidebar);

    let menuAbierto = false;
    menuBtn.addEventListener("click", () => {
        if (menuAbierto) {
            sidebar.style.left = "-250px";
            menuBtn.innerHTML = "☰";
        } else {
            sidebar.style.left = "0";
            menuBtn.innerHTML = "✕";
        }
        menuAbierto = !menuAbierto;
    });

    menuBtn.addEventListener("mouseenter", () => {
        menuBtn.style.transform = "scale(1.05)";
    });
    menuBtn.addEventListener("mouseleave", () => {
        menuBtn.style.transform = "scale(1)";
    });
});

    // ============================================
    // 3. CONTADOR DE VISITAS
    // ============================================
    let visitas = localStorage.getItem("contadorVisitas") || 0;
    visitas++;
    localStorage.setItem("contadorVisitas", visitas);

    const contadorDiv = document.createElement("div");
    contadorDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #7E4621;
        color: white;
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 12px;
        z-index: 1000;
        font-family: monospace;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    `;
    contadorDiv.innerHTML = `👁️ Visitas: ${visitas}`;
    document.body.appendChild(contadorDiv);