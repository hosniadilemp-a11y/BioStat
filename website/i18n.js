/* ==========================================================================
   Biostatistiques Appliquées & Modélisation — M2 Biochimie (UMBB)
   Moteur Internationalisation Bilingue (Français / English)
   ========================================================================== */
(function () {
  'use strict';

  const I18N = {
    fr: {
      meta: {
        indexTitle: "Biostatistiques Appliquées & Modélisation | Master 2 Biochimie — Dr. Sarra BENMOUMOU-HOSNI",
        indexDesc: "Portail officiel du cours de Biostatistiques Appliquées et Modélisation du Vivant (Master 2 Biochimie, UMBB). Diapositives Beamer, Polycopiés, TD, TP Python/Jupyter et Datasets par Dr. Sarra BENMOUMOU-HOSNI.",
        simTitle: "Laboratoire Virtuel & Simulateurs par Chapitre — Biostatistiques M2 UMBB",
        simDesc: "Plateforme interactive de simulation biostatistique pour le Master 2 Biochimie. Manipulez les lois de probabilités, tests diagnostiques ELISA, théorèmes limites et modèles ANOVA factoriels."
      },
      ui: {
        // Navbar
        navBrandTitle: "Biostatistiques",
        navBrandSub: "M2 Biochimie • UMBB",
        navHome: "Accueil",
        navProgram: "Programme & Piliers",
        navSimCh0: '<i class="fas fa-flask"></i> Simulateur Ch. 0',
        navDownloads: "Téléchargements",
        navTpGuide: "Guide des TP",
        navGallery: "Galerie HD",
        navTeacher: "Enseignante",
        mobHome: '<i class="fas fa-home"></i> Accueil',
        mobProgram: '<i class="fas fa-graduation-cap"></i> Programme & Piliers',
        mobSim: '<i class="fas fa-flask"></i> Simulateur Interactif (Ch. 0)',
        mobDownloads: '<i class="fas fa-cloud-download-alt"></i> Téléchargements',
        mobTpGuide: '<i class="fab fa-python"></i> Guide des TP Python',
        mobGallery: '<i class="fas fa-chart-area"></i> Galerie des 13 Figures HD',
        themeToggleTitle: "Basculer Mode Clair / Sombre",
        langToggleTitle: "Changer de langue (Français / English)",

        // Hero
        heroPill: '<i class="fas fa-microscope"></i> Master 2 Biochimie Appliquée • Semestre 3',
        heroTitle: 'Biostatistiques & <span>Modélisation du Vivant</span>',
        heroDesc: 'Une formation universitaire d\'excellence conçue spécifiquement pour les étudiants et chercheurs en biologie, biochimie et biotechnologie, <strong>sans prérequis informatique</strong>. De l\'expérimentation animale et l\'étalonnage analytique jusqu\'à la classification omique sous Python.',
        teacherRoleShort: "Enseignante-Chercheuse en Biostatistiques & Bio-informatique",
        teacherAffilShort: "<strong>Faculté des Sciences • Université M'Hamed Bougara de Boumerdès (UMBB)</strong>",
        heroBtnDl: '<i class="fas fa-cloud-download-alt"></i> Hub de Téléchargement',
        heroBtnTp: '<i class="fab fa-python"></i> Lancer les TP Python',
        heroBtnGal: '<i class="fas fa-chart-line"></i> Galerie des Figures HD',
        statCoursesLbl: "Chapitres Magistraux (Slides 16:9)",
        statTdLbl: "Séries de TD (8 Fascicules d'Exercices A4)",
        statTpLbl: "Notebooks Interactifs (.ipynb)",
        statDataLbl: "Jeux de Données CSV Réalistes",

        // Programme & Pillars
        progTag: "Syllabus Universitaire Structuré",
        progTitle: "Parcours Pédagogique Complet",
        progSub: "Une progression didactique rigoureuse articulée autour de 3 grands piliers thématiques, ancrée dans des cas d'étude réels de laboratoire biomédical.",
        p1Badge: '<i class="fas fa-layer-group"></i> Pilier I',
        p1Title: "Fondements, Distribution & Expérimentations Factorielles",
        p1Sub: "Maîtriser la variabilité biologique, l'interaction statistique et la structure hiérarchique des bioprocédés.",
        p2Badge: '<i class="fas fa-wave-square"></i> Pilier II',
        p2Title: "Modélisation, Étalonnage & Cinétique Biochimique",
        p2Sub: "Passer des droites d'étalonnage quantitatives aux cinétiques enzymatiques réelles et modèles logistiques.",
        p3Badge: '<i class="fas fa-project-diagram"></i> Pilier III',
        p3Title: "Exploration Multivariée, Typologies & Rigueur Scientifique",
        p3Sub: "Explorer les cohortes omiques par ACP/CAH et planifier des essais conformes aux normes internationales.",

        // Micro-buttons
        microPoly: '<i class="fas fa-book-open"></i> Polycopié',
        microSlides: '<i class="fas fa-file-pdf"></i> Diapos',
        microTd: '<i class="fas fa-pencil-alt"></i> TD',
        microGuide: '<i class="fas fa-book"></i> Guide',
        microPca: '<i class="fas fa-compass"></i> Simulateur ACP',

        // Chapters in Syllabus
        ch00Badge: "Chapitre 00",
        ch00App: '<i class="fas fa-vial"></i> Albumine Sérique',
        ch00Title: "Généralités, Probabilités & Démarche Biostatistique",
        ch00Desc: "Variabilité du vivant, typologie des variables, moyenne vs médiane, variance et Bessel ($n-1$), SD vs SEM, IQR et Boxplots de Tukey, probabilités et Théorème de Bayes (Se, Sp, VPP, VPN), lois Binomiale/Poisson/Normale, Théorème Central Limite (TCL), tests d'hypothèses ($\\alpha, \\beta, p$-value, taille d'effet) et arbre décisionnel.",
        ch00T1: "Probabilités & Bayes", ch00T2: "Lois Discrètes & TCL", ch00T3: "SD vs SEM & Boxplot", ch00T4: "Arbre Décisionnel",

        ch01Badge: "Chapitre 01",
        ch01App: '<i class="fas fa-fire-alt"></i> Stress Oxydatif (MDA)',
        ch01Title: "ANOVA à Deux Facteurs Croisés & Analyse des Interactions",
        ch01Desc: "Plans factoriels complets ($I \\times J$), effets principaux, synergie vs antagonisme, décomposition exhaustive des sommes de carrés ($SS_A, SS_B, SS_{AB}, SS_{\\text{res}}$), carrés moyens ($MS$), statistique $F$, analyse des effets simples et tests post-hoc de Tukey et Dunnett.",
        ch01T1: "Plans Factoriels", ch01T2: "Synergie & Antagonisme", ch01T3: "Décomposition SS & MS", ch01T4: "Tukey HSD & Dunnett",

        ch02Badge: "Chapitre 02",
        ch02App: '<i class="fas fa-industry"></i> Insuline Recombinante',
        ch02Title: "ANOVA Hiérarchisée (Nested ANOVA)",
        ch02Desc: "Facteurs emboîtés ($B \\subset A$), prévention absolue de la pseudoréplication biologique, choix du bon dénominateur $F$ et composantes de variance de bioproduction.",
        ch02T1: "Facteurs Emboîtés", ch02T2: "Pseudoréplication", ch02T3: "Variance Cuves",

        ch03Badge: "Chapitre 03",
        ch03App: '<i class="fas fa-flask"></i> Dosage Bradford (BSA)',
        ch03Title: "Corrélation & Régression Linéaire",
        ch03Desc: "Moindres Carrés Ordinaires (MCO), corrélation de Pearson, analyse des résidus, estimation d'inconnue avec IC et calcul rigoureux des limites LOD/LOQ (ICH Q2).",
        ch03T1: "Gamme Étalon", ch03T2: "Diagnostic Résidus", ch03T3: "LOD & LOQ",

        ch04Badge: "Chapitre 04",
        ch04App: '<i class="fas fa-dna"></i> Phosphatase & ELISA',
        ch04Title: "Régression Non Linéaire en Biochimie",
        ch04Desc: "Réfutation de Lineweaver-Burk, ajustement direct NLLS (Levenberg-Marquardt), modèle de Michaelis-Menten, équation de Hill et courbe logistique 4PL pour ELISA.",
        ch04T1: "Michaelis-Menten", ch04T2: "Allostérie Hill", ch04T3: "Modèle 4PL",

        ch05Badge: "Chapitre 05",
        ch05App: '<i class="fas fa-heartbeat"></i> Métabolomique NASH',
        ch05Title: "Analyse en Composantes Principales (ACP)",
        ch05Desc: "Réduction de dimension en biologie omique, centrage-réduction obligatoire ($Z$-score), cercle des corrélations et cartographie diagnostique des patients.",
        ch05T1: "ACP Normée", ch05T2: "Cercle Corrélations", ch05T3: "Plan Factoriel",

        ch06Badge: "Chapitre 06",
        ch06App: '<i class="fas fa-bacterium"></i> Typage BMR',
        ch06Title: "Classification Hiérarchique (CAH)",
        ch06Desc: "Distances euclidienne et Manhattan, saut d'inertie de Ward, tracé du dendrogramme, coupure optimale et lecture critique des clustermaps (heatmaps).",
        ch06T1: "Critère de Ward", ch06T2: "Dendrogramme", ch06T3: "Clustermap",

        ch07Badge: "Chapitre 07",
        ch07App: '<i class="fas fa-award"></i> Normes SAMPL & ARRIVE',
        ch07Title: "Interprétation, DoE & Bonnes Pratiques",
        ch07Desc: "Calcul de puissance statistique ($1-\\beta$), dimensionnement éthique de l'échantillon (3R), éradication du p-hacking et rédaction selon les standards internationaux.",
        ch07T1: "Puissance (1-β)", ch07T2: "Taille Échantillon", ch07T3: "Éthique 3R",

        // Simulator Section (shared between index.html and simulateurs.html)
        simTag: '<i class="fas fa-flask"></i> Laboratoire Virtuel & Exploration Dynamique',
        simTitle: "Simulateur Interactif des Concepts Fondamentaux",
        simSub: "Manipulez en temps réel les paramètres biostatistiques du Chapitre 0 : asymétrie, variabilité biologique vs précision de mesure, détection d'outliers, théorème de Bayes, loi normale, convergence du TCL, intervalles de confiance et puissance des tests d'hypothèses.",
        simOpenHubBtn: '<i class="fas fa-laptop-code"></i> Ouvrir le Hub Plein Écran de Tous les Simulateurs (Ch. 0, Ch. 1 ANOVA & Ch. 5 ACP) <i class="fas fa-arrow-right"></i>',
        simTab1: '<i class="fas fa-chart-area"></i> 1. Moyenne vs Médiane',
        simTab2: '<i class="fas fa-arrows-alt-h"></i> 2. SD vs SEM',
        simTab3: '<i class="fas fa-box-open"></i> 3. Boxplot & Outliers',
        simTab4: '<i class="fas fa-vial"></i> 4. Bayes & Test ELISA',
        simTab5: '<i class="fas fa-bell"></i> 5. Loi Normale (Taille & Biomarqueurs)',
        simTab6: '<i class="fas fa-compress-arrows-alt"></i> 6. Théorème Central Limite (Animé)',
        simTab7: '<i class="fas fa-tasks"></i> 7. Intervalles de Confiance',
        simTab8: '<i class="fas fa-balance-scale"></i> 8. Tests d\'Hypothèses',

        // Sim Panel 1
        sim1CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres & Échantillonnage',
        sim1SkewLbl: "Asymétrie Positive (Skewness)",
        sim1NLbl: "Taille Échantillon ($N$) — Loi des Grands Nombres",
        sim1OutLbl: "Injection d'Outlier Extrême",
        sim1ResampleBtn: '<i class="fas fa-dice"></i> Prélever un Nouvel Échantillon',
        sim1PresetsTitle: "Scénarios Biologiques Types",
        sim1PreNorm: '<i class="fas fa-check-circle"></i> Symétrique',
        sim1PreSkew: '<i class="fas fa-fire"></i> Dosage Cytokines',
        sim1PreOut: '<i class="fas fa-exclamation-triangle"></i> Hémolyse Accidentelle',
        sim1MPop: "Vraie Moyenne Pop. ($\\mu$)",
        sim1MMean: "Moyenne Échantillon ($\\bar{x}$)",
        sim1MMed: "Médiane Échantillon (Robuste)",
        sim1MErr: "Erreur $|\\bar{x} - \\mu|$ (Convergence)",
        sim1InsTitle: '<i class="fas fa-microscope"></i> Interprétation : Loi des Grands Nombres & Résistance aux Outliers',
        sim1InsDesc: 'La <strong>Vraie Moyenne biologique ($\\mu$)</strong> en or est fixe. Pour un petit effectif ($N=5$), la moyenne de l\'échantillon ($\\bar{x}$, en rouge) fluctue fortement. À mesure que vous augmentez $N$ vers $100$ ou $500$, <strong>$\\bar{x}$ converge infailliblement vers $\\mu$</strong> (Loi des Grands Nombres). Observez aussi l\'impact d\'un outlier : la moyenne $\\bar{x}$ est immédiatement aspirée vers la droite, tandis que la médiane reste impassible.',

        // Sim Panel 2
        sim2CtrlTitle: '<i class="fas fa-sliders-h"></i> Échantillonnage & Variabilité',
        sim2NLbl: "Taille de l'Échantillon ($N$)",
        sim2SigLbl: "Écart-Type Biologique ($SD = \\sigma$)",
        sim2MSd: "Écart-Type ($SD$)",
        sim2MSem: "Erreur Standard ($SEM$)",
        sim2MShrink: "Facteur de Réduction ($1/\\sqrt{N}$)",
        sim2InsTitle: '<i class="fas fa-microscope"></i> Interprétation Fondamentale : Ne Jamais Confondre !',
        sim2InsDesc: '<strong>L\'écart-type ($SD$)</strong> quantifie la dispersion biologique intrinsèque entre les individus ; il ne diminue pas lorsque $N$ augmente. <strong>L\'erreur standard ($SEM = SD/\\sqrt{N}$)</strong> quantifie l\'incertitude sur l\'estimation de la moyenne. Utiliser le $SEM$ à la place du $SD$ pour faire paraître des barres d\'erreur artificiellement plus petites est une faute scientifique grave sanctionnée par les revues internationales.',

        // Sim Panel 3
        sim3CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres du Boxplot',
        sim3IqrLbl: "Dispersion Interquartile ($IQR$)",
        sim3NLbl: "Nombre de Mesures ($N$)",
        sim3OutChk: "Ajouter Valeurs Aberrantes",
        sim3RegenBtn: '<i class="fas fa-sync-alt"></i> Regénérer l\'Échantillon',
        sim3MQ1: "Premier Quartile ($Q_1$)",
        sim3MMed: "Médiane ($Q_2$)",
        sim3MQ3: "Troisième Quartile ($Q_3$)",
        sim3MIqr: "Écart Interquartile ($IQR$)",
        sim3MOut: "Outliers Détectés",
        sim3InsTitle: '<i class="fas fa-microscope"></i> Détection Rigoureuse des Outliers selon John Tukey',
        sim3InsDesc: 'Les moustaches s\'étendent au maximum jusqu\'à $[Q1 - 1.5 \\times IQR]$ et $[Q3 + 1.5 \\times IQR]$. Tout point au-delà de ces frontières est un outlier formel. En recherche biochimique, un outlier ne doit <strong>jamais être supprimé aveuglément</strong> : vérifiez systématiquement le cahier de laboratoire (erreur de pipetage, bulle d\'air, lipémie, sous-population pathologique).',

        // Sim Panel 4
        sim4CtrlTitle: '<i class="fas fa-sliders-h"></i> Épidémiologie & Performance',
        sim4PrevLbl: "Prévalence de la Pathologie ($P(M)$)",
        sim4SeLbl: "Sensibilité du Test ELISA ($Se$)",
        sim4SpLbl: "Spécificité du Test ELISA ($Sp$)",
        sim4PreTitle: "Situations Cliniques Réelles",
        sim4PreRare: '<i class="fas fa-search"></i> Maladie Rare (1%)',
        sim4PreEpi: '<i class="fas fa-biohazard"></i> Épidémie (15%)',
        sim4PreHifi: '<i class="fas fa-award"></i> Haute Spécificité (99.5%)',
        sim4MVpp: "Valeur Prédictive Positive ($VPP$)",
        sim4MVpn: "Valeur Prédictive Négative ($VPN$)",
        sim4MFp: "Faux Positifs Générés",
        sim4InsTitle: '<i class="fas fa-microscope"></i> Le Paradoxe des Faux Positifs en Dépistage de Masse',
        sim4InsDesc: 'Même avec un test ELISA présentant une sensibilité exceptionnelle de 99% et une spécificité de 95%, si la pathologie est rare dans la population générale ($P(M)=1\\%$), <strong>la probabilité qu\'un sujet testé positif soit réellement malade ($VPP$) n\'est que d\'environ 16%</strong> ! Les faux positifs sont plus nombreux que les vrais positifs. C\'est la raison pour laquelle un test de confirmation (Western Blot, RT-qPCR) est toujours obligatoire en clinique.',

        // Sim Panel 5
        sim5CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres de Gauss',
        sim5BioLbl: "Paramètre Biologique Réel",
        sim5OptHM: "Taille Adulte Hommes (μ = 175 cm, σ = 7.0 cm)",
        sim5OptHF: "Taille Adulte Femmes (μ = 163 cm, σ = 6.5 cm)",
        sim5OptAlb: "Albuminémie Sérique (μ = 42.0 g/L, σ = 3.5 g/L)",
        sim5OptGlu: "Glycémie à Jeun (μ = 0.95 g/L, σ = 0.08 g/L)",
        sim5OptCust: "Paramètre Personnalisé",
        sim5MuLbl: "Moyenne ($\\mu$)",
        sim5SigLbl: "Écart-Type ($\\sigma$)",
        sim5RuleTitle: "Intervalle de Dispersion à Visualiser",
        sim5R1: "$\\mu \\pm 1\\sigma$ (68.27% des individus)",
        sim5R196: "$\\mu \\pm 1.96\\sigma$ (95.00% Référence Clinique)",
        sim5R2: "$\\mu \\pm 2\\sigma$ (95.45% Approximation empirique)",
        sim5R3: "$\\mu \\pm 3\\sigma$ (99.73% Quasi-totalité)",
        sim5MProb: "Probabilité Couverte",
        sim5MInt: "Intervalle $[\\mu \\pm k\\sigma]$ en Unités Réelles",
        sim5InsTitle: '<i class="fas fa-microscope"></i> Que Signifient Concrètement $\\mu$ et $\\sigma$ en Biologie ?',
        sim5InsDesc: '<strong>La moyenne $\\mu$</strong> représente la taille ou la concentration la plus fréquente au sein de la population saine. <strong>L\'écart-type $\\sigma$</strong> quantifie l\'amplitude de dispersion naturelle : pour une taille moyenne de 175 cm avec $\\sigma = 7\\,\\text{cm}$, 95% des adultes mesurent entre 161.3 cm et 188.7 cm ($175 \\pm 1.96 \\times 7$). C\'est cette règle exacte qui définit les intervalles de référence du laboratoire médical.',

        // Sim Panel 6
        sim6CtrlTitle: '<i class="fas fa-sliders-h"></i> Contrôles de Simulation',
        sim6DistLbl: "Distribution Parentale",
        sim6OptExp: "Exponentielle (Fortement Asymétrique)",
        sim6OptUni: "Uniforme (Plate [0 ; 10])",
        sim6OptBi: "Bimodale (Mélange de 2 Populations)",
        sim6NLbl: "Taille de chaque Échantillon ($n$)",
        sim6BtnStep: '<i class="fas fa-step-forward"></i> +1 Échantillon',
        sim6BtnAnim: '<i class="fas fa-play"></i> Animation Continue',
        sim6BtnRun: '<i class="fas fa-bolt"></i> Simuler 2 000',
        sim6BtnReset: '<i class="fas fa-redo"></i> Reset',
        sim6MK: "Échantillons Accumulés ($K$)",
        sim6MMean: "Moyenne des Moyennes ($\\bar{X}$)",
        sim6MSd: "Écart-Type ($S_{\\bar{X}} \\approx \\sigma/\\sqrt{n}$)",
        sim6InsTitle: '<i class="fas fa-microscope"></i> La Magie Visuelle du Théorème Central Limite',
        sim6InsDesc: 'En haut, observez la population d\'origine (très asymétrique ou bimodale). En bas, observez les moyennes d\'échantillons qui tombent et s\'empilent. <strong>Même si les données brutes ne sont absolument pas normales, la distribution des moyennes d\'échantillon devient une cloche de Gauss parfaite</strong> dès que $n \\ge 30$. C\'est ce principe qui autorise l\'usage des tests paramétriques ($t$ de Student, ANOVA) en biologie.',

        // Sim Panel 7
        sim7CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres des Études',
        sim7NLbl: "Effectif par Étude ($n$)",
        sim7BtnRegen: '<i class="fas fa-sync-alt"></i> Relancer 25 Études Indépendantes',
        sim7MRate: "Taux de Recouvrement de la Vraie Moyenne ($\\mu=100$)",
        sim7InsTitle: '<i class="fas fa-microscope"></i> Que Signifie Réellement un Intervalle de Confiance à 95% ?',
        sim7InsDesc: 'La vraie moyenne biologique $\\mu$ est une constante fixe inconnue. Ce n\'est pas le paramètre qui bouge, mais <strong>l\'intervalle calculé qui fluctue d\'un échantillon à l\'autre</strong>. Dire que l\'IC est à 95% signifie que si 100 équipes de recherche répètent la même expérience dans des conditions rigoureusement identiques, en moyenne 95 équipes construiront un intervalle contenant la vraie valeur $\\mu$ (en vert), et 5 échoueront par pur aléa d\'échantillonnage (en rouge).',

        // Sim Panel 8
        sim8CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres du Test Statistique',
        sim8DeltaLbl: "Taille de l'Effet Biologique ($\\Delta$)",
        sim8NLbl: "Nombre d'Animaux / Sujets ($n$)",
        sim8AlphaLbl: "Seuil de Signification ($\\alpha$)",
        sim8Opt05: "$\\alpha = 0.05$ (5% - Standard)",
        sim8Opt01: "$\\alpha = 0.01$ (1% - Conservateur)",
        sim8MAlpha: "Risque Alpha (Faux Positif)",
        sim8MBeta: "Risque Bêta (Faux Négatif)",
        sim8MPower: "Puissance Statistique ($1-\\beta$)",
        sim8InsTitle: '<i class="fas fa-microscope"></i> L\'Arbitrage Essentiel entre Erreur d\'Espèce I et Puissance',
        sim8InsDesc: 'Le risque $\\alpha$ est la probabilité de rejeter $H_0$ à tort (conclure qu\'un antioxydant est efficace alors qu\'il ne l\'est pas). Le risque $\\beta$ est la probabilité de manquer un effet réel (faux négatif). <strong>La puissance $1-\\beta$ (en vert)</strong> représente la capacité à détecter une différence réelle. Elle augmente vigoureusement lorsque l\'on recrute davantage d\'individus ($n$) ou lorsque l\'effet du traitement ($\\Delta$) est marqué.',

        // Download Hub
        dlTag: "Ressources Officielles Téléchargeables",
        dlTitle: "Hub Central de Téléchargement",
        dlSub: "Retrouvez l'intégralité des 8 cours magistraux, 8 séries de TD, 7 TP Python et 5 jeux de données CSV réels en Français et en Anglais.",
        dlSearchPlaceholder: "Rechercher une ressource (ex : ANOVA, Bradford, ACP, Insuline, TP, English...)...",
        dlFilterAll: '<i class="fas fa-th"></i> Tous les Supports (28)',
        dlFilterCours: '<i class="fas fa-file-powerpoint"></i> Cours Magistraux (8)',
        dlFilterTd: '<i class="fas fa-pencil-alt"></i> TD Énoncés (8)',
        dlFilterTp: '<i class="fab fa-python"></i> Travaux Pratiques (7)',
        dlFilterData: '<i class="fas fa-table"></i> Données CSV (5)',
        dlLangLabel: '<i class="fas fa-language"></i> Langue des téléchargements :',
        dlLangBoth: "FR & EN",
        dlLangFr: "Français",
        dlLangEn: "English",
        dlLegCours: '<span class="legend-dot"></span> Cours Magistraux (Polycopié & Diapos PDF)',
        dlLegEnonce: '<span class="legend-dot"></span> TD Énoncés (Exercices A4)',
        dlLegTp: '<span class="legend-dot"></span> Travaux Pratiques (.ipynb)',
        dlLegData: '<span class="legend-dot"></span> Jeux de Données (.csv)',

        // Download cards categories, titles, descriptions, badges, buttons
        dlCatC00: "Cours Magistral • Ch. 00", dlTitleC00: "Généralités, Probabilités & Démarche Biostatistique",
        dlDescC00: "Variabilité du vivant, typologie, moyenne/médiane, variance ($n-1$), SD vs SEM, Boxplots de Tukey, probabilités & Bayes (Se/Sp/VPP), lois Binomiale/Poisson/Normale, TCL et arbre décisionnel.",
        dlCatC01: "Cours Magistral • Ch. 01", dlTitleC01: "ANOVA à Deux Facteurs Croisés & Interactions",
        dlDescC01: "Plans factoriels, effets principaux, synergie/antagonisme, partition détaillée des variances ($SS, ddl, MS$), test $F$ de Fisher, analyse des effets simples et post-hoc Tukey/Dunnett.",
        dlCatC02: "Cours Magistral • Ch. 02", dlTitleC02: "ANOVA Hiérarchisée (Nested ANOVA)",
        dlDescC02: "Facteurs emboîtés ($B \\subset A$), lutte contre la pseudoréplication et terme d'erreur approprié (Insuline industrielle).",
        dlCatC03: "Cours Magistral • Ch. 03", dlTitleC03: "Corrélation & Régression Linéaire",
        dlDescC03: "Pearson vs Spearman, droite des moindres carrés, diagnostic des résidus et limites analytiques LOD/LOQ.",
        dlCatC04: "Cours Magistral • Ch. 04", dlTitleC04: "Régression Non Linéaire en Biochimie",
        dlDescC04: "Réfutation de Lineweaver-Burk, ajustement direct NLLS, modèles de Michaelis-Menten, Hill et logistique 4PL.",
        dlCatC05: "Cours Magistral • Ch. 05", dlTitleC05: "Analyse en Composantes Principales (ACP)",
        dlDescC05: "Données multivariées omiques, centrage-réduction, cercle des corrélations et plan factoriel des biomarqueurs.",
        dlCatC06: "Cours Magistral • Ch. 06", dlTitleC06: "Classification Hiérarchique (CAH)",
        dlDescC06: "Distances euclidienne et Manhattan, critère de Ward, dendrogramme et heatmaps bi-clusterisées.",
        dlCatC07: "Cours Magistral • Ch. 07", dlTitleC07: "Interprétation, DoE & Bonnes Pratiques",
        dlDescC07: "Calcul de puissance ($1-\\beta$), élimination du p-hacking, directives SAMPL / ARRIVE 2.0 et rédaction scientifique.",
        dlSizeCourse: "Polycopié (A4) & Diapos (16:9) • FR / EN",

        dlCatTd00: "TD Énoncé • Série 00", dlTitleTd00: "Introduction & Rappels (5 Exercices)",
        dlDescTd00: "Typologie des variables, calcul de SD et SEM, IC à 95%, test d'hypothèse et détection des outliers.",
        dlCatTd01: "TD Énoncé • Série 01", dlTitleTd01: "ANOVA Croisée (5 Exercices)",
        dlDescTd01: "Plans factoriels $2 \\times 3$, calcul manuel du tableau d'ANOVA, détection de synergie et comparaisons Tukey.",
        dlCatTd02: "TD Énoncé • Série 02", dlTitleTd02: "ANOVA Hiérarchisée (5 Exercices)",
        dlDescTd02: "Facteurs emboîtés $B \\subset A$, arborescence, calcul du test $F$ valide et composantes de variance de bioproduction.",
        dlCatTd03: "TD Énoncé • Série 03", dlTitleTd03: "Régression Linéaire (5 Exercices)",
        dlDescTd03: "Gamme Bradford, corrélation de Pearson, droite MCO, estimation d'inconnue avec IC et limites analytiques LOD/LOQ.",
        dlCatTd04: "TD Énoncé • Série 04", dlTitleTd04: "Régression Non Linéaire (5 Exercices)",
        dlDescTd04: "Michaelis-Menten vs Lineweaver-Burk, Levenberg-Marquardt, équation allostérique de Hill et modèle 4PL ELISA.",
        dlCatTd05: "TD Énoncé • Série 05", dlTitleTd05: "ACP en Biologie (5 Exercices)",
        dlDescTd05: "Centrage-réduction $Z$-score, matrice de corrélation, cercle des corrélations et discrimination de patients.",
        dlCatTd06: "TD Énoncé • Série 06", dlTitleTd06: "Classification CAH (5 Exercices)",
        dlDescTd06: "Distances euclidienne et Manhattan, critère de Ward, dendrogramme et lecture d'une Clustermap omique.",
        dlCatTd07: "TD Énoncé • Série 07", dlTitleTd07: "Interprétation & DoE (5 Exercices)",
        dlDescTd07: "Calcul d'effectif $n$ ($1-\\beta$), détection du p-hacking, audit ARRIVE 2.0 / SAMPL et rédaction de mémoire.",
        dlSizeTd: "Polycopié A4 • Exercices (FR / EN)",

        dlCatTp00: "Notebook Jupyter • TP 00", dlTitleTp00: "Prise en Main de Python & Jupyter",
        dlDescTp00: "Variables, tableaux NumPy, graphiques Matplotlib et calculs de statistiques descriptives pour biologistes.",
        dlCatTp01: "Notebook Jupyter • TP 01", dlTitleTp01: "ANOVA Croisée (Stress Oxydatif MDA)",
        dlDescTp01: "Chargement CSV, ANOVA factorielle via Statsmodels, interaction Statut $\\times$ Traitement et post-hoc Tukey.",
        dlCatTp02: "Notebook Jupyter • TP 02", dlTitleTp02: "ANOVA Hiérarchisée (Insuline Recombinante)",
        dlDescTp02: "Modèle hiérarchisé mixte $B \\subset A$, test $F$ contre $CM_{B(A)}$ et estimation des composantes de variance.",
        dlCatTp03: "Notebook Jupyter • TP 03", dlTitleTp03: "Régression Linéaire (Bradford & LOD/LOQ)",
        dlDescTp03: "Droite d'étalonnage des protéines, régression des moindres carrés, diagnostic graphique des résidus et limites.",
        dlCatTp04: "Notebook Jupyter • TP 04", dlTitleTp04: "Régression Non Linéaire (Cinétique)",
        dlDescTp04: "Ajustement direct SciPy pour l'équation de Michaelis-Menten, comparaison avec Lineweaver-Burk et Hill.",
        dlCatTp05: "Notebook Jupyter • TP 05", dlTitleTp05: "ACP Métabolomique (Cercle & Patients)",
        dlDescTp05: "StandardScaler Scikit-learn, calcul des composantes, cercle des corrélations et cartographie clinique des patients.",
        dlCatTp06: "Notebook Jupyter • TP 06", dlTitleTp06: "CAH & Clustermap Biologique",
        dlDescTp06: "Matrice de distances, linkage SciPy (Ward), tracé du dendrogramme avec seuil et génération de clustermap Seaborn.",
        dlSizeTp: "Notebook Interactif (.ipynb) • FR / EN",

        dlCatD01: "Dataset CSV • Étalonnage", dlDescD01: "Gamme standard de BSA ($0\\text{ à }10\\,\\mu\\text{g/mL}$) vs absorbances $A_{595}$ mesurées en triplicats techniques.",
        dlSizeDRaw: "CSV • Données Brutes",
        dlCatD02: "Dataset CSV • Cinétique", dlDescD02: "Concentrations de substrat $[S]$ ($0.1\\text{ à }15\\text{ mM}$) et vitesses initiales $v$ de la phosphatase alcaline.",
        dlCatD03: "Dataset CSV • Stress Oxydatif", dlDescD03: "Plan factoriel $2 \\times 3$ : Statut (WT vs db/db) $\\times$ 3 Doses d'antioxydant sur la concentration de MDA.",
        dlSizeD30: "CSV • 30 Échantillons",
        dlCatD04: "Dataset CSV • Biotechnologie", dlDescD04: "Plan hiérarchisé : 2 Procédés $\\times$ 3 Bioréacteurs $\\times$ 4 Flacons dosés par HPLC pour le rendement.",
        dlSizeD24: "CSV • 24 Mesures",
        dlCatD05: "Dataset CSV • Métabolomique", dlDescD05: "Cohorte de 45 patients (Témoins sains, Diabétiques, Stéatose NASH) caractérisés sur 7 biomarqueurs sériques.",
        dlSizeDMulti: "CSV • Matrice Multivariée",

        btnPolyFr: '<span class="dl-btn-label"><i class="fas fa-book-open"></i> Polycopié</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnPolyEn: '<span class="dl-btn-label"><i class="fas fa-book-open"></i> Handout</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnSlideFr: '<span class="dl-btn-label"><i class="fas fa-file-powerpoint"></i> Diapos</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnSlideEn: '<span class="dl-btn-label"><i class="fas fa-file-powerpoint"></i> Slides</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnTdFr: '<span class="dl-btn-label"><i class="fas fa-file-alt"></i> Énoncé</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnTdEn: '<span class="dl-btn-label"><i class="fas fa-file-alt"></i> Sheet</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnTpFr: '<span class="dl-btn-label"><i class="fab fa-python"></i> Notebook</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnTpEn: '<span class="dl-btn-label"><i class="fab fa-python"></i> Notebook</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnCsv: '<span class="dl-btn-label"><i class="fas fa-download"></i> Télécharger le CSV</span><span class="dl-lang-chip dl-chip-data">CSV</span>',

        // TP Guide Section
        guideTag: "Guide Pratique pour Biologistes",
        guideTitle: "Lancer vos Travaux Pratiques sous Jupyter",
        guideSub: "Instructions simples pas-à-pas pour installer l'environnement Python scientifique et exécuter vos notebooks interactifs sans aucune compétence préalable en informatique.",
        osWin: '<i class="fab fa-windows"></i> Windows',
        osMac: '<i class="fab fa-apple"></i> macOS (M1/M2/M3 & Intel)',
        osLinux: '<i class="fab fa-linux"></i> Linux (Ubuntu, Debian)',
        troubleHeader: '<i class="fas fa-exclamation-triangle"></i> Dépannage des Erreurs Fréquentes en Laboratoire',
        trouble1: '<strong>1. Erreur <code>FileNotFoundError: [Errno 2] No such file or directory: \'../datasets/...\'</code> :</strong> Signifie que Jupyter a été ouvert depuis un dossier parent ou distant. Solution : ouvrez votre terminal ou invite Anaconda directement dans le répertoire des TP avant d\'exécuter <code>jupyter notebook</code>.',
        trouble2: '<strong>2. Erreur <code>ModuleNotFoundError: No module named \'seaborn\'</code> :</strong> La bibliothèque n\'est pas installée dans l\'environnement actif. Tapez simplement : <code>conda activate biostat</code> puis <code>pip install seaborn scikit-learn statsmodels</code>.',
        trouble3Label: '<strong>3. Manuel Complet d\'Installation en PDF Imprimable :</strong> Consultez le livret officiel pas-à-pas avec captures d\'écran :',
        guidePdfFr: '<span class="dl-btn-label"><i class="fas fa-file-pdf"></i> Guide d\'Installation</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        guidePdfEn: '<span class="dl-btn-label"><i class="fas fa-file-pdf"></i> Installation Guide</span><span class="dl-lang-chip dl-chip-en">EN</span>',

        // Gallery Section
        galTag: "Visualisation Biomédicale Haute Définition",
        galTitle: "Galerie Scientifique des 13 Figures HD",
        galSub: "Cliquez sur chaque figure pour révéler son contexte biologique d'application, sa formule mathématique associée (rendue par KaTeX) et son interprétation médicale.",
        galClickHint: '<i class="fas fa-info-circle"></i> Voir formule mathématique & interprétation',
        modalCtxTitle: '<i class="fas fa-vial"></i> Contexte Expérimental & Biochimique',
        modalMathTitle: '<i class="fas fa-square-root-alt"></i> Modélisation Mathématique & Formule',
        modalInterpTitle: '<i class="fas fa-stethoscope"></i> Interprétation Biologique & Prise de Décision',

        // Teacher Section
        teachTag: "Direction Pédagogique & Scientifique",
        teachTitle: "Profil de l'Enseignante",
        teachSub: "Conception et animation pédagogique du module de Biostatistiques Appliquées & Modélisation du Vivant.",
        teachDegree: '<i class="fas fa-certificate"></i> Doctorat en Sciences Biologiques',
        teachRole: "Enseignante-Chercheuse en Biostatistiques & Bio-informatique Appliquée",
        teachUniv: "Université M'Hamed Bougara de Boumerdès",
        teachFac: "Faculté des Sciences • Département de Biologie",
        teachCampus: "Campus Universitaire",
        teachLoc: "Boumerdès, 35000, Algérie",
        teachContact: "Contact Académique",
        teachHoursLbl: "Permanence Pédagogique",
        teachHoursVal: "Mardi & Jeudi (Bureau de Consultation Master)",
        teachBioTitle: '<i class="fas fa-microscope"></i> Biographie & Domaine de Recherche',
        teachBio1: 'Docteure en Sciences Biologiques, le <strong>Dr. Sarra BENMOUMOU-HOSNI</strong> consacre ses travaux d\'enseignement et de recherche à la modélisation mathématique du vivant, à la biostatistique expérimentale et à l\'analyse de données biomédicales massives (omiques, métabolomique et transcriptomique).',
        teachBio2: 'Elle s\'investit particulièrement dans l\'optimisation des plans d\'expériences (DoE) en laboratoire et la validation de méthodes bioanalytiques selon les normes internationales (ICH, FDA, ARRIVE 2.0).',
        teachPhilTitle: '<i class="fas fa-lightbulb"></i> Philosophie Pédagogique du Cours',
        teachQuote: '« La biostatistique ne doit plus être perçue comme un obstacle mathématique abstrait, mais comme la boussole incontournable du biologiste moderne. Mon objectif est d\'éliminer la boîte noire informatique et de donner à chaque étudiant les clés méthodologiques pour concevoir des expériences robustes, reproductibles et publiables. »',
        teachPhilP: 'Ce cours a été pensé pour guider pas-à-pas les étudiants de Master en Biochimie, sans barrière informatique préalable, en remplaçant les calculs rébarbatifs manuels par l\'automatisation intelligente sous Python et Jupyter, tout en conservant une rigueur d\'interprétation biologique sans compromis.',
        teachSkill1: "Plans Factoriels & ANOVA Avancée",
        teachSkill2: "Cinétique Enzymatique Non Linéaire (NLLS)",
        teachSkill3: "Analyse Multivariée (ACP & CAH Omique)",
        teachSkill4: "Validation Analytique (LOD, LOQ, ICH Q2)",
        teachSkill5: "Programmation Scientifique Python / R",
        teachSkill6: "Directives Éthiques 3R & ARRIVE 2.0",

        // Footer
        footTitle: '<i class="fas fa-dna"></i> Biostatistiques & Modélisation',
        footDesc1: "Portail académique officiel d'enseignement supérieur de Master 2 en Biochimie Appliquée. Faculté des Sciences, Département de Biologie, Université M'Hamed Bougara de Boumerdès (UMBB).",
        footDesc2: "Ressources complètes (FR / EN) : Diapositives Beamer, Polycopiés de cours, Séries de TD, Notebooks interactifs Jupyter et Jeux de données réels.",
        footNavTitle: "Navigation Rapide",
        footNav1: '<i class="fas fa-chevron-right"></i> Accueil du Portail',
        footNav2: '<i class="fas fa-chevron-right"></i> Programme & 3 Piliers',
        footNav3: '<i class="fas fa-chevron-right"></i> Simulateur Interactif (Ch. 0)',
        footNav4: '<i class="fas fa-chevron-right"></i> Hub de Téléchargement',
        footNav5: '<i class="fas fa-chevron-right"></i> Guide Pratique Python/Jupyter',
        footNav6: '<i class="fas fa-chevron-right"></i> Galerie des 13 Figures HD',
        footNav7: '<i class="fas fa-chevron-right"></i> Profil de l\'Enseignante',
        footRespTitle: "Enseignante Responsable",
        footRespRole: "Enseignante-Chercheuse",
        footRespDept: "Département de Biologie",
        footRespFac: "Faculté des Sciences — UMBB",
        footRespCity: "Boumerdès, Algérie",
        footRespYear: "Année Universitaire 2026 — 2027",
        footCopy: "&copy; 2026 — 2027 Dr. Sarra BENMOUMOU-HOSNI • Université M'Hamed Bougara de Boumerdès. Tous droits réservés.",
        footMod: "Module de Biostatistiques (Master 2 Biochimie Appliquée)",

        // App JS dynamic
        copyBtn: '<i class="fas fa-copy"></i> Copier',
        toastCopyOk: "Commande copiée dans le presse-papier !",
        toastCopyErr: "Impossible de copier automatiquement.",
        toastThemeDark: "Mode Sombre activé",
        toastThemeLight: "Mode Clair activé",
        toastLang: "Langue : Français",

        // simulateurs.html specific
        simHubBack: '<i class="fas fa-arrow-left"></i> Retour au Portail Principal',
        simHubTag: '<i class="fas fa-flask"></i> Laboratoire Virtuel Dédié',
        simHubTitle: "Centre Interactif de Simulation Biostatistique",
        simHubSub: "Sélectionnez un chapitre pour accéder à ses simulateurs dédiés. Manipulez les paramètres en direct et observez les visualisations graphiques conformes aux standards internationaux.",
        simHubCh0: '<i class="fas fa-chart-line"></i> Chapitre 0 : Fondamentaux & Probabilités <span class="badge-status">8 Simulateurs</span>',
        simHubCh1: '<i class="fas fa-cubes"></i> Chapitre 1 : ANOVA à Deux Facteurs Croisés <span class="badge-status">Interactif</span>',
        simHubChMore: '<i class="fas fa-layer-group"></i> Autres Chapitres (Catalogue) <span class="badge-status">À Venir</span>',
        simCh1Badge: "Chapitre 01",
        simCh1Title: "Simulateur d'ANOVA à Deux Facteurs Croisés & Interactions",
        simCh1Sub: "Explorez graphiquement les profils de réponse pour détecter l'interaction entre deux facteurs (ex: Traitement Antioxydant et Génotype). Visualisez l'impact du parallélisme vs croisement sur la partition des variances ($SS$) et la statistique $F$.",
        simCh1CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres du Modèle Factoriel',
        simCh1EffA: "Effet Facteur A (Traitement Dose)",
        simCh1EffB: "Effet Facteur B (Génotype Diabétique)",
        simCh1EffAB: "Terme d'Interaction ($\\alpha\\beta$ : Synergie/Antagonisme)",
        simCh1AbHint: "Valeur 0 = Droites parfaitement parallèles (Additivité).",
        simCh1KLbl: "Taille par Groupe ($K$ répétitions)",
        simCh1MSSAB: "Variance Interaction ($SS_{AB}$)",
        simCh1MFAB: "Statistique $F_{\\text{obs}}$ (Interaction)",
        simCh1MPAB: "Valeur $p$ ($p$-value)",
        simCh1MStatus: "Diagnostic du Modèle",
        simMoreTag: '<i class="fas fa-road"></i> Feuille de Route Expérimentale',
        simMoreTitle: "Simulateurs Numériques en Préparation",
        simMoreSub: "Chaque chapitre du cursus disposera de son propre banc d'essai interactif pour consolider l'intuition biomathématique des étudiants de Master 2.",
        simMoreC2Title: "ANOVA Hiérarchisée (Nested)",
        simMoreC2Desc: "Simulateur de décomposition de variance multiniveau (animaux, organes, coupes histologiques) pour éviter la pseudo-réplication.",
        simMoreC2Status: '<i class="fas fa-spinner fa-spin"></i> En cours d\'implémentation',
        simMoreC3Title: "Mesures Répétées & Modèles Mixtes",
        simMoreC3Desc: "Simulateur cinétique enzymatique temporelle avec matrice de covariance (sphéricité de Mauchly et correction Greenhouse-Geisser).",
        simMoreC4Title: "Régression Non Linéaire & Michaelis-Menten",
        simMoreC4Desc: "Ajustement itératif de Gauss-Newton, calcul dynamique de $V_{\\max}$ et $K_m$, et comparaison avec Lineweaver-Burk.",
        simMoreC5Title: "Analyse en Composantes Principales (ACP)",
        simMoreC5Desc: "Cohorte de souris à 6 variables (4 morphométriques corrélées + Insuline & Glycémie corrélées) : Cercle des corrélations, Plan des individus, Scree plot et Matrice 6×6.",
        simMoreC5Active: '<i class="fas fa-check-circle"></i> Disponible — Ouvrir le Simulateur ACP',
        simMorePlanned: '<i class="fas fa-clock"></i> Planifié',
        simHubCh5: '<i class="fas fa-compass"></i> Chapitre 5 : ACP Souris (6 Variables) <span class="badge-status">Interactif</span>',
        simCh5Badge: "Chapitre 05",
        simCh5Title: "Simulateur d'ACP sur Cohorte de Souris (6 Variables : Morphologie & Métabolisme)",
        simCh5Sub: "Explorez comment l'ACP réduit 6 variables mesurées chez la souris — <strong>4 variables morphologiques corrélées</strong> (Taille, Masse, Queue, Abdomen $\\rightarrow$ Axe PC1) et <strong>2 variables métaboliques corrélées</strong> (Insuline, Glycémie $\\rightarrow$ Axe PC2) — en 2 axes orthogonaux lisibles.",
        simCh5CtrlTitle: '<i class="fas fa-sliders-h"></i> Paramètres de la Cohorte de Souris',
        simCh5NLbl: "Nombre de Souris ($N$)",
        simCh5R1Lbl: "Corrélation Morphologie ($r_{\\text{morpho}}$, 4 var.)",
        simCh5R2Lbl: "Corrélation Métabolisme ($r_{\\text{métab}}$, 2 var.)",
        simCh5NoiseLbl: "Bruit Biologique / Technique ($\\sigma_{\\epsilon}$)",
        simCh5StdChk: "Standardiser les variables ($Z$-score / ACP normée)",
        simCh5StdHint: "Indispensable quand les unités diffèrent (cm, g, µU/mL, g/L).",
        simCh5RegenBtn: '<i class="fas fa-dice"></i> Générer une Nouvelle Cohorte',
        simCh5PresetsTitle: "Scénarios Pédagogiques",
        simCh5PreIdeal: '<i class="fas fa-check-circle"></i> 2 Axes Nets',
        simCh5PreNoisy: '<i class="fas fa-random"></i> Fort Bruit',
        simCh5PreUnscaled: '<i class="fas fa-exclamation-triangle"></i> Piège Non-Normé',
        simCh5ViewBiplot: '<i class="fas fa-bullseye"></i> Cercle & Plan Factoriel',
        simCh5ViewScree: '<i class="fas fa-chart-bar"></i> Éboulis (Scree Plot)',
        simCh5ViewCorr: '<i class="fas fa-th"></i> Matrice Corrélations 6×6',
        simCh5ViewTable: '<i class="fas fa-table"></i> Données & Contributions',
        simCh5MPc1: "Inertie Axe PC1 ($\\lambda_1$)",
        simCh5MPc2: "Inertie Axe PC2 ($\\lambda_2$)",
        simCh5MCum: "Variance Capturée (PC1 + PC2)",
        simCh5MKaiser: "Axes Retenus (Kaiser $\\lambda > 1$)"
      },
      figures: [
        {
          id: "fig00_distributions_sd_sem",
          img: "assets/figures/fig00_distributions_sd_sem.png",
          chapter: "Chapitre 00 : Introduction & Rappels",
          title: "Écart-Type (SD) versus Erreur Standard (SEM)",
          formula: "SD = \\sqrt{\\frac{\\sum_{i=1}^N (x_i - \\bar{x})^2}{N-1}}, \\qquad SEM = \\frac{SD}{\\sqrt{N}}",
          method: "Distribution de Gauss & Théorème Central Limite",
          context: "Dosage de l'albumine sérique chez le rat sain (N = 25 vs N = 100).",
          interpretation: "L'écart-type (SD) mesure la dispersion biologique réelle et intrinsèque des individus. Il ne rétrécit pas avec la taille de l'échantillon. L'erreur standard (SEM) quantifie l'incertitude sur l'estimation de la moyenne et diminue en 1/√N. L'utiliser indûment pour minimiser artificiellement les barres d'erreur est trompeur."
        },
        {
          id: "fig00_hypothesis_testing_alpha_beta",
          img: "assets/figures/fig00_hypothesis_testing_alpha_beta.png",
          chapter: "Chapitre 00 : Introduction & Rappels",
          title: "Zones de Rejet, Risque α et Puissance (1-β)",
          formula: "P(\\text{Rejet } H_0 \\mid H_0 \\text{ vraie}) = \\alpha, \\qquad P(\\text{Rejet } H_0 \\mid H_1 \\text{ vraie}) = 1 - \\beta",
          method: "Test d'hypothèse bilatéral de Neyman-Pearson",
          context: "Évaluation de l'effet hypoglycémiant d'un extrait aqueux de plante médicinale.",
          interpretation: "Le risque α (5%) correspond au taux de faux positifs (rejeter H0 à tort). La puissance statistique (1-β ≥ 80%) représente la capacité de l'essai à détecter une différence thérapeutique réelle. Une étude sous-dimensionnée conduit inévitablement à un faux négatif (erreur β)."
        },
        {
          id: "fig01_interaction_profiles",
          img: "assets/figures/fig01_interaction_profiles.png",
          chapter: "Chapitre 01 : ANOVA à Deux Facteurs Croisés",
          title: "Profils d'Interaction : Additivité versus Synergie",
          formula: "y_{ijk} = \\mu + \\alpha_i + \\beta_j + (\\alpha\\beta)_{ij} + \\epsilon_{ijk}",
          method: "Analyse des profils de réponse factoriels",
          context: "Sécrétion d'insuline en réponse au Glucose (Bas vs Haut) et aux Incrétines (GLP-1).",
          interpretation: "Des courbes parallèles indiquent une absence d'interaction (effet purement additif). Des courbes divergentes ou croisées révèlent une interaction statistique significative : l'effet d'un facteur dépend de l'autre. Ici, l'incrétine n'agit puissamment qu'en présence de glycémie élevée (synergie thérapeutique)."
        },
        {
          id: "fig01_mda_two_way_anova",
          img: "assets/figures/fig01_mda_two_way_anova.png",
          chapter: "Chapitre 01 : ANOVA à Deux Facteurs Croisés",
          title: "Peroxydation Lipidique (MDA) sous Traitement Polyphénols",
          formula: "F_{\\text{obs}} = \\frac{CM_{\\text{Effet}}}{CM_{\\text{Résiduel}}}, \\qquad HSD = q_{\\alpha, k, \\nu} \\sqrt{\\frac{CM_R}{n}}",
          method: "ANOVA 2x3 équilibrée suivie du test post-hoc de Tukey HSD",
          context: "Rats Sauvages (WT) vs Diabétiques (db/db) recevant 0, 50 ou 200 mg/kg de curcumine.",
          interpretation: "Le MDA est massivement élevé chez les rats diabétiques non traités (stress oxydatif intense). La curcumine réduit le MDA de manière dose-dépendante, avec une protection plus spectaculaire chez les animaux diabétiques que chez les témoins (interaction Statut x Traitement, p < 0.01)."
        },
        {
          id: "fig02_nested_design_tree",
          img: "assets/figures/fig02_nested_design_tree.png",
          chapter: "Chapitre 02 : ANOVA Hiérarchisée (Nested)",
          title: "Arbre Hiérarchique & Prévention de la Pseudoréplication",
          formula: "F(A) = \\frac{CM_A}{CM_{B(A)}}, \\qquad F(B(A)) = \\frac{CM_{B(A)}}{CM_{\\text{Résiduel}}}",
          method: "Modèle mixte à facteurs emboîtés (B ⊂ A)",
          context: "Production biotechnologique d'insuline : 2 Procédés → 3 Bioréacteurs → 4 Flacons dosés.",
          interpretation: "Chaque bioréacteur n'existe qu'au sein d'un seul procédé. Les 4 flacons prélevés dans la même cuve ne sont que des réplicats techniques. L'effet procédé A doit impérativement être testé contre la variabilité inter-cuves CM_B(A) et non contre l'erreur de mesure intra-flacon."
        },
        {
          id: "fig03_bradford_calibration",
          img: "assets/figures/fig03_bradford_calibration.png",
          chapter: "Chapitre 03 : Régression Linéaire",
          title: "Gamme Étalon Bradford (BSA), Intervalles & Limites LOD/LOQ",
          formula: "y = a x + b, \\qquad LOD = \\frac{3.3 \\cdot s_{y/x}}{a}, \\qquad LOQ = \\frac{10 \\cdot s_{y/x}}{a}",
          method: "Moindres Carrés Ordinaires (MCO) selon normes ICH Q2(R1)",
          context: "Dosage spectrophotométrique de la BSA à 595 nm (gamme 0 à 10 µg/mL).",
          interpretation: "La droite présente une linéarité exemplaire (R² = 0.9992). Les bandes d'intervalles de confiance et de prédiction à 95% s'évasent naturellement aux extrémités. La LOD (0.46 µg/mL) et la LOQ (1.41 µg/mL) définissent rigoureusement la zone de travail analytique valide."
        },
        {
          id: "fig03_residuals_diagnostics",
          img: "assets/figures/fig03_residuals_diagnostics.png",
          chapter: "Chapitre 03 : Régression Linéaire",
          title: "Diagnostic Quadruple des Résidus (Gauss-Markov)",
          formula: "e_i = y_i - \\hat{y}_i, \\qquad \\sum_{i=1}^n e_i = 0, \\qquad \\mathbb{E}(e_i) = 0",
          method: "Résidus vs Fitted, QQ-Plot Normal, Scale-Location, Residuals vs Leverage",
          context: "Validation des hypothèses de linéarité, normalité et homoscédasticité.",
          interpretation: "Les résidus se répartissent de façon homogène autour de zéro sans forme en U (absence de courbure non-linéaire) ni entonnoir (homoscédasticité respectée). Le QQ-plot confirme l'alignement sur la première bissectrice normale sans point aberrant à fort levier."
        },
        {
          id: "fig04_nlls_vs_lineweaver_burk",
          img: "assets/figures/fig04_nlls_vs_lineweaver_burk.png",
          chapter: "Chapitre 04 : Régression Non Linéaire",
          title: "Ajustement Direct (NLLS) versus Lineweaver-Burk",
          formula: "v = \\frac{V_{\\max}[S]}{K_m + [S]} \\qquad \\Longleftrightarrow \\qquad \\frac{1}{v} = \\frac{K_m}{V_{\\max}}\\frac{1}{[S]} + \\frac{1}{V_{\\max}}",
          method: "Algorithme de Levenberg-Marquardt vs Double Réciproque",
          context: "Cinétique enzymatique de la phosphatase alcaline sur pNPP.",
          interpretation: "La double réciproque de Lineweaver-Burk comprime les points à fortes concentrations et étire artificiellement les faibles concentrations, surestimant considérablement Km. L'ajustement non linéaire direct (NLLS) est non biaisé, conserve la métrique réelle et est exigé par les revues internationales."
        },
        {
          id: "fig04_sigmoidal_4pl_elisa",
          img: "assets/figures/fig04_sigmoidal_4pl_elisa.png",
          chapter: "Chapitre 04 : Régression Non Linéaire",
          title: "Modèle Sigmoïde Logistique 4-Paramètres (4PL)",
          formula: "y = D + \\frac{A - D}{1 + \\left(\\frac{x}{C}\\right)^B}",
          method: "Ajustement NLLS sigmoïde pour dosages immunologiques",
          context: "Dosage ELISA de l'interleukine-6 (IL-6) avec estimation de l'EC50.",
          interpretation: "Le modèle 4PL capture avec précision le bruit de fond optique (A = 0.045), la saturation chromogène (D = 2.450), la pente de Hill (B = 1.15) et la concentration médiane EC50 (C = 62.5 pg/mL), permettant une quantification fiable sur plusieurs ordres de grandeur."
        },
        {
          id: "fig05_pca_correlation_and_scores",
          img: "assets/figures/fig05_pca_correlation_and_scores.png",
          chapter: "Chapitre 05 : Analyse en Composantes Principales",
          title: "Cercle des Corrélations & Plan Factoriel des Patients",
          formula: "z_{ij} = \\frac{x_{ij} - \\bar{x}_j}{s_j}, \\qquad \\sum_{k=1}^2 \\lambda_k = 78.0\\% \\text{ de l'inertie totale}",
          method: "ACP Normée sur données métabolomiques sériques",
          context: "Cohorte de 40 patients : Témoins sains vs Diabétiques vs Stéatohépatite NASH.",
          interpretation: "L'axe PC1 (53.0%) oppose l'inflammation/stress oxydatif (IL-6, MDA, TNF-α) aux défenses antioxydantes (Catalase). Les patients NASH se séparent nettement à l'extrême droite. L'axe PC2 (25.0%) est principalement porté par la SOD."
        },
        {
          id: "fig06_dendrogram_ward.png",
          img: "assets/figures/fig06_dendrogram_ward.png",
          chapter: "Chapitre 06 : Classification Hiérarchique (CAH)",
          title: "Dendrogramme de Ward & Seuil de Coupure Optimal",
          formula: "\\Delta I(A, B) = \\frac{n_A n_B}{n_A + n_B} \\, d_E^2(g_A, g_B)",
          method: "Classification Ascendante Hiérarchique (critère de Ward)",
          context: "Typage de souches / patients selon leur profil multivarié.",
          interpretation: "Le dendrogramme fusionne pas-à-pas les échantillons les plus proches en minimisant la perte d'inertie intra-classe. La ligne rouge horizontale au niveau du saut d'inertie majeur identifie sans ambiguïté k = 3 clusters phénotypiques."
        },
        {
          id: "fig07_power_sample_size_curve",
          img: "assets/figures/fig07_power_sample_size_curve.png",
          chapter: "Chapitre 07 : Interprétation & Bonnes Pratiques",
          title: "Puissance Statistique (1-β) en Fonction de la Taille d'Échantillon",
          formula: "n = \\frac{2 \\cdot (Z_{\\alpha/2} + Z_\\beta)^2}{d^2}, \\qquad d = \\frac{|\\mu_1 - \\mu_2|}{s}",
          method: "Calcul de puissance et dimensionnement d'échantillon a priori",
          context: "Planification d'expérimentation animale selon le principe des 3R (Réduction, Raffinement, Remplacement).",
          interpretation: "Pour un effet biologique modéré (d = 0.5), il faut au moins n = 17 animaux par groupe pour atteindre la puissance standard de 80%. Tester n = 3 animaux conduit à une puissance < 25%, générant des faux négatifs massifs et une exagération artificielle de l'effet en cas de significativité fortuite."
        },
        {
          id: "fig07_barplot_vs_boxplot_transparency",
          img: "assets/figures/fig07_barplot_vs_boxplot_transparency.png",
          chapter: "Chapitre 07 : Interprétation & Bonnes Pratiques",
          title: "Transparence des Données : Barplot Trompeur vs Boxplot + Jitter",
          formula: "\\text{Médiane}, \\qquad IQR = Q_3 - Q_1, \\qquad \\text{Moustaches} = 1.5 \\times IQR",
          method: "Directives de publication Nature / Cell / PLOS",
          context: "Visualisation de biomarqueurs continus chez l'animal.",
          interpretation: "Une barre pleine avec tige SD masque la distribution sous-jacente et dissimule les sous-groupes bimodaux ou les valeurs aberrantes. Le Boxplot combiné au tracé de tous les points réels individuels (Jitter) offre une transparence totale exigée par la communauté scientifique moderne."
        }
      ],
      osGuide: {
        windows: [
          { step: 1, title: "Télécharger & Installer Anaconda (Windows)", desc: "Téléchargez l'installateur graphique Anaconda pour Windows (64-Bit Graphical Installer) depuis le site officiel.", cmd: "https://www.anaconda.com/download" },
          { step: 2, title: "Ouvrir l'Invite de Commande 'Anaconda Prompt'", desc: "Dans le menu Démarrer de Windows, recherchez et ouvrez 'Anaconda Prompt' (en mode Administrateur recommandé).", cmd: "conda --version" },
          { step: 3, title: "Créer un Environnement Dédié 'biostat'", desc: "Isolez les bibliothèques scientifiques dans un environnement virtuel stable sous Python 3.11.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activer l'Environnement Virtuel", desc: "Activez votre environnement avant toute manipulation.", cmd: "conda activate biostat" },
          { step: 5, title: "Installer la Suite Scientifique Complète", desc: "Installez les paquets requis pour les TP de biochimie (calculs, graphiques, régression, ACP/CAH et Jupyter).", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Se Déplacer dans le Dossier des TP & Lancer Jupyter", desc: "Naviguez vers le dossier de votre cours et lancez l'interface interactive dans votre navigateur.", cmd: "cd Documents/Cours_bio_state/travaux_pratiques && jupyter notebook" }
        ],
        macos: [
          { step: 1, title: "Télécharger Miniconda ou Anaconda (macOS)", desc: "Téléchargez l'installateur adapté à votre processeur (Apple Silicon M1/M2/M3 ou Intel) depuis le site officiel.", cmd: "https://docs.conda.io/en/latest/miniconda.html" },
          { step: 2, title: "Ouvrir l'Application Terminal", desc: "Appuyez sur Cmd + Espace, tapez 'Terminal' et validez par Entrée.", cmd: "conda --version" },
          { step: 3, title: "Créer l'Environnement Dédié", desc: "Créez l'environnement optimisé pour l'architecture macOS.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activer l'Environnement", desc: "Activez la session biostat.", cmd: "conda activate biostat" },
          { step: 5, title: "Installer les Bibliothèques Scientifiques", desc: "Installez la pile Python scientifique avec support Retina/Matplotlib.", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Lancer le Serveur Jupyter", desc: "Naviguez vers le dossier et démarrez Jupyter Notebook.", cmd: "cd ~/Documents/Cours_bio_state/travaux_pratiques && jupyter notebook" }
        ],
        linux: [
          { step: 1, title: "Télécharger & Installer Miniconda (Linux)", desc: "Téléchargez le script shell officiel et exécutez-le dans votre terminal bash.", cmd: "wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh && bash Miniconda3-latest-Linux-x86_64.sh" },
          { step: 2, title: "Recharger la Session Bash", desc: "Actualisez votre configuration shell pour charger la commande conda.", cmd: "source ~/.bashrc && conda --version" },
          { step: 3, title: "Créer l'Environnement 'biostat'", desc: "Créez l'environnement isolé sous Python 3.11.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activer l'Environnement", desc: "Activez l'environnement de travail.", cmd: "conda activate biostat" },
          { step: 5, title: "Installer les Paquets Scientifiques", desc: "Installez NumPy, SciPy, Pandas, Seaborn, Scikit-learn et Jupyter.", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Lancer Jupyter Notebook", desc: "Rendez-vous dans le répertoire des TP et lancez l'application.", cmd: "cd ~/Documents/Cours_bio_state/travaux_pratiques && jupyter notebook" }
        ]
      },
      sim: {
        skewTrueMean: "Vraie Moy. Pop. μ",
        skewSampleMean: "Moyenne Éch. x̄",
        skewSampleMed: "Médiane Éch.",
        skewXAxis: "Dosage Cytokines IL-6 (pg/mL) — Points bleus : mesures individuelles prélevées",
        sdBar: "Dispersion Biologique",
        semBar: "Précision de la Moyenne",
        sdXAxis: "Concentration Protéique Sérique (g/L)",
        boxOutlier: "Outlier !",
        boxXAxis: "Activité Enzymatique (U/mg de protéine)",
        bayesBars: [
          { short: "Vrais Positifs", sub: "Malades +" },
          { short: "Faux Positifs", sub: "Sains +" },
          { short: "Faux Négatifs", sub: "Malades -" },
          { short: "Vrais Négatifs", sub: "Sains -" }
        ],
        bayesTitle: "Cohorte Simulée : N = 10 000 Sujets Dépistés",
        bayesFpSuffix: "sains testés positifs",
        bayesCalcTitle: "Calcul Pas-à-Pas de la Probabilité Postérieure $P(M \\mid +)$ :",
        bayesCalcConclusion: (totPos, vp, vpp, fp) => `$\\implies$ Sur $\\mathbf{${totPos}}$ sujets testés positifs dans la cohorte, seulement $\\mathbf{${vp}}$ sont réellement malades (${vpp}%) et $\\mathbf{${fp}}$ sont de faux positifs (${(100 - parseFloat(vpp)).toFixed(1)}%) !`,
        normPresets: {
          height_m: { name: 'Taille Adulte (Hommes)', mu: 175, sigma: 7.0, unit: 'cm', label: 'Taille en cm', step: 1 },
          height_f: { name: 'Taille Adulte (Femmes)', mu: 163, sigma: 6.5, unit: 'cm', label: 'Taille en cm', step: 1 },
          albumin: { name: 'Albuminémie Sérique', mu: 42.0, sigma: 3.5, unit: 'g/L', label: 'Albumine sérique (g/L)', step: 0.5 },
          glucose: { name: 'Glycémie à Jeun', mu: 0.95, sigma: 0.08, unit: 'g/L', label: 'Glycémie (g/L)', step: 0.01 },
          custom: { name: 'Paramètre Personnalisé', mu: 100, sigma: 15, unit: 'unités', label: 'Valeur numérique', step: 1 }
        },
        normBioStd: "95.00% (Normes Biologiques)",
        normOfPop: "de la population",
        tclTopTitle: (dist, cnt) => `1. Population Parente (${dist.toUpperCase()}) — ${cnt} points tirés en vert`,
        tclBotTitle: (k) => `2. Distribution des Moyennes d'Échantillons (K = ${k} échantillons prélevés)`,
        tclSamplesUnit: "échantillons",
        tclAnimStart: '<i class="fas fa-play"></i> Animation Continue',
        tclAnimPause: '<i class="fas fa-pause"></i> Pause',
        ciTrueMean: "Vraie Moyenne μ =",
        hypoCrit: "Seuil Critique",
        hypoH0: "Distribution sous H0 (Pas d'effet)",
        hypoH1: "Distribution sous H1 (Effet Réel)",
        anovaXLabels: ['Témoin (0 mg/kg)', 'Dose 50 mg/kg', 'Dose 100 mg/kg'],
        anovaWT: "Souris Sauvages (WT)",
        anovaDB: "Souris Diabétiques (db/db)",
        anovaDiagParallel: "Droites Parallèles : Pas d'interaction (Modèle Additif Validé). Les effets des facteurs sont indépendants.",
        anovaDiagSynergy: "Droites Divergentes / Non Parallèles : Interaction Synergique significative (p < 0.05) !",
        anovaDiagAntag: "Croisement des Droites : Interaction Antagoniste significative !",
        anovaStatusParallel: "Modèle Additif",
        anovaStatusInter: "Interaction Significative",
        anovaNoInterTitle: "Absence d'Interaction",
        anovaHasInterTitle: "Présence d'Interaction Significative",
        pca: {
          vars: [
            { key: 'taille', short: 'Taille', full: 'Taille (cm)', unit: 'cm', block: 'Morphologie' },
            { key: 'masse', short: 'Masse', full: 'Masse (g)', unit: 'g', block: 'Morphologie' },
            { key: 'queue', short: 'Queue', full: 'Taille Queue (cm)', unit: 'cm', block: 'Morphologie' },
            { key: 'abdomen', short: 'Abdomen', full: 'Abdomen (cm)', unit: 'cm', block: 'Morphologie' },
            { key: 'insuline', short: 'Insuline', full: 'Insuline (µU/mL)', unit: 'µU/mL', block: 'Métabolisme' },
            { key: 'glycemie', short: 'Glycémie', full: 'Glycémie (g/L)', unit: 'g/L', block: 'Métabolisme' }
          ],
          groups: ['Petites Saines', 'Grandes Saines', 'Diabétiques'],
          circleTitle: 'A. Cercle des Corrélations (Variables)',
          circleSubtitle: 'Flèches proches = corrélation + | Angle 90° = indépendantes',
          scoresTitle: 'B. Plan Factoriel des Souris (Individus)',
          blockMorpho: 'Bloc Morphologie (4 var.)',
          blockMetab: 'Bloc Métabolisme (2 var.)',
          pc1Short: 'Axe PC1 (Morphologie)',
          pc2Short: 'Axe PC2 (Métabolisme)',
          unscaledAxis: 'Axe non normé (dominé par grandes unités)',
          screeTitle: 'Éboulis des Valeurs Propres (Scree Plot) & Critère de Kaiser (λ > 1)',
          screeY1: 'Valeur Propre (λ)',
          screeY2: 'Variance Cumulée (%)',
          screeKaiser: 'Seuil Kaiser (λ = 1.0)',
          corrTitle: 'Matrice des Corrélations 6 × 6 : Structure en 2 Blocs Corrélés',
          tblDataTitle: 'Aperçu des 10 Premières Souris (Données Brutes)',
          tblLoadTitle: 'Coordonnées Factorielles (Loadings) & Qualité de Représentation (cos²)',
          tblMouseCol: 'Souris',
          tblGroupCol: 'Phénotype',
          tblVarCol: 'Variable',
          tblBlockCol: 'Bloc',
          tblCos2Col: 'cos² (PC1+PC2)',
          diagTitleOk: 'Structure Orthogonale Claire en 2 Composantes Principales',
          diagTitleWarn: 'Attention : ACP Non Normée (Piège des Unités !)',
          diagOk: (v1, v2, cum, k) => `L'axe <strong>PC1 (${v1}%)</strong> regroupe les <strong>4 variables morphologiques corrélées</strong> (Taille, Masse, Queue, Abdomen). Orthogonalement à 90°, l'axe <strong>PC2 (${v2}%)</strong> capture les <strong>2 variables métaboliques corrélées</strong> (Insuline, Glycémie). Ensemble, ce plan 2D préserve <strong>${cum}% de l'information totale</strong> des 6 dimensions et sépare nettement les souris diabétiques (${k} axes retenus par Kaiser).`,
          diagWarn: (v1) => `Sans standardisation ($Z$-score), les variables à grande variance numérique (<strong>Masse en g</strong> et <strong>Insuline en µU/mL</strong>) écrasent artificiellement la Glycémie (g/L) et les longueurs (cm), biaisant PC1 (${v1}%). Réactivez la standardisation pour rétablir l'égalité d'échelle.`
        }
      }
    },

    en: {
      meta: {
        indexTitle: "Applied Biostatistics & Modeling | Master 2 Biochemistry — Dr. Sarra BENMOUMOU-HOSNI",
        indexDesc: "Official portal for the Applied Biostatistics & Living Systems Modeling course (Master 2 Biochemistry, UMBB). Beamer slides, course handouts, tutorials, Python/Jupyter labs, and datasets by Dr. Sarra BENMOUMOU-HOSNI.",
        simTitle: "Virtual Lab & Chapter Simulators — M2 Biostatistics UMBB",
        simDesc: "Interactive biostatistics simulation platform for Master 2 Biochemistry. Explore probability distributions, ELISA diagnostic Bayes tests, limit theorems, and factorial ANOVA models."
      },
      ui: {
        // Navbar
        navBrandTitle: "Biostatistics",
        navBrandSub: "M2 Biochemistry • UMBB",
        navHome: "Home",
        navProgram: "Syllabus & Pillars",
        navSimCh0: '<i class="fas fa-flask"></i> Simulator Ch. 0',
        navDownloads: "Downloads",
        navTpGuide: "Python Lab Guide",
        navGallery: "HD Gallery",
        navTeacher: "Instructor",
        mobHome: '<i class="fas fa-home"></i> Home',
        mobProgram: '<i class="fas fa-graduation-cap"></i> Syllabus & Pillars',
        mobSim: '<i class="fas fa-flask"></i> Interactive Simulator (Ch. 0)',
        mobDownloads: '<i class="fas fa-cloud-download-alt"></i> Downloads',
        mobTpGuide: '<i class="fab fa-python"></i> Python Lab Guide',
        mobGallery: '<i class="fas fa-chart-area"></i> Gallery of 13 HD Figures',
        themeToggleTitle: "Toggle Light / Dark Mode",
        langToggleTitle: "Switch Language (Français / English)",

        // Hero
        heroPill: '<i class="fas fa-microscope"></i> Master 2 Applied Biochemistry • Semester 3',
        heroTitle: 'Biostatistics & <span>Living Systems Modeling</span>',
        heroDesc: 'An advanced university curriculum specifically designed for students and researchers in biology, biochemistry, and biotechnology, <strong>with zero programming prerequisites</strong>. From animal experimentation and analytical calibration to omics clustering in Python.',
        teacherRoleShort: "Lecturer-Researcher in Biostatistics & Bioinformatics",
        teacherAffilShort: "<strong>Faculty of Sciences • University M'Hamed Bougara of Boumerdès (UMBB)</strong>",
        heroBtnDl: '<i class="fas fa-cloud-download-alt"></i> Download Hub',
        heroBtnTp: '<i class="fab fa-python"></i> Launch Python Labs',
        heroBtnGal: '<i class="fas fa-chart-line"></i> HD Figures Gallery',
        statCoursesLbl: "Lecture Chapters (16:9 Slides)",
        statTdLbl: "Tutorial Series (8 A4 Exercise Sheets)",
        statTpLbl: "Interactive Notebooks (.ipynb)",
        statDataLbl: "Realistic CSV Datasets",

        // Programme & Pillars
        progTag: "Structured University Syllabus",
        progTitle: "Complete Academic Curriculum",
        progSub: "A rigorous pedagogical progression structured around 3 core thematic pillars, anchored in real biomedical laboratory case studies.",
        p1Badge: '<i class="fas fa-layer-group"></i> Pillar I',
        p1Title: "Foundations, Distributions & Factorial Experiments",
        p1Sub: "Master biological variability, statistical interaction, and hierarchical bioprocess structures.",
        p2Badge: '<i class="fas fa-wave-square"></i> Pillar II',
        p2Title: "Modeling, Calibration & Biochemical Kinetics",
        p2Sub: "Bridge quantitative calibration curves to real enzyme kinetics and logistic models.",
        p3Badge: '<i class="fas fa-project-diagram"></i> Pillar III',
        p3Title: "Multivariate Exploration, Clustering & Scientific Rigor",
        p3Sub: "Explore omics cohorts via PCA/HCA and design experiments compliant with international standards.",

        // Micro-buttons
        microPoly: '<i class="fas fa-book-open"></i> Handout',
        microSlides: '<i class="fas fa-file-pdf"></i> Slides',
        microTd: '<i class="fas fa-pencil-alt"></i> TD',
        microGuide: '<i class="fas fa-book"></i> Guide',
        microPca: '<i class="fas fa-compass"></i> PCA Simulator',

        // Chapters in Syllabus
        ch00Badge: "Chapter 00",
        ch00App: '<i class="fas fa-vial"></i> Serum Albumin',
        ch00Title: "Fundamentals, Probability & Biostatistical Reasoning",
        ch00Desc: "Biological variability, variable typology, mean vs. median, variance & Bessel correction ($n-1$), SD vs. SEM, IQR & Tukey boxplots, probability & Bayes' theorem (Se, Sp, PPV, NPV), Binomial/Poisson/Normal laws, Central Limit Theorem (CLT), hypothesis testing ($\\alpha, \\beta, p$-value, effect size), and decision tree.",
        ch00T1: "Probability & Bayes", ch00T2: "Discrete Laws & CLT", ch00T3: "SD vs SEM & Boxplot", ch00T4: "Decision Tree",

        ch01Badge: "Chapter 01",
        ch01App: '<i class="fas fa-fire-alt"></i> Oxidative Stress (MDA)',
        ch01Title: "Two-Way Crossed ANOVA & Interaction Analysis",
        ch01Desc: "Complete factorial designs ($I \\times J$), main effects, synergy vs. antagonism, exhaustive sum-of-squares partitioning ($SS_A, SS_B, SS_{AB}, SS_{\\text{res}}$), mean squares ($MS$), $F$-statistic, simple effects analysis, and Tukey/Dunnett post-hoc tests.",
        ch01T1: "Factorial Designs", ch01T2: "Synergy & Antagonism", ch01T3: "SS & MS Partitioning", ch01T4: "Tukey HSD & Dunnett",

        ch02Badge: "Chapter 02",
        ch02App: '<i class="fas fa-industry"></i> Recombinant Insulin',
        ch02Title: "Hierarchical (Nested) ANOVA",
        ch02Desc: "Nested factors ($B \\subset A$), absolute prevention of biological pseudoreplication, selecting the proper $F$-test denominator, and bioproduction variance components.",
        ch02T1: "Nested Factors", ch02T2: "Pseudoreplication", ch02T3: "Batch Variance",

        ch03Badge: "Chapter 03",
        ch03App: '<i class="fas fa-flask"></i> Bradford Assay (BSA)',
        ch03Title: "Correlation & Linear Regression",
        ch03Desc: "Ordinary Least Squares (OLS), Pearson correlation, residual diagnostics, unknown sample prediction with CI, and rigorous LOD/LOQ limits (ICH Q2).",
        ch03T1: "Calibration Curve", ch03T2: "Residual Diagnostics", ch03T3: "LOD & LOQ",

        ch04Badge: "Chapter 04",
        ch04App: '<i class="fas fa-dna"></i> Phosphatase & ELISA',
        ch04Title: "Nonlinear Regression in Biochemistry",
        ch04Desc: "Refuting Lineweaver-Burk, direct NLLS fitting (Levenberg-Marquardt), Michaelis-Menten model, Hill allosteric equation, and 4PL logistic curve for ELISA.",
        ch04T1: "Michaelis-Menten", ch04T2: "Hill Allostery", ch04T3: "4PL Model",

        ch05Badge: "Chapter 05",
        ch05App: '<i class="fas fa-heartbeat"></i> NASH Metabolomics',
        ch05Title: "Principal Component Analysis (PCA)",
        ch05Desc: "Dimensionality reduction in omics biology, mandatory standardization ($Z$-score), correlation circle, and diagnostic patient factorial mapping.",
        ch05T1: "Standardized PCA", ch05T2: "Correlation Circle", ch05T3: "Factorial Plane",

        ch06Badge: "Chapter 06",
        ch06App: '<i class="fas fa-bacterium"></i> MDR Typing',
        ch06Title: "Hierarchical Cluster Analysis (HCA)",
        ch06Desc: "Euclidean and Manhattan distances, Ward's inertia jump, dendrogram construction, optimal tree cut, and critical reading of bi-clustered heatmaps.",
        ch06T1: "Ward Criterion", ch06T2: "Dendrogram", ch06T3: "Clustermap",

        ch07Badge: "Chapter 07",
        ch07App: '<i class="fas fa-award"></i> SAMPL & ARRIVE Standards',
        ch07Title: "Interpretation, DoE & Best Practices",
        ch07Desc: "Statistical power calculation ($1-\\beta$), ethical sample sizing (3Rs), eliminating p-hacking, and scientific reporting under international guidelines.",
        ch07T1: "Power (1-β)", ch07T2: "Sample Size", ch07T3: "3R Ethics",

        // Simulator Section
        simTag: '<i class="fas fa-flask"></i> Virtual Lab & Dynamic Exploration',
        simTitle: "Interactive Simulator of Fundamental Concepts",
        simSub: "Manipulate Chapter 0 biostatistical parameters in real time: skewness, biological variability vs. measurement precision, outlier detection, Bayes' theorem, normal distribution, CLT convergence, confidence intervals, and hypothesis test power.",
        simOpenHubBtn: '<i class="fas fa-laptop-code"></i> Open Full-Screen Simulator Hub (Ch. 0, Ch. 1 ANOVA & Ch. 5 PCA) <i class="fas fa-arrow-right"></i>',
        simTab1: '<i class="fas fa-chart-area"></i> 1. Mean vs Median',
        simTab2: '<i class="fas fa-arrows-alt-h"></i> 2. SD vs SEM',
        simTab3: '<i class="fas fa-box-open"></i> 3. Boxplot & Outliers',
        simTab4: '<i class="fas fa-vial"></i> 4. Bayes & ELISA Test',
        simTab5: '<i class="fas fa-bell"></i> 5. Normal Law (Height & Biomarkers)',
        simTab6: '<i class="fas fa-compress-arrows-alt"></i> 6. Central Limit Theorem (Live)',
        simTab7: '<i class="fas fa-tasks"></i> 7. Confidence Intervals',
        simTab8: '<i class="fas fa-balance-scale"></i> 8. Hypothesis Testing',

        // Sim Panel 1
        sim1CtrlTitle: '<i class="fas fa-sliders-h"></i> Parameters & Sampling',
        sim1SkewLbl: "Positive Skewness",
        sim1NLbl: "Sample Size ($N$) — Law of Large Numbers",
        sim1OutLbl: "Extreme Outlier Injection",
        sim1ResampleBtn: '<i class="fas fa-dice"></i> Draw a New Sample',
        sim1PresetsTitle: "Typical Biological Scenarios",
        sim1PreNorm: '<i class="fas fa-check-circle"></i> Symmetric',
        sim1PreSkew: '<i class="fas fa-fire"></i> Cytokine Assay',
        sim1PreOut: '<i class="fas fa-exclamation-triangle"></i> Accidental Hemolysis',
        sim1MPop: "True Pop. Mean ($\\mu$)",
        sim1MMean: "Sample Mean ($\\bar{x}$)",
        sim1MMed: "Sample Median (Robust)",
        sim1MErr: "Error $|\\bar{x} - \\mu|$ (Convergence)",
        sim1InsTitle: '<i class="fas fa-microscope"></i> Interpretation: Law of Large Numbers & Outlier Resistance',
        sim1InsDesc: 'The <strong>True biological Mean ($\\mu$)</strong> in gold is fixed. For a small sample ($N=5$), the sample mean ($\\bar{x}$, red) fluctuates widely. As you increase $N$ toward $100$ or $500$, <strong>$\\bar{x}$ reliably converges toward $\\mu$</strong> (Law of Large Numbers). Notice also an outlier\'s effect: the mean $\\bar{x}$ is immediately pulled rightward, while the median remains unmoved.',

        // Sim Panel 2
        sim2CtrlTitle: '<i class="fas fa-sliders-h"></i> Sampling & Variability',
        sim2NLbl: "Sample Size ($N$)",
        sim2SigLbl: "Biological Standard Deviation ($SD = \\sigma$)",
        sim2MSd: "Standard Deviation ($SD$)",
        sim2MSem: "Standard Error ($SEM$)",
        sim2MShrink: "Reduction Factor ($1/\\sqrt{N}$)",
        sim2InsTitle: '<i class="fas fa-microscope"></i> Fundamental Distinction: Never Confuse Them!',
        sim2InsDesc: '<strong>Standard Deviation ($SD$)</strong> quantifies intrinsic biological dispersion among individuals; it does not shrink as $N$ grows. <strong>Standard Error ($SEM = SD/\\sqrt{N}$)</strong> quantifies uncertainty on the estimated mean. Using $SEM$ instead of $SD$ to make error bars look artificially narrow is a serious scientific mistake penalized by international journals.',

        // Sim Panel 3
        sim3CtrlTitle: '<i class="fas fa-sliders-h"></i> Boxplot Parameters',
        sim3IqrLbl: "Interquartile Range ($IQR$)",
        sim3NLbl: "Number of Measurements ($N$)",
        sim3OutChk: "Inject Outliers",
        sim3RegenBtn: '<i class="fas fa-sync-alt"></i> Regenerate Sample',
        sim3MQ1: "First Quartile ($Q_1$)",
        sim3MMed: "Median ($Q_2$)",
        sim3MQ3: "Third Quartile ($Q_3$)",
        sim3MIqr: "Interquartile Range ($IQR$)",
        sim3MOut: "Detected Outliers",
        sim3InsTitle: '<i class="fas fa-microscope"></i> Rigorous Outlier Detection by John Tukey',
        sim3InsDesc: 'Whiskers extend at most to $[Q1 - 1.5 \\times IQR]$ and $[Q3 + 1.5 \\times IQR]$. Any point beyond those fences is a formal outlier. In biochemical research, an outlier must <strong>never be deleted blindly</strong>: always check the lab notebook (pipetting error, air bubble, lipemia, or distinct pathological subpopulation).',

        // Sim Panel 4
        sim4CtrlTitle: '<i class="fas fa-sliders-h"></i> Epidemiology & Assay Performance',
        sim4PrevLbl: "Disease Prevalence ($P(M)$)",
        sim4SeLbl: "ELISA Sensitivity ($Se$)",
        sim4SpLbl: "ELISA Specificity ($Sp$)",
        sim4PreTitle: "Real Clinical Scenarios",
        sim4PreRare: '<i class="fas fa-search"></i> Rare Disease (1%)',
        sim4PreEpi: '<i class="fas fa-biohazard"></i> Outbreak (15%)',
        sim4PreHifi: '<i class="fas fa-award"></i> High Specificity (99.5%)',
        sim4MVpp: "Positive Predictive Value ($PPV$)",
        sim4MVpn: "Negative Predictive Value ($NPV$)",
        sim4MFp: "Generated False Positives",
        sim4InsTitle: '<i class="fas fa-microscope"></i> The False-Positive Paradox in Mass Screening',
        sim4InsDesc: 'Even with an ELISA test boasting 99% sensitivity and 95% specificity, when a disease is rare in the general population ($P(M)=1\\%$), <strong>the probability that a positive-testing individual is truly diseased ($PPV$) is only ~16%</strong>! False positives outnumber true positives. That is why a confirmatory test (Western Blot, RT-qPCR) is always mandatory in clinical diagnostics.',

        // Sim Panel 5
        sim5CtrlTitle: '<i class="fas fa-sliders-h"></i> Gaussian Parameters',
        sim5BioLbl: "Real Biological Parameter",
        sim5OptHM: "Adult Male Height (μ = 175 cm, σ = 7.0 cm)",
        sim5OptHF: "Adult Female Height (μ = 163 cm, σ = 6.5 cm)",
        sim5OptAlb: "Serum Albumin (μ = 42.0 g/L, σ = 3.5 g/L)",
        sim5OptGlu: "Fasting Blood Glucose (μ = 0.95 g/L, σ = 0.08 g/L)",
        sim5OptCust: "Custom Parameter",
        sim5MuLbl: "Mean ($\\mu$)",
        sim5SigLbl: "Standard Deviation ($\\sigma$)",
        sim5RuleTitle: "Dispersion Interval to Visualize",
        sim5R1: "$\\mu \\pm 1\\sigma$ (68.27% of individuals)",
        sim5R196: "$\\mu \\pm 1.96\\sigma$ (95.00% Clinical Reference)",
        sim5R2: "$\\mu \\pm 2\\sigma$ (95.45% Empirical rule)",
        sim5R3: "$\\mu \\pm 3\\sigma$ (99.73% Near-totality)",
        sim5MProb: "Covered Probability",
        sim5MInt: "Interval $[\\mu \\pm k\\sigma]$ in Real Units",
        sim5InsTitle: '<i class="fas fa-microscope"></i> What Do $\\mu$ and $\\sigma$ Concretely Mean in Biology?',
        sim5InsDesc: '<strong>The mean $\\mu$</strong> represents the most typical height or concentration in the healthy population. <strong>The standard deviation $\\sigma$</strong> quantifies natural spread: for a mean height of 175 cm with $\\sigma = 7\\,\\text{cm}$, 95% of adults fall between 161.3 cm and 188.7 cm ($175 \\pm 1.96 \\times 7$). This exact rule defines clinical laboratory reference intervals.',

        // Sim Panel 6
        sim6CtrlTitle: '<i class="fas fa-sliders-h"></i> Simulation Controls',
        sim6DistLbl: "Parent Distribution",
        sim6OptExp: "Exponential (Strongly Skewed)",
        sim6OptUni: "Uniform (Flat [0 ; 10])",
        sim6OptBi: "Bimodal (Mixture of 2 Populations)",
        sim6NLbl: "Size of Each Sample ($n$)",
        sim6BtnStep: '<i class="fas fa-step-forward"></i> +1 Sample',
        sim6BtnAnim: '<i class="fas fa-play"></i> Continuous Animation',
        sim6BtnRun: '<i class="fas fa-bolt"></i> Simulate 2,000',
        sim6BtnReset: '<i class="fas fa-redo"></i> Reset',
        sim6MK: "Accumulated Samples ($K$)",
        sim6MMean: "Mean of Means ($\\bar{X}$)",
        sim6MSd: "Standard Deviation ($S_{\\bar{X}} \\approx \\sigma/\\sqrt{n}$)",
        sim6InsTitle: '<i class="fas fa-microscope"></i> The Visual Magic of the Central Limit Theorem',
        sim6InsDesc: 'On top, observe the parent population (heavily skewed or bimodal). Below, watch sample means drop and stack up. <strong>Even when raw data are completely non-normal, the distribution of sample means converges to a clean Gaussian bell</strong> as soon as $n \\ge 30$. This principle justifies parametric tests (Student\'s $t$, ANOVA) in biology.',

        // Sim Panel 7
        sim7CtrlTitle: '<i class="fas fa-sliders-h"></i> Study Parameters',
        sim7NLbl: "Sample Size per Study ($n$)",
        sim7BtnRegen: '<i class="fas fa-sync-alt"></i> Run 25 Independent Studies',
        sim7MRate: "Coverage Rate of True Mean ($\\mu=100$)",
        sim7InsTitle: '<i class="fas fa-microscope"></i> What Does a 95% Confidence Interval Truly Mean?',
        sim7InsDesc: 'The true biological mean $\\mu$ is a fixed unknown constant. It is not the parameter that moves, but <strong>the computed interval that fluctuates from sample to sample</strong>. A 95% CI means that if 100 research teams repeat the exact same experiment under identical conditions, on average 95 teams capture the true value $\\mu$ (green), and 5 miss it by pure sampling chance (red).',

        // Sim Panel 8
        sim8CtrlTitle: '<i class="fas fa-sliders-h"></i> Hypothesis Test Parameters',
        sim8DeltaLbl: "Biological Effect Size ($\\Delta$)",
        sim8NLbl: "Number of Animals / Subjects ($n$)",
        sim8AlphaLbl: "Significance Threshold ($\\alpha$)",
        sim8Opt05: "$\\alpha = 0.05$ (5% - Standard)",
        sim8Opt01: "$\\alpha = 0.01$ (1% - Conservative)",
        sim8MAlpha: "Alpha Risk (False Positive)",
        sim8MBeta: "Beta Risk (False Negative)",
        sim8MPower: "Statistical Power ($1-\\beta$)",
        sim8InsTitle: '<i class="fas fa-microscope"></i> The Essential Trade-Off Between Type I Error and Power',
        sim8InsDesc: 'Risk $\\alpha$ is the probability of wrongly rejecting $H_0$ (concluding an antioxidant works when it does not). Risk $\\beta$ is the probability of missing a true effect (false negative). <strong>Statistical power $1-\\beta$ (green)</strong> represents the ability to detect a real difference. It grows strongly as sample size ($n$) or effect magnitude ($\\Delta$) increases.',

        // Download Hub
        dlTag: "Official Downloadable Resources",
        dlTitle: "Central Download Hub",
        dlSub: "Access all 8 lecture chapters, 8 tutorial series, 7 Python practical labs, and 5 real CSV datasets in both French and English.",
        dlSearchPlaceholder: "Search resources (e.g., ANOVA, Bradford, PCA, Insulin, Lab, Français...)...",
        dlFilterAll: '<i class="fas fa-th"></i> All Resources (28)',
        dlFilterCours: '<i class="fas fa-file-powerpoint"></i> Lectures (8)',
        dlFilterTd: '<i class="fas fa-pencil-alt"></i> Tutorial Sheets (8)',
        dlFilterTp: '<i class="fab fa-python"></i> Practical Labs (7)',
        dlFilterData: '<i class="fas fa-table"></i> CSV Datasets (5)',
        dlLangLabel: '<i class="fas fa-language"></i> Download Language:',
        dlLangBoth: "FR & EN",
        dlLangFr: "Français",
        dlLangEn: "English",
        dlLegCours: '<span class="legend-dot"></span> Lectures (Handouts & Slides PDF)',
        dlLegEnonce: '<span class="legend-dot"></span> Tutorial Sheets (A4 Exercises)',
        dlLegTp: '<span class="legend-dot"></span> Practical Labs (.ipynb)',
        dlLegData: '<span class="legend-dot"></span> Datasets (.csv)',

        dlCatC00: "Lecture • Ch. 00", dlTitleC00: "Fundamentals, Probability & Biostatistical Reasoning",
        dlDescC00: "Biological variability, variable types, mean/median, variance ($n-1$), SD vs SEM, Tukey boxplots, probability & Bayes (Se/Sp/PPV), Binomial/Poisson/Normal laws, CLT, and decision tree.",
        dlCatC01: "Lecture • Ch. 01", dlTitleC01: "Two-Way Crossed ANOVA & Interactions",
        dlDescC01: "Factorial designs, main effects, synergy/antagonism, detailed variance partitioning ($SS, df, MS$), Fisher $F$-test, simple effects analysis, and Tukey/Dunnett post-hoc tests.",
        dlCatC02: "Lecture • Ch. 02", dlTitleC02: "Hierarchical (Nested) ANOVA",
        dlDescC02: "Nested factors ($B \\subset A$), preventing pseudoreplication, and selecting the appropriate error term (industrial insulin production).",
        dlCatC03: "Lecture • Ch. 03", dlTitleC03: "Correlation & Linear Regression",
        dlDescC03: "Pearson vs. Spearman, OLS regression line, residual diagnostics, and analytical limits LOD/LOQ.",
        dlCatC04: "Lecture • Ch. 04", dlTitleC04: "Nonlinear Regression in Biochemistry",
        dlDescC04: "Refuting Lineweaver-Burk, direct NLLS fitting, Michaelis-Menten, Hill, and 4PL logistic models.",
        dlCatC05: "Lecture • Ch. 05", dlTitleC05: "Principal Component Analysis (PCA)",
        dlDescC05: "Multivariate omics data, standardization, correlation circle, and biomarker factorial plane.",
        dlCatC06: "Lecture • Ch. 06", dlTitleC06: "Hierarchical Cluster Analysis (HCA)",
        dlDescC06: "Euclidean & Manhattan distances, Ward's criterion, dendrograms, and bi-clustered heatmaps.",
        dlCatC07: "Lecture • Ch. 07", dlTitleC07: "Interpretation, DoE & Best Practices",
        dlDescC07: "Power calculation ($1-\\beta$), eliminating p-hacking, SAMPL / ARRIVE 2.0 guidelines, and scientific writing.",
        dlSizeCourse: "Handout (A4) & Slides (16:9) • FR / EN",

        dlCatTd00: "Tutorial Sheet • Series 00", dlTitleTd00: "Introduction & Fundamentals (5 Exercises)",
        dlDescTd00: "Variable typology, SD and SEM calculations, 95% CI, hypothesis testing, and outlier detection.",
        dlCatTd01: "Tutorial Sheet • Series 01", dlTitleTd01: "Two-Way ANOVA (5 Exercises)",
        dlDescTd01: "$2 \\times 3$ factorial designs, manual ANOVA table calculation, synergy detection, and Tukey comparisons.",
        dlCatTd02: "Tutorial Sheet • Series 02", dlTitleTd02: "Nested ANOVA (5 Exercises)",
        dlDescTd02: "Nested factors $B \\subset A$, tree diagram, valid $F$-test computation, and bioproduction variance components.",
        dlCatTd03: "Tutorial Sheet • Series 03", dlTitleTd03: "Linear Regression (5 Exercises)",
        dlDescTd03: "Bradford curve, Pearson correlation, OLS line, unknown concentration with CI, and LOD/LOQ limits.",
        dlCatTd04: "Tutorial Sheet • Series 04", dlTitleTd04: "Nonlinear Regression (5 Exercises)",
        dlDescTd04: "Michaelis-Menten vs. Lineweaver-Burk, Levenberg-Marquardt, allosteric Hill equation, and 4PL ELISA model.",
        dlCatTd05: "Tutorial Sheet • Series 05", dlTitleTd05: "PCA in Biology (5 Exercises)",
        dlDescTd05: "$Z$-score standardization, correlation matrix, correlation circle, and patient clinical discrimination.",
        dlCatTd06: "Tutorial Sheet • Series 06", dlTitleTd06: "HCA Clustering (5 Exercises)",
        dlDescTd06: "Euclidean & Manhattan distances, Ward criterion, dendrogram cutting, and omics Clustermap interpretation.",
        dlCatTd07: "Tutorial Sheet • Series 07", dlTitleTd07: "Interpretation & DoE (5 Exercises)",
        dlDescTd07: "Sample size calculation ($1-\\beta$), detecting p-hacking, ARRIVE 2.0 / SAMPL audit, and thesis writing.",
        dlSizeTd: "A4 Handout • Exercises (FR / EN)",

        dlCatTp00: "Jupyter Notebook • Lab 00", dlTitleTp00: "Getting Started with Python & Jupyter",
        dlDescTp00: "Variables, NumPy arrays, Matplotlib plots, and descriptive statistics calculations for biologists.",
        dlCatTp01: "Jupyter Notebook • Lab 01", dlTitleTp01: "Two-Way ANOVA (MDA Oxidative Stress)",
        dlDescTp01: "CSV loading, factorial ANOVA via Statsmodels, Status $\\times$ Treatment interaction, and Tukey post-hoc.",
        dlCatTp02: "Jupyter Notebook • Lab 02", dlTitleTp02: "Nested ANOVA (Recombinant Insulin)",
        dlDescTp02: "Mixed nested model $B \\subset A$, $F$-test against $MS_{B(A)}$, and variance components estimation.",
        dlCatTp03: "Jupyter Notebook • Lab 03", dlTitleTp03: "Linear Regression (Bradford & LOD/LOQ)",
        dlDescTp03: "Protein calibration curve, OLS regression, graphical residual diagnostics, and detection limits.",
        dlCatTp04: "Jupyter Notebook • Lab 04", dlTitleTp04: "Nonlinear Regression (Enzyme Kinetics)",
        dlDescTp04: "Direct SciPy fitting for the Michaelis-Menten equation, comparison with Lineweaver-Burk and Hill.",
        dlCatTp05: "Jupyter Notebook • Lab 05", dlTitleTp05: "Metabolomics PCA (Circle & Patients)",
        dlDescTp05: "Scikit-learn StandardScaler, principal components, correlation circle, and clinical patient mapping.",
        dlCatTp06: "Jupyter Notebook • Lab 06", dlTitleTp06: "HCA & Biological Clustermap",
        dlDescTp06: "Distance matrix, SciPy Ward linkage, dendrogram plotting with cut threshold, and Seaborn clustermap.",
        dlSizeTp: "Interactive Notebook (.ipynb) • FR / EN",

        dlCatD01: "CSV Dataset • Calibration", dlDescD01: "BSA standard curve ($0\\text{ to }10\\,\\mu\\text{g/mL}$) vs. $A_{595}$ absorbances measured in technical triplicates.",
        dlSizeDRaw: "CSV • Raw Data",
        dlCatD02: "CSV Dataset • Kinetics", dlDescD02: "Substrate concentrations $[S]$ ($0.1\\text{ to }15\\text{ mM}$) and initial velocities $v$ of alkaline phosphatase.",
        dlCatD03: "CSV Dataset • Oxidative Stress", dlDescD03: "$2 \\times 3$ factorial design: Status (WT vs db/db) $\\times$ 3 antioxidant doses on hepatic MDA levels.",
        dlSizeD30: "CSV • 30 Samples",
        dlCatD04: "CSV Dataset • Biotechnology", dlDescD04: "Nested design: 2 Processes $\\times$ 3 Bioreactors $\\times$ 4 Vials assayed by HPLC for yield.",
        dlSizeD24: "CSV • 24 Measurements",
        dlCatD05: "CSV Dataset • Metabolomics", dlDescD05: "Cohort of 45 patients (Healthy Controls, Type 2 Diabetes, Hepatic NASH) across 7 serum biomarkers.",
        dlSizeDMulti: "CSV • Multivariate Matrix",

        btnPolyFr: '<span class="dl-btn-label"><i class="fas fa-book-open"></i> Handout</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnPolyEn: '<span class="dl-btn-label"><i class="fas fa-book-open"></i> Handout</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnSlideFr: '<span class="dl-btn-label"><i class="fas fa-file-powerpoint"></i> Slides</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnSlideEn: '<span class="dl-btn-label"><i class="fas fa-file-powerpoint"></i> Slides</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnTdFr: '<span class="dl-btn-label"><i class="fas fa-file-alt"></i> Sheet</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnTdEn: '<span class="dl-btn-label"><i class="fas fa-file-alt"></i> Sheet</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnTpFr: '<span class="dl-btn-label"><i class="fab fa-python"></i> Notebook</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        btnTpEn: '<span class="dl-btn-label"><i class="fab fa-python"></i> Notebook</span><span class="dl-lang-chip dl-chip-en">EN</span>',
        btnCsv: '<span class="dl-btn-label"><i class="fas fa-download"></i> Download CSV</span><span class="dl-lang-chip dl-chip-data">CSV</span>',

        // TP Guide Section
        guideTag: "Practical Guide for Biologists",
        guideTitle: "Running Your Practical Labs in Jupyter",
        guideSub: "Simple step-by-step instructions to install the scientific Python environment and run interactive notebooks with zero prior computing background.",
        osWin: '<i class="fab fa-windows"></i> Windows',
        osMac: '<i class="fab fa-apple"></i> macOS (M1/M2/M3 & Intel)',
        osLinux: '<i class="fab fa-linux"></i> Linux (Ubuntu, Debian)',
        troubleHeader: '<i class="fas fa-exclamation-triangle"></i> Troubleshooting Common Lab Errors',
        trouble1: '<strong>1. Error <code>FileNotFoundError: [Errno 2] No such file or directory: \'../datasets/...\'</code>:</strong> Means Jupyter was launched from a parent or wrong directory. Fix: open your terminal or Anaconda Prompt directly inside the practicals folder before running <code>jupyter notebook</code>.',
        trouble2: '<strong>2. Error <code>ModuleNotFoundError: No module named \'seaborn\'</code>:</strong> The library is missing in the active environment. Simply run: <code>conda activate biostat</code> then <code>pip install seaborn scikit-learn statsmodels</code>.',
        trouble3Label: '<strong>3. Complete Printable PDF Installation Manual:</strong> Consult the official step-by-step booklet:',
        guidePdfFr: '<span class="dl-btn-label"><i class="fas fa-file-pdf"></i> Installation Guide</span><span class="dl-lang-chip dl-chip-fr">FR</span>',
        guidePdfEn: '<span class="dl-btn-label"><i class="fas fa-file-pdf"></i> Installation Guide</span><span class="dl-lang-chip dl-chip-en">EN</span>',

        // Gallery Section
        galTag: "High-Definition Biomedical Visualization",
        galTitle: "Scientific Gallery of 13 HD Figures",
        galSub: "Click any figure to inspect its biological context, associated mathematical formula (rendered with KaTeX), and clinical/experimental interpretation.",
        galClickHint: '<i class="fas fa-info-circle"></i> View mathematical formula & interpretation',
        modalCtxTitle: '<i class="fas fa-vial"></i> Experimental & Biochemical Context',
        modalMathTitle: '<i class="fas fa-square-root-alt"></i> Mathematical Modeling & Formula',
        modalInterpTitle: '<i class="fas fa-stethoscope"></i> Biological Interpretation & Decision-Making',

        // Teacher Section
        teachTag: "Academic & Scientific Leadership",
        teachTitle: "Instructor Profile",
        teachSub: "Curriculum design and instruction for the Applied Biostatistics & Living Systems Modeling module.",
        teachDegree: '<i class="fas fa-certificate"></i> Ph.D. in Biological Sciences',
        teachRole: "Lecturer-Researcher in Applied Biostatistics & Bioinformatics",
        teachUniv: "University M'Hamed Bougara of Boumerdès",
        teachFac: "Faculty of Sciences • Department of Biology",
        teachCampus: "University Campus",
        teachLoc: "Boumerdès, 35000, Algeria",
        teachContact: "Academic Contact",
        teachHoursLbl: "Office Hours",
        teachHoursVal: "Tuesday & Thursday (Master Consultation Office)",
        teachBioTitle: '<i class="fas fa-microscope"></i> Biography & Research Interests',
        teachBio1: 'Holding a Ph.D. in Biological Sciences, <strong>Dr. Sarra BENMOUMOU-HOSNI</strong> focuses her teaching and research on mathematical modeling of living systems, experimental biostatistics, and high-dimensional biomedical data analysis (omics, metabolomics, and transcriptomics).',
        teachBio2: 'She is particularly dedicated to Design of Experiments (DoE) optimization in laboratory workflows and bioanalytical method validation according to international standards (ICH, FDA, ARRIVE 2.0).',
        teachPhilTitle: '<i class="fas fa-lightbulb"></i> Course Pedagogical Philosophy',
        teachQuote: '“Biostatistics should no longer be perceived as an abstract mathematical hurdle, but as the essential compass of the modern biologist. My goal is to eliminate the black box of software and equip every student with the methodological keys to design robust, reproducible, and publishable experiments.”',
        teachPhilP: 'This course was crafted to guide Master of Biochemistry students step by step, without any programming barrier, replacing tedious manual calculations with smart automation in Python and Jupyter while preserving uncompromising rigor in biological interpretation.',
        teachSkill1: "Factorial Designs & Advanced ANOVA",
        teachSkill2: "Nonlinear Enzyme Kinetics (NLLS)",
        teachSkill3: "Multivariate Analysis (Omics PCA & HCA)",
        teachSkill4: "Analytical Validation (LOD, LOQ, ICH Q2)",
        teachSkill5: "Scientific Programming in Python / R",
        teachSkill6: "3Rs Ethics & ARRIVE 2.0 Guidelines",

        // Footer
        footTitle: '<i class="fas fa-dna"></i> Biostatistics & Modeling',
        footDesc1: "Official academic portal for Master 2 Applied Biochemistry. Faculty of Sciences, Department of Biology, University M'Hamed Bougara of Boumerdès (UMBB).",
        footDesc2: "Complete bilingual resources (FR / EN): Beamer slides, course handouts, tutorial sheets, interactive Jupyter notebooks, and real datasets.",
        footNavTitle: "Quick Navigation",
        footNav1: '<i class="fas fa-chevron-right"></i> Portal Home',
        footNav2: '<i class="fas fa-chevron-right"></i> Syllabus & 3 Pillars',
        footNav3: '<i class="fas fa-chevron-right"></i> Interactive Simulator (Ch. 0)',
        footNav4: '<i class="fas fa-chevron-right"></i> Download Hub',
        footNav5: '<i class="fas fa-chevron-right"></i> Python / Jupyter Guide',
        footNav6: '<i class="fas fa-chevron-right"></i> 13 HD Figures Gallery',
        footNav7: '<i class="fas fa-chevron-right"></i> Instructor Profile',
        footRespTitle: "Course Coordinator",
        footRespRole: "Lecturer-Researcher",
        footRespDept: "Department of Biology",
        footRespFac: "Faculty of Sciences — UMBB",
        footRespCity: "Boumerdès, Algeria",
        footRespYear: "Academic Year 2026 — 2027",
        footCopy: "&copy; 2026 — 2027 Dr. Sarra BENMOUMOU-HOSNI • University M'Hamed Bougara of Boumerdès. All rights reserved.",
        footMod: "Biostatistics Module (Master 2 Applied Biochemistry)",

        // App JS dynamic
        copyBtn: '<i class="fas fa-copy"></i> Copy',
        toastCopyOk: "Command copied to clipboard!",
        toastCopyErr: "Unable to copy automatically.",
        toastThemeDark: "Dark Mode enabled",
        toastThemeLight: "Light Mode enabled",
        toastLang: "Language: English",

        // simulateurs.html specific
        simHubBack: '<i class="fas fa-arrow-left"></i> Back to Main Portal',
        simHubTag: '<i class="fas fa-flask"></i> Dedicated Virtual Laboratory',
        simHubTitle: "Interactive Biostatistics Simulation Hub",
        simHubSub: "Select a chapter to access its dedicated simulators. Adjust parameters live and inspect publication-standard visualizations.",
        simHubCh0: '<i class="fas fa-chart-line"></i> Chapter 0: Foundations & Probability <span class="badge-status">8 Simulators</span>',
        simHubCh1: '<i class="fas fa-cubes"></i> Chapter 1: Two-Way Crossed ANOVA <span class="badge-status">Interactive</span>',
        simHubChMore: '<i class="fas fa-layer-group"></i> Other Chapters (Catalog) <span class="badge-status">Coming Soon</span>',
        simCh1Badge: "Chapter 01",
        simCh1Title: "Two-Way Crossed ANOVA & Interaction Simulator",
        simCh1Sub: "Graphically explore response profiles to detect interaction between two factors (e.g., Antioxidant Treatment and Genotype). Observe parallelism vs. crossing effects on sum-of-squares ($SS$) partitioning and the $F$-statistic.",
        simCh1CtrlTitle: '<i class="fas fa-sliders-h"></i> Factorial Model Parameters',
        simCh1EffA: "Factor A Effect (Treatment Dose)",
        simCh1EffB: "Factor B Effect (Diabetic Genotype)",
        simCh1EffAB: "Interaction Term ($\\alpha\\beta$: Synergy/Antagonism)",
        simCh1AbHint: "Value 0 = Perfectly parallel lines (Additivity).",
        simCh1KLbl: "Group Size ($K$ replicates)",
        simCh1MSSAB: "Interaction Variance ($SS_{AB}$)",
        simCh1MFAB: "$F_{\\text{obs}}$ Statistic (Interaction)",
        simCh1MPAB: "$p$-value",
        simCh1MStatus: "Model Diagnosis",
        simMoreTag: '<i class="fas fa-road"></i> Experimental Roadmap',
        simMoreTitle: "Upcoming Digital Simulators",
        simMoreSub: "Each curriculum chapter will feature its own interactive testbench to strengthen biomathematical intuition for Master 2 students.",
        simMoreC2Title: "Hierarchical (Nested) ANOVA",
        simMoreC2Desc: "Multilevel variance decomposition simulator (animals, organs, histological sections) to prevent pseudoreplication.",
        simMoreC2Status: '<i class="fas fa-spinner fa-spin"></i> In Development',
        simMoreC3Title: "Repeated Measures & Mixed Models",
        simMoreC3Desc: "Time-course enzyme kinetics simulator with covariance matrices (Mauchly's sphericity and Greenhouse-Geisser correction).",
        simMoreC4Title: "Nonlinear Regression & Michaelis-Menten",
        simMoreC4Desc: "Iterative Gauss-Newton fitting, dynamic $V_{\\max}$ and $K_m$ estimation, and Lineweaver-Burk comparison.",
        simMoreC5Title: "Principal Component Analysis (PCA)",
        simMoreC5Desc: "6-variable mouse cohort (4 correlated morphological traits + Insulin & Glucose): Correlation Circle, Score Plot, Scree Plot, and 6×6 Correlation Matrix.",
        simMoreC5Active: '<i class="fas fa-check-circle"></i> Live — Open PCA Simulator',
        simMorePlanned: '<i class="fas fa-clock"></i> Planned',
        simHubCh5: '<i class="fas fa-compass"></i> Chapter 5: Mouse PCA (6 Variables) <span class="badge-status">Interactive</span>',
        simCh5Badge: "Chapter 05",
        simCh5Title: "PCA Simulator on Mouse Cohort (6 Variables: Morphology & Metabolism)",
        simCh5Sub: "Explore how PCA compresses 6 mouse measurements — <strong>4 correlated morphological traits</strong> (Length, Mass, Tail, Abdomen $\\rightarrow$ PC1) and <strong>2 correlated metabolic markers</strong> (Insulin, Glucose $\\rightarrow$ PC2) — into 2 interpretable orthogonal axes.",
        simCh5CtrlTitle: '<i class="fas fa-sliders-h"></i> Mouse Cohort Parameters',
        simCh5NLbl: "Number of Mice ($N$)",
        simCh5R1Lbl: "Morphology Correlation ($r_{\\text{morpho}}$, 4 vars)",
        simCh5R2Lbl: "Metabolic Correlation ($r_{\\text{metab}}$, 2 vars)",
        simCh5NoiseLbl: "Biological / Technical Noise ($\\sigma_{\\epsilon}$)",
        simCh5StdChk: "Standardize variables ($Z$-score / Normalized PCA)",
        simCh5StdHint: "Essential when units differ (cm, g, µU/mL, g/L).",
        simCh5RegenBtn: '<i class="fas fa-dice"></i> Draw New Mouse Cohort',
        simCh5PresetsTitle: "Pedagogical Scenarios",
        simCh5PreIdeal: '<i class="fas fa-check-circle"></i> Clean 2 Axes',
        simCh5PreNoisy: '<i class="fas fa-random"></i> High Noise',
        simCh5PreUnscaled: '<i class="fas fa-exclamation-triangle"></i> Unscaled Trap',
        simCh5ViewBiplot: '<i class="fas fa-bullseye"></i> Circle & Score Plot',
        simCh5ViewScree: '<i class="fas fa-chart-bar"></i> Scree Plot',
        simCh5ViewCorr: '<i class="fas fa-th"></i> 6×6 Correlation Matrix',
        simCh5ViewTable: '<i class="fas fa-table"></i> Data & Loadings',
        simCh5MPc1: "PC1 Inertia ($\\lambda_1$)",
        simCh5MPc2: "PC2 Inertia ($\\lambda_2$)",
        simCh5MCum: "Captured Variance (PC1 + PC2)",
        simCh5MKaiser: "Retained Axes (Kaiser $\\lambda > 1$)"
      },
      figures: [
        {
          id: "fig00_distributions_sd_sem",
          img: "assets/figures_en/fig00_distributions_sd_sem.png",
          chapter: "Chapter 00: Introduction & Fundamentals",
          title: "Standard Deviation (SD) versus Standard Error (SEM)",
          formula: "SD = \\sqrt{\\frac{\\sum_{i=1}^N (x_i - \\bar{x})^2}{N-1}}, \\qquad SEM = \\frac{SD}{\\sqrt{N}}",
          method: "Gaussian Distribution & Central Limit Theorem",
          context: "Serum albumin assay in healthy rats (N = 25 vs N = 100).",
          interpretation: "Standard deviation (SD) measures true intrinsic biological dispersion across individuals and does not shrink with sample size. Standard error (SEM) quantifies uncertainty around the estimated mean and scales as 1/√N. Using SEM to artificially shrink error bars is scientifically misleading."
        },
        {
          id: "fig00_hypothesis_testing_alpha_beta",
          img: "assets/figures_en/fig00_hypothesis_testing_alpha_beta.png",
          chapter: "Chapter 00: Introduction & Fundamentals",
          title: "Rejection Regions, Alpha Risk & Statistical Power (1-β)",
          formula: "P(\\text{Reject } H_0 \\mid H_0 \\text{ true}) = \\alpha, \\qquad P(\\text{Reject } H_0 \\mid H_1 \\text{ true}) = 1 - \\beta",
          method: "Neyman-Pearson Two-Sided Hypothesis Test",
          context: "Evaluation of the hypoglycemic effect of an aqueous medicinal plant extract.",
          interpretation: "Risk α (5%) corresponds to the false-positive rate (wrongly rejecting H0). Statistical power (1-β ≥ 80%) represents the trial's ability to detect a real therapeutic difference. An underpowered study inevitably leads to false negatives (β error)."
        },
        {
          id: "fig01_interaction_profiles",
          img: "assets/figures_en/fig01_interaction_profiles.png",
          chapter: "Chapter 01: Two-Way Crossed ANOVA",
          title: "Interaction Profiles: Additivity versus Synergy",
          formula: "y_{ijk} = \\mu + \\alpha_i + \\beta_j + (\\alpha\\beta)_{ij} + \\epsilon_{ijk}",
          method: "Factorial Response Profile Analysis",
          context: "Insulin secretion in response to Glucose (Low vs High) and Incretins (GLP-1).",
          interpretation: "Parallel curves indicate no interaction (purely additive effect). Diverging or crossing curves reveal a significant statistical interaction: one factor's effect depends on the level of the other. Here, incretin acts strongly only at high glucose (therapeutic synergy)."
        },
        {
          id: "fig01_mda_two_way_anova",
          img: "assets/figures_en/fig01_mda_two_way_anova.png",
          chapter: "Chapter 01: Two-Way Crossed ANOVA",
          title: "Lipid Peroxidation (MDA) under Polyphenol Treatment",
          formula: "F_{\\text{obs}} = \\frac{MS_{\\text{Effect}}}{MS_{\\text{Residual}}}, \\qquad HSD = q_{\\alpha, k, \\nu} \\sqrt{\\frac{MS_R}{n}}",
          method: "Balanced 2x3 ANOVA followed by Tukey HSD post-hoc test",
          context: "Wild-Type (WT) vs Diabetic (db/db) rats receiving 0, 50, or 200 mg/kg curcumin.",
          interpretation: "MDA is massively elevated in untreated diabetic rats (intense oxidative stress). Curcumin lowers MDA in a dose-dependent manner, with a markedly stronger protective effect in diabetic animals than in controls (Status × Treatment interaction, p < 0.01)."
        },
        {
          id: "fig02_nested_design_tree",
          img: "assets/figures_en/fig02_nested_design_tree.png",
          chapter: "Chapter 02: Hierarchical (Nested) ANOVA",
          title: "Hierarchical Tree & Preventing Pseudoreplication",
          formula: "F(A) = \\frac{MS_A}{MS_{B(A)}}, \\qquad F(B(A)) = \\frac{MS_{B(A)}}{MS_{\\text{Residual}}}",
          method: "Mixed Model with Nested Factors (B ⊂ A)",
          context: "Biotechnological insulin production: 2 Processes → 3 Bioreactors → 4 Assayed Vials.",
          interpretation: "Each bioreactor belongs to a single process. The 4 vials sampled from the same tank are mere technical replicates. The main Process effect A must be tested against between-bioreactor variability MS_B(A), never against within-vial measurement error."
        },
        {
          id: "fig03_bradford_calibration",
          img: "assets/figures_en/fig03_bradford_calibration.png",
          chapter: "Chapter 03: Linear Regression",
          title: "Bradford Standard Curve (BSA), Bands & LOD/LOQ Limits",
          formula: "y = a x + b, \\qquad LOD = \\frac{3.3 \\cdot s_{y/x}}{a}, \\qquad LOQ = \\frac{10 \\cdot s_{y/x}}{a}",
          method: "Ordinary Least Squares (OLS) per ICH Q2(R1) Standards",
          context: "Spectrophotometric BSA assay at 595 nm (range 0 to 10 µg/mL).",
          interpretation: "The calibration line exhibits exemplary linearity (R² = 0.9992). The 95% confidence and prediction bands widen naturally toward the extremes. LOD (0.46 µg/mL) and LOQ (1.41 µg/mL) rigorously define the valid analytical working range."
        },
        {
          id: "fig03_residuals_diagnostics",
          img: "assets/figures_en/fig03_residuals_diagnostics.png",
          chapter: "Chapter 03: Linear Regression",
          title: "Quadruple Residual Diagnostics (Gauss-Markov)",
          formula: "e_i = y_i - \\hat{y}_i, \\qquad \\sum_{i=1}^n e_i = 0, \\qquad \\mathbb{E}(e_i) = 0",
          method: "Residuals vs Fitted, Normal Q-Q Plot, Scale-Location, Leverage",
          context: "Validation of linearity, normality, and homoscedasticity assumptions.",
          interpretation: "Residuals are evenly scattered around zero with no U-shape (no nonlinear curvature) and no funnel pattern (homoscedasticity satisfied). The Q-Q plot confirms alignment along the theoretical normal line with no high-leverage outlier."
        },
        {
          id: "fig04_nlls_vs_lineweaver_burk",
          img: "assets/figures_en/fig04_nlls_vs_lineweaver_burk.png",
          chapter: "Chapter 04: Nonlinear Regression",
          title: "Direct Nonlinear Fit (NLLS) versus Lineweaver-Burk",
          formula: "v = \\frac{V_{\\max}[S]}{K_m + [S]} \\qquad \\Longleftrightarrow \\qquad \\frac{1}{v} = \\frac{K_m}{V_{\\max}}\\frac{1}{[S]} + \\frac{1}{V_{\\max}}",
          method: "Levenberg-Marquardt Algorithm vs Double Reciprocal",
          context: "Alkaline phosphatase enzyme kinetics on pNPP substrate.",
          interpretation: "The Lineweaver-Burk double-reciprocal plot compresses high-concentration points and artificially stretches low-concentration errors, severely biasing Km. Direct nonlinear least squares (NLLS) is unbiased, preserves the true error metric, and is required by international journals."
        },
        {
          id: "fig04_sigmoidal_4pl_elisa",
          img: "assets/figures_en/fig04_sigmoidal_4pl_elisa.png",
          chapter: "Chapter 04: Nonlinear Regression",
          title: "4-Parameter Logistic (4PL) Sigmoidal Model",
          formula: "y = D + \\frac{A - D}{1 + \\left(\\frac{x}{C}\\right)^B}",
          method: "Sigmoidal NLLS Fitting for Immunoassays",
          context: "Interleukin-6 (IL-6) ELISA assay with EC50 estimation.",
          interpretation: "The 4PL model accurately captures optical background (A = 0.045), chromogenic saturation (D = 2.450), Hill slope (B = 1.15), and median effective concentration EC50 (C = 62.5 pg/mL), enabling reliable quantification across orders of magnitude."
        },
        {
          id: "fig05_pca_correlation_and_scores",
          img: "assets/figures_en/fig05_pca_correlation_and_scores.png",
          chapter: "Chapter 05: Principal Component Analysis (PCA)",
          title: "Correlation Circle & Patient Factorial Plane",
          formula: "z_{ij} = \\frac{x_{ij} - \\bar{x}_j}{s_j}, \\qquad \\sum_{k=1}^2 \\lambda_k = 78.0\\% \\text{ of total inertia}",
          method: "Standardized PCA on Serum Metabolomics Data",
          context: "Cohort of 40 patients: Healthy Controls vs Diabetic vs Hepatic NASH.",
          interpretation: "PC1 (53.0%) opposes inflammation/oxidative stress markers (IL-6, MDA, TNF-α) against antioxidant defenses (Catalase). NASH patients separate cleanly to the far right. PC2 (25.0%) is primarily driven by SOD."
        },
        {
          id: "fig06_dendrogram_ward.png",
          img: "assets/figures_en/fig06_dendrogram_ward.png",
          chapter: "Chapter 06: Hierarchical Cluster Analysis (HCA)",
          title: "Ward Dendrogram & Optimal Cut Threshold",
          formula: "\\Delta I(A, B) = \\frac{n_A n_B}{n_A + n_B} \\, d_E^2(g_A, g_B)",
          method: "Agglomerative Hierarchical Clustering (Ward's Criterion)",
          context: "Multivariate typing of patient/strain profiles.",
          interpretation: "The dendrogram merges the closest samples step by step while minimizing within-cluster inertia loss. The horizontal red threshold at the major inertia jump unambiguously identifies k = 3 distinct phenotypic clusters."
        },
        {
          id: "fig07_power_sample_size_curve",
          img: "assets/figures_en/fig07_power_sample_size_curve.png",
          chapter: "Chapter 07: Interpretation & Best Practices",
          title: "Statistical Power (1-β) as a Function of Sample Size",
          formula: "n = \\frac{2 \\cdot (Z_{\\alpha/2} + Z_\\beta)^2}{d^2}, \\qquad d = \\frac{|\\mu_1 - \\mu_2|}{s}",
          method: "A Priori Power & Sample Size Calculation",
          context: "Animal experiment planning under the 3Rs principle (Replacement, Reduction, Refinement).",
          interpretation: "For a moderate biological effect (d = 0.5), at least n = 17 animals per group are required to achieve the 80% publication standard. Testing n = 3 animals yields < 25% power, causing massive false negatives and effect inflation if significance occurs by chance."
        },
        {
          id: "fig07_barplot_vs_boxplot_transparency",
          img: "assets/figures_en/fig07_barplot_vs_boxplot_transparency.png",
          chapter: "Chapter 07: Interpretation & Best Practices",
          title: "Data Transparency: Misleading Barplot vs Boxplot + Jitter",
          formula: "\\text{Median}, \\qquad IQR = Q_3 - Q_1, \\qquad \\text{Whiskers} = 1.5 \\times IQR",
          method: "Nature / Cell / PLOS Publication Guidelines",
          context: "Visualization of continuous biomarkers in animal studies.",
          interpretation: "A solid bar chart with an SD whisker hides the underlying distribution and conceals bimodal subgroups or outliers. Combining a Boxplot with all individual data points (Jitter) provides the complete transparency required by modern journals."
        }
      ],
      osGuide: {
        windows: [
          { step: 1, title: "Download & Install Anaconda (Windows)", desc: "Download the Windows 64-Bit Graphical Installer from the official Anaconda website.", cmd: "https://www.anaconda.com/download" },
          { step: 2, title: "Open 'Anaconda Prompt'", desc: "In the Windows Start Menu, search for and launch 'Anaconda Prompt' (Administrator mode recommended).", cmd: "conda --version" },
          { step: 3, title: "Create a Dedicated 'biostat' Environment", desc: "Isolate scientific packages in a clean virtual environment running Python 3.11.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activate the Virtual Environment", desc: "Activate your biostat environment before running any lab.", cmd: "conda activate biostat" },
          { step: 5, title: "Install the Complete Scientific Stack", desc: "Install all libraries needed for biochemistry labs (arrays, plotting, regression, PCA/HCA, and Jupyter).", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Navigate to the Labs Folder & Launch Jupyter", desc: "Move into your course folder and start the interactive browser workspace.", cmd: "cd Documents/Cours_bio_state/website/downloads/en/tp && jupyter notebook" }
        ],
        macos: [
          { step: 1, title: "Download Miniconda or Anaconda (macOS)", desc: "Download the installer matching your Mac CPU (Apple Silicon M1/M2/M3 or Intel) from the official site.", cmd: "https://docs.conda.io/en/latest/miniconda.html" },
          { step: 2, title: "Open the Terminal App", desc: "Press Cmd + Space, type 'Terminal', and hit Enter.", cmd: "conda --version" },
          { step: 3, title: "Create the Dedicated Environment", desc: "Create an isolated environment optimized for macOS.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activate the Environment", desc: "Activate the biostat session.", cmd: "conda activate biostat" },
          { step: 5, title: "Install Scientific Libraries", desc: "Install the Python scientific stack with Retina/Matplotlib support.", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Start the Jupyter Server", desc: "Navigate to the labs directory and launch Jupyter Notebook.", cmd: "cd ~/Documents/Cours_bio_state/website/downloads/en/tp && jupyter notebook" }
        ],
        linux: [
          { step: 1, title: "Download & Install Miniconda (Linux)", desc: "Download the official shell installer and run it in your bash terminal.", cmd: "wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh && bash Miniconda3-latest-Linux-x86_64.sh" },
          { step: 2, title: "Reload Your Bash Session", desc: "Refresh your shell profile to load the conda command.", cmd: "source ~/.bashrc && conda --version" },
          { step: 3, title: "Create the 'biostat' Environment", desc: "Create an isolated virtual environment under Python 3.11.", cmd: "conda create -n biostat python=3.11 -y" },
          { step: 4, title: "Activate the Environment", desc: "Activate your working environment.", cmd: "conda activate biostat" },
          { step: 5, title: "Install Scientific Packages", desc: "Install NumPy, SciPy, Pandas, Seaborn, Scikit-learn, and Jupyter.", cmd: "pip install numpy scipy pandas matplotlib seaborn scikit-learn statsmodels jupyter" },
          { step: 6, title: "Launch Jupyter Notebook", desc: "Go to the labs directory and launch the application.", cmd: "cd ~/Documents/Cours_bio_state/website/downloads/en/tp && jupyter notebook" }
        ]
      },
      sim: {
        skewTrueMean: "True Pop. Mean μ",
        skewSampleMean: "Sample Mean x̄",
        skewSampleMed: "Sample Median",
        skewXAxis: "IL-6 Cytokine Assay (pg/mL) — Blue dots: individual sampled measurements",
        sdBar: "Biological Dispersion",
        semBar: "Mean Estimation Precision",
        sdXAxis: "Serum Protein Concentration (g/L)",
        boxOutlier: "Outlier!",
        boxXAxis: "Enzyme Activity (U/mg protein)",
        bayesBars: [
          { short: "True Positives", sub: "Diseased +" },
          { short: "False Positives", sub: "Healthy +" },
          { short: "False Negatives", sub: "Diseased -" },
          { short: "True Negatives", sub: "Healthy -" }
        ],
        bayesTitle: "Simulated Cohort: N = 10,000 Screened Subjects",
        bayesFpSuffix: "healthy subjects tested positive",
        bayesCalcTitle: "Step-by-Step Calculation of Posterior Probability $P(M \\mid +)$:",
        bayesCalcConclusion: (totPos, vp, vpp, fp) => `$\\implies$ Out of $\\mathbf{${totPos}}$ subjects testing positive in the cohort, only $\\mathbf{${vp}}$ are truly diseased (${vpp}%) and $\\mathbf{${fp}}$ are false positives (${(100 - parseFloat(vpp)).toFixed(1)}%)!`,
        normPresets: {
          height_m: { name: 'Adult Height (Men)', mu: 175, sigma: 7.0, unit: 'cm', label: 'Height in cm', step: 1 },
          height_f: { name: 'Adult Height (Women)', mu: 163, sigma: 6.5, unit: 'cm', label: 'Height in cm', step: 1 },
          albumin: { name: 'Serum Albumin', mu: 42.0, sigma: 3.5, unit: 'g/L', label: 'Serum albumin (g/L)', step: 0.5 },
          glucose: { name: 'Fasting Glucose', mu: 0.95, sigma: 0.08, unit: 'g/L', label: 'Blood glucose (g/L)', step: 0.01 },
          custom: { name: 'Custom Parameter', mu: 100, sigma: 15, unit: 'units', label: 'Numerical value', step: 1 }
        },
        normBioStd: "95.00% (Clinical Standard)",
        normOfPop: "of the population",
        tclTopTitle: (dist, cnt) => `1. Parent Population (${dist.toUpperCase()}) — ${cnt} points drawn in teal`,
        tclBotTitle: (k) => `2. Distribution of Sample Means (K = ${k} drawn samples)`,
        tclSamplesUnit: "samples",
        tclAnimStart: '<i class="fas fa-play"></i> Continuous Animation',
        tclAnimPause: '<i class="fas fa-pause"></i> Pause',
        ciTrueMean: "True Mean μ =",
        hypoCrit: "Critical Threshold",
        hypoH0: "Distribution under H0 (No effect)",
        hypoH1: "Distribution under H1 (True effect)",
        anovaXLabels: ['Control (0 mg/kg)', 'Dose 50 mg/kg', 'Dose 100 mg/kg'],
        anovaWT: "Wild-Type Mice (WT)",
        anovaDB: "Diabetic Mice (db/db)",
        anovaDiagParallel: "Parallel Lines: No interaction (Additive Model Validated). Factor effects act independently.",
        anovaDiagSynergy: "Diverging / Non-Parallel Lines: Significant Synergistic Interaction (p < 0.05)!",
        anovaDiagAntag: "Crossing Lines: Significant Antagonistic Interaction!",
        anovaStatusParallel: "Additive Model",
        anovaStatusInter: "Significant Interaction",
        anovaNoInterTitle: "No Interaction Detected",
        anovaHasInterTitle: "Significant Interaction Detected",
        pca: {
          vars: [
            { key: 'taille', short: 'Length', full: 'Body Length (cm)', unit: 'cm', block: 'Morphology' },
            { key: 'masse', short: 'Mass', full: 'Body Mass (g)', unit: 'g', block: 'Morphology' },
            { key: 'queue', short: 'Tail', full: 'Tail Length (cm)', unit: 'cm', block: 'Morphology' },
            { key: 'abdomen', short: 'Abdomen', full: 'Abdominal Circ. (cm)', unit: 'cm', block: 'Morphology' },
            { key: 'insuline', short: 'Insulin', full: 'Insulin (µU/mL)', unit: 'µU/mL', block: 'Metabolism' },
            { key: 'glycemie', short: 'Glucose', full: 'Glucose (g/L)', unit: 'g/L', block: 'Metabolism' }
          ],
          groups: ['Small Healthy', 'Large Healthy', 'Diabetic'],
          circleTitle: 'A. Correlation Circle (Variables)',
          circleSubtitle: 'Close arrows = + correlation | 90° angle = independent',
          scoresTitle: 'B. Mouse Score Plot (Individuals)',
          blockMorpho: 'Morphology Block (4 vars)',
          blockMetab: 'Metabolism Block (2 vars)',
          pc1Short: 'PC1 Axis (Morphology)',
          pc2Short: 'PC2 Axis (Metabolism)',
          unscaledAxis: 'Unstandardized axis (dominated by large units)',
          screeTitle: 'Eigenvalue Scree Plot & Kaiser Criterion (λ > 1)',
          screeY1: 'Eigenvalue (λ)',
          screeY2: 'Cumulative Variance (%)',
          screeKaiser: 'Kaiser Threshold (λ = 1.0)',
          corrTitle: '6 × 6 Correlation Matrix: Two Correlated Variable Blocks',
          tblDataTitle: 'Preview of First 10 Mice (Raw Measurements)',
          tblLoadTitle: 'Variable Loadings & Representation Quality (cos²)',
          tblMouseCol: 'Mouse',
          tblGroupCol: 'Phenotype',
          tblVarCol: 'Variable',
          tblBlockCol: 'Block',
          tblCos2Col: 'cos² (PC1+PC2)',
          diagTitleOk: 'Clean Orthogonal Structure into 2 Principal Components',
          diagTitleWarn: 'Warning: Unstandardized PCA (Unit Scale Trap!)',
          diagOk: (v1, v2, cum, k) => `Axis <strong>PC1 (${v1}%)</strong> groups the <strong>4 correlated morphological variables</strong> (Length, Mass, Tail, Abdomen). Orthogonally at 90°, axis <strong>PC2 (${v2}%)</strong> captures the <strong>2 correlated metabolic variables</strong> (Insulin, Glucose). Together, this 2D plane preserves <strong>${cum}% of total inertia</strong> across all 6 dimensions and cleanly separates diabetic mice (${k} axes retained by Kaiser).`,
          diagWarn: (v1) => `Without $Z$-score standardization, variables with large numeric variance (<strong>Mass in g</strong> and <strong>Insulin in µU/mL</strong>) artificially overwhelm Glucose (g/L) and lengths (cm), distorting PC1 (${v1}%). Re-enable standardization to restore equal weighting.`
        }
      }
    }
  };

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'fr') return qLang;
    } catch (e) {}
    const saved = localStorage.getItem('bio_lang');
    if (saved === 'en' || saved === 'fr') return saved;
    return 'fr';
  }

  let currentLang = resolveInitialLang();

  function getLangPack(lang) {
    return I18N[lang === 'en' ? 'en' : 'fr'];
  }

  function applyDomTranslations(lang) {
    const pack = getLangPack(lang);
    const ui = pack.ui;

    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    const isSimPage = window.location.pathname.indexOf('simulateurs') !== -1;
    document.title = isSimPage ? pack.meta.simTitle : pack.meta.indexTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isSimPage ? pack.meta.simDesc : pack.meta.indexDesc);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (ui[key] !== undefined) el.textContent = ui[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (ui[key] !== undefined) el.innerHTML = ui[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (ui[key] !== undefined) el.setAttribute('placeholder', ui[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (ui[key] !== undefined) el.setAttribute('title', ui[key]);
    });

    // Update language-adaptive hrefs (e.g. syllabus chapter cards & sim hub cross-links)
    document.querySelectorAll('[data-href-fr][data-href-en]').forEach(el => {
      const targetHref = el.getAttribute(lang === 'en' ? 'data-href-en' : 'data-href-fr');
      if (targetHref) el.setAttribute('href', targetHref);
    });

    // Update FR / EN switcher pills
    document.querySelectorAll('.lang-opt-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-choice') === lang);
    });
  }

  function setLanguage(lang, showNotice = false) {
    const normalized = lang === 'en' ? 'en' : 'fr';
    currentLang = normalized;
    localStorage.setItem('bio_lang', normalized);

    applyDomTranslations(normalized);

    window.dispatchEvent(new CustomEvent('biostat:langchange', { detail: { lang: normalized } }));

    if (typeof window.renderAllLatex === 'function') {
      window.renderAllLatex(document.body);
    }

    if (showNotice && typeof window.showToast === 'function') {
      window.showToast(getLangPack(normalized).ui.toastLang);
    }
  }

  function initLanguageToggle() {
    applyDomTranslations(currentLang);

    document.querySelectorAll('.lang-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-lang-choice');
        if (chosen && chosen !== currentLang) {
          setLanguage(chosen, true);
        }
      });
    });
  }

  window.BIOSTAT_I18N = I18N;
  window.getCurrentLang = () => currentLang;
  window.getI18nPack = () => getLangPack(currentLang);
  window.setLanguage = setLanguage;
  window.tUi = (key) => {
    const pack = getLangPack(currentLang);
    return pack.ui[key] !== undefined ? pack.ui[key] : key;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageToggle);
  } else {
    initLanguageToggle();
  }
})();
