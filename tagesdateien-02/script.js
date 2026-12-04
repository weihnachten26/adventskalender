const raster = document.getElementById("kalender-raster");

if (raster) {
  for (let tag = 1; tag <= 24; tag++) {
    const tuer = document.createElement("button");

    tuer.className = "tuerchen";
    tuer.type = "button";

    tuer.innerHTML = `
      <span class="zahl">${tag}</span>
      <span class="deko">🎁</span>
    `;

    tuer.addEventListener("click", () => {
      const fenster = window.open(
        `tuerchen.html?tag=${tag}`,
        "_blank"
      );

      if (!fenster) {
        alert("Bitte erlaube Pop-ups für diese Website.");
      }
    });

    raster.appendChild(tuer);
  }
}