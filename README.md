# bonjour-a11y — Mini Landing (16/09)

Prototype pédagogique réalisé dans le cadre du **Léo Camp**.  
Objectif : créer une mini landing page **accessible**, **mobile-first** et **thème-aware**.

---

## 🚀 Objectifs pédagogiques (B1 → B5)

- [x] **B1** — Squelette sémantique : `header`, `nav`, `main`, `footer`, hero + CTA  
- [x] **B2** — Navigation clavier fluide : skip-link, focus order, `aria-current` dynamique  
- [x] **B4** — Micro-interactions accessibles : hover / focus / active, `aria-pressed`  
- [x] **B5** — Responsive mobile-first (320 → 1440) + tests VoiceOver OK  

---

## 🌱 Solutions intégrées

- **Dark / Light toggle** → persistant via `localStorage`, ARIA mis à jour dynamiquement  
- **Anti-flash blanc** → `html, body { background: var(--bg) !important; }`  
- **CTA “Commencer calmement”** → rôle bouton + `aria-pressed` + feedback texte  
- **Section ciblée** → `section:target` stylée sans casser le thème global  
- **Formulaire Contact** → harmonisé (tokens CSS, responsive, contrastes OK)  

---

## 🛠️ Stack

- **HTML5** — sémantique + ARIA  
- **CSS3** — design tokens, mobile-first, responsive  
- **JavaScript vanilla** — toggle thème, `aria-current`, CTA interactif  

---

## ▶️ Tester en local

1. Cloner le repo  
2. Ouvrir `index.html` dans ton navigateur  
3. Vérifier la console (`F12`) → tu dois voir :  

---

## 🌐 Déploiement

- Aller dans **Settings → Pages**  
- Source = `main` branch / root  
- Attendre le build GitHub Pages  
- URL générée automatiquement :  https://adriencf-dev.github.io/landing-bonjour-a11y/

© 2025 — *bonjour-a11y* — Prototype pédagogique du Léo Camp
