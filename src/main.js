import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from './lib/supabase.js';
import { initTranslations } from './translate.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * WHITE PRIME Architectural Logic Engine - Arabic RTL Version
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initTranslations();
  initCustomCursor();
  initThemeObserver();
  initScrollReveals();
  initServicesHover();
  initHeroReveal();
  initManifestoSVGAnimation();
  initGlobalKineticScroll();
  initPrinciplesHover();
  initFormHandler();
  initFAQ();
  initHeaderUserMenu();
  initMobileMenu();
  
  // Wait for assets to render before calculating anchor positions
  window.addEventListener('load', () => {
    initScrollPath();
    window.addEventListener('resize', initScrollPath);
  });
});

/**
 * 0. Preloader Screen setup
 */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.querySelector('.preloader-bar');
  if (!preloader || !bar) return;

  // Immediately animate the progress bar to 100% on start
  setTimeout(() => {
    bar.style.width = '100%';
  }, 100);

  // Once the page assets have fully loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('loaded');
      
      // Allow scroll and active custom cursors after preloader transitions out
      setTimeout(() => {
        document.body.classList.remove('preloader-active');
      }, 800);
    }, 1600); // Stagger to allow a luxurious progress transition feel
  });

  // Safe fallback to ensure the site is accessible even if assets hang
  setTimeout(() => {
    if (!preloader.classList.contains('loaded')) {
      preloader.classList.add('loaded');
      document.body.classList.remove('preloader-active');
    }
  }, 5000);
}

/**
 * 1. Custom Cursor setup
 */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.documentElement.classList.add('custom-cursor-active');
  }

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  const interactives = document.querySelectorAll('a, button, select, input, textarea, .service-item');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor-hover');
      const ring = cursor.querySelector('.cursor-ring');
      if (ring) {
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'var(--accent)';
        ring.style.backgroundColor = 'rgba(178, 144, 88, 0.08)';
      }
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor-hover');
      const ring = cursor.querySelector('.cursor-ring');
      if (ring) {
        ring.style.width = '100%';
        ring.style.height = '100%';
        ring.style.borderColor = 'var(--accent)';
        ring.style.backgroundColor = 'transparent';
      }
    });
  });
}




/**
 * 3. Theme Observer: Track scroll positions to toggle dark/light states dynamically
 */
function initThemeObserver() {
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section, footer');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const observerOptions = {
    root: null,
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const isDarkSection = entry.target.classList.contains('text-light') || entry.target.tagName.toLowerCase() === 'footer';
        if (isDarkSection) {
          document.body.classList.remove('text-light');
          document.body.classList.add('theme-dark-bg');
          document.body.style.backgroundColor = 'var(--bg-dark)';
          document.body.style.color = 'var(--white)';
          header.classList.add('text-light');
        } else {
          document.body.classList.add('text-light');
          document.body.classList.remove('theme-dark-bg');
          document.body.style.backgroundColor = 'var(--white)';
          document.body.style.color = 'var(--black)';
          header.classList.remove('text-light');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * 4. Scroll Reveal Observer for process nodes
 */
function initScrollReveals() {
  const revealSteps = document.querySelectorAll('.scroll-reveal-step');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    root: null,
    threshold: 0.25
  });

  revealSteps.forEach(step => revealObserver.observe(step));
}

/**
 * 5. Services Hover Preview Interactions
 */
const SERVICE_FILENAMES = {
  general: 'service_general.jpg',
  construction: 'service_construction.jpg',
  finishes: 'service_finishes.jpg',
  mep: 'service_mep.jpg',
  management: 'service_management.jpg',
  renovation: 'service_renovation.jpg'
};

const SERVICE_COORDS = {
  general: '[المواصفات: إدارة مقاولات للموقع الكلي]',
  construction: '[المواصفات: هياكل خرسانية وفولاذية]',
  finishes: '[المواصفات: كسوة جدران وتفاصيل تشطيب]',
  mep: '[المواصفات: تمديدات كهروميكانيكية متطورة]',
  management: '[المواصفات: تخطيط وتنسيق إداري للمخططات]',
  renovation: '[المواصفات: تدعيم إنشائي وترميم تراثي]'
};

function initServicesHover() {
  const serviceItems = document.querySelectorAll('.service-item');
  const previewHolders = document.querySelectorAll('.preview-img-holder');
  const filenameLabel = document.getElementById('preview-filename');
  const coordsLabel = document.getElementById('preview-coords');

  if (!serviceItems.length) return;

  serviceItems.forEach(item => {
    // Desktop Hover
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 768) return;
      const imgKey = item.getAttribute('data-image');
      if (!imgKey) return;
      
      previewHolders.forEach(holder => {
        if (holder.getAttribute('data-img') === imgKey) {
          holder.classList.add('active');
        } else {
          holder.classList.remove('active');
        }
      });

      if (filenameLabel) filenameLabel.textContent = `material_spec: ${SERVICE_FILENAMES[imgKey]}`;
      if (coordsLabel) coordsLabel.textContent = SERVICE_COORDS[imgKey];
    });

    // Mobile Click/Tap Accordion
    item.addEventListener('click', () => {
      if (window.innerWidth > 768) return;

      // Collapse other items
      serviceItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active-tap');
        }
      });

      item.classList.toggle('active-tap');
      let details = item.querySelector('.mobile-service-details');

      if (!details) {
        details = document.createElement('div');
        details.className = 'mobile-service-details';
        
        const imgKey = item.getAttribute('data-image');
        const desc = SERVICE_COORDS[imgKey] || '';
        
        // Retrieve compiled and hashed asset src directly from the desktop DOM elements
        const desktopImgEl = document.querySelector(`.preview-img-holder[data-img="${imgKey}"] img`);
        const imgUrl = desktopImgEl ? desktopImgEl.getAttribute('src') : '';

        details.innerHTML = `
          <p class="mobile-service-desc">${desc}</p>
          <img src="${imgUrl}" class="mobile-service-img" alt="${desc}">
        `;
        item.appendChild(details);
      }
    });
  });
}

/**
 * 6. Signature Interaction: Dynamic Architectural SVG Scroll-Line
 */
let linePathDotted = null;
let linePathActive = null;

function initScrollPath() {
  linePathDotted = document.getElementById('scroll-line-path');
  linePathActive = document.getElementById('scroll-line-path-active');

  if (!linePathDotted || !linePathActive) return;

  drawScrollPath();
  window.addEventListener('resize', drawScrollPath);
  window.addEventListener('scroll', updateScrollPathOffset);
}

function drawScrollPath() {
  const anchors = [
    document.getElementById('anchor-hero'),
    document.getElementById('anchor-about'),
    document.getElementById('anchor-manifesto'),
    document.getElementById('anchor-services'),
    document.getElementById('anchor-approach'),
    document.getElementById('anchor-faq')
  ].filter(Boolean);

  if (anchors.length < 2) return;

  const canvas = document.getElementById('scroll-path-canvas');
  const docWidth = document.documentElement.scrollWidth;
  const docHeight = document.documentElement.scrollHeight;

  // Calculate strict height restriction based on last anchor to prevent path stretching into the footer
  let canvasHeight = docHeight;
  if (anchors.length > 0) {
    const lastAnchor = anchors[anchors.length - 1];
    const lastRect = lastAnchor.getBoundingClientRect();
    const lastY = lastRect.top + window.scrollY + lastRect.height / 2;
    canvasHeight = Math.min(docHeight, Math.round(lastY + 150));
  }

  // Configure SVG canvas sizes
  canvas.setAttribute('width', docWidth);
  canvas.setAttribute('height', canvasHeight);
  canvas.style.width = docWidth + 'px';
  canvas.style.height = canvasHeight + 'px';

  let pathData = '';

  anchors.forEach((anchor, index) => {
    const rect = anchor.getBoundingClientRect();
    const x = rect.left + window.scrollX + rect.width / 2;
    const y = rect.top + window.scrollY + rect.height / 2;

    if (index === 0) {
      pathData += `M ${x} ${y}`;
    } else {
      pathData += ` L ${x} ${y}`;
    }
  });

  linePathDotted.setAttribute('d', pathData);
  linePathActive.setAttribute('d', pathData);

  // Lock initial offset
  const totalLength = linePathActive.getTotalLength();
  linePathActive.style.strokeDasharray = totalLength;
  
  updateScrollPathOffset();
}

function updateScrollPathOffset() {
  if (!linePathActive) return;
  const totalLength = linePathActive.getTotalLength();
  
  // Calculate viewport scroll ratio
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return;
  
  const scrollRatio = window.scrollY / maxScroll;
  
  // Draw the active line segment mapped directly to scroll percentage
  linePathActive.style.strokeDashoffset = totalLength * (1 - scrollRatio);
}

/**
 * 7. Field Report Form Submission Handler
 */
function initFormHandler() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('btn-submit-form');

  if (!form || !feedback) return;

  // Check active session on load to lock/unlock contact form
  async function checkContactFormAuth() {
    if (!supabase) {
      console.warn('Supabase is not configured. Bypassing form locking.');
      return;
    }
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // Disable form inputs
        const inputs = form.querySelectorAll('input, select, textarea, button');
        inputs.forEach(el => el.disabled = true);

        // Make form container relative
        form.style.position = 'relative';

        // Create overlay element
        const overlay = document.createElement('div');
        overlay.className = 'auth-required-overlay';
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.right = '0';
        overlay.style.bottom = '0';
        overlay.style.backgroundColor = 'rgba(26, 26, 23, 0.95)';
        overlay.style.border = '1px solid var(--accent)';
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.textAlign = 'center';
        overlay.style.padding = '2rem';
        overlay.style.boxSizing = 'border-box';
        overlay.style.zIndex = '100';

        overlay.innerHTML = `
          <span style="font-size: 2.5rem; margin-bottom: 1rem;">🔒</span>
          <h3 style="color: #FFFFFF; font-weight: 800; margin: 0 0 0.5rem 0; font-size: 1.25rem;">بوابة طلب المشاريع مقفلة</h3>
          <p style="color: var(--color-text-dim); font-size: 0.9rem; max-width: 320px; line-height: 1.5; margin: 0 0 1.5rem 0;">
            يرجى تسجيل الدخول إلى حسابك أو إنشاء حساب جديد لتتمكن من تقديم وطلب مشاريع هندسية جديدة.
          </p>
          <a href="/login.html" class="form-submit-btn" style="text-decoration: none; padding: 0.75rem 2rem; display: inline-block; width: auto; font-weight: 600; text-align: center;">
            تسجيل الدخول / إنشاء حساب
          </a>
        `;

        form.appendChild(overlay);
      }
    } catch (err) {
      console.error('Failed to verify session for form locking:', err);
    }
  }

  // Run check on load
  checkContactFormAuth();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const client = document.getElementById('input-client').value;
    const email = document.getElementById('input-email').value;
    const phone = document.getElementById('input-phone').value;
    const scope = document.getElementById('input-scope').value;
    const brief = document.getElementById('input-brief').value;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `جاري الإرسال...`;
    feedback.style.display = 'block';
    feedback.style.color = 'var(--white)';
    feedback.textContent = 'جاري إرسال طلبك إلى المكتب الهندسي وتسجيله...';

    if (!supabase) {
      feedback.style.color = '#ff6b6b';
      feedback.textContent = 'بوابة الاتصال غير مهيأة حالياً. يرجى تهيئة متغيرات البيئة لـ Supabase في Vercel.';
      submitBtn.innerHTML = `فشل الإرسال`;
      submitBtn.disabled = false;
      return;
    }
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        feedback.style.color = '#ff6b6b';
        feedback.textContent = 'يرجى تسجيل الدخول أولاً لتتمكن من تقديم طلب مشروع.';
        submitBtn.innerHTML = `فشل الإرسال`;
        submitBtn.disabled = false;
        return;
      }

      const clientId = session.user.id;

      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            client_name: client,
            email: email,
            phone_number: phone,
            scope: scope,
            brief: brief,
            client_id: clientId,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      feedback.style.color = '#B29058'; /* Gold */
      feedback.textContent = `نشكرك على اهتمامك بـ وايت برايم. تم تسجيل طلبك بنجاح في سجلاتنا وسيتم التواصل معك قريباً.`;
      submitBtn.innerHTML = `تم الإرسال بنجاح`;
      form.reset();

    } catch (err) {
      console.error('Supabase submission error:', err);
      feedback.style.color = '#ff6b6b'; /* Red */
      feedback.textContent = `فشل الإرسال: ${err.message || 'يرجى التحقق من اتصالك بالإنترنت وإعدادات البوابة.'}`;
      submitBtn.innerHTML = `فشل الإرسال`;
      submitBtn.disabled = false;
    }

    setTimeout(() => {
      feedback.style.display = 'none';
      submitBtn.disabled = false;
      submitBtn.innerHTML = `إرسال الطلب <span class="btn-arrow">←</span>`;
    }, 6000);
  });
}

/**
 * 7.5. FAQ Accordion Handler
 */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const wrapper = item.querySelector('.faq-answer-wrapper');
    const answer = item.querySelector('.faq-answer');
    
    if (!trigger || !wrapper || !answer) return;
    
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      
      // Close all other FAQ items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer-wrapper').style.maxHeight = '0';
        }
      });
      
      // Toggle active state
      if (isOpen) {
        item.classList.remove('active');
        wrapper.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        wrapper.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

function initHeroReveal() {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (isReduced) {
    gsap.set(".hero-title-wrapper", { opacity: 1 });
    gsap.set([".stagger-eyebrow", ".stagger-title", ".stagger-subtitle"], { translateY: "0%" });
    return;
  }

  // 1. Core Typography Entrance Animations
  gsap.to(".hero-title-wrapper", {
    opacity: 1,
    duration: 1.0,
    ease: "power2.out"
  });

  gsap.to(".stagger-eyebrow", {
    translateY: "0%",
    duration: 0.8,
    delay: 0.2,
    ease: "power2.out"
  });

  gsap.to(".stagger-title", {
    translateY: "0%",
    stagger: 0.15,
    duration: 1.0,
    delay: 0.3,
    ease: "power3.out"
  });

  gsap.to(".stagger-subtitle", {
    translateY: "0%",
    duration: 0.8,
    delay: 0.6,
    ease: "power2.out"
  });

  // Fade and slide up the architectural exhibit block wrapper
  gsap.from(".hero-exhibit-block", {
    opacity: 0,
    y: 40,
    duration: 1.2,
    delay: 0.4,
    ease: "power3.out"
  });

  // Setup animated line-drawing for the isometric structural SVG paths
  const svgLines = document.querySelectorAll('.hero-exhibit-frame .draw-line');
  svgLines.forEach(line => {
    let len = 0;
    if (line.tagName.toLowerCase() === 'line') {
      const x1 = parseFloat(line.getAttribute('x1') || 0);
      const y1 = parseFloat(line.getAttribute('y1') || 0);
      const x2 = parseFloat(line.getAttribute('x2') || 0);
      const y2 = parseFloat(line.getAttribute('y2') || 0);
      len = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    } else if (line.getTotalLength) {
      len = line.getTotalLength();
    } else {
      len = 300;
    }
    
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
    
    gsap.to(line, {
      strokeDashoffset: 0,
      duration: 2.0,
      delay: 0.7,
      ease: "power2.out"
    });
  });

  // Scroll-driven assembly timeline for the isometric structural layers & Hero fade-out
  let mm = gsap.matchMedia();

  mm.add({
    isDesktop: "(min-width: 769px)",
    isMobile: "(max-width: 768px)"
  }, (context) => {
    let { isDesktop } = context.conditions;

    gsap.timeline({
      scrollTrigger: {
        trigger: "#prologue",
        start: "top top",
        end: isDesktop ? "+=120%" : "+=70%", // Shorter scroll duration on mobile
        pin: isDesktop,     // Pin ONLY on desktop!
        scrub: isDesktop ? 1 : 0.2,      // Responsive scrub on mobile to feel light
        anticipatePin: isDesktop ? 1 : 0
      }
    })
    // Slide layers DOWN step-by-step to stack and assemble onto the foundation
    .to("#iso-layer-floor-1", { y: 25, ease: "power2.inOut" }, 0)
    .to("#iso-layer-floor-2", { y: 60, ease: "power2.inOut" }, 0.15) // Staggered overlap
    .to("#iso-layer-roof", { y: 95, ease: "power2.inOut" }, 0.3)
    // Parallax fade-out lag using fromTo to explicitly lock opacity: 1 and y: 0 at scroll start, preventing race conditions
    .fromTo(".hero-title-wrapper", 
      { y: 0, opacity: 1 }, 
      { y: -80, opacity: 0, ease: "power1.inOut" }, 
      0.1
    )
    .fromTo(".site-header", 
      { y: 0, opacity: 1 }, 
      { y: -20, opacity: 0, ease: "power1.inOut" }, 
      0.1
    );
  });
}

/**
 * 9. Manifesto Abstract Structural SVG Line Drawing (GSAP)
 */
function initManifestoSVGAnimation() {
  const lines = [
    document.getElementById('struct-line-1'),
    document.getElementById('struct-line-2'),
    document.getElementById('struct-line-3'),
    document.getElementById('struct-line-4')
  ];
  
  if (!lines[0]) return;

  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReduced) {
    lines.forEach(line => {
      line.style.strokeDashoffset = 0;
    });
    return;
  }

  // Setup initial stroke dash offsets by calculating direct linear vector lengths
  lines.forEach(line => {
    const x1 = parseFloat(line.getAttribute('x1') || 0);
    const y1 = parseFloat(line.getAttribute('y1') || 0);
    const x2 = parseFloat(line.getAttribute('x2') || 0);
    const y2 = parseFloat(line.getAttribute('y2') || 0);
    const len = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
  });

  // Create smooth scroll-driven line-drawing progression
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#manifesto",
      start: "top 80%", // starts when manifesto enters 80% height
      end: "bottom 30%",
      scrub: 1
    }
  });

  // Draw vertical lines first, then horizontal lines sequentially/staggered
  tl.to("#struct-line-1", { strokeDashoffset: 0, ease: "power1.inOut" })
    .to("#struct-line-2", { strokeDashoffset: 0, ease: "power1.inOut" }, "-=0.5")
    .to("#struct-line-3", { strokeDashoffset: 0, ease: "power1.inOut" }, "-=0.3")
    .to("#struct-line-4", { strokeDashoffset: 0, ease: "power1.inOut" }, "-=0.5");
}

/**
 * 9. Global Interactive Kinetic Scroll - Parallax and Scroll Reveals
 */
function initGlobalKineticScroll() {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReduced) return;

  // A. Global Reveal on Scroll for headings and body copy
  const revealTargets = document.querySelectorAll(
    '.about-heading, .about-subtext, .about-text-content p, .value-card, ' +
    '#manifesto .editorial-heading, .manifesto-paragraph, ' +
    '.services-header, .service-item, ' +
    '.approach-headline, ' +
    '.faq-section .section-title, .faq-item, ' +
    '.foundry-section .editorial-heading, .foundry-section .editorial-lead, .contact-item, .field-report-form'
  );

  revealTargets.forEach(el => {
    // Skip Hero elements as they reveal on load
    if (el.closest('#prologue')) return;

    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%", // triggers when element top is 88% from top of viewport
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 20, // gentle vertical slide upward
      duration: 0.9,
      ease: "power2.out"
    });
  });

  // B. Staggered Parallax on Background Grid Guidelines
  const guideLines = document.querySelectorAll('.guide-line-v');
  guideLines.forEach((line, index) => {
    // Alternate directions and adjust speed factors for deep spatial parallax
    const direction = index % 2 === 0 ? 1 : -1;
    const speed = direction * (15 + (index * 12));

    gsap.to(line, {
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
      },
      y: speed,
      ease: "none"
    });
  });

  // C. Parallax Image Translations inside Exhibit Frames
  const parallaxImages = document.querySelectorAll('.full-exhibit-img, .exhibit-img, .preview-img');
  parallaxImages.forEach(img => {
    gsap.to(img, {
      scrollTrigger: {
        trigger: img.parentNode,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      yPercent: -10, // smooth translation inside overflow-hidden parent mask
      ease: "none"
    });
  });
}

/**
 * 10. Standards Section (Why Us) Interactive Tap Reveal for touch devices
 */
function initPrinciplesHover() {
  const items = document.querySelectorAll('.principle-item');
  if (!items.length) return;

  items.forEach(item => {
    item.addEventListener('click', (e) => {
      // Toggle active states for touch screens
      const isAlreadyHovered = item.classList.contains('hovered');
      
      items.forEach(otherItem => {
        otherItem.classList.remove('hovered');
      });
      
      if (!isAlreadyHovered) {
        item.classList.add('hovered');
      }
    });
  });

  // Reset when tapping outside the grid
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.principles-typography-grid')) {
      items.forEach(item => item.classList.remove('hovered'));
    }
  });
}

/**
 * 11. Header User Menu Dropdown & Session checking
 */
async function initHeaderUserMenu() {
  const trigger = document.querySelector('.nav-user-trigger');
  const triggerText = document.querySelector('.user-trigger-text');
  const dropdown = document.getElementById('header-user-dropdown');
  const headerUsername = document.getElementById('header-username');
  const logoutBtn = document.getElementById('header-btn-logout');

  if (!trigger) return;

  if (!supabase) {
    console.warn('Supabase is not configured. User menu dropdown disabled.');
    return;
  }

  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;

    if (session) {
      const user = session.user;
      const metadata = user.user_metadata || {};
      const firstName = metadata.first_name || '';
      
      // 1. Change trigger text to "حسابي"
      if (triggerText) {
        triggerText.textContent = 'حسابي';
      }
      
      // 2. Set username in dropdown
      if (headerUsername) {
        const lastName = metadata.last_name || '';
        headerUsername.textContent = `${firstName} ${lastName}`.trim() || 'شريك وايت برايم';
      }
      // 3. Handle trigger click to toggle dropdown (prevent redirect to login.html)
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (dropdown) {
          dropdown.classList.toggle('active');
        }
      });

      // 4. Click outside to close dropdown
      document.addEventListener('click', (e) => {
        if (dropdown && !e.target.closest('#header-user-menu')) {
          dropdown.classList.remove('active');
        }
      });

      // 5. Handle Logout
      if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
          e.preventDefault();
          logoutBtn.innerHTML = 'جاري الخروج...';
          await supabase.auth.signOut();
          window.location.reload();
        });
      }
    }
  } catch (err) {
    console.error('Header session initialization error:', err);
  }
}

/**
 * 12. Premium Mobile Hamburger Overlay Navigation
 */
function initMobileMenu() {
  const menuTrigger = document.getElementById('mobile-menu-trigger');
  const menuClose = document.getElementById('mobile-menu-close');
  const menuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuTrigger || !menuOverlay) return;

  function openMenu() {
    menuTrigger.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menuTrigger.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuTrigger.addEventListener('click', () => {
    if (menuOverlay.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

