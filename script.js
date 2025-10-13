// Mobile menu toggle
const burger = document.getElementById("burger")
const menu = document.getElementById("menu")

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("show")

    // Animate burger icon
    const spans = burger.querySelectorAll("span")
    if (menu.classList.contains("show")) {
      spans[0].style.transform = "rotate(45deg) translateY(10px)"
      spans[1].style.opacity = "0"
      spans[2].style.transform = "rotate(-45deg) translateY(-10px)"
    } else {
      spans[0].style.transform = "none"
      spans[1].style.opacity = "1"
      spans[2].style.transform = "none"
    }
  })
}

// Close menu when clicking on a link
const links = document.querySelectorAll(".menu a")
links.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("show")

    // Reset burger icon
    const spans = burger.querySelectorAll("span")
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  })
})

// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.style.padding = "12px 0"
    navbar.style.boxShadow = "0 4px 16px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.padding = "20px 0"
    navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)"
  }

  lastScroll = currentScroll
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      const offsetTop = target.offsetTop - 80 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe service cards and other elements
document.querySelectorAll(".service-card, .about-content").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
  observer.observe(el)
})

// Translations for multi-language support
const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À Propos",
      services: "Services",
      team: "Notre Équipe",
    },
    hero: {
      badge: "Innovation • Excellence • Transformation",
      title1: "TRANSFORMEZ VOTRE",
      title2: "ENTREPRISE AVEC L'IA",
      subtitle:
        "Exploitez la puissance de l'intelligence artificielle pour rationaliser vos opérations et stimuler la croissance.",
      cta1: "Essai gratuit",
      cta2: "En savoir plus",
      stat1: "Projets réalisés",
      stat2: "Clients satisfaits",
      stat3: "Années d'expertise",
    },
    about: {
      label: "Qui sommes-nous",
      title: "À Propos d'EliteTech RIM",
      lead: "EliteTech RIM est une entreprise mauritanienne spécialisée dans les solutions logicielles innovantes et l'intelligence artificielle.",
      p1: "Nous accompagnons les entreprises et institutions dans leur transformation digitale en proposant des services de développement web, mobile, et des solutions d'IA sur mesure.",
      p2: "Notre équipe d'experts passionnés met son savoir-faire au service de votre réussite, en alliant créativité, technologie de pointe et excellence opérationnelle.",
      feature1: "Expertise technique avancée",
      feature2: "Solutions sur mesure",
      feature3: "Support continu",
      logoTagline: "Innovation • Excellence • Transformation",
    },
    team: {
      label: "Notre Équipe",
      title: "Rencontrez Notre Équipe",
      description: "Des experts passionnés dédiés à votre succès",
      role: "Membre de l'équipe",
    },
    services: {
      label: "Ce que nous faisons",
      title: "Nos Services",
      description: "Des solutions technologiques complètes pour propulser votre entreprise vers le futur",
      ai: {
        title: "Intelligence Artificielle",
        description:
          "Développement de modèles d'IA personnalisés, machine learning, traitement du langage naturel et vision par ordinateur pour automatiser et optimiser vos processus.",
        feature1: "Modèles prédictifs",
        feature2: "Chatbots intelligents",
        feature3: "Analyse de données",
      },
      web: {
        title: "Développement Web",
        description:
          "Création de sites web modernes, applications web performantes et plateformes e-commerce avec les dernières technologies pour une expérience utilisateur exceptionnelle.",
        feature1: "Sites responsives",
        feature2: "Applications web",
        feature3: "E-commerce",
      },
      mobile: {
        title: "Développement Mobile",
        description:
          "Applications mobiles natives et cross-platform pour iOS et Android, offrant performance, design intuitif et fonctionnalités avancées pour vos utilisateurs.",
        feature1: "Apps iOS & Android",
        feature2: "Design intuitif",
        feature3: "Performance optimale",
      },
      cloud: {
        title: "Cloud & DevOps",
        description:
          "Infrastructure cloud scalable, automatisation des déploiements, CI/CD et monitoring pour garantir la disponibilité et la performance de vos applications.",
        feature1: "Infrastructure cloud",
        feature2: "Automatisation",
        feature3: "Monitoring 24/7",
      },
    },
    contact: {
      location: "Nouakchott, Mauritanie",
    },
    footer: {
      tagline: "Votre partenaire pour l'innovation digitale en Mauritanie",
      navigation: "Navigation",
      contact: "Contact",
      copyright: "© 2025 EliteTech RIM. Tous droits réservés.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      team: "Our Team",
    },
    hero: {
      badge: "Innovation • Excellence • Transformation",
      title1: "TRANSFORM YOUR",
      title2: "BUSINESS WITH AI",
      subtitle: "Harness the power of artificial intelligence to streamline operations and drive growth.",
      cta1: "Start Free Trial",
      cta2: "Learn more",
      stat1: "Completed projects",
      stat2: "Satisfied clients",
      stat3: "Years of expertise",
    },
    about: {
      label: "Who we are",
      title: "About EliteTech RIM",
      lead: "EliteTech RIM is a Mauritanian company specializing in innovative software solutions and artificial intelligence.",
      p1: "We support companies and institutions in their digital transformation by offering web and mobile development services, and custom AI solutions.",
      p2: "Our team of passionate experts puts their expertise at the service of your success, combining creativity, cutting-edge technology and operational excellence.",
      feature1: "Advanced technical expertise",
      feature2: "Custom solutions",
      feature3: "Continuous support",
      logoTagline: "Innovation • Excellence • Transformation",
    },
    team: {
      label: "Our Team",
      title: "Meet Our Team",
      description: "Passionate experts dedicated to your success",
      role: "Team Member",
    },
    services: {
      label: "What we do",
      title: "Our Services",
      description: "Complete technological solutions to propel your business into the future",
      ai: {
        title: "Artificial Intelligence",
        description:
          "Development of custom AI models, machine learning, natural language processing and computer vision to automate and optimize your processes.",
        feature1: "Predictive models",
        feature2: "Intelligent chatbots",
        feature3: "Data analysis",
      },
      web: {
        title: "Web Development",
        description:
          "Creation of modern websites, high-performance web applications and e-commerce platforms with the latest technologies for an exceptional user experience.",
        feature1: "Responsive sites",
        feature2: "Web applications",
        feature3: "E-commerce",
      },
      mobile: {
        title: "Mobile Development",
        description:
          "Native and cross-platform mobile applications for iOS and Android, offering performance, intuitive design and advanced features for your users.",
        feature1: "iOS & Android apps",
        feature2: "Intuitive design",
        feature3: "Optimal performance",
      },
      cloud: {
        title: "Cloud & DevOps",
        description:
          "Scalable cloud infrastructure, deployment automation, CI/CD and monitoring to ensure the availability and performance of your applications.",
        feature1: "Cloud infrastructure",
        feature2: "Automation",
        feature3: "24/7 Monitoring",
      },
    },
    contact: {
      location: "Nouakchott, Mauritania",
    },
    footer: {
      tagline: "Your partner for digital innovation in Mauritania",
      navigation: "Navigation",
      contact: "Contact",
      copyright: "© 2025 EliteTech RIM. All rights reserved.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      team: "فريقنا",
    },
    hero: {
      badge: "ابتكار • تميز • تحول",
      title1: "حوّل عملك",
      title2: "بالذكاء الاصطناعي",
      subtitle: "استغل قوة الذكاء الاصطناعي لتبسيط العمليات ودفع النمو.",
      cta1: "ابدأ تجربة مجانية",
      cta2: "اعرف المزيد",
      stat1: "مشروع منجز",
      stat2: "عميل راضٍ",
      stat3: "سنوات من الخبرة",
    },
    about: {
      label: "من نحن",
      title: "عن EliteTech RIM",
      lead: "EliteTech RIM هي شركة موريتانية متخصصة في الحلول البرمجية المبتكرة والذكاء الاصطناعي.",
      p1: "نرافق الشركات والمؤسسات في تحولها الرقمي من خلال تقديم خدمات تطوير الويب والتطبيقات وحلول الذكاء الاصطناعي المخصصة.",
      p2: "يضع فريقنا من الخبراء المتحمسين خبرته في خدمة نجاحك، من خلال الجمع بين الإبداع والتكنولوجيا المتطورة والتميز التشغيلي.",
      feature1: "خبرة تقنية متقدمة",
      feature2: "حلول مخصصة",
      feature3: "دعم مستمر",
      logoTagline: "ابتكار • تميز • تحول",
    },
    team: {
      label: "فريقنا",
      title: "تعرف على فريقنا",
      description: "خبراء متحمسون مكرسون لنجاحك",
      role: "عضو الفريق",
    },
    services: {
      label: "ما نقدمه",
      title: "خدماتنا",
      description: "حلول تكنولوجية شاملة لدفع عملك نحو المستقبل",
      ai: {
        title: "الذكاء الاصطناعي",
        description:
          "تطوير نماذج ذكاء اصطناعي مخصصة، التعلم الآلي، معالجة اللغة الطبيعية والرؤية الحاسوبية لأتمتة وتحسين عملياتك.",
        feature1: "نماذج تنبؤية",
        feature2: "روبوتات محادثة ذكية",
        feature3: "تحليل البيانات",
      },
      web: {
        title: "تطوير الويب",
        description:
          "إنشاء مواقع ويب حديثة، تطبيقات ويب عالية الأداء ومنصات تجارة إلكترونية بأحدث التقنيات لتجربة مستخدم استثنائية.",
        feature1: "مواقع متجاوبة",
        feature2: "تطبيقات ويب",
        feature3: "التجارة الإلكترونية",
      },
      mobile: {
        title: "تطوير التطبيقات",
        description:
          "تطبيقات الهاتف المحمول الأصلية ومتعددة المنصات لنظامي iOS و Android، توفر الأداء والتصميم البديهي والميزات المتقدمة لمستخدميك.",
        feature1: "تطبيقات iOS و Android",
        feature2: "تصميم بديهي",
        feature3: "أداء مثالي",
      },
      cloud: {
        title: "السحابة و DevOps",
        description: "بنية تحتية سحابية قابلة للتطوير، أتمتة النشر، CI/CD والمراقبة لضمان توفر وأداء تطبيقاتك.",
        feature1: "بنية تحتية سحابية",
        feature2: "الأتمتة",
        feature3: "مراقبة 24/7",
      },
    },
    contact: {
      location: "نواكشوط، موريتانيا",
    },
    footer: {
      tagline: "شريكك للابتكار الرقمي في موريتانيا",
      navigation: "التنقل",
      contact: "اتصل بنا",
      copyright: "© 2025 EliteTech RIM. جميع الحقوق محفوظة.",
    },
  },
}

let currentLang = localStorage.getItem("language") || "fr"

function setLanguage(lang) {
  currentLang = lang
  localStorage.setItem("language", lang)

  document.documentElement.setAttribute("lang", lang)
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr")

  // Update all translatable elements
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n")
    const translation = getNestedTranslation(translations[lang], key)
    if (translation) {
      element.textContent = translation
    }
  })

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder")
    const translation = getNestedTranslation(translations[lang], key)
    if (translation) {
      element.placeholder = translation
    }
  })

  // Update active language button
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang)
  })

  console.log("[v0] Language changed to:", lang)
}

function getNestedTranslation(obj, path) {
  return path.split(".").reduce((current, key) => current?.[key], obj)
}

// Language button click handlers
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang")
    setLanguage(lang)
  })
})

// Initialize language on page load
setLanguage(currentLang)
