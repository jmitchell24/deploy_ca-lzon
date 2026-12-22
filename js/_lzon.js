(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __toCommonJS = (from) => {
    var entry = (__moduleCache ??= new WeakMap).get(from), desc;
    if (entry)
      return entry;
    entry = __defProp({}, "__esModule", { value: true });
    if (from && typeof from === "object" || typeof from === "function") {
      for (var key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(entry, key))
          __defProp(entry, key, {
            get: __accessProp.bind(from, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    __moduleCache.set(from, entry);
    return entry;
  };
  var __moduleCache;
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // ts/_toy-p5.ts
  var exports__toy_p5 = {};
  __export(exports__toy_p5, {
    initToyP5: () => initToyP5
  });
  function initToyP5() {
    document.addEventListener("DOMContentLoaded", () => {
      const codeFrameSource = document.getElementById("code-frame-p5-source");
      const codeFrameTarget = document.getElementById("code-frame-p5-target");
      if (!codeFrameSource || !codeFrameTarget)
        return;
      codeFrameTarget.replaceWith(codeFrameSource);
      const p5Code = codeFrameSource.getAttribute("data-code-text");
      console.log("p5 code" + p5Code);
    });
  }
  initToyP5();

  // ts/matomo.ts
  function initMatomo() {
    if (document.documentElement.hasAttribute("data-no-tracking"))
      return;
    const _paq = window._paq = window._paq || [];
    _paq.push(["trackPageView"]);
    _paq.push(["enableLinkTracking"]);
    const u = "//matomo.delm.win/";
    _paq.push(["setTrackerUrl", u + "matomo.php"]);
    _paq.push(["setSiteId", "4"]);
    const d = document;
    const g = d.createElement("script");
    const s = d.getElementsByTagName("script")[0];
    g.async = true;
    g.src = u + "matomo.js";
    s.parentNode.insertBefore(g, s);
  }

  // ts/slideshow.ts
  class Slideshow {
    el;
    inner;
    items;
    indicators;
    prevBtn;
    nextBtn;
    current;
    scrolling;
    _scrollEnd = null;
    constructor(el) {
      this.el = el;
      this.inner = el.querySelector(".slideshow-slides");
      this.items = [...el.querySelectorAll(".slideshow-slide")];
      this.indicators = [...el.querySelectorAll(".slideshow-page")];
      this.prevBtn = el.querySelector(".slideshow-prev");
      this.nextBtn = el.querySelector(".slideshow-next");
      this.current = 0;
      this.scrolling = false;
      this.prevBtn?.addEventListener("click", () => this.prev());
      this.nextBtn?.addEventListener("click", () => this.next());
      this.indicators.forEach((ind, i) => ind.addEventListener("click", () => this.goTo(i)));
      this.inner.addEventListener("scroll", () => {
        if (this.scrolling)
          return;
        const origin = this.inner.offsetLeft;
        const center = this.inner.scrollLeft + this.inner.offsetWidth / 2;
        this.current = this.items.reduce((nearest, item, i) => {
          const itemCenter = item.offsetLeft - origin + item.offsetWidth / 2;
          const prevCenter = this.items[nearest].offsetLeft - origin + this.items[nearest].offsetWidth / 2;
          return Math.abs(itemCenter - center) < Math.abs(prevCenter - center) ? i : nearest;
        }, 0);
        this.update();
      });
      this.update();
      this.constrainHeight();
    }
    constrainHeight() {
      const imgs = this.items.flatMap((item) => [...item.querySelectorAll("img")]);
      if (imgs.length === 0)
        return;
      const measure = () => {
        const minH = imgs.reduce((min, img) => Math.min(min, img.offsetHeight), Infinity);
        if (minH > 0 && isFinite(minH)) {
          imgs.forEach((img) => {
            img.style.maxHeight = `${minH}px`;
          });
        }
      };
      const pending = imgs.filter((img) => !img.complete);
      if (pending.length === 0) {
        measure();
      } else {
        let loaded = 0;
        const onLoad = () => {
          if (++loaded === pending.length)
            measure();
        };
        pending.forEach((img) => {
          img.addEventListener("load", onLoad, { once: true });
        });
      }
    }
    goTo(index) {
      this.current = index;
      this.scrolling = true;
      this.inner.scrollTo({ left: this.items[index].offsetLeft - this.inner.offsetLeft, behavior: "smooth" });
      this.update();
      if (this._scrollEnd !== null)
        clearTimeout(this._scrollEnd);
      this._scrollEnd = setTimeout(() => {
        this.scrolling = false;
      }, 400);
    }
    prev() {
      if (this.current > 0)
        this.goTo(this.current - 1);
    }
    next() {
      if (this.current < this.items.length - 1)
        this.goTo(this.current + 1);
    }
    update() {
      this.indicators.forEach((ind, i) => ind.classList.toggle("active", i === this.current));
      this.prevBtn?.toggleAttribute("disabled", this.current === 0);
      this.nextBtn?.toggleAttribute("disabled", this.current === this.items.length - 1);
    }
  }
  function initSlideshow() {
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".slideshow").forEach((el) => new Slideshow(el));
    });
  }

  // ts/overlay.ts
  function initOverlay() {
    document.addEventListener("DOMContentLoaded", () => {
      const elSettings = document.querySelector("#settings");
      elSettings?.addEventListener("click", (e) => {
        if (e.target === elSettings) {
          history.back();
          console.log("overlay click");
        }
      });
      const elSettingsClose = document.querySelector("#settings-close");
      elSettingsClose?.addEventListener("click", (e) => {
        history.back();
      });
    });
  }

  // ts/qotd.ts
  function parseQuote(quote) {
    if (!quote?.text)
      throw new Error("Quote missing required field: text");
    if (!quote.date)
      throw new Error("Quote missing required field: date");
    const date = new Date(quote.date + "T00:00:00");
    if (isNaN(date.getTime()))
      throw new Error(`Invalid quote date: ${quote.date}`);
    return {
      id: quote.id,
      date,
      author: quote.author,
      work: quote.work,
      text: quote.text,
      path: quote.path
    };
  }
  function getQuoteTextAsHtml(q) {
    const text = q.text.trim();
    const author = q.author ?? "Anonymous";
    const attribution = q.work ? `${author}, <em>${q.work}</em>` : author;
    return `<em>"${text}"</em> <br><span class="text-mute text-sans-serif text-sm">- ${attribution}</span>`;
  }
  function collectTextNodes(el) {
    const nodes = [];
    (function walk(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        nodes.push([node, text]);
      } else
        node.childNodes.forEach(walk);
    })(el);
    return nodes;
  }
  var FADE_OUT_MS = 300;
  var TYPE_MS_PER_CHAR = 12;
  var RESIZE_MS = 250;
  function resizeTo(el, target, ms) {
    el.style.height = `${el.offsetHeight}px`;
    el.offsetHeight;
    el.style.overflow = "hidden";
    el.style.transition = `height ${ms}ms ease`;
    el.style.height = `${target}px`;
  }
  function releaseHeight(el) {
    el.style.height = "";
    el.style.overflow = "";
    el.style.transition = "";
  }
  function fadeOut(el, ms, alive) {
    return new Promise((resolve) => {
      el.style.transition = `opacity ${ms}ms ease`;
      el.style.opacity = "0";
      setTimeout(() => resolve(), alive() ? ms : 0);
    });
  }
  var CHAR_FADE_MS = 240;
  function typeIn(el, html, msPerChar, alive) {
    return new Promise((resolve) => {
      el.innerHTML = html;
      let n = 0;
      for (const [node, text] of collectTextNodes(el)) {
        if (!text)
          continue;
        const frag = document.createDocumentFragment();
        for (const ch of text) {
          const span = document.createElement("span");
          span.className = "qotd-char";
          span.style.transitionDelay = `${n++ * msPerChar}ms`;
          span.textContent = ch;
          frag.appendChild(span);
        }
        node.replaceWith(frag);
      }
      el.style.transition = "none";
      el.style.opacity = "1";
      el.classList.remove("qotd-reveal");
      el.offsetHeight;
      el.classList.add("qotd-reveal");
      setTimeout(() => {
        if (alive()) {
          el.innerHTML = html;
          el.classList.remove("qotd-reveal");
        }
        resolve();
      }, alive() ? n * msPerChar + CHAR_FADE_MS : 0);
    });
  }
  function typeReveal(el, msPerChar, delayMs = 0, onStart) {
    return new Promise((resolve) => {
      const parts = collectTextNodes(el).filter(([, t]) => t.length > 0).map(([node, text]) => {
        const shown = document.createTextNode("");
        const hidden = document.createElement("span");
        hidden.style.visibility = "hidden";
        hidden.textContent = text;
        node.replaceWith(shown, hidden);
        return { shown, hidden, text, i: 0 };
      });
      let p = 0;
      function tick() {
        if (p >= parts.length) {
          resolve();
          return;
        }
        const part = parts[p];
        part.i++;
        part.shown.textContent = part.text.slice(0, part.i);
        part.hidden.textContent = part.text.slice(part.i);
        if (part.i >= part.text.length) {
          part.hidden.remove();
          p++;
        }
        setTimeout(tick, msPerChar);
      }
      setTimeout(() => {
        onStart?.();
        tick();
      }, delayMs);
    });
  }
  var SHOWCASE_DELAY_MS = 150;
  function afterFirstPaint() {
    const loaded = document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", () => r(), { once: true }));
    return Promise.all([loaded, document.fonts.ready]).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
  }
  function initQuoteShowcase() {
    document.querySelectorAll(".quote-showcase.pre-type").forEach((fig) => {
      const quote = fig.querySelector("blockquote");
      if (!quote || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        fig.classList.remove("pre-type");
        return;
      }
      afterFirstPaint().then(() => typeReveal(quote, TYPE_MS_PER_CHAR, SHOWCASE_DELAY_MS, () => fig.classList.replace("pre-type", "typing"))).then(() => fig.classList.remove("typing"));
    });
  }
  async function initQotd() {
    document.addEventListener("DOMContentLoaded", initQuoteShowcase);
    function getShuffledIndices(length) {
      let t = 1831565813;
      function rand() {
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      }
      const indices = Array.from({ length }, (_, i) => i);
      for (let i = length - 1;i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return indices;
    }
    function getDaysSinceEpoch() {
      const epochDate = new Date(1991, 7, 22);
      const now = new Date;
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.floor((today.valueOf() - epochDate.valueOf()) / (1000 * 60 * 60 * 24));
    }
    function getDateString(d) {
      return d.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    }
    function getDateStringHtml(d) {
      const s = d.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return `From <span class="text-secondary">${s}</span>`;
    }
    function getShortDateString(d) {
      const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
      const month = d.toLocaleDateString("en-US", { month: "short" });
      const day = String(d.getDate()).padStart(2, "0");
      return `${weekday} ${month}. ${day}, ${d.getFullYear()}`;
    }
    function getScheduleStringHtml(d) {
      const s = d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return `For ${s}`;
    }
    function isDateSame(a, b) {
      return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }
    document.addEventListener("DOMContentLoaded", () => {
      const elQotd = document.querySelector("#qotd");
      const elQuoteSchedules = document.querySelectorAll(".quote-schedule");
      const elQuoteSorts = document.querySelectorAll(".quote-sort");
      const elQuoteRandoms = document.querySelectorAll("a.quote-random");
      if (!(elQotd || elQuoteSchedules.length > 0 || elQuoteRandoms.length > 0 || elQuoteSorts.length > 0))
        return;
      const elData = document.getElementById("qotd-data");
      const source = elData ? Promise.resolve().then(() => JSON.parse(elData.textContent ?? "")) : fetch("/quotes/pages.json").then((res) => res.json());
      source.then((data) => data.pages).then((quotes) => quotes.map(parseQuote)).then((quotes) => {
        const indices = getShuffledIndices(quotes.length);
        indices.forEach((v, i) => console.log(`shuffle[${i}] = ${v}`));
        function getSequenceQuote(offset) {
          const days = getDaysSinceEpoch() + (offset || 0);
          const cycleIndex = days % quotes.length;
          return quotes[indices[cycleIndex]];
        }
        if (elQotd) {
          let updateQuote = function(quote, isNewToday2, animate = false, intro = false) {
            if (elPlay)
              elPlay.href = `/quotes/play/?quote=${quote.id}`;
            if (elLabelText) {
              elLabelText.classList.toggle("text-tertiary", isNewToday2);
              if (isNewToday2) {
                elLabelText.innerHTML = "Today";
              } else {
                const scheduleDate = new Date(todayDate);
                scheduleDate.setDate(scheduleDate.getDate() + todayQuoteIdx);
                elLabelText.innerHTML = getDateString(scheduleDate);
              }
            }
            if (intro) {
              const gen = ++animGen;
              typeIn(elContent, getQuoteTextAsHtml(quote), TYPE_MS_PER_CHAR, () => gen === animGen);
            } else if (animate) {
              const gen = ++animGen;
              const alive = () => gen === animGen;
              const html = getQuoteTextAsHtml(quote);
              const elRow = elContent.parentElement;
              fadeOut(elContent, FADE_OUT_MS, alive).then(() => {
                if (!alive())
                  return;
                const from = elRow.offsetHeight;
                releaseHeight(elRow);
                elContent.innerHTML = html;
                const to = elRow.offsetHeight;
                elRow.style.height = `${from}px`;
                resizeTo(elRow, to, RESIZE_MS);
                return typeIn(elContent, html, TYPE_MS_PER_CHAR, alive);
              }).then(() => {
                if (alive())
                  releaseHeight(elRow);
              });
            } else {
              elContent.innerHTML = getQuoteTextAsHtml(quote);
            }
          };
          const elContent = elQotd.querySelector("#qotd-content");
          const isPlay = elQotd.dataset.mode === "play";
          const elPlay = elQotd.querySelector("#qotd-play");
          const elLabelText = elQotd.querySelector("#qotd-label-text");
          let todayQuoteIdx = 0;
          let isNewToday = false;
          const todayDate = new Date;
          let animGen = 0;
          for (let i = 0;i < quotes.length; i++) {
            if (isDateSame(getSequenceQuote(i).date, todayDate)) {
              todayQuoteIdx = i;
              isNewToday = true;
              break;
            }
          }
          updateQuote(getSequenceQuote(todayQuoteIdx), isNewToday, true, true);
          document.documentElement.classList.remove("qotd-wait");
          todayQuoteIdx = 0;
          elQotd.addEventListener("click", (e) => {
            if (window.getSelection()?.toString())
              return;
            if (isPlay) {
              if (elPlay && !e.target.closest("a"))
                window.location.href = elPlay.href;
              return;
            }
            updateQuote(getSequenceQuote(++todayQuoteIdx), false, true);
          });
        }
        const today = new Date;
        const idToDate = new Map;
        for (let offset = 0;offset < quotes.length; offset++) {
          const d = new Date(today);
          d.setDate(d.getDate() + offset);
          idToDate.set(getSequenceQuote(offset).id, d);
        }
        const sortParam = new URLSearchParams(window.location.search).get("sort");
        if (sortParam === "schedule" && elQuoteSorts.length > 0) {
          const sorted = Array.from(elQuoteSorts).sort((a, b) => {
            const idA = parseInt(a.dataset.quoteId ?? "", 10);
            const idB = parseInt(b.dataset.quoteId ?? "", 10);
            const dateA = idToDate.get(idA)?.getTime() ?? Infinity;
            const dateB = idToDate.get(idB)?.getTime() ?? Infinity;
            return dateA - dateB;
          });
          const todayDate = new Date;
          const todayIdx = sorted.findIndex((el) => {
            const id = parseInt(el.dataset.quoteId ?? "", 10);
            const quote = quotes.find((q) => q.id === id);
            return quote && isDateSame(quote.date, todayDate);
          });
          if (todayIdx > 0) {
            [sorted[0], sorted[todayIdx]] = [sorted[todayIdx], sorted[0]];
            sorted[0].dataset.newToday = "true";
          }
          sorted.forEach((el) => {
            const elDate = el.querySelector(".quote-sort-date");
            const id = parseInt(el.dataset.quoteId ?? "", 10);
            const homepageDate = el.dataset.newToday === "true" ? todayDate : idToDate.get(id);
            if (elDate && homepageDate)
              elDate.textContent = getShortDateString(homepageDate);
          });
          const parent = sorted[0].parentElement;
          if (parent)
            sorted.forEach((el) => parent.appendChild(el));
        }
        if (sortParam === "random" && elQuoteSorts.length > 0) {
          const shuffled = Array.from(elQuoteSorts).sort(() => Math.random() - 0.5);
          const parent = shuffled[0].parentElement;
          if (parent)
            shuffled.forEach((el) => parent.appendChild(el));
        }
        if (elQuoteSchedules.length > 0) {
          elQuoteSchedules.forEach((el) => {
            const id = parseInt(el.dataset.quoteId ?? "", 10);
            const quote = quotes.find((q) => q.id === id);
            if (quote)
              el.innerHTML = getDateStringHtml(quote.date);
          });
        }
        if (elQuoteRandoms.length > 0) {
          elQuoteRandoms.forEach((el) => {
            const pick = quotes[Math.floor(Math.random() * quotes.length)];
            el.href = pick.path;
          });
        }
      }).finally(() => document.documentElement.classList.remove("qotd-wait"));
    });
  }

  // ts/code-frame.ts
  function createNode(parent, className, node = "div") {
    const el = document.createElement(node);
    el.classList.add(className);
    parent.appendChild(el);
    return el;
  }
  function initCodeFrame(el) {
    const codeLang = el.getAttribute("data-code-lang") || "plaintext";
    const codeText = el.getAttribute("data-code-text");
    const footer = createNode(el, "code-frame-footer", "button");
    const footerLang = createNode(footer, "code-frame-footer-lang");
    const footerChars = createNode(footer, "code-frame-footer-chars");
    const footerCopy = createNode(footer, "code-frame-footer-copy");
    footerLang.innerText = codeLang;
    footerChars.innerText = `${codeText.length} chars`;
    footerCopy.innerText = "click to copy";
    footer.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeText);
        const originalText = footerCopy.innerHTML;
        footerCopy.innerHTML = "copied...";
        setTimeout(() => {
          footerCopy.innerHTML = originalText;
        }, 1500);
      } catch (err) {
        console.log("error while copying: " + err);
      }
    });
  }
  function initCodeFrames() {
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".code-frame").forEach(initCodeFrame);
    });
  }

  // ts/collapse.ts
  function initCollapse() {
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".top-section").forEach((section) => {
        const head = section.querySelector(".top-section-head");
        const body = section.querySelector(".top-section-body");
        const hidden = section.querySelector(".top-section-body-hidden");
        if (!head || !body)
          return;
        const isClosed = section.classList.contains("top-section-closed");
        if (isClosed) {
          body.classList.add("collapse");
          head.classList.add("collapsed");
          hidden?.classList.add("collapse", "show");
        } else {
          body.classList.add("collapse", "show");
          head.classList.remove("collapsed");
          hidden?.classList.add("collapse");
        }
        head.addEventListener("click", () => {
          if (body.classList.contains("show")) {
            collapseElement(body);
            head.classList.add("collapsed");
            if (hidden)
              expandElement(hidden);
            console.log("collapse top-section");
          } else if (!body.classList.contains("collapsing")) {
            expandElement(body);
            head.classList.remove("collapsed");
            if (hidden)
              collapseElement(hidden);
            console.log("expand top-section");
          }
        });
      });
    });
    document.addEventListener("DOMContentLoaded", () => {
      function initLazyExpandX(el) {
        el.style.width = "0px";
        el.style.opacity = "0";
        const delay = Number(el.getAttribute("data-delay-ms")) || 500;
        const observer = new MutationObserver(() => {
          observer.disconnect();
          setTimeout(() => {
            el.offsetWidth;
            const target = el.scrollWidth;
            el.classList.add("collapsing", "collapse-horizontal");
            el.style.width = `${target}px`;
            el.style.opacity = "1";
            el.addEventListener("transitionend", function handler(e) {
              if (e.propertyName !== "width")
                return;
              el.removeEventListener("transitionend", handler);
              el.classList.remove("collapsing", "collapse-horizontal");
              el.style.width = "";
            });
          }, delay);
        });
        observer.observe(el, { childList: true, subtree: true });
      }
      function initLazyExpandY(el) {
        el.style.height = "0px";
        el.style.opacity = "0";
        const delay = Number(el.getAttribute("data-delay-ms")) || 500;
        const observer = new MutationObserver(() => {
          observer.disconnect();
          setTimeout(() => {
            el.offsetHeight;
            const target = el.scrollHeight;
            el.classList.add("collapsing");
            el.style.height = `${target}px`;
            el.style.opacity = "1";
            el.addEventListener("transitionend", function handler(e) {
              if (e.propertyName !== "height")
                return;
              el.removeEventListener("transitionend", handler);
              el.classList.remove("collapsing");
              el.style.height = "";
            });
          }, delay);
        });
        observer.observe(el, { childList: true, subtree: true });
      }
      document.querySelectorAll(".lazy-expand").forEach(initLazyExpandY);
      document.querySelectorAll(".lazy-expand-y").forEach(initLazyExpandY);
      document.querySelectorAll(".lazy-expand-x").forEach(initLazyExpandX);
    });
  }
  function expandElement(el) {
    el.classList.remove("collapse");
    el.classList.add("collapsing");
    el.style.height = "0px";
    el.offsetHeight;
    const targetHeight = el.scrollHeight;
    if (targetHeight === 0) {
      el.classList.remove("collapsing");
      el.classList.add("collapse", "show");
      el.style.height = "0px";
      return;
    }
    el.style.height = `${targetHeight}px`;
    el.addEventListener("transitionend", function handler(e) {
      if (e.propertyName !== "height")
        return;
      el.removeEventListener("transitionend", handler);
      el.classList.remove("collapsing");
      el.classList.add("collapse", "show");
      el.style.height = "";
    });
  }
  function collapseElement(el) {
    const currentHeight = el.scrollHeight;
    if (currentHeight === 0) {
      el.classList.remove("collapsing", "show");
      el.classList.add("collapse");
      el.style.height = "";
      return;
    }
    el.style.height = `${currentHeight}px`;
    el.offsetHeight;
    el.classList.remove("collapse", "show");
    el.classList.add("collapsing");
    el.style.height = "0px";
    el.addEventListener("transitionend", function handler(e) {
      if (e.propertyName !== "height")
        return;
      el.removeEventListener("transitionend", handler);
      el.classList.remove("collapsing");
      el.classList.add("collapse");
      el.style.height = "";
    });
  }

  // ts/theme.ts
  var HUE_VALUE_TOTAL = 36;
  var HUE_VALUE_DEFAULT = 8;
  var HUE_VALUE_KEY = "theme-hue-index";
  function getStoredHueValue() {
    const item = localStorage.getItem(HUE_VALUE_KEY);
    if (item == null) {
      console.log(`hue value not found in local storage. setting default: ${HUE_VALUE_DEFAULT}`);
      localStorage.setItem(HUE_VALUE_KEY, HUE_VALUE_DEFAULT.toString());
      return HUE_VALUE_DEFAULT;
    }
    const value = parseInt(item);
    if (isNaN(value)) {
      console.log(`failed to parse hue value: ${item}`);
      return HUE_VALUE_DEFAULT;
    }
    console.log(`hue value found in local storage: ${value}`);
    return value;
  }
  function setStoredHueValue(value) {
    localStorage.setItem(HUE_VALUE_KEY, (value ?? HUE_VALUE_DEFAULT).toString());
    console.log(`local storage hue value updated: ${value}`);
  }
  function initTheme() {
    let pageHueIndex = getStoredHueValue();
    pageHueIndex = Math.max(0, Math.min(HUE_VALUE_TOTAL - 1, pageHueIndex));
    localStorage.setItem(HUE_VALUE_KEY, pageHueIndex.toString());
    document.documentElement.style.setProperty("--color-primary-hue", (pageHueIndex * 360 / (HUE_VALUE_TOTAL - 1)).toString());
    document.addEventListener("DOMContentLoaded", () => {
      let pageDarkMode = localStorage.getItem("theme-dark-mode");
      pageDarkMode = pageDarkMode == "off" ? "off" : "on";
      localStorage.setItem("theme-dark-mode", pageDarkMode);
      const darkLocked = document.body.hasAttribute("data-dark-mode-lock");
      document.body.setAttribute("data-dark-mode", darkLocked ? "on" : pageDarkMode);
      let pageHueIndex2 = getStoredHueValue();
      console.log(`initial page hue: ${pageHueIndex2}`);
      const themeItemsColor = document.querySelectorAll(".btn-hue");
      const themeItemDark = document.querySelector("#btn-enable-dark-theme");
      const themeItemLight = document.querySelector("#btn-enable-light-theme");
      function updatePageHueIndex(idx) {
        pageHueIndex2 = idx;
        setStoredHueValue(idx);
        document.documentElement.style.setProperty("--color-primary-hue", themeItemsColor[pageHueIndex2].getAttribute("data-hue"));
      }
      function updatePageDarkMode(mode) {
        pageDarkMode = mode ? "on" : "off";
        localStorage.setItem("theme-dark-mode", pageDarkMode);
        if (darkLocked)
          return;
        document.body.classList.add("animate-everything");
        document.body.setAttribute("data-dark-mode", pageDarkMode);
        setTimeout(() => {
          document.body.classList.remove("animate-everything");
        }, 500);
      }
      function updateThemeItems() {
        themeItemsColor.forEach((it, idx) => {
          it.classList.toggle("active", idx === pageHueIndex2);
        });
      }
      function updateDarkModeItems() {
        const isDark = pageDarkMode == "on";
        themeItemDark.classList.toggle("active", isDark);
        themeItemLight.classList.toggle("active", !isDark);
      }
      themeItemsColor.forEach((it, idx) => {
        it.addEventListener("click", (e) => {
          updatePageHueIndex(idx);
          updateThemeItems();
        });
      });
      themeItemLight.addEventListener("click", (e) => {
        updatePageDarkMode(false);
        updateDarkModeItems();
      });
      themeItemDark.addEventListener("click", (e) => {
        updatePageDarkMode(true);
        updateDarkModeItems();
      });
      updateThemeItems();
      updateDarkModeItems();
    });
  }

  // ts/secrets.ts
  function cipher(asciiVal) {
    if (asciiVal >= 65 && asciiVal <= 90)
      return String.fromCharCode(155 - asciiVal);
    if (asciiVal >= 97 && asciiVal <= 122)
      return String.fromCharCode(219 - asciiVal);
    return String.fromCharCode(asciiVal);
  }
  function applyCipher(el, cipher2) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode()) !== null) {
      node.nodeValue = node.nodeValue.split("").map((ch) => {
        const code = ch.charCodeAt(0);
        return code > 32 ? cipher2(code) : ch;
      }).join("");
    }
  }
  function initSecrets() {
    REVEAL_SECRETS = false;
    document.addEventListener("DOMContentLoaded", () => {
      const elSecrets = document.querySelectorAll(".secret");
      const elSecretTexts = document.querySelectorAll(".secret-text");
      const elSecretsDiv = document.getElementById("div-secrets");
      const elBtnSecretsOn = document.getElementById("btn-secrets-on");
      const elBtnSecretsOff = document.getElementById("btn-secrets-off");
      if (!elBtnSecretsOn || !elBtnSecretsOff)
        return;
      if (elSecrets.length > 0) {
        elSecretsDiv?.classList.toggle("display-none", false);
        document.getElementById("settings-icon-colors")?.toggleAttribute("hidden", true);
        document.getElementById("settings-icon-secrets")?.toggleAttribute("hidden", false);
      }
      if (elSecretTexts.length == 0)
        return;
      console.log(`${elSecretTexts.length} cipher texts`);
      function applyAllCiphers() {
        for (const el of elSecretTexts) {
          applyCipher(el, cipher);
        }
      }
      elBtnSecretsOn.addEventListener("click", () => {
        if (!REVEAL_SECRETS) {
          REVEAL_SECRETS = true;
          applyAllCiphers();
          elBtnSecretsOn.classList.toggle("active", true);
          elBtnSecretsOff.classList.toggle("active", false);
        }
      });
      elBtnSecretsOff.addEventListener("click", () => {
        if (REVEAL_SECRETS) {
          REVEAL_SECRETS = false;
          applyAllCiphers();
          elBtnSecretsOn.classList.toggle("active", false);
          elBtnSecretsOff.classList.toggle("active", true);
        }
      });
    });
  }

  // ts/tree.ts
  function syncOpenParam(node, open = node.classList.contains("open")) {
    const param = node.dataset.openParam;
    if (!param)
      return;
    const links = [
      ...node.querySelectorAll("a[href]"),
      ...document.querySelectorAll(`a[href][data-carry-param="${CSS.escape(param)}"]`)
    ];
    links.forEach((a) => {
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin)
        return;
      if (open)
        url.searchParams.set(param, "open");
      else
        url.searchParams.delete(param);
      a.href = url.pathname + url.search + url.hash;
    });
    const here = new URL(location.href);
    if (open)
      here.searchParams.set(param, "open");
    else
      here.searchParams.delete(param);
    history.replaceState(history.state, "", here.pathname + here.search + here.hash);
  }
  function applyOpenParams() {
    const params = new URLSearchParams(location.search);
    document.querySelectorAll(".tree [data-open-param]").forEach((node) => {
      if (params.get(node.dataset.openParam) === "open") {
        node.classList.add("open");
        syncOpenParam(node);
      }
    });
    document.querySelectorAll(".tree").forEach((tree) => tree.classList.add("tree-ready"));
  }
  function samePath(a, b) {
    const trim = (p) => p.replace(/\/+$/, "") || "/";
    return trim(a) === trim(b);
  }
  var TOGGLE_MS = 200;
  function toggleNode(node) {
    const opening = !node.classList.contains("open") || node.classList.contains("closing");
    syncOpenParam(node, opening);
    const list = node.querySelector(":scope > ul");
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.remove("closing");
      node.classList.toggle("open", opening);
      return;
    }
    const from = node.classList.contains("open") ? list.getBoundingClientRect().height : 0;
    list.getAnimations().forEach((a) => a.cancel());
    node.classList.add("open");
    node.classList.toggle("closing", !opening);
    const to = opening ? list.scrollHeight : 0;
    list.style.overflow = "hidden";
    const slide = list.animate([{ height: `${from}px`, opacity: opening ? 0 : 1 }, { height: `${to}px`, opacity: opening ? 1 : 0 }], { duration: TOGGLE_MS, easing: "ease" });
    slide.onfinish = () => {
      list.style.overflow = "";
      node.classList.remove("closing");
      if (!opening)
        node.classList.remove("open");
    };
    slide.oncancel = () => {
      list.style.overflow = "";
    };
  }
  function initTree() {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", applyOpenParams);
    else
      applyOpenParams();
    document.addEventListener("click", (e) => {
      const head = e.target?.closest(".tree-node-head");
      const node = head?.closest("li");
      if (!node || node.classList.contains("tree-node-fixed"))
        return;
      const link = e.target.closest("a[href]");
      if (link) {
        const closed = !node.classList.contains("open") || node.classList.contains("closing");
        if (!closed && !samePath(new URL(link.href, location.href).pathname, location.pathname))
          return;
        e.preventDefault();
      }
      toggleNode(node);
    });
  }

  // ts/util.ts
  class ListExpander {
    elContainer;
    elTemplate;
    constructor(elContainer, elTemplate) {
      this.elContainer = elContainer;
      this.elTemplate = elTemplate;
    }
    static createList(containerClass, templateClass) {
      const containers = document.querySelectorAll(`.${containerClass}`);
      return Array.from(containers).flatMap((elContainer) => {
        const elTemplate = elContainer.querySelector(`:scope > .${templateClass}:only-child`);
        if (!elTemplate)
          return [];
        elTemplate.remove();
        return [new ListExpander(elContainer, elTemplate)];
      });
    }
    static create(containerId, templateId) {
      const elContainer = document.querySelector(`#${containerId}`);
      const elTemplate = document.querySelector(`#${containerId} > #${templateId}:only-child`);
      if (!elContainer || !elTemplate)
        return null;
      elTemplate.remove();
      return new ListExpander(elContainer, elTemplate);
    }
    getUrl() {
      return this.elContainer.getAttribute("data-url") ?? "";
    }
    getName() {
      return this.elContainer.getAttribute("data-name") ?? "";
    }
    expand(items, populate, { clear = true } = {}) {
      if (clear)
        this.elContainer.replaceChildren();
      const limit = parseInt(this.elContainer.getAttribute("data-limit") ?? "", 10) || -1;
      const sliced = limit === -1 ? items : items.slice(0, limit);
      sliced.forEach((item, idx) => {
        const el = this.elTemplate.cloneNode(true);
        el.classList.add("animate-fade-in-md");
        el.style.animationDelay = `${idx * 50}ms`;
        populate(el, item, idx);
        this.elContainer.appendChild(el);
      });
    }
  }

  // ts/links.ts
  function initLinks() {
    function getDateString(dateStr) {
      const d = new Date(dateStr + "T00:00:00");
      return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    }
    document.addEventListener("DOMContentLoaded", () => {
      const expanders = ListExpander.createList("links-container", "links-template");
      expanders.forEach((expander) => {
        fetch(expander?.getUrl()).then((res) => res.json()).then((data) => data.items).then((items) => {
          const numCurios = items.length;
          const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
          expander?.expand(sorted, (el, it, idx) => {
            const elUrl = el.querySelector(".url");
            const elArc = el.querySelector(".arc");
            const elDate = el.querySelector(".date");
            const elDesc = el.querySelector(".desc");
            const elSeq = el.querySelector(".seq");
            if (!elUrl || !elArc || !elDate || !elDesc) {
              console.error("links-template selector failed");
              return;
            }
            elUrl.href = it.url;
            elUrl.textContent = it.title;
            elDate.textContent = getDateString(it.date);
            if (elSeq) {
              const pad = numCurios.toString().length;
              elSeq.textContent = String(numCurios - idx).padStart(pad, "0") + ".";
            }
            if (it.arc) {
              elArc.href = `https://web.archive.org/web/${it.arc}/${it.url}`;
              elArc.textContent = "snapshot";
            } else {
              elArc.href = `https://web.archive.org/web/*/${it.url}`;
              elArc.textContent = "search archive.org";
            }
            if (it.desc) {
              elDesc.textContent = it.desc;
            } else {
              elDesc.remove();
            }
          });
        });
      });
    });
  }

  // ts/toast.ts
  var API_URL = window.location.hostname === "lzon.ca" || window.location.hostname === "www.lzon.ca" ? "https://api.lzon.ca" : "http://localhost:3000";
  function initToasts() {
    function setCount(btn, count) {
      const el = btn.querySelector(".toast-count");
      if (el)
        el.textContent = String(count);
    }
    document.addEventListener("DOMContentLoaded", async () => {
      const buttons = document.querySelectorAll("[data-toast-path]");
      for (const btn of buttons) {
        const path = btn.getAttribute("data-toast-path");
        const res = await fetch(`${API_URL}/toast?path=${encodeURIComponent(path)}`);
        if (res.ok) {
          const { count } = await res.json();
          setCount(btn, count);
          btn.addEventListener("click", async () => {
            btn.disabled = true;
            const res2 = await fetch(`${API_URL}/toast?path=${encodeURIComponent(path)}`, { method: "POST" });
            if (res2.ok) {
              const { count: count2 } = await res2.json();
              setCount(btn, count2);
            }
          });
        } else {
          console.log("toast error: " + res.statusText);
        }
      }
    });
  }

  // ts/random-link.ts
  function initRandomLinks() {
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll("a.random-link[data-pages]").forEach((el) => {
        fetch(el.dataset.pages).then((res) => res.json()).then((data) => {
          const others = data.pages.filter((p) => p.path !== location.pathname);
          const pool = others.length > 0 ? others : data.pages;
          if (pool.length === 0)
            return;
          el.href = pool[Math.floor(Math.random() * pool.length)].path;
        }).catch((err) => console.error("random link:", err));
      });
    });
  }

  // ts/_lzon.ts
  initMatomo();
  initSlideshow();
  initOverlay();
  initQotd();
  initLinks();
  initCodeFrames();
  initTheme();
  initSecrets();
  initTree();
  initCollapse();
  initToyP5();
  initToasts();
  initRandomLinks();
})();
