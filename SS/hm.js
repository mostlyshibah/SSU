const hamMenu = document.querySelector(".ham-menu");
const offScreenMenu = document.querySelector(".off-screen-menu");
const heroContent = document.querySelector(".hero-content");
const getInvolvedButtons = document.querySelector("#get-involved .cta-buttons");
const languageSelect = document.getElementById("language-select");

// ===== Hamburger Menu Toggle =====
hamMenu.addEventListener("click", () => {
  hamMenu.classList.toggle("active");
  offScreenMenu.classList.toggle("active");

  const menuIsOpen = offScreenMenu.classList.contains("active");

  // Hide hero text
  heroContent.style.opacity = menuIsOpen ? "0" : "1";
  heroContent.style.pointerEvents = menuIsOpen ? "none" : "auto";

  // Hide Get Involved buttons
  getInvolvedButtons.style.opacity = menuIsOpen ? "0" : "1";
  getInvolvedButtons.style.pointerEvents = menuIsOpen ? "none" : "auto";
});

// ===== Reset on Resize =====
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    hamMenu.classList.remove("active");
    offScreenMenu.classList.remove("active");
    heroContent.style.opacity = "1";
    heroContent.style.pointerEvents = "auto";
    getInvolvedButtons.style.opacity = "1";
    getInvolvedButtons.style.pointerEvents = "auto";
  }
});

// ===== Initialize on Page Load =====
window.addEventListener("load", () => {
  if (window.innerWidth >= 768) {
    hamMenu.classList.remove("active");
    offScreenMenu.classList.remove("active");
    heroContent.style.opacity = "1";
    heroContent.style.pointerEvents = "auto";
    getInvolvedButtons.style.opacity = "1";
    getInvolvedButtons.style.pointerEvents = "auto";
  }

  const savedLang = localStorage.getItem("lang") || "en";
  languageSelect.value = savedLang;
  switchLanguage(savedLang);
});

// ===== Translations =====
const translations = {
  en: {
    // nav
    navHome: "Home",
    navAbout: "About Us",
    navPrograms: "Programs",
    navInvolved: "Get Involved",
    navContact: "Contact",
    navDonate: "Donate",

    // hero
    heroTitle: "Growing Potential. Transforming Communities.",
    heroDesc: "Empowering Uganda's rural youth to lead change from within.",
    ourPrograms: "Our Programs",
    getInvolved: "Get Involved",

    // about / mission / vision
    about: "Who We Are",
    aboutParagraph: "Social Seed Uganda LTD is a youth-led NGO transforming rural communities from the inside out. We believe every person carries within them the seed of growth. By equipping youth with skills, mentorship, and leadership training, we empower them to lead change in their own communities.",
    mission: "Mission & Vision",
    missionText: "Mission: To cultivate youth and community potential through skills development, faith-driven mentoring, and inclusive engagement that leads to self-sustained, locally-led transformation.",
    visionTitle: "Vision:",
    visionText: "Empowering communities to flourish in every area of life through participatory, people-driven development.",

    // core values
    coreValues: "Core Values",
    valueHumility: "Humility",
    valueVision: "Purposeful Vision",
    valueUnity: "Unity",
    valueIntegrity: "Integrity",
    valueCompassion: "Compassion",

    // programs titles (short)
    programsTitle: "Our Programs",
    progEnv: "Environment & Sustainability",
    progEnvDesc: "We partner with rural communities to reduce deforestation and promote sustainable energy. We train and support locals to build energy-efficient stoves, run tree-nurseries, and create alternative fuel solutions — skills that become micro-businesses (stove-building, seedling sales, briquette production).",
    progEnvImpactLabel: "Impact:",
    progEnvImpact: "Lower tree cutting, reduced household fuel costs, improved health, and new income streams from selling stoves, seedlings and briquettes.",

    progSkill: "Education & Skilling",
    progSkillDesc: "Hands-on, competency-based training in carpentry, metal fabrication, bricklaying, soap-making, tailoring and more — including our bike-powered grinder innovation for local processing. Trainings include business modules so skills turn into paid work or start-ups.",
    progSkillImpactLabel: "Impact:",
    progSkillImpact: "Trainees gain employable skills or start small workshops, creating jobs and steady income inside their communities.",

    progAgri: "Agriculture & Food Security",
    progAgriDesc: "We introduce improved farming techniques, silage and feed production (including use of the bike grinder), post-harvest handling and small-livestock husbandry to increase productivity and value-add (peanut paste, dried goods).",
    progAgriImpactLabel: "Impact:",
    progAgriImpact: "Higher yields, year-round animal feed, stronger food security and surplus produce sold at markets for extra household income.",

    progCommTourism: "Community Tourism",
    progCommTourismDesc: "We help communities develop tourism products that bring visitors to the village — local craft clusters, cultural performances, homestays and market-ready artifacts. The focus is on creating tourist experiences that directly benefit artisans and households (not just guides).",
    progCommTourismImpactLabel: "Impact:",
    progCommTourismImpact: "New revenue streams for artisans, preservation of cultural heritage, and diversified local income via sales and experiences.",

    progEntre: "Entrepreneurship",
    progEntreDesc: "Business development support, cooperative formation, access to microfinance, market-linkage coaching, branding and digital sales training — everything needed to turn skills into scalable micro-businesses.",
    progEntreImpactLabel: "Impact:",
    progEntreImpact: "New small enterprises and co-ops that generate income, employ local people and connect village products to wider markets.",

    progLivelihoods: "Livelihoods",
    progLivelihoodsDesc: "Household-level livelihood projects such as soap-making, poultry & pig rearing, beekeeping, and small-scale processing. We provide starter kits, mentorship, and links to buyers to jumpstart sustainable income.",
    progLivelihoodsImpactLabel: "Impact:",
    progLivelihoodsImpact: "Stabilized household income, reduced vulnerability to shocks, and multiple small revenue sources per family.",

    progDigital: "Digital Economy & Financial Literacy",
    progDigitalDesc: "Training in mobile money, basic bookkeeping, digital marketing and online sales so youth and small businesses can reach paying customers beyond their immediate area.",
    progDigitalImpactLabel: "Impact:",
    progDigitalImpact: "Increased market reach, safer transactions, better savings, and more profitable small enterprises.",

    progWASH: "WASH",
    progWASHDesc: "Water, sanitation and hygiene education for schools and households, latrine support and hygiene clubs. We link better sanitation to productivity, reduced illness and improved school attendance.",
    progWASHImpactLabel: "Impact:",
    progWASHImpact: "Healthier communities, fewer sick days, stronger school attendance and lower healthcare costs — all supporting better income stability.",

    // get involved / footer / buttons
    getInvolvedText: "Be part of the transformation. Join us as a volunteer, partner, or supporter.",
    volunteerBtn: "Volunteer With Us",
    partnerBtn: "Partner With Us",
    contactBtn: "Contact Us",

    footerTitle: "Social Seed Uganda",
    footerParagraph: "We empower rural youth and communities through skills, sustainability, and innovation — transforming lives from the ground up.",
    quickLinks: "Quick Links",
    footerContact: "Contact Us"
  },

  fr: {
    // nav
    navHome: "Accueil",
    navAbout: "À propos de nous",
    navPrograms: "Programmes",
    navInvolved: "S'impliquer",
    navContact: "Contact",
    navDonate: "Faire un don",

    // hero
    heroTitle: "Faire grandir le potentiel. Transformer les communautés.",
    heroDesc: "Autonomiser la jeunesse rurale en Ouganda pour qu'elle mène le changement de l'intérieur.",
    ourPrograms: "Nos Programmes",
    getInvolved: "S'impliquer",

    // about / mission
    about: "Qui sommes-nous",
    aboutParagraph: "Social Seed Uganda LTD est une ONG dirigée par des jeunes qui transforme les communautés rurales de l'intérieur. Nous croyons que chaque personne porte en elle une graine de croissance. En dotant les jeunes de compétences, de mentorat et de formation au leadership, nous les préparons à devenir des agents de changement dans leurs propres communautés.",
    mission: "Mission et vision",
    missionText: "Mission : Cultiver le potentiel des jeunes et des communautés grâce au développement de compétences, au mentorat inspiré par la foi et à l'engagement inclusif conduisant à une transformation locale autonome.",
    visionTitle: "Vision :",
    visionText: "Donner aux communautés les moyens de prospérer dans tous les domaines de la vie grâce à un développement participatif et axé sur les personnes.",

    // values
    coreValues: "Valeurs fondamentales",
    valueHumility: "Humilité",
    valueVision: "Vision ciblée",
    valueUnity: "Unité",
    valueIntegrity: "Intégrité",
    valueCompassion: "Compassion",

    // programs
    programsTitle: "Nos Programmes",
    progEnv: "Environnement et Durabilité",
    progEnvDesc: "Nous travaillons avec les communautés rurales pour réduire la déforestation et promouvoir des sources d'énergie durables. Nous formons et soutenons les habitants à construire des foyers économes, gérer des pépinières d'arbres et produire des solutions de carburant alternatif — des activités transformables en petites entreprises (construction de foyers, vente de plants, fabrication de briquettes).",
    progEnvImpactLabel: "Impact :",
    progEnvImpact: "Moins d'abattage d'arbres, coûts énergétiques domestiques réduits, meilleure santé et nouvelles sources de revenus via la vente de foyers, plants et briquettes.",

    progSkill: "Éducation et Formation",
    progSkillDesc: "Formation pratique et basée sur les compétences en menuiserie, métallurgie, construction, fabrication de savon, couture et plus — incluant notre moulin à vélo pour la transformation locale. Les formations incluent des modules commerciaux pour transformer les compétences en emplois ou entreprises.",
    progSkillImpactLabel: "Impact :",
    progSkillImpact: "Les stagiaires acquièrent des compétences employables ou lancent de petits ateliers, créant des emplois et des revenus stables dans leurs communautés.",

    progAgri: "Agriculture et Sécurité Alimentaire",
    progAgriDesc: "Nous introduisons des techniques agricoles améliorées, la production d'ensilage et d'aliments (y compris l'utilisation du moulin à vélo), la gestion post-récolte et l'élevage extensif pour augmenter la productivité et la valeur ajoutée (beurre d'arachide, produits séchés).",
    progAgriImpactLabel: "Impact :",
    progAgriImpact: "Rendements supérieurs, alimentation animale toute l'année, meilleure sécurité alimentaire et surplus vendus sur les marchés pour accroître les revenus des ménages.",

    progCommTourism: "Tourisme Communautaire",
    progCommTourismDesc: "Nous aidons les communautés à développer des produits touristiques qui amènent les visiteurs au village — clusters d'artisanat, performances culturelles, hébergements chez l'habitant et objets prêts à la vente. L'objectif est de créer des expériences touristiques qui profitent directement aux artisans et aux ménages.",
    progCommTourismImpactLabel: "Impact :",
    progCommTourismImpact: "Nouvelles sources de revenus pour les artisans, préservation du patrimoine culturel et diversification des revenus locaux via ventes et expériences.",

    progEntre: "Entrepreneuriat",
    progEntreDesc: "Soutien au développement des entreprises, création de coopératives, accès au microcrédit, formation aux liens vers les marchés, branding et vente numérique — tout pour transformer des compétences en entreprises viables.",
    progEntreImpactLabel: "Impact :",
    progEntreImpact: "Nouvelles petites entreprises et coopératives qui génèrent des revenus, créent des emplois locaux et relient les produits du village à des marchés plus larges.",

    progLivelihoods: "Moyens de Subsistance",
    progLivelihoodsDesc: "Projets de subsistance au niveau des ménages comme la fabrication de savon, l'élevage de volailles et de porcs, l'apiculture et la transformation à petite échelle. Nous fournissons des kits de départ, mentorat et accès aux acheteurs.",
    progLivelihoodsImpactLabel: "Impact :",
    progLivelihoodsImpact: "Revenus ménagers stabilisés, vulnérabilité réduite face aux chocs et multiplication des sources de revenus pour les familles.",

    progDigital: "Économie Numérique et Littératie Financière",
    progDigitalDesc: "Formation au mobile money, comptabilité de base, marketing digital et ventes en ligne pour permettre aux jeunes et PME d'atteindre des clients payants au-delà de leur zone immédiate.",
    progDigitalImpactLabel: "Impact :",
    progDigitalImpact: "Portée du marché accrue, transactions plus sûres, meilleure épargne et entreprises locales plus rentables.",

    progWASH: "Hygiène et Assainissement (WASH)",
    progWASHDesc: "Éducation à l'eau, l'assainissement et l'hygiène pour les écoles et les ménages, soutien aux latrines et clubs d'hygiène. Nous relions une meilleure hygiène à la productivité, à la réduction des maladies et à l'amélioration de la scolarisation.",
    progWASHImpactLabel: "Impact :",
    progWASHImpact: "Communautés en meilleure santé, moins de journées perdues pour maladie, meilleure fréquentation scolaire et coûts de santé réduits, soutenant la stabilité des revenus.",

    // get involved / footer / buttons
getInvolvedText: "Faites partie de la transformation. Rejoignez-nous en tant que bénévole, partenaire ou soutien.",
volunteerBtn: "Bénévoler avec nous",
partnerBtn: "Devenez notre partenaire",
contactBtn: "Contactez-nous",

footerTitle: "Social Seed Uganda",
footerParagraph: "Nous donnons aux jeunes et aux communautés rurales les moyens de réussir grâce aux compétences, à la durabilité et à l'innovation — transformant les vies à partir de la base.",
quickLinks: "Liens rapides",
footerContact: "Contactez-nous"

  }
};



// hm.js
document.addEventListener("DOMContentLoaded", function () {
  const languageSelect = document.getElementById("language-select");
  const elements = document.querySelectorAll("[data-key]");

  const translations = {
    en: {
      // ===== NAV & FOOTER =====
      navHome: "Home",
      navAbout: "About Us",
      navPrograms: "Programs",
      navInvolved: "Get Involved",
      navContact: "Contact",
      navDonate: "Donate",

      footerTitle: "Social Seed Uganda",
      footerParagraph: "We empower rural youth and communities through skills, sustainability, and innovation — transforming lives from the ground up.",
      quickLinks: "Quick Links",
      footerContact: "Contact Us",

      // ===== INDEX PAGE =====
      heroTitle: "Growing Potential. Transforming Communities.",
      heroDesc: "Empowering Uganda's rural youth to lead change from within.",
      ourPrograms: "Our Programs",
      getInvolved: "Get Involved",
      getInvolvedText: "Be part of the transformation. Join us as a volunteer, partner, or supporter.",
      volunteerBtn: "Volunteer With Us",
      partnerBtn: "Partner With Us",
      contactBtn: "Contact Us",

      // ===== VOLUNTEER PAGE =====
      volunteerPageTitle: "Volunteer With Us | Social Seed Uganda",
      volunteerHeroTitle: "Be the Change — Volunteer With Us",
      volunteerHeroDesc: "From local projects to global connections, your time and skills can transform lives.",
      volunteerIntroTitle: "Why Volunteer With Social Seed Uganda?",
      volunteerIntroText: "Volunteering with us is more than giving time — it’s about growing together, building skills, and creating real change in rural communities.",
      volunteerOppTitle: "Opportunities",
      opp1: "🌿 Community Projects: Work on environment, agriculture, and education initiatives.",
      opp2: "🎓 High School & University Internships: From age 16 upwards, gain hands-on experience through community-based internships.",
      opp3: "🛠 Skills Training Support: Assist in workshops for carpentry, tailoring, digital literacy, and more.",
      opp4: "💻 Digital Volunteering: Help with social media, content creation, and online outreach.",
      volunteerCTA: "Ready to Make an Impact?",
      volunteerCTADesc: "Fill out our volunteer application form and start your journey with Social Seed Uganda.",
      applyNowBtn: "Apply Now"
    },

    fr: {
      // ===== NAV & FOOTER =====
      navHome: "Accueil",
      navAbout: "À propos",
      navPrograms: "Programmes",
      navInvolved: "S’impliquer",
      navContact: "Contact",
      navDonate: "Faire un don",

      footerTitle: "Social Seed Uganda",
      footerParagraph: "Nous autonomisons les jeunes et les communautés rurales grâce aux compétences, à la durabilité et à l’innovation — transformant les vies de bas en haut.",
      quickLinks: "Liens rapides",
      footerContact: "Contactez-nous",

      // ===== INDEX PAGE =====
      heroTitle: "Faire grandir le potentiel. Transformer les communautés.",
      heroDesc: "Donner aux jeunes ruraux d'Ouganda les moyens de diriger le changement de l'intérieur.",
      ourPrograms: "Nos Programmes",
      getInvolved: "S’impliquer",
      getInvolvedText: "Faites partie de la transformation. Rejoignez-nous comme bénévole, partenaire ou soutien.",
      volunteerBtn: "Bénévoler avec nous",
      partnerBtn: "Devenir partenaire",
      contactBtn: "Nous contacter",

      // ===== VOLUNTEER PAGE =====
      volunteerPageTitle: "Bénévoler avec nous | Social Seed Uganda",
      volunteerHeroTitle: "Soyez le changement — Bénévoler avec nous",
      volunteerHeroDesc: "Des projets locaux aux connexions mondiales, votre temps et vos compétences peuvent transformer des vies.",
      volunteerIntroTitle: "Pourquoi être bénévole avec Social Seed Uganda ?",
      volunteerIntroText: "Être bénévole avec nous, c’est plus que donner de son temps — c’est grandir ensemble, développer des compétences et créer un vrai changement dans les communautés rurales.",
      volunteerOppTitle: "Opportunités",
      opp1: "🌿 Projets communautaires : Travaillez sur l’environnement, l’agriculture et les initiatives éducatives.",
      opp2: "🎓 Stages pour lycéens et universitaires : Dès 16 ans, acquérez une expérience pratique grâce à des stages communautaires.",
      opp3: "🛠 Soutien à la formation : Aidez lors d’ateliers de menuiserie, couture, compétences numériques et plus encore.",
      opp4: "💻 Bénévolat numérique : Aidez aux réseaux sociaux, à la création de contenu et à la communication en ligne.",
      volunteerCTA: "Prêt à avoir un impact ?",
      volunteerCTADesc: "Remplissez notre formulaire de candidature pour commencer votre aventure avec Social Seed Uganda.",
      applyNowBtn: "Postuler maintenant"
    }
  };

  function setLanguage(lang) {
    elements.forEach(el => {
      const key = el.getAttribute("data-key");
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });
  }

  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
  });

  // Initial language
  setLanguage(languageSelect.value);
});



// ===== Language Switcher =====
function switchLanguage(lang) {
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  localStorage.setItem("lang", lang);
}

languageSelect.addEventListener("change", e => {
  switchLanguage(e.target.value);
});

