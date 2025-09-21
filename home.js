document.addEventListener("DOMContentLoaded", function () {
    let pageTitle = document.title || "ICT Bank";
    const existingHeader = document.getElementById("custom-header");
    if (existingHeader) existingHeader.remove();

    const header = document.createElement("div");
    header.id = "custom-header";
    header.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        width: 100vw;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        background: #ffffff;
        padding: 15px 30px;
        border-bottom: 1px solid #e5e7eb;
    `;

    const logo = document.createElement("img");
    logo.src = "https://welo5.github.io/style_profiles/ict_logo-removebg-preview.png";
    logo.alt = "Logo";
    logo.style.cssText = "height: 40px; margin-right: 15px;";

    const label = document.createElement("span");
    label.textContent = pageTitle;
    label.style.cssText = `
        font-size: 20px;
        font-weight: 700;
        color: #1e1e2f;
        font-family: 'Inter', sans-serif;
    `;

    header.appendChild(logo);
    header.appendChild(label);
    document.body.insertBefore(header, document.body.firstChild);

    document.body.style.paddingTop = "70px";
});
