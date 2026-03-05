function getCookie(name) {
    var cookieValue = null;
    if (document.cookie && document.cookie !== "") {
        var cookies = document.cookie.split(";");
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === name + "=") {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

function showEmptyMessageIfNeeded() {
    var grid = document.getElementById("image-library-grid");
    if (!grid || grid.querySelector(".card")) {
        return;
    }

    var p = document.createElement("p");
    p.textContent = "No images uploaded yet.";
    p.style.fontFamily = "Arial, Helvetica, sans-serif";
    p.style.color = "#666";
    grid.appendChild(p);
}

function deleteImage(imageId) {
    var deleteUrlTemplate = window.IMAGE_DELETE_URL_TEMPLATE;
    if (!deleteUrlTemplate) {
        return Promise.reject(new Error("Delete URL is missing."));
    }

    var deleteUrl = deleteUrlTemplate.replace(/\/0\/$/, "/" + imageId + "/");
    return fetch(deleteUrl, {
        method: "POST",
        headers: {
            "X-CSRFToken": getCookie("csrftoken")
        }
    }).then(function (response) {
        return response.json().then(function (data) {
            return { ok: response.ok, data: data };
        });
    });
}

function showBigImage(imageUrl) {
    if (document.getElementById("image-preview-overlay")) {
        return;
    }

    var overlay = document.createElement("div");
    overlay.id = "image-preview-overlay";
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(0, 0, 0, 0.75)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "10000";
    overlay.style.padding = "20px";

    var imageBox = document.createElement("div");
    imageBox.style.width = "min(95vw, 1200px)";
    imageBox.style.height = "min(90vh, 900px)";
    imageBox.style.background = "#111";
    imageBox.style.borderRadius = "10px";
    imageBox.style.overflow = "hidden";
    imageBox.style.position = "relative";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "x";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "10px";
    closeBtn.style.right = "12px";
    closeBtn.style.border = "none";
    closeBtn.style.background = "rgba(255, 255, 255, 0.25)";
    closeBtn.style.color = "#fff";
    closeBtn.style.fontSize = "18px";
    closeBtn.style.borderRadius = "4px";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.padding = "2px 8px";
    closeBtn.style.zIndex = "1";

    var img = document.createElement("img");
    img.src = imageUrl;
    img.alt = "Full preview";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.imageRendering = "auto";

    function closePreview() {
        document.removeEventListener("keydown", onEsc);
        overlay.remove();
    }

    function onEsc(event) {
        if (event.key === "Escape") {
            closePreview();
        }
    }

    closeBtn.addEventListener("click", closePreview);
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closePreview();
        }
    });
    document.addEventListener("keydown", onEsc);

    imageBox.appendChild(closeBtn);
    imageBox.appendChild(img);
    overlay.appendChild(imageBox);
    document.body.appendChild(overlay);
}

function appendImageCard(imageId, imageUrl) {
    var grid = document.getElementById("image-library-grid");
    if (!grid) {
        return;
    }

    var noImageText = grid.querySelector("p");
    if (noImageText && noImageText.textContent.indexOf("No images uploaded yet.") !== -1) {
        noImageText.remove();
    }

    var card = document.createElement("div");
    card.className = "card";
    card.style.width = "18rem";
    card.setAttribute("name", "div1");
    card.setAttribute("data-image-id", imageId);

    var imgEl = document.createElement("img");
    imgEl.src = imageUrl;
    imgEl.alt = "Uploaded image";
    imgEl.className = "card-img-top js-image-preview";
    imgEl.style.height = "140px";
    imgEl.style.objectFit = "cover";
    imgEl.style.cursor = "pointer";

    var cardBody = document.createElement("div");
    cardBody.className = "card-body";
    cardBody.style.padding = "10px";

    var deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-sm btn-danger js-delete-image";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("data-image-id", imageId);

    cardBody.appendChild(deleteBtn);
    card.appendChild(imgEl);
    card.appendChild(cardBody);
    grid.prepend(card);
}

function bindLibraryEvents() {
    var grid = document.getElementById("image-library-grid");
    if (!grid || grid.dataset.bound === "1") {
        return;
    }

    grid.dataset.bound = "1";
    grid.addEventListener("click", function (event) {
        var target = event.target;

        if (target.classList.contains("js-delete-image")) {
            var imageId = target.getAttribute("data-image-id");
            if (!imageId) {
                return;
            }

            deleteImage(imageId)
                .then(function (result) {
                    if (!result.ok) {
                        throw new Error(result.data.error || "Delete failed.");
                    }

                    var card = target.closest(".card");
                    if (card) {
                        card.remove();
                    }
                    showEmptyMessageIfNeeded();
                })
                .catch(function (error) {
                    alert(error.message);
                });
            return;
        }

        if (target.classList.contains("js-image-preview")) {
            showBigImage(target.src);
        }
    });
}

function test() {
    if (document.getElementById("imglib-gui-overlay")) {
        return;
    }

    var overlay = document.createElement("div");
    overlay.id = "imglib-gui-overlay";
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(128, 128, 128, 0.55)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "9999";

    var panel = document.createElement("div");
    panel.style.width = "min(92vw, 420px)";
    panel.style.background = "#ffffff";
    panel.style.borderRadius = "10px";
    panel.style.padding = "16px";
    panel.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.2)";
    panel.style.position = "relative";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "x";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "10px";
    closeBtn.style.right = "12px";
    closeBtn.style.border = "none";
    closeBtn.style.background = "transparent";
    closeBtn.style.fontSize = "18px";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.color = "#666";

    var title = document.createElement("h3");
    title.textContent = "add your image";
    title.style.margin = "0 0 8px 0";
    title.style.fontFamily = "Arial, Helvetica, sans-serif";
    title.style.color = "#444";
    title.style.fontWeight = "bold";

    var preview = document.createElement("div");
    preview.textContent = "show image here";
    preview.style.height = "180px";
    preview.style.display = "flex";
    preview.style.alignItems = "center";
    preview.style.justifyContent = "center";
    preview.style.border = "1px dashed #bbb";
    preview.style.borderRadius = "8px";
    preview.style.margin = "0 0 12px 0";
    preview.style.fontFamily = "Arial, Helvetica, sans-serif";
    preview.style.color = "#777";
    preview.style.overflow = "hidden";

    var label = document.createElement("label");
    label.textContent = "image adder";
    label.style.display = "block";
    label.style.margin = "0 0 6px 0";
    label.style.fontFamily = "Arial, Helvetica, sans-serif";
    label.style.color = "#555";

    var input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.style.display = "block";
    input.style.margin = "0 0 12px 0";
    input.style.fontFamily = "Arial, Helvetica, sans-serif";

    var submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.textContent = "submit button";
    submitBtn.style.border = "none";
    submitBtn.style.padding = "8px 12px";
    submitBtn.style.borderRadius = "6px";
    submitBtn.style.background = "#666";
    submitBtn.style.color = "#fff";
    submitBtn.style.cursor = "pointer";
    submitBtn.style.fontFamily = "Arial, Helvetica, sans-serif";

    var statusText = document.createElement("p");
    statusText.style.margin = "10px 0 0 0";
    statusText.style.fontFamily = "Arial, Helvetica, sans-serif";
    statusText.style.color = "#666";
    statusText.style.fontSize = "14px";

    function closeGui() {
        document.removeEventListener("keydown", onEsc);
        overlay.remove();
    }

    function onEsc(event) {
        if (event.key === "Escape") {
            closeGui();
        }
    }

    closeBtn.addEventListener("click", closeGui);
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeGui();
        }
    });

    input.addEventListener("change", function () {
        if (!input.files || !input.files[0]) {
            preview.textContent = "show image here";
            return;
        }

        var img = document.createElement("img");
        img.src = URL.createObjectURL(input.files[0]);
        img.alt = "Selected image";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "contain";
        preview.innerHTML = "";
        preview.appendChild(img);
    });

    submitBtn.addEventListener("click", function () {
        if (!input.files || !input.files[0]) {
            statusText.textContent = "Please choose an image first.";
            statusText.style.color = "#c0392b";
            return;
        }

        var uploadUrl = window.IMAGE_UPLOAD_URL;
        if (!uploadUrl) {
            statusText.textContent = "Upload URL is missing.";
            statusText.style.color = "#c0392b";
            return;
        }

        var formData = new FormData();
        formData.append("image", input.files[0]);

        submitBtn.disabled = true;
        statusText.textContent = "Uploading...";
        statusText.style.color = "#666";

        fetch(uploadUrl, {
            method: "POST",
            headers: {
                "X-CSRFToken": getCookie("csrftoken")
            },
            body: formData
        })
            .then(function (response) {
                return response.json().then(function (data) {
                    return { ok: response.ok, data: data };
                });
            })
            .then(function (result) {
                if (!result.ok) {
                    throw new Error(result.data.error || "Upload failed.");
                }
                appendImageCard(result.data.id, result.data.image_url);
                closeGui();
            })
            .catch(function (error) {
                statusText.textContent = error.message;
                statusText.style.color = "#c0392b";
                submitBtn.disabled = false;
            });
    });

    document.addEventListener("keydown", onEsc);

    panel.appendChild(closeBtn);
    panel.appendChild(title);
    panel.appendChild(preview);
    panel.appendChild(label);
    panel.appendChild(input);
    panel.appendChild(submitBtn);
    panel.appendChild(statusText);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
}

bindLibraryEvents();
