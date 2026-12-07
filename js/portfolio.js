// Hämtar projekten från databas.js och visar dem på rätt sida

function renderProjects(containerId, categories) {
    const container = document.getElementById(containerId);

    // Kontrollera att projektbehållaren finns på sidan
    if (!container) return;

    // Rensa behållaren innan projekten läggs till
    container.innerHTML = "";

    // Filtrera fram projekt som tillhör sidans kategorier
    const filteredProjects = projects.filter(project =>
        categories.includes(project.category)
    );

    // Skapa ett kort för varje projekt
    filteredProjects.forEach(project => {
        const card = document.createElement("article");
        card.className = "project-card";
        // card.addEventListener("click", () => {
        // openProcessModal(project);
        // });

        const hasLink = Boolean(project.link && project.link.trim() !== "");

        card.addEventListener("click", () => {
        if (hasLink) {
            window.open(project.link, "_blank", "noopener,noreferrer");
        } else {
            openProcessModal(project);
        }
        });

        // 1. imgWrapper
        const imgWrapper = document.createElement("div");
        imgWrapper.className = "project-image-wrapper";

        const img = document.createElement("img");
        img.src = project.imageProfile;
        img.alt = project.title;
        img.className = "project-image";

        imgWrapper.appendChild(img);

        // Behållare för text och verktyg
        const info = document.createElement("div");
        info.className = "project-info";

        const text = document.createElement("div");
        text.className = "project-text";

        // 2. title
        const title = document.createElement("h3");
        title.className = "project-title";
        title.textContent = project.title;

        // 3. description
        const description = document.createElement("p");
        description.className = "project-description";
        description.textContent = project.description;

        // 4. tools
        const tools = document.createElement("div");
        tools.className = "project-tools";

        project.tools.forEach(tool => {
            const toolBubble = document.createElement("span");
            toolBubble.className = "tool-bubble";
            toolBubble.textContent = tool;

            tools.appendChild(toolBubble);
        });

        if (hasLink) {
            const liveBadge = document.createElement("span");
            liveBadge.className = "project-live-badge";
            liveBadge.textContent = "Live website ↗";
            tools.appendChild(liveBadge);
        }

        // Bygg upp ordningen: imgWrapper -> title -> description -> tools
        text.appendChild(title);
        text.appendChild(description);
        text.appendChild(tools);

        info.appendChild(text);

        card.appendChild(imgWrapper);
        card.appendChild(info);

        container.appendChild(card);
    });
}

function openProcessModal(project) {
    let modal = document.getElementById("process-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "process-modal";
        modal.className = "process-modal-backdrop";
        modal.innerHTML = `
            <div class="process-modal" role="dialog" aria-modal="true">
                <button type="button" class="process-modal-close" aria-label="Stäng">&times;</button>
                <h2 id="modal-project-title"></h2>
                <h3>Process</h3>
                <p id="modal-project-process"></p>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector(".process-modal-close").addEventListener("click", () => {
            modal.classList.remove("is-open");
        });

        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                modal.classList.remove("is-open");
            }
        });
    }

    document.getElementById("modal-project-title").textContent = project.title;
    document.getElementById("modal-project-process").textContent =
        project.process || "Processbeskrivning kommer snart.";

    modal.classList.add("is-open");
}


// DESIGNER-SIDAN
// Visar både design och webbutvecklingsprojekt
renderProjects("designer-projects", ["design", "webdevelopment"]);

// ANIMATION-SIDAN
// Visar endast animationsprojekt
renderProjects("animation-projects", ["animation"]);

