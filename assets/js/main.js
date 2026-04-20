(function () {
    const data = window.siteData;
    const heroTitle = document.getElementById("heroTitle");
    const heroDescription = document.getElementById("heroDescription");
    const heroBackdrop = document.getElementById("heroBackdrop");
    const heroSliderNav = document.getElementById("heroSliderNav");
    const primaryNav = document.getElementById("primaryNav");
    const headerMeta = document.getElementById("headerMeta");
    const introLead = document.getElementById("introLead");
    const introBody = document.getElementById("introBody");
    const productGrid = document.getElementById("productGrid");
    const solutionGrid = document.getElementById("solutionGrid");
    const newsGrid = document.getElementById("newsGrid");
    const projectGrid = document.getElementById("projectGrid");
    const companyName = document.getElementById("companyName");
    const companyDetails = document.getElementById("companyDetails");
    const hotlines = document.getElementById("hotlines");
    const contactChannels = document.getElementById("contactChannels");
    const footerLinks = document.getElementById("footerLinks");
    const footerSocial = document.getElementById("footerSocial");
    const floatingActions = document.getElementById("floatingActions");
    const menuToggle = document.getElementById("menuToggle");

    let heroIndex = 0;
    let heroTimer = null;

    const html = String.raw;

    function renderMeta() {
        headerMeta.innerHTML = data.headerMeta
            .map((item) => `<div class="meta-pill"><span>${item.label}: </span><strong>${item.value}</strong></div>`)
            .join("");
    }

    function renderNav() {
        primaryNav.innerHTML = data.navigation
            .map(
                (group) => html`
                    <section class="nav-card">
                        <h3>${group.title}</h3>
                        <ul>
                            ${group.items.map((item) => `<li><a href="#contact">${item}</a></li>`).join("")}
                        </ul>
                    </section>
                `
            )
            .join("");
    }

    function renderHeroNav() {
        heroSliderNav.innerHTML = data.heroSlides
            .map(
                (slide, index) => `
                    <button class="hero-dot ${index === heroIndex ? "active" : ""}" type="button" data-index="${index}">
                        <strong>${slide.id}</strong><br>${slide.title}
                    </button>
                `
            )
            .join("");

        heroSliderNav.querySelectorAll("[data-index]").forEach((button) => {
            button.addEventListener("click", () => {
                setHero(Number(button.dataset.index));
                restartHeroTimer();
            });
        });
    }

    function setHero(index) {
        heroIndex = index;
        const slide = data.heroSlides[heroIndex];
        heroTitle.textContent = slide.title;
        heroDescription.textContent = slide.description;
        heroBackdrop.style.backgroundImage = `url("${slide.image}")`;
        renderHeroNav();
    }

    function restartHeroTimer() {
        if (heroTimer) {
            window.clearInterval(heroTimer);
        }

        heroTimer = window.setInterval(() => {
            const nextIndex = (heroIndex + 1) % data.heroSlides.length;
            setHero(nextIndex);
        }, 5000);
    }

    function renderIntro() {
        introLead.textContent = data.intro.lead;
        introBody.innerHTML = data.intro.body.map((item) => `<p>${item}</p>`).join("");
    }

    function renderCardGrid(target, items, template) {
        target.innerHTML = items.map(template).join("");
    }

    function renderProducts() {
        renderCardGrid(productGrid, data.products, (item) => html`
            <article class="card">
                <div class="card-media" style="background-image:url('${item.image}')"></div>
                <div class="card-body">
                    <p class="card-kicker">Sản phẩm</p>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="tag-list">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
                </div>
            </article>
        `);
    }

    function renderSolutions() {
        renderCardGrid(solutionGrid, data.solutions, (item) => html`
            <article class="card">
                <div class="card-body">
                    <p class="card-kicker">Giải pháp</p>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <ul>${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
                </div>
            </article>
        `);
    }

    function renderNews() {
        renderCardGrid(newsGrid, data.news, (item) => html`
            <article class="card">
                <div class="card-media" style="background-image:url('${item.image}')"></div>
                <div class="card-body">
                    <p class="card-kicker">${item.category}</p>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </article>
        `);
    }

    function renderProjects() {
        renderCardGrid(projectGrid, data.projects, (item) => html`
            <article class="card">
                <div class="card-media" style="background-image:url('${item.image}')"></div>
                <div class="card-body">
                    <p class="card-kicker">Dự án đã thực hiện</p>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </article>
        `);
    }

    function renderContact() {
        companyName.textContent = data.company.name;
        companyDetails.innerHTML = data.company.details.map((item) => `<p>${item}</p>`).join("");
        hotlines.innerHTML = `
            <h3>Hotline dự án</h3>
            <div class="hotline-list">
                ${data.company.hotlines
                    .map(
                        (item) => `
                            <a class="hotline-item" href="${item.href}">
                                <span>${item.label}</span>
                                <strong>${item.value}</strong>
                            </a>
                        `
                    )
                    .join("")}
            </div>
        `;
        contactChannels.innerHTML = `
            <h3>Kênh liên hệ</h3>
            <div class="contact-list">
                ${data.company.channels
                    .map(
                        (item) => `
                            <a class="contact-item" href="${item.href}">
                                <span>${item.label}</span>
                                <strong>${item.value}</strong>
                            </a>
                        `
                    )
                    .join("")}
            </div>
        `;
    }

    function renderFooter() {
        footerLinks.innerHTML = data.footerLinks
            .map((item) => `<a href="${item.href}">${item.label}</a>`)
            .join("");
        footerSocial.innerHTML = data.social
            .map((item) => `<a href="${item.href}" target="_blank" rel="noreferrer">${item.label}</a>`)
            .join("");
    }

    function renderFloatingActions() {
        floatingActions.innerHTML = data.floatingActions
            .map(
                (item) => `
                    <a class="floating-link ${item.type}" href="${item.href}">
                        <div>
                            <span>${item.label}</span>
                            <strong>${item.value}</strong>
                        </div>
                    </a>
                `
            )
            .join("");
    }

    function bindMenuToggle() {
        menuToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("is-open");
            menuToggle.classList.toggle("is-open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    renderMeta();
    renderNav();
    renderIntro();
    renderProducts();
    renderSolutions();
    renderNews();
    renderProjects();
    renderContact();
    renderFooter();
    renderFloatingActions();
    bindMenuToggle();
    setHero(0);
    restartHeroTimer();
})();
