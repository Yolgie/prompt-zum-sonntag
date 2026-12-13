(() => {
    const menu = document.querySelector(".header-nav .lang-menu");
    const select = document.getElementById("reading-language");
    if (!menu || !select) return;

    const key = "prompt-zum-sonntag:reading-language";
    const current = document.documentElement.lang;
    const post = document.querySelector(".post-languages");
    const alternates = [...document.querySelectorAll("link[hreflang]")];

    function destination(preference) {
        const lang = preference === "original" ? post?.dataset.original : preference;
        if (!lang || lang === current) return;
        const alternate = alternates.find(link => link.hreflang === lang);
        if (!alternate) return;

        const url = new URL(location.href);
        url.pathname = new URL(alternate.href).pathname;
        url.searchParams.delete("read");
        return url;
    }

    let saved;
    try {
        saved = localStorage.getItem(key);
    } catch {
        // Language switching still works when storage is disabled.
    }

    // An explicit choice under the title applies only to this article.
    if (new URLSearchParams(location.search).get("read") !== current) {
        const target = destination(saved);
        if (target) {
            location.replace(target);
            return;
        }
    }

    select.value = saved || "";
    select.addEventListener("change", () => {
        try {
            localStorage.setItem(key, select.value);
        } catch {
            // Keep the selection for this navigation only.
        }
        const target = destination(select.value);
        if (target) location.assign(target);
    });
    menu.replaceWith(select);
    select.hidden = false;
})();
