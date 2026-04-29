// animation initializing-AOS
if (window.AOS) {
  AOS.init({
    duration: 760,
    easing: "ease-out-cubic",
    offset: 90,
    once: true,
    mirror: false,
  });
}



// header-top-options-------------------------------
function selectBoxHandler(selector) {
  const countryTop = document.querySelector(`#${selector}`);
  const selectBoxBody = document.querySelector(`#${selector} .selectbox-body`);
  if (!countryTop || !selectBoxBody) return;
  if (selectBoxBody.style.display === "none") {
    selectBoxBody.style.display = "block";
    if (countryTop) {
      let countryOption = countryTop.querySelectorAll(".all-option"),
        countryBtn_text = countryTop.querySelector(".item-text");
      countryOption.forEach((option) => {
        option.addEventListener("click", () => {
          let selectedOption = option.querySelector(".item-text").innerText;
          // countrybtn-text
          countryBtn_text.innerHTML = selectedOption;
          selectBoxBody.style.display = "none";
        });
      });
    }
  } else {
    selectBoxBody.style.display = "none";
  }
}

// category submenu---------------------------------
let submenu = document.getElementById("subMenu");
let empt = document.querySelector(".empty");

function tooglmenu() {
  if (!submenu || !empt) return;
  submenu.classList.toggle("open-dropdown");
  empt.classList.toggle("active");
}

// additional heights for submenu
function heightanimation(ele) {
  const els = document.querySelectorAll(`#${ele}`);
  els.forEach((item) => {
    const height = item.scrollHeight;
    item.style.setProperty("--max-height", `${height}px`);
  });
}
heightanimation("subMenu");

// hero-swiper-------------------------------------
var swiper = new Swiper(".hero-swiper", {
  spaceBetween: 30,
  centeredSlides: true,
  effect: "fade",
  autoplay: {
    delay: 2500,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var swiper = new Swiper(".about-swiper", {
  spaceBetween: 30,
  slidesPerView: 3,
  roundLengths: true,
  // loop: true,
  loopAdditionalSlides: 30,
  // autoplay: {
  //   delay: 2500,
  // },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1260: {
      slidesPerView: 3
    },
  },
});

// product-details-----------------------------------
var swiper = new Swiper(".product-bottom", {
  loop: true,
  spaceBetween: 10,
  slidesPerView: 4,
});
var swiper2 = new Swiper(".product-top", {
  loop: true,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  thumbs: {
    swiper: swiper,
  },
});

// product-size-dropdown-------------------------------
let pdSize = document.querySelector(".product-size");
if (pdSize) {
  const pdBtn = pdSize.querySelector(".size-section");
  const pdOption = pdSize.querySelectorAll(".option");
  const pdBtn_Text = pdSize.querySelector(".size-text");
  const pdBtn_Text2 = pdSize.querySelector(".toggle-btn2");

  if (pdBtn) {
    pdBtn.addEventListener("click", () => pdSize.classList.toggle("active"));
  }
  pdOption.forEach((option) => {
    option.addEventListener("click", () => {
      let selectedOption = option.querySelector(".option-text").innerText;
      let selectedOption2 = option.querySelector(".option-measure").innerText;
      // pdbtn-text2
      pdBtn_Text.innerHTML = selectedOption;
      pdBtn_Text2.innerHTML = selectedOption2;

      pdSize.classList.remove("active");
    });
  });
}

// range slider----------------------------------------
var priceslider = function () {
  if ($("#slider-tooltips").length > 0) {
    var tooltipSlider = document.getElementById("slider-tooltips");

    var formatForSlider = {
      from: function (formattedValue) {
        return Number(formattedValue);
      },
      to: function (numericValue) {
        return Math.round(numericValue);
      },
    };

    noUiSlider.create(tooltipSlider, {
      start: [40, 346],
      connect: true,
      format: formatForSlider,
      range: {
        min: 0,
        max: 400,
      },
    });
    var formatValues = [
      document.getElementById("slider-margin-value-min"),
      document.getElementById("slider-margin-value-max"),
    ];
    tooltipSlider.noUiSlider.on("update", function (values) {
      formatValues[0].textContent = "Цена: " + formatBynRangeValue(values[0]);
      formatValues[1].textContent = formatBynRangeValue(values[1]);
    });
  }
};
priceslider();

function formatBynRangeValue(value) {
  return `${Math.round(Number(value) || 0)} BYN`;
}

function formatBynPrice(value) {
  const normalizedValue = String(value).replace(".", ",");
  return `<span class="byn-price"><img src="assets/images/currency/byn-symbol.svg" alt="бел. руб." class="byn-symbol">${normalizedValue}</span>`;
}

// Dashboard-switch-----------------------------------
function switchDashboard() {
  const toggleBtn = document.querySelector(".switch-icon");
  if (!toggleBtn) return;
  toggleBtn.classList.toggle("active");
}

// modal-------------------------------------------
function modalAction(elemnt) {
  const moalMain = document.querySelector(elemnt);
  if (!moalMain) return;
  if (moalMain.classList.contains("active")) {
    moalMain.classList.remove("active");
  } else {
    moalMain.classList.add("active");
  }
}

// image-uploader

let uploadImg = document.querySelector("#upload-img");
let inputFile = document.querySelector("#input-file");
if (inputFile && uploadImg) {
  inputFile.onchange = function () {
    uploadImg.src = URL.createObjectURL(inputFile.files[0]);
  };
}

// image-uploader-2
let coverImg = document.querySelector("#cover-img");
let coverFile = document.querySelector("#cover-file");
if (coverFile && coverImg) {
  coverFile.onchange = function () {
    coverImg.src = URL.createObjectURL(coverFile.files[0]);
  };
}

// countdown----------
function CountDown(lastDate) {
  const selectDay=document.getElementById('day');
  const selectHour=document.getElementById('hour');
  const selectMinute=document.getElementById('minute');
  const selectSecound=document.getElementById('second');
  if(selectDay&&selectHour&&selectMinute&&selectSecound){
    let showDate='';
  let showHour='';
  let showMinute='';
  let showSecound='';
  // count Down
  const provideDate = new Date(lastDate);
  // format date
  const year = provideDate.getFullYear();
  const month = provideDate.getMonth();
  const date = provideDate.getDate();
  const hours = provideDate.getHours();
  const minutes = provideDate.getMinutes();
  const seconds = provideDate.getSeconds();

  // date calculation logic
  const _seconds = 1000;
  const _minutes = _seconds * 60;
  const _hours = _minutes * 60;
  const _date = _hours * 24;
  const timer = setInterval(() => {
    const now = new Date();
    const distance =
      new Date(year, month, date, hours, minutes, seconds).getTime() -
      now.getTime();
    if (distance < 0) {
      clearInterval(timer);
      return;
    }
    showDate=Math.floor(distance / _date);
    showMinute=Math.floor((distance % _hours) / _minutes);
    showHour=Math.floor((distance % _date) / _hours);
    showSecound=Math.floor((distance % _minutes) / _seconds);
    selectDay.innerText=showDate<10?`0${showDate}`:showDate;
    selectHour.innerText=showHour<10?`0${showHour}`:showHour;
    selectMinute.innerText=showMinute<10?`0${showMinute}`:showMinute;
    selectSecound.innerText=showSecound<10?`0${showSecound}`:showSecound;
  }, 1000);
  }
}
// 2026-12-31T23:59:59.000000Z

CountDown('2026-12-31T23:59:59.000000Z');

// premium motion layer
(function () {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;

  if (!body) return;

  body.classList.add("motion-ready");
  requestAnimationFrame(() => body.classList.add("motion-loaded"));

  const createScrollProgress = () => {
    const progress = document.createElement("div");
    progress.className = "shopus-scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const value = scrollable > 0 ? window.scrollY / scrollable : 0;
      progress.style.transform = `scaleX(${Math.min(Math.max(value, 0), 1)})`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  };

  const tuneAosElements = () => {
    const selectors = [
      ".product-wrapper:not([data-aos])",
      ".blogs-wrapper:not([data-aos])",
      ".seller-wrapper:not([data-aos])",
      ".footer-service-section .service-wrapper:not([data-aos])",
      ".brand-section .product-wrapper:not([data-aos])",
      ".brand-grid-section .product-wrapper:not([data-aos])",
      ".review-form:not([data-aos])",
      ".cart-wrapper:not([data-aos])",
      ".checkout-wrapper:not([data-aos])"
    ];

    document.querySelectorAll(selectors.join(",")).forEach((item, index) => {
      item.setAttribute("data-aos", "fade-up");
      item.setAttribute("data-aos-duration", String(620 + (index % 4) * 90));
      item.setAttribute("data-aos-delay", String((index % 6) * 45));
    });

    if (window.AOS && typeof window.AOS.refreshHard === "function") {
      window.AOS.refreshHard();
    }
  };

  const revealOnScroll = () => {
    const items = document.querySelectorAll([
      ".product h2",
      ".product h3",
      ".product h4",
      ".section-title",
      ".wrapper-title",
      ".wrapper-subtitle",
      ".paragraph",
      ".product-category .product-wrapper",
      ".best-selling-items .product-wrapper",
      ".footer-section .footer-link"
    ].join(","));

    items.forEach((item, index) => {
      item.classList.add("js-reveal");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 8, 7) * 55}ms`);
    });

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
  };

  const addStaggeredScenes = () => {
    const groups = document.querySelectorAll([
      ".arrival-section .row",
      ".flash-sale-section .row",
      ".weekly-sale-section .row",
      ".top-selling-section .row",
      ".best-product-section .row",
      ".product-sidebar-section .row",
      ".category-section",
      ".category-section-two",
      ".brand-section",
      ".brand-grid-section",
      ".best-selling-items",
      ".seller-section",
      ".footer-service-section"
    ].join(","));

    groups.forEach((group) => {
      const animatedItems = group.querySelectorAll(".product-wrapper, .seller-wrapper, .service-wrapper");
      const children = animatedItems.length ? animatedItems : group.children;
      if (!children.length) return;

      group.classList.add("js-stagger-scope");
      [...children].forEach((child, index) => {
        child.classList.add("js-stagger-item");
        child.style.setProperty("--stagger-delay", `${Math.min(index, 11) * 55}ms`);
      });
    });

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".js-stagger-item").forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(".js-stagger-item").forEach((item) => item.classList.add("is-visible"));
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });

    groups.forEach((group) => observer.observe(group));
  };

  const enhanceHeader = () => {
    const header = document.querySelector("header, .header, .header-two, .header-three");
    if (!header) return;

    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  };

  const addMagneticButtons = () => {
    const buttons = document.querySelectorAll(".shop-btn, .product-btn, .cart-item, .wishlist-btn a");

    buttons.forEach((button) => {
      button.classList.add("js-magnetic");

      button.addEventListener("pointermove", (event) => {
        if (reduceMotion || window.innerWidth < 768) return;
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.setProperty("--magnet-x", `${x * 0.18}px`);
        button.style.setProperty("--magnet-y", `${y * 0.18}px`);
      });

      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--magnet-x", "0px");
        button.style.setProperty("--magnet-y", "0px");
      });

      button.addEventListener("click", (event) => {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);

        ripple.className = "shopus-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  };

  const addClickBursts = () => {
    const targets = document.querySelectorAll(".shop-btn, .product-btn, .cart-item, .header-search-btn, .search-btn");

    targets.forEach((target) => {
      target.addEventListener("click", (event) => {
        if (reduceMotion || window.innerWidth < 768) return;

        for (let index = 0; index < 10; index += 1) {
          const particle = document.createElement("span");
          const angle = (Math.PI * 2 * index) / 10;
          const distance = 30 + Math.random() * 26;

          particle.className = "shopus-click-burst";
          particle.style.left = `${event.clientX}px`;
          particle.style.top = `${event.clientY}px`;
          particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
          particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
          particle.style.setProperty("--burst-delay", `${index * 12}ms`);

          document.body.appendChild(particle);
          setTimeout(() => particle.remove(), 760);
        }
      });
    });
  };

  const addProductTilt = () => {
    const cards = document.querySelectorAll(".product-wrapper, .blogs-wrapper, .seller-wrapper");

    cards.forEach((card) => {
      card.classList.add("js-tilt-card");

      card.addEventListener("pointermove", (event) => {
        if (reduceMotion || window.innerWidth < 992) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 8;
        const rotateX = (0.5 - y) * 8;

        card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
        card.style.setProperty("--shine-x", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--shine-y", `${(y * 100).toFixed(1)}%`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--shine-x", "50%");
        card.style.setProperty("--shine-y", "0%");
      });
    });
  };

  const addHeroParallax = () => {
    const heroes = document.querySelectorAll(".hero, .hero-two, .hero-three");
    if (!heroes.length) return;

    window.addEventListener("pointermove", (event) => {
      if (reduceMotion || window.innerWidth < 992) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 24;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;

      heroes.forEach((hero) => {
        hero.style.setProperty("--hero-parallax-x", `${x.toFixed(2)}px`);
        hero.style.setProperty("--hero-parallax-y", `${y.toFixed(2)}px`);
      });
    }, { passive: true });
  };

  const addScrollScenes = () => {
    const scenes = document.querySelectorAll(".product, .hero, .hero-two, .hero-three, .footer-section");
    if (!scenes.length) return;

    scenes.forEach((scene) => scene.classList.add("js-scroll-scene"));

    let ticking = false;
    const update = () => {
      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const progress = 1 - Math.min(Math.max(rect.top / window.innerHeight, -1), 1);
        scene.style.setProperty("--scene-progress", progress.toFixed(3));
        scene.style.setProperty("--scene-offset", `${Math.max(0, 1 - progress) * 1.4}rem`);
        scene.classList.toggle("is-scene-active", rect.top < window.innerHeight * 0.78 && rect.bottom > window.innerHeight * 0.2);
      });
      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  };

  const addNumberMotion = () => {
    const numbers = document.querySelectorAll(".countdown-items .number, .countdown-section .number, .shopus-counter");
    if (!numbers.length) return;

    const animate = (item) => {
      const finalValue = Number.parseInt(item.textContent, 10);
      if (!Number.isFinite(finalValue) || item.dataset.motionDone === "true") return;

      item.dataset.motionDone = "true";
      const duration = 720;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        item.textContent = String(Math.round(finalValue * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else item.textContent = String(finalValue);
      };

      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.55 });

      numbers.forEach((item) => observer.observe(item));
    } else {
      numbers.forEach(animate);
    }

    const pulseOnChange = new MutationObserver((entries) => {
      entries.forEach((entry) => {
        const item = entry.target.parentElement;
        if (!item || !item.matches(".countdown-items .number, .countdown-section .number, .shopus-counter")) return;
        item.classList.remove("is-number-pulse");
        void item.offsetWidth;
        item.classList.add("is-number-pulse");
      });
    });

    numbers.forEach((item) => pulseOnChange.observe(item, { childList: true }));
  };

  const addNavIndicator = () => {
    const menu = document.querySelector(".header-nav .menu-list");
    if (!menu) return;

    const links = [...menu.children].map((item) => item.querySelector(":scope > a")).filter(Boolean);
    if (!links.length) return;

    const indicator = document.createElement("span");
    indicator.className = "shopus-nav-indicator";
    menu.appendChild(indicator);

    const page = window.location.pathname.split("/").pop() || "index.html";
    const defaultLink = links.find((link) => {
      const href = link.getAttribute("href") || "";
      return href === page || (page === "index.html" && href.includes("index"));
    }) || links[0];

    const move = (link) => {
      const linkRect = link.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      indicator.style.width = `${linkRect.width}px`;
      indicator.style.transform = `translate3d(${linkRect.left - menuRect.left}px, 0, 0)`;
      indicator.classList.add("is-visible");
    };

    requestAnimationFrame(() => move(defaultLink));
    links.forEach((link) => {
      link.addEventListener("pointerenter", () => move(link));
      link.addEventListener("focus", () => move(link));
    });
    menu.addEventListener("pointerleave", () => move(defaultLink));
    window.addEventListener("resize", () => move(defaultLink));
  };

  const animateActiveHeroSlide = () => {
    const heroSwiper = document.querySelector(".hero-swiper");
    if (!heroSwiper) return;

    const markActive = () => {
      heroSwiper.querySelectorAll(".swiper-slide").forEach((slide) => {
        slide.classList.toggle("is-hero-active", slide.classList.contains("swiper-slide-active"));
      });
    };

    markActive();
    const observer = new MutationObserver(markActive);
    heroSwiper.querySelectorAll(".swiper-slide").forEach((slide) => {
      observer.observe(slide, { attributes: true, attributeFilter: ["class"] });
    });
  };

  const addBackToTop = () => {
    const button = document.createElement("button");
    button.className = "shopus-back-top";
    button.type = "button";
    button.setAttribute("aria-label", "Наверх");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.25 4.75 12.5l1.5 1.5L11 9.25V20h2V9.25L17.75 14l1.5-1.5L12 5.25Z"/></svg>';

    document.body.appendChild(button);

    const update = () => {
      button.classList.toggle("is-visible", window.scrollY > 520);
    };

    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
    update();
    window.addEventListener("scroll", update, { passive: true });
  };

  const addImageFloat = () => {
    document.querySelectorAll(".hero .swiper-slide img, .hero-two .wrapper-img img, .hero-three .swiper-slide img, .slider-top-img img").forEach((image, index) => {
      image.classList.add("js-float-img");
      image.style.setProperty("--float-delay", `${(index % 6) * 0.45}s`);
    });
  };

  const addPageTransitions = () => {
    document.documentElement.classList.add("page-transition-ready");

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest("a");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (!href || href === "#" || href.startsWith("#") || href.startsWith("javascript:") || link.target || link.hasAttribute("download")) return;

      let url;
      try {
        url = new URL(href, window.location.href);
      } catch (error) {
        return;
      }

      const isSameSite = url.origin === window.location.origin || (url.protocol === "file:" && window.location.protocol === "file:");
      if (!isSameSite || !url.pathname.endsWith(".html")) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      event.preventDefault();
      document.documentElement.classList.add("page-is-leaving");
      setTimeout(() => {
        window.location.href = url.href;
      }, reduceMotion ? 0 : 190);
    });
  };

  createScrollProgress();
  tuneAosElements();
  enhanceHeader();
  addPageTransitions();

  if (!reduceMotion) {
    revealOnScroll();
    addStaggeredScenes();
    addMagneticButtons();
    addClickBursts();
    addProductTilt();
    addHeroParallax();
    addScrollScenes();
    addNumberMotion();
    addNavIndicator();
    animateActiveHeroSlide();
    addImageFloat();
  }

  addBackToTop();
})();

// storefront interaction layer
(function () {
  const storageKey = "shopus-ui-state";
  const defaultState = { cart: 2, wishlist: 3, compare: 3 };
  const state = loadState();

  function loadState() {
    try {
      return { ...defaultState, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
    } catch (error) {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
    renderCounters();
  }

  function getPageName() {
    const page = window.location.pathname.split("/").pop();
    return page || "index.html";
  }

  function normalizeText(value) {
    return (value || "").replace(/\s+/g, " ").trim();
  }

  function parseBynPrice(element) {
    if (!element) return 0;
    const raw = element.textContent.replace(/[^\d,.]/g, "").replace(",", ".");
    return Number.parseFloat(raw) || 0;
  }

  function formatByn(value) {
    const normalized = Number(value || 0).toFixed(2).replace(".", ",");
    return `<span class="byn-price"><img src="assets/images/currency/byn-symbol.svg" alt="бел. руб." class="byn-symbol">${normalized}</span>`;
  }

  function showToast(message, type = "success") {
    let stack = document.querySelector(".shopus-toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "shopus-toast-stack";
      document.body.appendChild(stack);
    }

    const toast = document.createElement("div");
    toast.className = `shopus-toast shopus-toast-${type}`;
    toast.innerHTML = `<span>${message}</span><button type="button" aria-label="Закрыть уведомление">&times;</button>`;
    stack.appendChild(toast);

    const close = () => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 240);
    };

    toast.querySelector("button").addEventListener("click", close);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    setTimeout(close, 3200);
  }

  function renderCounters() {
    const targets = [
      [".header-cart", "cart"],
      [".header-favourite", "wishlist"],
      [".header-compaire", "compare"]
    ];

    targets.forEach(([selector, key]) => {
      document.querySelectorAll(selector).forEach((item) => {
        if (key === "cart" && !item.matches("a") && item.querySelector(".header-compaire, .header-favourite")) {
          return;
        }

        let badge = item.querySelector(".shopus-counter");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "shopus-counter";
          item.appendChild(badge);
        }
        badge.textContent = state[key];
        item.classList.add("has-shopus-counter");
      });
    });
  }

  function getProductData(source) {
    const card = source.closest(".product-wrapper, .cart-center, .ticket-row, .product-info-content") || source;
    const title = normalizeText(
      card.querySelector(".product-details, .wrapper-details, .heading, .wrapper-title, h5")?.textContent
    ) || "Товар";
    const price = normalizeText(card.querySelector(".new-price, .price, .wrapper-total")?.textContent);
    const image = card.querySelector("img")?.getAttribute("src") || "";

    return { title, price, image };
  }

  function addToList(type, source) {
    const product = getProductData(source);
    state[type] = Math.max(0, Number(state[type] || 0) + 1);
    saveState();

    const labels = {
      cart: "добавлен в корзину",
      wishlist: "добавлен в избранное",
      compare: "добавлен к сравнению"
    };

    source.classList.add("is-added");
    showToast(`${product.title} ${labels[type]}.`);
  }

  function runSearch(source) {
    const scope = source.closest(".search-section, .header-input, .search, header, .offcanvas") || document;
    const input = scope.querySelector("input[type='search'], input[type='text'], input:not([type])") || document.querySelector(".search-section input");
    const query = normalizeText(input?.value);
    const currentPage = getPageName();

    if (currentPage === "product-sidebar.html" || currentPage === "seller-sidebar.html") {
      filterProducts(query);
      document.querySelector(".modal-wrapper.search")?.classList.remove("active");
      showToast(query ? `Показаны товары по запросу: ${query}` : "Показаны все товары.");
      return;
    }

    const target = query ? `product-sidebar.html?search=${encodeURIComponent(query)}` : "product-sidebar.html";
    window.location.href = target;
  }

  function filterProducts(query) {
    const cards = document.querySelectorAll(".product-wrapper");
    if (!cards.length) return;

    const normalized = query.toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const text = normalizeText(card.textContent).toLowerCase();
      const matches = !normalized || text.includes(normalized);
      card.closest(".col-lg-3, .col-lg-4, .col-md-6, .col-sm-6, .col-12")?.classList.toggle("is-filter-hidden", !matches);
      card.classList.toggle("is-filter-hidden", !matches);
      if (matches) visible += 1;
    });

    let empty = document.querySelector(".shopus-filter-empty");
    if (!empty) {
      empty = document.createElement("div");
      empty.className = "shopus-filter-empty";
      empty.textContent = "По этому запросу товаров не найдено.";
      const container = document.querySelector(".product-sidebar .container, .product .container, main, body");
      container.appendChild(empty);
    }

    empty.classList.toggle("is-visible", visible === 0);
  }

  function applySearchFromUrl() {
    const query = new URLSearchParams(window.location.search).get("search");
    if (!query) return;
    filterProducts(query);
    document.querySelectorAll("input[type='text'], input[type='search']").forEach((input) => {
      if (/поиск/i.test(input.placeholder || "")) input.value = query;
    });
  }

  function updateQuantity(target) {
    const quantity = target.closest(".quantity");
    if (!quantity) return;

    const number = quantity.querySelector(".number");
    const current = Number.parseInt(number?.textContent, 10) || 1;
    const next = target.classList.contains("plus") ? current + 1 : Math.max(1, current - 1);

    number.textContent = next;
    quantity.classList.add("is-updated");
    setTimeout(() => quantity.classList.remove("is-updated"), 220);

    const row = quantity.closest(".ticket-row");
    if (row) {
      const unit = parseBynPrice(row.querySelector("td:nth-child(2) .heading, td:nth-child(2)"));
      const total = row.querySelector(".wrapper-total .heading, .wrapper-total");
      if (total) total.innerHTML = formatByn(unit * next);
      updateCartTotal();
    }
  }

  function updateCartTotal() {
    const rows = [...document.querySelectorAll(".cart-section .ticket-row .wrapper-total")];
    if (!rows.length) return;

    const totals = rows.map(parseBynPrice);
    const sum = totals.reduce((acc, value) => acc + value, 0);

    document.querySelectorAll(".cart-section .wrapper-subtotal .wrapper-title:last-child").forEach((item) => {
      item.innerHTML = formatByn(sum || 0);
    });
  }

  function removeTableRow(target) {
    const row = target.closest(".ticket-row");
    if (!row) return;

    row.classList.add("is-removing");
    setTimeout(() => {
      row.remove();
      updateCartTotal();
      showTableEmptyState();
      showToast("Товар удален.");
    }, 220);
  }

  function showTableEmptyState() {
    const table = document.querySelector(".cart-section table");
    if (!table || table.querySelector(".ticket-row")) return;

    const section = table.closest(".cart-section");
    const empty = document.createElement("div");
    empty.className = "shopus-table-empty";
    empty.innerHTML = '<h5>Список пуст</h5><p>Добавьте товары из каталога, чтобы продолжить покупки.</p><a href="product-sidebar.html" class="shop-btn">Перейти в каталог</a>';
    section.replaceChildren(empty);
  }

  function submitPseudoForm(source, message, redirect) {
    const area = source.closest(".review-form, .checkout-wrapper, .newsletter, .modal-main, section") || document;
    const required = [...area.querySelectorAll("input, textarea")].filter((field) => {
      const label = area.querySelector(`label[for='${field.id}']`);
      return label?.textContent.includes("*") || field.placeholder?.includes("*");
    });
    const invalid = required.find((field) => !normalizeText(field.value));

    if (invalid) {
      invalid.focus();
      invalid.classList.add("shopus-field-error");
      setTimeout(() => invalid.classList.remove("shopus-field-error"), 1300);
      showToast("Заполните обязательные поля.", "warning");
      return;
    }

    showToast(message);
    document.querySelectorAll(".modal-wrapper.active").forEach((modal) => modal.classList.remove("active"));
    if (redirect) setTimeout(() => { window.location.href = redirect; }, 650);
  }

  function applyPromo(source) {
    const area = source.closest(".checkout-wrapper, section") || document;
    const input = area.querySelector("input");
    if (input && !normalizeText(input.value)) {
      input.focus();
      showToast("Введите промокод.", "warning");
      return;
    }
    showToast("Промокод применен. Скидка учтена в заказе.");
  }

  function shareCurrent(source) {
    const label = source.querySelector("span")?.className || "";
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    const map = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`
    };
    const target = Object.keys(map).find((key) => label.includes(key));
    if (target) window.open(map[target], "_blank", "noopener,noreferrer,width=720,height=520");
  }

  function handleDeadLink(event, link) {
    const text = normalizeText(link.textContent);
    const lower = text.toLowerCase();
    const inlineHandler = link.getAttribute("onclick") || "";

    event.preventDefault();

    if (inlineHandler.includes("selectBoxHandler") || inlineHandler.includes("modalAction")) {
      return;
    }

    if (link.closest(".social-icons")) {
      shareCurrent(link);
      return;
    }

    if (lower.includes("звоните") || lower.includes("+375")) {
      window.location.href = "tel:+375294566868";
      return;
    }

    const menuItem = link.parentElement;
    if (menuItem?.querySelector(".header-sub-menu, .shop-menu, .mega-menu, .category-dropdown")) {
      menuItem.classList.toggle("is-open");
      return;
    }

    if (link.closest(".product-cart-items") && link.classList.contains("cart")) {
      window.location.href = "product-info.html";
      return;
    }

    if (link.classList.contains("favourite") || lower.includes("избран")) {
      addToList("wishlist", link);
      return;
    }

    if (link.classList.contains("compaire") || link.classList.contains("compare") || lower.includes("сравнен")) {
      addToList("compare", link);
      return;
    }

    if (lower.includes("поиск")) {
      runSearch(link);
      return;
    }

    if (lower.includes("купить")) {
      window.location.href = "product-sidebar.html";
      return;
    }

    if (lower.includes("смотреть карты")) {
      window.location.href = "cart.html";
      return;
    }

    if (lower.includes("в корзину")) {
      addToList("cart", link);
      return;
    }

    if (lower.includes("обновить корзину")) {
      updateCartTotal();
      showToast("Корзина обновлена.");
      return;
    }

    if (lower.includes("промокод")) {
      applyPromo(link);
      return;
    }

    if (lower.includes("оформить заказ")) {
      submitPseudoForm(link, "Заказ оформлен. Страница заказа открывается.", "order.html");
      return;
    }

    if (lower.includes("создать аккаунт")) {
      submitPseudoForm(link, "Аккаунт создан. Переходим в профиль.", "user-profile.html");
      return;
    }

    if (lower.includes("войти")) {
      submitPseudoForm(link, "Вход выполнен. Открываем профиль.", "user-profile.html");
      return;
    }

    if (lower.includes("подписаться")) {
      submitPseudoForm(link, "Подписка оформлена.");
      return;
    }

    if (lower.includes("отправить жалобу")) {
      submitPseudoForm(link, "Жалоба отправлена.");
      return;
    }

    if (lower.includes("отправить") || lower.includes("отзыв")) {
      submitPseudoForm(link, "Сообщение отправлено.");
      return;
    }

    if (lower.includes("читать") || lower.includes("подробнее")) {
      window.location.href = "blogs-details.html";
      return;
    }

    if (link.closest(".blog-bradcrum")) return;

    if (link.closest(".category-list") || link.closest(".blog-post-section")) {
      window.location.href = "blogs.html";
      return;
    }

    showToast("Раздел уже открыт.");
  }

  document.addEventListener("click", (event) => {
    const quantityAction = event.target.closest(".quantity .plus, .quantity .minus");
    if (quantityAction) {
      updateQuantity(quantityAction);
      return;
    }

    const rowRemove = event.target.closest(".ticket-row .table-wrapper:last-child .table-wrapper-center > span, .cart-submenu .close-btn");
    if (rowRemove) {
      event.preventDefault();
      const submenuItem = rowRemove.closest(".cart-submenu .wrapper");
      if (submenuItem) {
        submenuItem.remove();
        state.cart = Math.max(0, state.cart - 1);
        saveState();
        showToast("Товар удален из мини-корзины.");
        return;
      }
      removeTableRow(rowRemove);
      return;
    }

    const link = event.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (href === "#") {
      handleDeadLink(event, link);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const input = event.target.closest(".search-section input, .header-input input, .product-compair .search input");
    if (!input) return;
    event.preventDefault();
    runSearch(input);
  });

  document.querySelectorAll(".product-info-content .wishlist").forEach((item) => {
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.addEventListener("click", () => addToList("wishlist", item));
  });

  document.querySelectorAll(".product-btn").forEach((button) => {
    if (button.getAttribute("href") === "cart.html") {
      button.addEventListener("click", () => addToList("cart", button));
    }
  });

  document.querySelectorAll(".header-search-btn, .search-btn").forEach((button) => {
    button.setAttribute("aria-label", "Открыть поиск");
  });

  renderCounters();
  updateCartTotal();
  applySearchFromUrl();
})();

