/* ==========================================================================
   Maryam Razmjoo — Portfolio JavaScript
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /*  Data: Projects & Slides                                           */
  /* ------------------------------------------------------------------ */
  /* Replace the placeholder image URLs with your real project images.  */
  const projects = [
    {
      id: "lumina-hotel",
      name: "Lumina Hotel",
      slug: "Luxury Hotel Branding",
      color: "#670E10",
      slides: [
        {
          type: "overview",
          title: "Lumina Hotel",
          description:
            "A boutique desert resort redefining quiet luxury. The identity balances warmth and restraint — echoing the silence of the dunes and the confidence of five-star hospitality.",
          image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — brand environment photography"
        },
        {
          type: "logo",
          title: "Logo Mark",
          description:
            "A refined wordmark paired with an abstract sun-over-dune symbol. The mark works at any scale — from a key card to a building facade.",
          image:
            "https://images.unsplash.com/photo-1611164677274-0e799085bc44?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — logo presentation"
        },
        {
          type: "colors",
          title: "Color Palette",
          description:
            "Sand beige, desert terracotta, and deep midnight. A restrained palette that feels warm in daylight and premium under evening light.",
          image:
            "https://images.unsplash.com/photo-1513364737765-a350db45b47e?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — color palette swatches"
        },
        {
          type: "typography",
          title: "Typography System",
          description:
            "Playfair Display for editorial headings, Inter for interface and body copy. A pairing that speaks both heritage and clarity.",
          image:
            "https://images.unsplash.com/photo-1544835723-d969d8230e19?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — typography specimens"
        },
        {
          type: "patterns",
          title: "Brand Patterns",
          description:
            "Subtle geometric motifs derived from the logo symbol, applied across stationery, textiles, and digital backgrounds.",
          image:
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — brand patterns"
        },
        {
          type: "packaging",
          title: "Packaging & Applications",
          description:
            "Room key folders, welcome amenities, and in-room dining menus — each touchpoint extends the brand without shouting.",
          image:
            "https://images.unsplash.com/photo-1603424296911-6d3d39869682?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — packaging and stationery"
        },
        {
          type: "mockup",
          title: "Final Mockups",
          description:
            "Realistic applications showing Lumina in context — entrance signage, staff uniforms, and the guest-room experience.",
          image:
            "https://images.unsplash.com/photo-1551889234-be0be1f86e9a?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Lumina Hotel — final brand mockups"
        }
      ]
    },
    {
      id: "aura-skincare",
      name: "Aura Skincare",
      slug: "Clean Beauty Branding",
      color: "#4A3A38",
      slides: [
        {
          type: "overview",
          title: "Aura Skincare",
          description:
            "Clinical yet gentle. A skincare line built on transparency — where ingredient honesty meets editorial elegance.",
          image:
            "https://images.unsplash.com/photo-1620918502520-d3695a53a8b8?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — brand introduction"
        },
        {
          type: "logo",
          title: "Logo Mark",
          description:
            "A minimal monogram inspired by a single drop of serum. Clean lines, generous spacing, and total confidence at small scale.",
          image:
            "https://images.unsplash.com/photo-1570173607257-a928e8988455?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — logo presentation"
        },
        {
          type: "colors",
          title: "Color Palette",
          description:
            "White cream, sage whisper, and charcoal. Clinical without feeling cold — calm, clean, and approachable.",
          image:
            "https://images.unsplash.com/photo-1556228578-0d85b6f5e366?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — color palette"
        },
        {
          type: "typography",
          title: "Typography System",
          description:
            "A geometric sans-serif for the logo, balanced with a warm serif for editorial storytelling on packaging and web.",
          image:
            "https://images.unsplash.com/photo-1531483552617-6ab3606d5a26?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — typography system"
        },
        {
          type: "patterns",
          title: "Graphic Elements",
          description:
            "Soft molecular shapes and contour lines used sparingly across labels and social templates.",
          image:
            "https://images.unsplash.com/photo-1616603610600-bb00e2009aa1?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — graphic elements"
        },
        {
          type: "packaging",
          title: "Packaging Design",
          description:
            "Frosted glass, matte finishes, and minimal typography. Unboxing that feels like a ritual, not a transaction.",
          image:
            "https://images.unsplash.com/photo-1609590680735-18371022a14f?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — packaging mockups"
        },
        {
          type: "mockup",
          title: "Final Mockups",
          description:
            "Bathroom shelf displays, e-commerce product pages, and retail shelf presence — Aura in the wild.",
          image:
            "https://images.unsplash.com/photo-1618650524053-8a2b2a2e1a2d?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Aura Skincare — final visual mockups"
        }
      ]
    },
    {
      id: "velvet-vine",
      name: "Velvet & Vine",
      slug: "Winery & Restaurant Identity",
      color: "#670E10",
      slides: [
        {
          type: "overview",
          title: "Velvet & Vine",
          description:
            "A vineyard restaurant where heritage winemaking meets contemporary dining. An identity rooted in terroir and time.",
          image:
            "https://images.unsplash.com/photo-1517432676848-3e0d4431ca91?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — brand introduction"
        },
        {
          type: "logo",
          title: "Logo Mark",
          description:
            "A vine-embossed crest merged with a wineglass silhouette. Rich, tactile, and unmistakably premium.",
          image:
            "https://images.unsplash.com/photo-1544179651-584443fa9c24?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — logo presentation"
        },
        {
          type: "colors",
          title: "Color Palette",
          description:
            "Deep burgundy, oak tan, and cream. Colors pulled straight from the barrel, the vine, and the tablecloth.",
          image:
            "https://images.unsplash.com/photo-1573322578331-2121440526e5?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — color palette"
        },
        {
          type: "typography",
          title: "Typography System",
          description:
            "A high-contrast Didone serif for the menu, paired with a clean sans for operational clarity.",
          image:
            "https://images.unsplash.com/photo-1509305982245-ff19291c7d5f?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — typography specimens"
        },
        {
          type: "patterns",
          title: "Brand Patterns",
          description:
            "Grape-leaf and barrel-stave motifs embossed on napkins, coasters, and wine labels.",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — brand patterns"
        },
        {
          type: "packaging",
          title: "Packaging & Applications",
          description:
            "Wine bottle labels, gift boxes, and the leather-bound wine list — each piece invites touch.",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — packaging and applications"
        },
        {
          type: "mockup",
          title: "Final Mockups",
          description:
            "Table settings, exterior signage, and the tasting room experience — Velvet & Vine as a destination.",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600&auto=format&fit=crop",
          imageAlt: "Velvet & Vine — final mockups"
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------ */
  /*  State                                                             */
  /* ------------------------------------------------------------------ */
  let currentProjectIndex = 0;
  let currentSlideIndex = 0;

  /* ------------------------------------------------------------------ */
  /*  DOM Elements                                                      */
  /* ------------------------------------------------------------------ */
  const carouselStage = document.getElementById("carouselStage");
  const projectIndicators = document.getElementById("projectIndicators");
  const slideCounter = document.getElementById("slideCounter");
  const btnProjPrev = document.getElementById("projPrev");
  const btnProjNext = document.getElementById("projNext");
  const btnSlidePrev = document.getElementById("slidePrev");
  const btnSlideNext = document.getElementById("slideNext");

  /* ------------------------------------------------------------------ */
  /*  Initialization                                                    */
  /* ------------------------------------------------------------------ */
  function init() {
    buildProjectIndicators();
    renderCarousel();
    setupEventListeners();
    setupMobileMenu();
    setupNavbarScroll();
    setupScrollReveal();
    setupYearFooter();
  }

  /* ------------------------------------------------------------------ */
  /*  Rendering                                                         */
  /* ------------------------------------------------------------------ */
  function buildProjectIndicators() {
    projectIndicators.innerHTML = "";
    projects.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `indicator ${idx === 0 ? "indicator--active" : ""}`;
      dot.setAttribute("aria-label", `Go to project ${idx + 1}`);
      dot.addEventListener("click", () => goToProject(idx));
      projectIndicators.appendChild(dot);
    });
  }

  function updateIndicators() {
    const dots = projectIndicators.querySelectorAll(".indicator");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("indicator--active", idx === currentProjectIndex);
    });
  }

  function renderCarousel() {
    const project = projects[currentProjectIndex];
    const slide = project.slides[currentSlideIndex];

    // Clear stage
    carouselStage.innerHTML = "";

    // Create slide element
    const slideEl = document.createElement("section");
    slideEl.className = "carousel-slide carousel-slide--active";
    slideEl.setAttribute("aria-label", `Slide ${currentSlideIndex + 1} of ${project.slides.length} — ${slide.title}`);

    const bgStyle = `border-left: 4px solid ${project.color}`;

    slideEl.innerHTML = `
      <div class="slide-content">
        <div class="slide-text">
          <span class="slide-kicker">${project.slug}</span>
          <h3 class="slide-title">${slide.title}</h3>
          <p class="slide-description">${slide.description}</p>
        </div>
        <div class="slide-visual" style="${bgStyle}">
          <div class="visual-frame">
            <img src="${slide.image}" alt="${slide.imageAlt}" class="slide-image" />
            <div class="visual-placeholder" aria-hidden="true">
              <div class="badge">IMG</div>
              <span>Project visual: ${slide.imageAlt}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    carouselStage.appendChild(slideEl);

    // Handle image load for fade-in
    const img = slideEl.querySelector(".slide-image");
    const placeholder = slideEl.querySelector(".visual-placeholder");
    img.onload = () => {
      img.classList.add("loaded");
      if (placeholder) placeholder.style.display = "none";
    };
    img.onerror = () => {
      // Keep placeholder if image fails
      img.style.display = "none";
    };

    // Update counter & nav state
    slideCounter.textContent = `${currentSlideIndex + 1} / ${project.slides.length}`;
    btnSlidePrev.disabled = currentSlideIndex === 0;
    btnSlideNext.disabled = currentSlideIndex === project.slides.length - 1;
    updateIndicators();
    updateProjectNav();
  }

  function updateProjectNav() {
    btnProjPrev.disabled = currentProjectIndex === 0;
    btnProjNext.disabled = currentProjectIndex === projects.length - 1;
  }

  /* ------------------------------------------------------------------ */
  /*  Navigation Actions                                                */
  /* ------------------------------------------------------------------ */
  function goToProject(index) {
    if (index < 0 || index >= projects.length) return;
    currentProjectIndex = index;
    currentSlideIndex = 0;
    renderCarousel();
  }

  function nextProject() {
    if (currentProjectIndex < projects.length - 1) {
      goToProject(currentProjectIndex + 1);
    }
  }

  function prevProject() {
    if (currentProjectIndex > 0) {
      goToProject(currentProjectIndex - 1);
    }
  }

  function nextSlide() {
    const project = projects[currentProjectIndex];
    if (currentSlideIndex < project.slides.length - 1) {
      currentSlideIndex++;
      renderCarousel();
    } else {
      nextProject();
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      renderCarousel();
    } else {
      prevProject();
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Event Listeners                                                   */
  /* ------------------------------------------------------------------ */
  function setupEventListeners() {
    btnProjPrev.addEventListener("click", prevProject);
    btnProjNext.addEventListener("click", nextProject);

    btnSlidePrev.addEventListener("click", prevSlide);
    btnSlideNext.addEventListener("click", nextSlide);

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    });

    // Touch swipe for carousel
    let touchStartX = 0;
    let touchEndX = 0;

    carouselStage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    carouselStage.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      },
      { passive: true }
    );

    function handleSwipe() {
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Mobile Menu                                                       */
  /* ------------------------------------------------------------------ */
  function setupMobileMenu() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav-menu");
    const links = document.querySelectorAll(".nav-link");

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Navbar Scroll Effect                                              */
  /* ------------------------------------------------------------------ */
  function setupNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Scroll Reveal Animation                                           */
  /* ------------------------------------------------------------------ */
  function setupScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Footer Year                                                       */
  /* ------------------------------------------------------------------ */
  function setupYearFooter() {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Boot                                                              */
  /* ------------------------------------------------------------------ */
  init();
})();