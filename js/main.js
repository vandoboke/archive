// Builds the shared header/footer and the lists from the files in content/.
(function () {
  // el("a", {class: "x", href: "y"}, child, ...): falsy children are skipped.
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    node.append(...children.filter(Boolean));
    return node;
  }

  const here = location.pathname.split("/").pop() || "index.html";
  const section = document.body.dataset.section || here;

  document.body.prepend(el("header", { class: "site-header" },
    el("a", { class: "site-name", href: "index.html" }, SITE.name),
    el("nav", { "aria-label": "Main" }, ...SITE.menu.map(m =>
      el("a", m.page === section ? { href: m.page, "aria-current": "page" } : { href: m.page }, m.label)))));

  if (!document.body.classList.contains("home")) {
    document.body.append(el("footer", { class: "site-footer" },
      el("span", { class: "mono" }, SITE.footer),
      el("span", {}, el("a", { href: "about.html" }, "Contact"), el("a", { href: SITE.instagram }, "Instagram"))));
  }

  // "*Name*, ed. X" -> <i>Name</i>, ed. X
  function italics(text) {
    return text.split("*").map((part, i) => part && (i % 2 ? el("i", {}, part) : part));
  }

  // "A · B" -> A <span class="dot">·</span> B, so the separator stays visible in small text
  function dots(text) {
    return text.split(" · ").flatMap((part, i) => i ? ["\u00a0", el("span", { class: "dot" }, "·"), " " + part] : [part]);
  }

  function table(target, headings, rows) {
    target.append(
      el("div", { class: "row head" }, ...headings.map(h => el("span", {}, h))),
      ...rows);
  }

  const exhibitions = document.getElementById("exhibition-list");
  if (exhibitions) {
    table(exhibitions, ["No.", "Year", "Title", "Format", "Artists", "Venue"], EXHIBITIONS.map(x =>
      el(x.page ? "a" : "div", x.page ? { class: "row", href: x.page } : { class: "row" },
        el("span", {}, x.no),
        el("span", {}, x.year),
        el("span", {}, el("span", { class: "title" }, x.title), x.note && el("em", {}, ...dots(x.note))),
        el("span", { class: "format" }, x.format),
        el("span", { class: "artists" }, x.artists),
        el("span", { class: "place" }, x.venue))));
  }

  const list = typeof PUBLICATIONS === "undefined" ? [] : PUBLICATIONS;
  const to = page => /^https?:/.test(page) ? { href: page, target: "_blank", rel: "noopener" } : { href: page };
  const publications = document.getElementById("publication-list");
  if (publications) {
    // Kệ sách: bìa đứng trên một đường kẻ, chú thích ở dưới
    publications.append(...list.map(p =>
      el("div", { class: "book", style: `--r: ${p.ratio}` },
        el("a", { class: "stand", ...to(p.page), tabindex: "-1", "aria-hidden": "true" }, p.cover && el("img", { src: p.cover, alt: "" })),
        el("div", { class: "caption" },
          el("span", { class: "muted" }, `${p.no} · ${p.year}`),
          el("a", { class: "name", ...to(p.page) }, p.title),
          p.note && el("span", { class: "muted" }, p.note),
          p.role && el("span", {}, p.role),
          el("span", { class: "muted" }, [p.publisher, p.format].filter(Boolean).join(" · ")),
          p.language && el("span", { class: "muted" }, p.language),
          p.order && el("a", { class: "order", href: p.order, target: "_blank", rel: "noopener" }, "Pre-order\u00a0↗"),
          p.buy && el("a", { class: "order", href: p.buy, target: "_blank", rel: "noopener" }, "Buy\u00a0↗"),
          p.download && el("a", { class: "order", href: p.download, target: "_blank", rel: "noopener" }, "Download\u00a0↗")))));
  }

  // Tên ấn phẩm (phần in nghiêng) dẫn tới trang của ấn phẩm đó
  function inPublication(w) {
    const parts = italics(w.publication || "N/A");
    const home = list.find(p => p.no === w.in) || (w.page && w);
    return home ? parts.map(part => part.tagName === "I" ? el("a", { class: "u", ...to(home.page) }, part) : part) : parts;
  }

  const writings = document.getElementById("writing-list");
  if (writings) {
    table(writings, ["No.", "Year", "Title", "Format", "Language", "Publication / Event", "Publisher / Organizer"], WRITINGS.map(w =>
      el("div", { class: w.also ? "row two" : "row" },
        el("span", {}, w.no),
        el("span", {}, w.year),
        el("span", { class: "title" }, w.link ? el("a", { href: w.link }, w.title) : w.title, w.link && (/^https?:/.test(w.link) ? " ↗" : " →")),
        el("span", { class: "format" }, w.format),
        el("span", { class: "lang" }, w.language || ""),
        el("span", { class: w.publication ? "" : "none" }, ...inPublication(w)),
        el("span", { class: "place" }, w.publisher),
        ...(w.also ? [el("span", { class: "also" }, ...inPublication(w.also)), el("span", { class: "also place" }, w.also.publisher)] : []))));
  }

  // About: số chữ dưới bio, tự tính
  const bioStatus = document.getElementById("bio-status");
  if (bioStatus) {
    const words = document.querySelector(".bio .page").textContent.trim().split(/\s+/).length;
    bioStatus.textContent = `${words} words`;
  }

  // Phiếu hồ sơ: dựng từ <dl class="facts"> của trang, thêm số E từ content/exhibitions.js và số tệp đếm được trên trang
  const facts = document.querySelector(".ex-head .facts");
  if (facts) {
    const entry = typeof EXHIBITIONS === "undefined" ? null : EXHIBITIONS.find(x => x.page === here);
    const rows = [...facts.querySelectorAll("dt")].map(dt => [dt.textContent, [...dt.nextElementSibling.childNodes]]);
    const has = name => rows.some(([k]) => k === name);
    if (!has("Title")) {
      const h1 = [...document.querySelector("main h1").cloneNode(true).childNodes];
      rows.push(["Title", entry ? [el("i", {}, ...h1)] : h1]);
    }
    if (entry) rows.push(["Ref. no.", [entry.no]]);
    const photos = document.querySelectorAll(".stack figure img").length;
    const pdfs = [...document.querySelectorAll(".bar span:last-child")].reduce((n, s) => n + (/^\d+ PDF$/.test(s.textContent) ? parseInt(s.textContent) : 0), 0);
    const programs = [...document.querySelectorAll(".stack .panels h2")].filter(h => /^Public programs/.test(h.textContent)).reduce((n, h) => n + (parseInt(h.lastElementChild.textContent) || 0), 0);
    const some = (n, word) => n && `${n} ${word}${n === 1 ? "" : "s"}`;
    const contents = [some(photos, "image"), some(pdfs, "PDF"), some(document.querySelectorAll("main video").length, "video"), some(programs, "public program")].filter(Boolean).join(", ");
    if (contents && contents !== "1 image") rows.push(["Contents", [contents]]);
    const order = ["Ref. no.", "Title", "Dates", "Date", "Year", "Years", "Venue", "Role", "Contents", "Website"];
    const rank = k => k === "Contents" ? 97 : k === "Order" ? 98 : k === "Website" ? 99 : order.includes(k) ? order.indexOf(k) : 50;
    const list = rows.filter(([k]) => !(k === "Year" && (has("Dates") || has("Date")))).sort((x, y) => rank(x[0]) - rank(y[0]));
    facts.replaceWith(el("dl", { class: "record" }, ...list.map(([k, v], i) =>
      el("div", i === list.length - 1 && list.length % 2 ? { class: "wide" } : {}, el("dt", {}, k), el("dd", {}, ...v)))));
  }

  const projects = document.getElementById("project-list");
  if (projects) {
    projects.append(...PROJECTS.map(p =>
      el(p.page ? "a" : "div", p.page ? { class: "card file", href: p.page } : { class: "card file" },
        el("div", { class: "bar" }, el("h2", {}, p.title), el("span", {}, p.years)),
        el("div", { class: "page" },
          p.image ? el("img", { class: p.fit ? "r32 fit" : "r32", src: p.image, alt: p.title }) : "",
          p.text ? el("p", {}, p.text) : ""))));
  }

  // Số mục cạnh tiêu đề trang danh sách
  const count = document.getElementById("count");
  const rows = [...document.querySelectorAll("#exhibition-list .row:not(.head), #writing-list .row:not(.head)")];
  if (count) count.textContent = `${rows.length || document.querySelectorAll("#project-list .card").length} items`;

  // Lọc danh sách Writings và Exhibitions: bấm chữ Year hoặc Format ở dòng đầu bảng để mở menu.
  // Các lựa chọn tự lấy từ content/. Lựa chọn được ghi vào địa chỉ trang (#format=Essay&year=2025) để bấm Back không bị mất.
  if (rows.length) {
    const source = exhibitions ? EXHIBITIONS : WRITINGS;
    const labels = { year: "Year", format: "Format" };
    const state = { year: "", format: "" };
    const values = {
      year: [...new Set(source.map(x => x.year))].sort().reverse(),
      format: [...new Set(source.map(x => x.format))].sort()
    };
    const saved = new URLSearchParams(location.hash.slice(1));
    for (const key in state) if (values[key].includes(saved.get(key))) state[key] = saved.get(key);
    const match = (x, s) => (!s.year || x.year === s.year) && (!s.format || x.format === s.format);
    const menus = [];

    function close(except) {
      menus.forEach(m => { if (m !== except) { m.list.hidden = true; m.button.setAttribute("aria-expanded", "false"); } });
    }

    function update() {
      rows.forEach((row, i) => { row.hidden = !match(source[i], state); });
      menus.forEach(({ key, button, items }) => {
        button.textContent = `${state[key] || labels[key]} ▾`;
        button.setAttribute("aria-label", `${labels[key]}: ${state[key] || "All"}`);
        button.classList.toggle("on", !!state[key]);
        items.forEach(({ item, value }) => {
          const n = source.filter(x => match(x, { ...state, [key]: value })).length;
          item.disabled = !n;
          item.setAttribute("aria-pressed", state[key] === value);
        });
      });
      const shown = rows.filter(row => !row.hidden).length;
      if (count) count.textContent = shown === rows.length ? `${shown} items` : `${shown} of ${rows.length} items`;
      const hash = new URLSearchParams(Object.entries(state).filter(([, v]) => v)).toString();
      try { history.replaceState(null, "", hash ? "#" + hash : location.pathname + location.search); } catch (e) {}
    }

    const cells = [...rows[0].parentNode.querySelectorAll(".row.head > span")];
    for (const key of ["year", "format"]) {
      const cell = cells.find(c => c.textContent === labels[key]);
      const button = el("button", { type: "button", "aria-expanded": "false" });
      const items = ["", ...values[key]].map(value => {
        const item = el("button", { type: "button" }, el("span", {}, value || "All"));
        item.addEventListener("click", () => { state[key] = value; update(); close(); button.focus(); });
        return { item, value };
      });
      const list = el("div", { class: "menu", role: "group", "aria-label": labels[key] }, ...items.map(i => i.item));
      list.hidden = true;
      const menu = { key, button, list, items };
      menus.push(menu);
      button.addEventListener("click", () => {
        close(menu);
        list.hidden = !list.hidden;
        button.setAttribute("aria-expanded", String(!list.hidden));
      });
      cell.classList.add("pick");
      cell.addEventListener("keydown", e => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (e.key === "Escape") { close(); button.focus(); }
        if (!step || list.hidden) return;
        e.preventDefault();
        const open = items.map(i => i.item).filter(i => !i.disabled);
        const at = open.indexOf(document.activeElement);
        open[at < 0 ? (step > 0 ? 0 : open.length - 1) : (at + step + open.length) % open.length].focus();
      });
      cell.replaceChildren(button, list);
    }
    document.addEventListener("click", e => { if (!e.target.closest(".pick")) close(); });
    update();
  }

  // Dải ảnh vuốt ngang: hai mũi tên tới ảnh trước, ảnh sau
  for (const reel of document.querySelectorAll(".reel")) {
    const track = reel.querySelector(".reel-track");
    const starts = () => [...track.children].map(a => a.offsetLeft - track.firstElementChild.offsetLeft);
    const end = () => track.scrollWidth - track.clientWidth;
    const button = (label, text, step) => {
      const b = el("button", { type: "button", "aria-label": label }, text);
      b.addEventListener("click", () => {
        const at = track.scrollLeft;
        const left = step > 0 ? starts().find(x => x > at + 4) ?? end() : starts().reverse().find(x => x < at - 4) ?? 0;
        track.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
      return b;
    };
    const prev = button("Previous image", "←", -1);
    const next = button("Next image", "→", 1);
    const mark = () => { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft > end() - 4; };
    track.addEventListener("scroll", mark, { passive: true });
    addEventListener("resize", mark);
    addEventListener("load", mark);
    reel.append(el("div", { class: "reel-nav" }, prev, next));
    mark();
  }

  // See more nối liền vào bài: chữ "See more" nằm cuối dòng đang hiện, mở ra thì bài chạy tiếp và "See less" nằm ở cuối.
  // Trong HTML vẫn là <details class="more flow">, nên khi JavaScript tắt vẫn đọc được.
  for (const box of document.querySelectorAll("details.flow")) {
    const before = box.previousElementSibling;
    const rest = [...box.children].slice(1);
    if (!before || !rest.length) continue;
    const link = text => el("button", { type: "button", class: "flow-link" }, text);
    const more = link("See more"), less = link("See less");
    const show = open => { for (const p of rest) p.hidden = !open; more.hidden = open; };
    before.append(" ", more);
    rest[0].classList.add("rest");
    rest[rest.length - 1].append(" ", less);
    box.replaceWith(...rest);
    show(false);
    more.addEventListener("click", () => { show(true); less.focus({ preventScroll: true }); });
    less.addEventListener("click", () => { show(false); more.focus({ preventScroll: true }); before.scrollIntoView({ block: "nearest" }); });
  }
})();
