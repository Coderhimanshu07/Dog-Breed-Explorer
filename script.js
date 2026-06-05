function loadRandomDog() {
    const img = document.getElementById("dog-image");
    const loader = document.getElementById("image-loader");
    const footer = document.getElementById("dog-footer");
    const btn = document.getElementById("new-dog-btn");
    const errorMsg = document.getElementById("img-error");

    img.classList.add("d-none");
    loader.classList.remove("d-none");
    footer.classList.add("d-none");
    if (errorMsg) errorMsg.remove();

    btn.disabled = true;
    btn.innerHTML =
        '<span class="spinner-border spinner-border-sm me-1" role="status"></span>Loading...';

    fetch("https://dog.ceo/api/breeds/image/random")
        .then(response => response.json())
        .then(data => {
            img.src = data.message;
            img.alt = "Random Dog";
            img.onload = () => {
                img.classList.remove("d-none");
                loader.classList.add("d-none");
                footer.classList.remove("d-none");
                btn.disabled = false;
                btn.innerHTML = '<i class="bi bi-arrow-clockwise me-1"></i>Get New Dog';
            };
        })
        .catch(() => {
            loader.classList.add("d-none");
            btn.disabled = false;
            btn.innerHTML = '<i class="bi bi-arrow-clockwise me-1"></i>Get New Dog';
            const err = document.createElement("p");
            err.id = "img-error";
            err.className = "text-danger mb-0 mt-2";
            err.textContent = "Failed to load image";
            document.querySelector(".card-body").appendChild(err);
        });
}

fetch("https://dog.ceo/api/breeds/list/all")
    .then(response => response.json())
    .then(data => {
        const breeds = data.message;
        const container = document.getElementById("breed-container");
        const countBadge = document.getElementById("breed-count");
        const statsRow = document.getElementById("stats-row");

        const sorted = Object.keys(breeds).sort();
        let withSub = 0, totalSub = 0;
        sorted.forEach(b => {
            if (breeds[b].length > 0) {
                withSub++;
                totalSub += breeds[b].length;
            }
        });

        statsRow.innerHTML = `
            <div class="col-sm-4">
                <div class="bg-dark border border-secondary rounded-3 p-3 text-center h-100">
                    <div class="fs-3 fw-bold text-warning">${sorted.length}</div>
                    <div class="small text-secondary">Total Breeds</div>
                </div>
            </div>
            <div class="col-sm-4">
                <div class="bg-dark border border-secondary rounded-3 p-3 text-center h-100">
                    <div class="fs-3 fw-bold text-warning">${withSub}</div>
                    <div class="small text-secondary">With Sub-breeds</div>
                </div>
            </div>
            <div class="col-sm-4">
                <div class="bg-dark border border-secondary rounded-3 p-3 text-center h-100">
                    <div class="fs-3 fw-bold text-warning">${totalSub}</div>
                    <div class="small text-secondary">Sub-breeds Total</div>
                </div>
            </div>
        `;

        container.innerHTML = "";
        let currentLetter = "";

        sorted.forEach(breed => {
            const firstLetter = breed[0].toUpperCase();
            if (firstLetter !== currentLetter) {
                currentLetter = firstLetter;
                const group = document.createElement("div");
                group.className = "w-100 mb-3";
                group.dataset.letter = currentLetter;
                group.innerHTML = `
                    <h6 class="text-warning border-bottom border-secondary pb-2 mb-2 text-uppercase fw-bold" style="font-size:0.85rem;letter-spacing:1.5px;">${currentLetter}</h6>
                    <div class="d-flex flex-wrap gap-2"></div>
                `;
                container.appendChild(group);
            }

            const subBreeds = breeds[breed];
            const list = container.querySelector(`[data-letter="${currentLetter}"] div:last-child`);
            const tag = document.createElement("span");
            tag.className = "badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-25 rounded-pill px-3 py-2 fw-normal d-inline-flex align-items-center";
            if (subBreeds.length > 0) {
                tag.innerHTML = `${breed} <span class="badge bg-warning text-dark ms-1 fw-bold" style="font-size:0.6rem;">+${subBreeds.length}</span>`;
            } else {
                tag.textContent = breed;
            }
            list.appendChild(tag);
        });

        countBadge.textContent = `${sorted.length} breeds`;
    })
    .catch(() => {
        document.getElementById("breed-container").innerHTML =
            `<p class="text-danger mb-0"><i class="bi bi-exclamation-triangle me-1"></i>Failed to load breeds</p>`;
    });

document.getElementById("breed-search").addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    document.querySelectorAll("#breed-container > div").forEach(group => {
        let hasVisible = false;
        group.querySelectorAll(".badge").forEach(tag => {
            const match = !query || tag.textContent.toLowerCase().includes(query);
            tag.style.display = match ? "" : "none";
            if (match) hasVisible = true;
        });
        group.style.display = hasVisible ? "" : "none";
    });
});

loadRandomDog();

document.getElementById("new-dog-btn").addEventListener("click", loadRandomDog);
