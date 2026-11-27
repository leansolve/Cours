(() => {
  // data.js
  var COURSE_META = {
    title: "Management pr\xE9dictif de projet",
    subtitle: "Partie 1 \u2014 Du management pr\xE9dictif au management agile",
    institution: "IHEC Carthage",
    author: "M. Sofien MELKI et M. Slim MESFAR",
    year: "2025-2026"
  };
  var GLOSSARY = [
    { term: "Projet", def: "Action entreprise, temporaire, d\xE9cid\xE9e pour cr\xE9er un produit, un service ou un r\xE9sultat unique (PMBOK). Il a un d\xE9but et une fin, et le r\xE9sultat s'obtient par \xE9laboration progressive." },
    { term: "PMBOK", def: "Guide du PMI qui d\xE9cline le management de projet autour de 10 domaines de connaissance et de groupes de processus, utilisables tout au long du cycle de vie." },
    { term: "Chef de projet", def: "Personne responsable de l'atteinte des objectifs du projet. Il identifie les interlocuteurs, cr\xE9e et anime l'\xE9quipe, r\xE9sout les conflits et garde une vision \xE0 360\xB0." },
    { term: "Commanditaire", def: "Personne ou groupe qui finance le projet, en capitaux ou en nature. Il le soutient, le porte aupr\xE8s de la direction et sert de point d'escalade pour les probl\xE8mes majeurs." },
    { term: "Parties prenantes", def: "Toute entit\xE9 physique ou morale qui a de l'impact ou de l'int\xE9r\xEAt, direct ou indirect, sur le projet : clients, organismes de tutelle, concurrents, actionnaires\u2026" },
    { term: "Gestion de projet", def: "Ensemble des outils mis \xE0 disposition du groupe de projet pour le conduire : approche m\xE9thodologique pour piloter avec la meilleure visibilit\xE9 sur l'avancement. Niveau op\xE9rationnel." },
    { term: "Direction de projet", def: "A pour mission de donner des objectifs (strat\xE9giques, politiques, organisationnels, humains) et de fournir les moyens pour mettre en \u0153uvre le projet. Niveau strat\xE9gique." },
    { term: "Portefeuille", def: "Selon le PMI, il offre un moyen de jeter un pont entre la strat\xE9gie et la mise en \u0153uvre : on juge chaque projet potentiel selon sa contribution aux objectifs m\xE9tiers." },
    { term: "Programme", def: "Groupe de projets connexes g\xE9r\xE9s de mani\xE8re coordonn\xE9e pour obtenir des b\xE9n\xE9fices que leur gestion individuelle n'apporterait pas." },
    { term: "Bureau des projets (PMO)", def: "Unit\xE9 organisationnelle charg\xE9e du management centralis\xE9 et coordonn\xE9 des projets de son domaine, du simple soutien jusqu'\xE0 la gestion directe d'un projet." },
    { term: "Lean (3M)", def: "\xC9liminer les gaspillages : Muda (activit\xE9 sans valeur ajout\xE9e), Mura (irr\xE9gularit\xE9), Muri (exc\xE8s, efforts d\xE9raisonnables)." },
    { term: "Roue de Deming", def: "Cycle d'am\xE9lioration continue en 4 temps : Planifier, Faire, V\xE9rifier, Agir (PDCA)." },
    { term: "Charte de projet", def: "Document d\xE9livr\xE9 par le commanditaire qui autorise formellement l'existence du projet et donne au chef de projet le pouvoir d'utiliser les ressources. Il d\xE9crit but, objectifs et p\xE9rim\xE8tre." },
    { term: "MOA / MOE", def: "MOA : Ma\xEEtrise d'Ouvrage (le commanditaire du r\xE9sultat). MOE : Ma\xEEtrise d'\u0152uvre (celui qui r\xE9alise)." },
    { term: "WBS", def: "Work Breakdown Structure : structure de d\xE9coupage du projet. D\xE9composition hi\xE9rarchique et visuelle du p\xE9rim\xE8tre en livrables, du projet jusqu'aux activit\xE9s et t\xE2ches." },
    { term: "RACI", def: "Matrice des responsabilit\xE9s : pour chaque t\xE2che, qui est Responsable (R), Approbateur/Autorit\xE9 (A), Consult\xE9 (C), Inform\xE9 (I). RASCI ajoute S : Supportive." },
    { term: "T\xE2che", def: "Action \xE0 mener pour aboutir \xE0 un r\xE9sultat : objectif pr\xE9cis et mesurable, ressources adapt\xE9es, charge de travail, dur\xE9e, dates de d\xE9but et de fin." },
    { term: "Jalon", def: "\xC9v\xE9nement cl\xE9 montrant une certaine progression : date importante de r\xE9alisation, r\xE9alisation concr\xE8te, point de synchronisation." },
    { term: "Livrable", def: "Tout r\xE9sultat repr\xE9sentant l'ach\xE8vement d'une partie du projet." },
    { term: "Marge", def: "Possibilit\xE9 qu'une t\xE2che soit retard\xE9e sans impacter le projet." },
    { term: "Gantt", def: "Diagramme cr\xE9\xE9 vers 1910 par Henry Gantt : les t\xE2ches en ordonn\xE9e, le temps en abscisse. Visualise l'ordre de passage et la dur\xE9e." },
    { term: "PERT", def: "Program Evaluation and Review Technique (1958, projet Polaris) : r\xE9seau de t\xE2ches (arcs) et d'\xE9tapes (n\u0153uds) pour calculer le chemin critique et les marges." },
    { term: "Chemin critique", def: "Cha\xEEne de t\xE2ches la plus longue entre le d\xE9but et la fin du projet : marge nulle. Sa dur\xE9e donne le d\xE9lai du projet ; tout retard dessus retarde le projet." },
    { term: "Marge libre", def: "Retard possible d'une t\xE2che sans retarder le d\xE9but au plus t\xF4t des t\xE2ches suivantes. ML = fin au plus t\xF4t \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e." },
    { term: "Marge totale", def: "Retard possible d'une t\xE2che sans retarder la fin du projet. MT = fin au plus tard \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e." },
    { term: "RBS", def: "Resource Breakdown Structure : organigramme des ressources du projet, class\xE9es ici par type de co\xFBt (travail, consommable, co\xFBt fixe)." },
    { term: "Co\xFBt fixe", def: "Co\xFBt factur\xE9 par t\xE2che, en forfait, ind\xE9pendant de la dur\xE9e (ex : prime d'assurance de 6 000 TND)." },
    { term: "Criticit\xE9 d'un risque", def: "Niveau d'un risque obtenu en croisant sa probabilit\xE9 (1 \xE0 4) et son impact (1 \xE0 4) : niveau = (P + I) / 2, soit Faible (moins de 2), Moyen (de 2 \xE0 moins de 3) ou Significatif (3 et plus)." },
    { term: "Project Book", def: "Classeur Excel du projet : un tableau de bord et une feuille mod\xE8le par artefact de management (charte, registres, WBS, \xE9ch\xE9ancier, budget, suivis, le\xE7ons tir\xE9es)." },
    { term: "Registre des parties prenantes", def: "Feuille du Project Book qui liste chaque partie prenante avec sa cat\xE9gorie (interne ou externe), son int\xE9r\xEAt, son pouvoir, ses exigences et ses pr\xE9f\xE9rences de communication. Mise \xE0 jour au minimum chaque semaine." },
    { term: "Objectif SMART", def: "Objectif Sp\xE9cifique, Mesurable, Atteignable, R\xE9alisable et Temporellement d\xE9fini, suivi par une valeur initiale, une valeur cible et un avancement." },
    { term: "Registre de risques", def: "Feuille du Project Book qui recense chaque risque : cat\xE9gorie, description et d\xE9clencheur, probabilit\xE9, impact, niveau, r\xE9ponse, actions, propri\xE9taire et statut (Actuel, R\xE9siduel, Obsol\xE8te)." },
    { term: "ES, EF, LS, LF", def: "Notation anglaise des dates du r\xE9seau : Early Start (d\xE9but au plus t\xF4t), Early Finish (fin au plus t\xF4t), Late Start (d\xE9but au plus tard), Late Finish (fin au plus tard). MT = marge totale, ML = marge libre." }
  ];
  var cp = (q, options, correct, explanation) => ({ q, options, correct, explanation });
  var CHAPTERS = [
    // ============================================================ 1
    {
      id: "c1",
      title: "Introduction : qu'est-ce qu'un projet ?",
      icon: "book",
      spreads: [
        {
          id: "c1s1",
          pageTitle: "Qu'est-ce qu'un projet ?",
          objective: "Identifier les caract\xE9ristiques communes \xE0 tous les projets.",
          theory: [
            "Un grand chantier, l'avion du futur, une application CRM, la coupe du monde, un voyage ou un simple d\xE9m\xE9nagement : <b>tous ces projets ont des points communs</b>.",
            "Selon le PMBOK, un <mark data-term='Projet'>projet</mark> est \xAB une action entreprise, temporaire, d\xE9cid\xE9e dans le but de cr\xE9er un produit, un service ou un r\xE9sultat unique \xBB.",
            "<b>Temporaire</b> : d\xE9but et fin d\xE9termin\xE9s, la dur\xE9e est finie. <b>Unique</b> : ce n'est pas une op\xE9ration r\xE9p\xE9titive, m\xEAme si le r\xE9sultat peut l'\xEAtre. Le r\xE9sultat est obtenu par <b>\xE9laboration progressive</b>."
          ],
          takeaway: "Un projet est n\xE9 d'une id\xE9e, cr\xE9e un r\xE9sultat unique, dure un temps limit\xE9 et mobilise une organisation et un budget limit\xE9s.",
          visual: { type: "seq", data: { title: "Ce que tous les projets ont en commun", items: [
            { t: "N\xE9 d'une id\xE9e", d: "Chaque projet est n\xE9 d'une id\xE9e." },
            { t: "Un produit ou service unique", d: "Il cr\xE9e un produit ou un service unique." },
            { t: "Temporaire", sub: "un d\xE9but et une fin", d: "Il est temporaire : il a un d\xE9but et une fin." },
            { t: "Une organisation temporaire", sub: "groupe d'individus associ\xE9s pendant une p\xE9riode limit\xE9e", d: "Il dispose d'une organisation temporaire : un groupe d'individus associ\xE9s pendant une p\xE9riode limit\xE9e." },
            { t: "Un budget non illimit\xE9", d: "Le budget n'est pas illimit\xE9." },
            { t: "Des ressources", sub: "humaines ou mat\xE9rielles", d: "Il mobilise des ressources humaines ou mat\xE9rielles." },
            { t: "Une coordination multidisciplinaire", sub: "plusieurs comp\xE9tences, experts, sp\xE9cialistes", d: "Il n\xE9cessite une coordination multidisciplinaire (plusieurs comp\xE9tences, experts, sp\xE9cialistes)." }
          ] } },
          checkpoint: cp("Qu'est-ce qui distingue un projet d'une op\xE9ration courante ?", ["Il est temporaire et produit un r\xE9sultat unique", "Il n'a pas de budget", "Il se r\xE9p\xE8te \xE0 l'identique chaque mois"], 0, "Un projet a un d\xE9but et une fin et cr\xE9e un r\xE9sultat unique ; une op\xE9ration est r\xE9p\xE9titive et continue.")
        },
        {
          id: "c1s2",
          pageTitle: "Trois d\xE9finitions d'un projet",
          objective: "Comparer les d\xE9finitions de Harvard Business Review, de l'ISO et du PMI.",
          theory: [
            "Trois r\xE9f\xE9rences donnent une d\xE9finition du <mark data-term='Projet'>projet</mark>, avec chacune sa nuance.",
            "<b>HBR</b> insiste sur l'allocation sp\xE9cifique de ressources ; l'<b>ISO</b> sur un processus unique de t\xE2ches coordonn\xE9es et ma\xEEtris\xE9es, avec des exigences de d\xE9lais, co\xFBts et ressources ; le <b>PMI</b> sur la cr\xE9ation d'un produit ou d'un savoir unique, de la plus petite \xE0 la plus grande taille.",
            "Le PMI pr\xE9cise qu'un projet peut impliquer une seule personne ou des milliers, durer des jours ou des ann\xE9es, simple comme un \xE9v\xE9nement d'une journ\xE9e ou complexe comme un barrage."
          ],
          takeaway: "Toutes les d\xE9finitions convergent : unique, born\xE9 dans le temps, dot\xE9 de ressources et orient\xE9 vers un objectif.",
          visual: { type: "definitions", data: { title: "Trois d\xE9finitions", items: [
            { t: "Harvard Business Review", sub: "Ensemble unique d'activit\xE9s destin\xE9 \xE0 produire un r\xE9sultat d\xE9fini, dans un calendrier \xE9tabli, avec une allocation sp\xE9cifique de ressources.", d: "Un ensemble unique d'activit\xE9s pour un r\xE9sultat d\xE9fini, dans un calendrier \xE9tabli, avec une allocation sp\xE9cifique de ressources." },
            { t: "ISO", sub: "Processus unique d'activit\xE9s coordonn\xE9es et ma\xEEtris\xE9es, avec dates de d\xE9but et de fin, pour atteindre un objectif conforme \xE0 des exigences de d\xE9lais, co\xFBts et ressources.", d: "Un processus unique d'activit\xE9s coordonn\xE9es et ma\xEEtris\xE9es, avec dates de d\xE9but et de fin, visant un objectif conforme \xE0 des exigences de d\xE9lais, de co\xFBts et de ressources." },
            { t: "PMI", sub: "Activit\xE9 r\xE9alis\xE9e une seule fois, avec un d\xE9but et une fin d\xE9termin\xE9s, qui cr\xE9e un produit ou un savoir unique ; de quelques jours \xE0 plusieurs ann\xE9es.", d: "Une activit\xE9 r\xE9alis\xE9e une seule fois, avec un d\xE9but et une fin d\xE9termin\xE9s, visant un produit ou un savoir unique ; une personne ou des milliers, quelques jours ou plusieurs ann\xE9es." }
          ] } },
          checkpoint: cp("Quel est le point commun de ces trois d\xE9finitions ?", ["Un projet est unique et born\xE9 dans le temps", "Un projet n'a pas de contraintes", "Un projet est toujours r\xE9p\xE9titif"], 0, "Unique, temporaire, avec ressources et objectif : c'est le noyau de toutes les d\xE9finitions.")
        },
        {
          id: "c1s3",
          pageTitle: "Projet versus op\xE9rations",
          objective: "Distinguer le travail par projet du travail d'exploitation.",
          theory: [
            "Les <b>projets</b> sont uniques, finis, orient\xE9s objectif, mesur\xE9s en valeur et multidisciplinaires ; ils visent \xE0 atteindre un objectif.",
            "Les <b>op\xE9rations</b> sont r\xE9p\xE9titives, continues, orient\xE9es activit\xE9, mesur\xE9es en volume et fonctionnelles ; elles visent \xE0 faire fonctionner l'entreprise.",
            "Un projet cr\xE9e ou change quelque chose ; une op\xE9ration le fait tourner."
          ],
          takeaway: "Projet : cr\xE9er ou transformer, une fois. Op\xE9ration : exploiter, en continu.",
          visual: { type: "definitions", data: { title: "Projet vs Op\xE9rations", items: [
            { t: "Les projets", c: GOLD_(), sub: "Uniques \xB7 finis \xB7 orient\xE9s objectif \xB7 mesur\xE9s en valeur \xB7 multidisciplinaires \u2014 pour atteindre un objectif.", d: "Un projet est unique, fini, orient\xE9 objectif, mesur\xE9 en valeur, multidisciplinaire." },
            { t: "Les op\xE9rations", c: "#37479c", sub: "R\xE9p\xE9titives \xB7 continues \xB7 orient\xE9es activit\xE9 \xB7 mesur\xE9es en volume \xB7 fonctionnelles \u2014 pour faire tourner l'activit\xE9.", d: "Une op\xE9ration est r\xE9p\xE9titive, continue, orient\xE9e activit\xE9, mesur\xE9e en volume, fonctionnelle." }
          ] } },
          checkpoint: cp("Lequel de ces exemples est un projet ?", ["Traiter chaque jour les factures re\xE7ues", "Organiser un d\xE9m\xE9nagement de bureaux", "Assurer le standard t\xE9l\xE9phonique"], 1, "Un d\xE9m\xE9nagement a un d\xE9but, une fin et un r\xE9sultat unique ; les deux autres sont des op\xE9rations continues.")
        },
        {
          id: "c1s4",
          pageTitle: "Un \xE9tat des lieux pr\xE9occupant",
          objective: "Mesurer les sympt\xF4mes de la crise des projets.",
          theory: [
            "Les sympt\xF4mes d'une crise : <b>d\xE9lais</b> (produits souvent livr\xE9s en retard), <b>inad\xE9quation</b> (produits \u2260 besoins des utilisateurs), <b>fiabilit\xE9</b> (souvent en panne) et <b>co\xFBts</b> (d\xE9passement du budget). La maintenance est complexe et co\xFBteuse.",
            "Les chiffres du <b>Standish Group (2003)</b> : 90 % des projets livr\xE9s en retard, 66 % non consid\xE9r\xE9s comme r\xE9ussis, 54 % livr\xE9s hors budget, 30 % abandonn\xE9s avant la fin.",
            "D'o\xF9 la question : <b>pourquoi le taux d'\xE9chec est-il si \xE9lev\xE9 ?</b>"
          ],
          takeaway: "La majorit\xE9 des projets souffrent de d\xE9rives de d\xE9lais et de co\xFBts : d'o\xF9 le besoin de m\xE9thode.",
          visual: { type: "barsPct", data: { title: "Standish Group 2003", note: "Source : The Standish Group, 2003.", bars: [
            { label: "Livr\xE9s en retard", value: 90, c: "#d1495b" },
            { label: "Non consid\xE9r\xE9s comme r\xE9ussis", value: 66, c: "#c7a35a" },
            { label: "Livr\xE9s hors budget", value: 54, c: "#152058" },
            { label: "Abandonn\xE9s avant la fin", value: 30, c: "#64708f" }
          ], conclusion: "Un projet sur trois est abandonn\xE9, deux sur trois ne sont pas jug\xE9s r\xE9ussis : la gestion de projet n'est pas un luxe." } },
          checkpoint: cp("D'apr\xE8s le Standish Group (2003), quelle part des projets est livr\xE9e hors budget ?", ["30 %", "54 %", "90 %"], 1, "54 % des projets sont livr\xE9s hors budget ; 90 % sont livr\xE9s en retard.")
        },
        {
          id: "c1s5",
          pageTitle: "Rep\xE8res historiques",
          objective: "Situer les grandes \xE9tapes de la naissance du management de projet.",
          theory: [
            "Dans les ann\xE9es 1870, la construction des chemins de fer pose le probl\xE8me de la <b>coordination</b> de milliers de travailleurs, de la production et de l'assemblage.",
            "<mark data-term='Gantt'>Henry Gantt</mark> met au point son diagramme vers 1910 ; le <b>CPM</b> na\xEEt chez Dupont en 1957 ; le <mark data-term='PERT'>PERT</mark> est d\xE9velopp\xE9 par la Marine am\xE9ricaine en 1958 pour le missile Polaris.",
            "Dans les ann\xE9es 50 appara\xEEt le <b>responsable int\xE9gr\xE9</b> ; en 1969, le <b>PMI</b> est cr\xE9\xE9 aux \xC9tats-Unis (certifications PMP, ACP, PBA\u2026)."
          ],
          takeaway: "Les outils de planification actuels (Gantt, CPM, PERT) viennent de grands chantiers industriels et militaires.",
          visual: { type: "timeline", data: { title: "Naissance du management de projet", events: [
            { y: "1870", t: "Chemins de fer", d: "La construction des chemins de fer pose la question de la coordination de milliers de travailleurs, de la production et de l'assemblage." },
            { y: "1910", t: "Diagramme de Gantt", d: "Henry Gantt (1861-1919) visualise l'ordre de passage des t\xE2ches et le temps correspondant, pour mieux utiliser les ressources humaines et mat\xE9rielles." },
            { y: "1957", t: "Chemin critique (CPM)", d: "La m\xE9thode du chemin critique est d\xE9velopp\xE9e par Dupont pour son usine de produits chimiques." },
            { y: "1958", t: "PERT", d: "Technique d\xE9velopp\xE9e par la Marine am\xE9ricaine pour le missile sous-marin Polaris : estimation probabiliste des dur\xE9es et des marges." },
            { y: "Ann\xE9es 50", t: "Responsable int\xE9gr\xE9", d: "Une seule personne est responsable du projet de la conception \xE0 l'ach\xE8vement : une responsabilit\xE9 finale unique." },
            { y: "1969", t: "Cr\xE9ation du PMI", d: "Le Project Management Institute na\xEEt aux \xC9tats-Unis ; il d\xE9livre des certifications internationales (PMP, ACP, PBA\u2026)." }
          ] } },
          checkpoint: cp("Quelle technique a \xE9t\xE9 d\xE9velopp\xE9e pour le projet de missile Polaris ?", ["Le diagramme de Gantt", "Le PERT", "La matrice RACI"], 1, "Le PERT (1958) a \xE9t\xE9 d\xE9velopp\xE9 par la Marine am\xE9ricaine pour Polaris.")
        },
        {
          id: "c1s6",
          pageTitle: "Pourquoi des projets ? Valeur, Lean et Deming",
          objective: "Relier les projets \xE0 la cr\xE9ation de valeur et \xE0 l'am\xE9lioration continue.",
          theory: [
            "Les entreprises m\xE8nent des projets pour am\xE9liorer leur <b>productivit\xE9 = cr\xE9ation de valeur \xF7 co\xFBt</b> : soit r\xE9duire le co\xFBt, soit cr\xE9er plus de valeur (innover).",
            "Pour r\xE9duire les co\xFBts, le <mark data-term='Lean (3M)'>Lean Management</mark> traque les gaspillages : <b>Muda</b> (sans valeur ajout\xE9e), <b>Mura</b> (irr\xE9gularit\xE9) et <b>Muri</b> (exc\xE8s).",
            "La <mark data-term='Roue de Deming'>roue de Deming</mark> structure l'am\xE9lioration continue : Planifier, Faire, V\xE9rifier, Agir."
          ],
          takeaway: "Productivit\xE9 = valeur \xF7 co\xFBt : le projet sert \xE0 r\xE9duire les gaspillages et \xE0 innover.",
          visual: { type: "cycle", data: { title: "La roue de Deming (PDCA)", center: "Am\xE9lioration continue", items: [
            { t: "Planifier (Plan)", d: "On d\xE9finit l'objectif et on pr\xE9pare comment l'atteindre." },
            { t: "Faire (Do)", d: "On met en \u0153uvre ce qui a \xE9t\xE9 planifi\xE9." },
            { t: "V\xE9rifier (Check)", d: "On mesure les r\xE9sultats par rapport \xE0 ce qui \xE9tait pr\xE9vu." },
            { t: "Agir (Act)", d: "On corrige, on standardise, puis on relance un nouveau cycle." }
          ] } },
          checkpoint: cp("Que signifie \xAB Muda \xBB dans le Lean Management ?", ["Une irr\xE9gularit\xE9", "Un gaspillage, activit\xE9 sans valeur ajout\xE9e", "Un exc\xE8s d'effort"], 1, "Muda = gaspillage ; Mura = irr\xE9gularit\xE9 ; Muri = exc\xE8s.")
        },
        {
          id: "c1s7",
          pageTitle: "Pourquoi le management de projet ?",
          objective: "Comprendre les causes d'\xE9chec et les b\xE9n\xE9fices d'un bon pilotage.",
          theory: [
            "Un bon management de projet apporte : une meilleure <b>pr\xE9visibilit\xE9</b>, un meilleur <b>Time To Market</b>, des processus \xE9prouv\xE9s r\xE9utilis\xE9s, une gestion proactive du contenu, des risques trait\xE9s avant leur apparition et une meilleure gestion des finances.",
            "Les causes classiques d'\xE9chec : objectifs peu clairs (65 %), planning insuffisamment travaill\xE9, contenu mal ma\xEEtris\xE9, ressources humaines mal g\xE9r\xE9es, communication non construite, risques non \xE9valu\xE9s."
          ],
          takeaway: "La plupart des \xE9checs viennent de la pr\xE9paration et du pilotage, pas de la technique.",
          visual: { type: "seq", data: { title: "Pourquoi les projets \xE9chouent", items: [
            { t: "Objectifs peu clairs", sub: "65 %", d: "65 % des objectifs ne sont pas clairs." },
            { t: "Planning insuffisant", d: "Le planning n'est pas assez travaill\xE9." },
            { t: "Contenu mal ma\xEEtris\xE9", d: "Le contenu n'est pas assez ma\xEEtris\xE9." },
            { t: "Ressources humaines mal g\xE9r\xE9es", d: "Les ressources humaines sont mal g\xE9r\xE9es." },
            { t: "Communication absente", d: "La communication n'est pas construite." },
            { t: "Risques non \xE9valu\xE9s", d: "Les risques ne sont pas \xE9valu\xE9s." }
          ] } },
          checkpoint: cp("Quelle est une cause d'\xE9chec cit\xE9e par le cours ?", ["Un budget trop \xE9lev\xE9", "Des risques non \xE9valu\xE9s", "Trop de r\xE9unions"], 1, "Parmi les causes : objectifs flous, planning, contenu, RH, communication et risques non \xE9valu\xE9s.")
        }
      ]
    },
    // ============================================================ 2
    {
      id: "c2",
      title: "Les acteurs du projet",
      icon: "users",
      spreads: [
        {
          id: "c2s1",
          pageTitle: "La terminologie : qui est qui ?",
          objective: "Distinguer les principaux acteurs et leurs responsabilit\xE9s.",
          theory: [
            "Un projet implique de nombreux acteurs : <mark data-term='Commanditaire'>commanditaire</mark>, <mark data-term='Parties prenantes'>parties prenantes</mark>, clients et utilisateurs, comit\xE9 de portefeuille, directeurs de programme, <mark data-term='Bureau des projets (PMO)'>bureau des projets</mark>, \xE9quipe, vendeurs et partenaires, chef de projet, management des op\xE9rations.",
            "Ne confondez pas <b>client</b> (acquiert le r\xE9sultat) et <b>utilisateur</b> (l'utilise) : parfois synonymes, parfois non."
          ],
          takeaway: "Conna\xEEtre le r\xF4le de chaque acteur permet de savoir \xE0 qui s'adresser, qui d\xE9cide et qui r\xE9alise.",
          visual: { type: "actors", data: { actors: [
            { n: "Clients / utilisateurs", ico: "\u{1F465}", short: "Ceux qui utiliseront le r\xE9sultat du projet.", d: "Personnes ou organisations qui utiliseront le produit, le service ou le r\xE9sultat du projet. Internes et/ou externes ; plusieurs niveaux possibles. Clients et utilisateurs sont parfois synonymes, parfois non : le client acquiert, l'utilisateur utilise directement." },
            { n: "Commanditaire", ico: "\u{1F4BC}", short: "Celui qui finance le projet et le soutient.", d: "Personne ou groupe qui finance le projet, en capitaux ou en nature. Porte-parole du projet aupr\xE8s de la direction, il contribue \xE0 la charte et sert de point d'escalade pour les probl\xE8mes majeurs (changement de contenu, revues de fin de phase, d\xE9cisions d'aller de l'avant ou non)." },
            { n: "Parties prenantes", ico: "\u{1F91D}", short: "Toute entit\xE9 ayant impact ou int\xE9r\xEAt sur le projet.", d: "Toute entit\xE9 physique ou morale qui a de l'impact ou de l'int\xE9r\xEAt, direct ou indirect, sur le projet : clients, organismes de tutelle, concurrents, actionnaires\u2026" },
            { n: "Comit\xE9 de portefeuille", ico: "\u{1F3DB}\uFE0F", short: "S\xE9lectionne et revoit les projets au plus haut niveau.", d: "Les directeurs de portefeuille assurent la gouvernance \xE0 haut niveau d'un ensemble de projets ou de programmes. Les comit\xE9s de revue, compos\xE9s de cadres dirigeants, s\xE9lectionnent les projets et examinent rendement, valeur et risques." },
            { n: "Directeur de programme", ico: "\u{1F9ED}", short: "Coordonne des projets apparent\xE9s.", d: "Charg\xE9 du management coordonn\xE9 des projets apparent\xE9s pour obtenir des avantages et une ma\xEEtrise impossibles avec une gestion individuelle ; il soutient et conseille chaque chef de projet." },
            { n: "Bureau des projets (PMO)", ico: "\u{1F5C2}\uFE0F", short: "Centralise et coordonne le management des projets.", d: "Unit\xE9 organisationnelle charg\xE9e du management centralis\xE9 et coordonn\xE9 des projets de son domaine, du simple soutien jusqu'\xE0 la gestion directe d'un projet. Il peut \xEAtre partie prenante s'il assume une responsabilit\xE9 sur le r\xE9sultat." },
            { n: "\xC9quipe de projet", ico: "\u{1F9E9}", short: "Chef de projet, \xE9quipe de management et membres.", d: "Compos\xE9e du chef de projet, de l'\xE9quipe de management de projet et d'autres membres ; elle comprend les personnes qui effectuent le travail, issues de groupes diff\xE9rents, chacune avec une comp\xE9tence particuli\xE8re." },
            { n: "Vendeurs / partenaires", ico: "\u{1F4E6}", short: "Entreprises externes engag\xE9es par contrat.", d: "Les vendeurs (fournisseurs, entrepreneurs) s'engagent par contrat \xE0 fournir composants ou services. Les partenaires commerciaux ont une relation particuli\xE8re, souvent issue d'une certification, et apportent installation, personnalisation, formation ou assistance." },
            { n: "Chef de projet", ico: "\u{1F3AF}", short: "D\xE9sign\xE9 pour atteindre les objectifs du projet.", d: "D\xE9sign\xE9 par l'entreprise r\xE9alisatrice pour atteindre les objectifs. R\xF4le exigeant : flexibilit\xE9, bon jugement, leadership, n\xE9gociation et solide connaissance des pratiques de management de projet ; il comprend les d\xE9tails tout en gardant une vision d'ensemble." },
            { n: "Management des op\xE9rations", ico: "\u2699\uFE0F", short: "Responsables des activit\xE9s de base de l'entreprise.", d: "Les responsables des op\xE9rations tiennent des r\xF4les de management dans les activit\xE9s de base (R&D, conception, fabrication, approvisionnement\u2026). Le transfert du projet vers les op\xE9rations est une \xE9tape cl\xE9." }
          ] } },
          checkpoint: cp("Qui sert de point d'escalade pour les probl\xE8mes majeurs d\xE9passant l'autorit\xE9 du chef de projet ?", ["Le commanditaire", "Le vendeur", "L'utilisateur"], 0, "Le commanditaire finance le projet et tranche les probl\xE8mes majeurs.")
        },
        {
          id: "c2s2",
          pageTitle: "Le chef de projet : quel r\xF4le ?",
          objective: "D\xE9crire le r\xF4le et les comp\xE9tences du chef de projet.",
          theory: [
            "Le <mark data-term='Chef de projet'>chef de projet</mark> est le manager, le responsable du projet. Il utilise tous les moyens n\xE9cessaires pour le conduire vers sa r\xE9ussite et doit avoir une <b>vision \xE0 360\xB0</b>.",
            "Il identifie tous ses interlocuteurs et n\xE9gocie avec eux, cr\xE9e l'\xE9quipe projet, la coordonne et l'anime, soutient ses membres et r\xE9sout les conflits.",
            "Comp\xE9tences attendues : management relationnel, leadership, organisation et communication."
          ],
          takeaway: "Politique, maestro et boxeur : le chef de projet n\xE9gocie, orchestre et tient bon.",
          visual: { type: "seq", data: { title: "Le chef de projet est\u2026", items: [
            { t: "Un homme politique", sub: "identifie ses interlocuteurs et n\xE9gocie avec eux", d: "Il doit identifier tous ses interlocuteurs et n\xE9gocier avec eux." },
            { t: "Un maestro", sub: "cr\xE9e l'\xE9quipe, la coordonne et l'anime", d: "Il cr\xE9e son \xE9quipe projet, en assure la coordination et l'anime ; il mobilise autour du projet." },
            { t: "Un boxeur", sub: "r\xE9siste, r\xE9sout les conflits, vise la r\xE9ussite", d: "Il utilise tous les moyens pour conduire le projet vers sa r\xE9ussite et r\xE9sout les conflits entre les membres de l'\xE9quipe." },
            { t: "Quatre comp\xE9tences cl\xE9s", sub: "relationnel \xB7 leadership \xB7 organisation \xB7 communication", d: "Il doit avoir des comp\xE9tences en management relationnel, en leadership, en organisation et en communication." }
          ] } },
          checkpoint: cp("Quelle comp\xE9tence ne figure PAS parmi celles cit\xE9es pour le chef de projet ?", ["Leadership", "Communication", "Programmation avanc\xE9e"], 2, "Les comp\xE9tences cit\xE9es sont relationnelles : relationnel, leadership, organisation et communication.")
        }
      ]
    },
    // ============================================================ 3
    {
      id: "c3",
      title: "Management, gestion et direction de projet",
      icon: "layers",
      spreads: [
        {
          id: "c3s1",
          pageTitle: "Les groupes de processus du PMBOK",
          objective: "Situer les processus de management de projet dans le temps.",
          theory: [
            "Le <mark data-term='PMBOK'>PMBOK</mark> d\xE9cline le management autour de <b>10 domaines de connaissance</b> : int\xE9gration, ressources humaines, p\xE9rim\xE8tre, communication, qualit\xE9, d\xE9lais, risques, co\xFBts, approvisionnements, parties prenantes.",
            "Ils sont utilis\xE9s tout au long du cycle de vie, regroup\xE9s en <b>groupes de processus</b> : avant-projet, initialisation, planification, ex\xE9cution, contr\xF4le, cl\xF4ture. L'intensit\xE9 de chaque groupe varie dans le temps.",
            "Le chef de projet est responsable de l'atteinte des objectifs et prend en compte les 10 domaines tout au long de la vie du projet."
          ],
          takeaway: "Quel que soit le projet : 10 domaines de connaissance, appliqu\xE9s au fil de 6 temps du cycle.",
          visual: { type: "groups", data: {
            intro: "Les 5 groupes de processus, pr\xE9c\xE9d\xE9s de l'\xE9tape \xAB Avant projet \xBB, se d\xE9roulent dans le temps. Cliquez \u25B6 pour les parcourir.",
            outro: "Chaque groupe produit des livrables concrets (charte, WBS, planning, comptes rendus, bilan\u2026). Le contr\xF4le accompagne les autres groupes.",
            groups: [
              { n: 0, t: "Avant projet", sub: "Identifier et comprendre le besoin", d: "Identifier et comprendre le besoin : s\xE9lection des projets, matrice de faisabilit\xE9, \xE9tude d'opportunit\xE9.", items: ["S\xE9lection des projets", "Matrice de faisabilit\xE9", "\xC9tude d'opportunit\xE9"] },
              { n: 1, t: "Initialisation", sub: "D\xE9finir et estimer le projet", d: "D\xE9finir et estimer le projet : charte, analyse des parties prenantes, macro-planning, registre des risques, r\xE9union de lancement.", items: ["Charte de projet", "Analyse des parties prenantes", "Macro-planning", "Registre des risques", "Matrice des risques", "R\xE9union de lancement"] },
              { n: 2, t: "Planification", sub: "D\xE9cider quoi faire et comment", d: "D\xE9cider quoi faire et comment : expression des besoins, WBS, PERT, Gantt, matrice RACI, plan de communication, plan de projet.", items: ["Expression des besoins", "Matrice des exigences", "Cahier des charges", "Proof Of concept", "Work breakdown structure", "Diagramme PERT", "Diagramme de Gantt", "Matrice des comp\xE9tences", "Matrice RACI", "Plan communication", "Plan de projet", "Plan de charge"] },
              { n: 3, t: "Ex\xE9cution", sub: "Concevoir, r\xE9aliser et d\xE9ployer", d: "Concevoir, r\xE9aliser et d\xE9ployer : suivi des actions et des livrables, comptes rendus, demandes de changement, strat\xE9gie de recette, plan de tests.", items: ["Suivi des actions", "Suivi des livrables", "Compte rendu de r\xE9union", "Registre des demandes de changement", "Strat\xE9gie de recette", "Plan de tests"] },
              { n: 4, t: "Contr\xF4le", sub: "Contr\xF4ler et ajuster si n\xE9cessaire", d: "Contr\xF4ler et ajuster si n\xE9cessaire : suivi de budget, tableau de bord, rapport flash, comit\xE9s de projet et de pilotage.", items: ["Suivi de budget", "Tableau de bord projet", "Rapport Flash", "Comit\xE9 de projet", "Comit\xE9 de pilotage"] },
              { n: 5, t: "Cl\xF4ture", sub: "Clore, transmettre les livrables", d: "Clore, transmettre les livrables, retours d'exp\xE9rience : PV de r\xE9ception des livrables et bilan de projet.", items: ["PV de r\xE9ception des livrables", "Bilan de projet"] }
            ]
          } },
          checkpoint: cp("Dans quel groupe de processus place-t-on le WBS et le diagramme de Gantt ?", ["Initialisation", "Planification", "Cl\xF4ture"], 1, "WBS, PERT, Gantt, RACI et plan de projet rel\xE8vent du groupe Planification.")
        },
        {
          id: "c3s2",
          pageTitle: "Gestion de projet \u2260 Direction de projet",
          objective: "Distinguer le niveau op\xE9rationnel (gestion) du niveau strat\xE9gique (direction).",
          theory: [
            "Le <b>management de projet</b> regroupe la <mark data-term='Gestion de projet'>gestion de projet</mark> (outils, niveau op\xE9rationnel, aide \xE0 la d\xE9cision) et la <mark data-term='Direction de projet'>direction de projet</mark> (objectifs et moyens, niveau strat\xE9gique, d\xE9cision).",
            "La <b>gestion</b> rel\xE8ve : estimation, planification, co\xFBts, risques, configuration, documentation, approvisionnements, qualit\xE9. La <b>direction</b> rel\xE8ve : strat\xE9gie, coordination, ressources humaines, tableau de bord et indicateurs, contrats.",
            "\xAB Une strat\xE9gie sans tactique est la plus lente route vers la victoire. Tactique sans strat\xE9gie, c'est le bruit avant la d\xE9faite. \xBB"
          ],
          takeaway: "La gestion \xE9claire la d\xE9cision ; la direction d\xE9cide : sans l'une ou l'autre, le projet d\xE9rive.",
          visual: { type: "gestionSort", data: { items: [
            { t: "Estimation", z: "gestion" },
            { t: "Planification", z: "gestion" },
            { t: "Co\xFBts", z: "gestion" },
            { t: "Risques", z: "gestion" },
            { t: "Configuration", z: "gestion" },
            { t: "Documentation", z: "gestion" },
            { t: "Approvisionnements", z: "gestion" },
            { t: "Qualit\xE9", z: "gestion" },
            { t: "Strat\xE9gie", z: "direction" },
            { t: "Coordination", z: "direction" },
            { t: "Ressources humaines", z: "direction" },
            { t: "Tableau de bord & indicateurs", z: "direction" },
            { t: "Contrats", z: "direction" }
          ] } },
          checkpoint: cp("La direction de projet fournit\u2026", ["Les outils de planification fine", "Les objectifs et les moyens associ\xE9s", "La documentation technique"], 1, "La direction donne les objectifs (strat\xE9giques, politiques, organisationnels, humains) et fournit les moyens.")
        },
        {
          id: "c3s3",
          pageTitle: "Le triangle des talents du PMI",
          objective: "Identifier les trois familles de comp\xE9tences du chef de projet moderne.",
          theory: [
            "Le <b>PMI Talent Triangle</b> (6<sup>e</sup> version) regroupe trois familles de comp\xE9tences : technique, leadership, management strat\xE9gique et m\xE9tier.",
            "Il montre qu'un bon chef de projet ne se limite pas aux outils : il doit aussi savoir diriger les personnes et comprendre l'entreprise."
          ],
          takeaway: "Technique + leadership + vision strat\xE9gique : trois jambes du m\xEAme triangle.",
          visual: { type: "seq", data: { title: "PMI Talent Triangle (6e version)", items: [
            { t: "Technical Project Management", sub: "Recueil des exigences \xB7 pilotage et planification \xB7 gestion des risques \xB7 gestion du p\xE9rim\xE8tre \xB7 outils et pratiques agiles", d: "Le management technique de projet : recueil des exigences, contr\xF4les et planification, risques, p\xE9rim\xE8tre, outils et pratiques agiles.", c: "#2f9e63" },
            { t: "Leadership", sub: "Team building \xB7 n\xE9gociation \xB7 influence \xB7 gestion des conflits \xB7 r\xE9solution de probl\xE8mes", d: "Le leadership : constitution d'\xE9quipe, n\xE9gociation, influence, gestion des conflits et r\xE9solution de probl\xE8mes.", c: "#c7a35a" },
            { t: "Strategic & Business Management", sub: "Alignement strat\xE9gique \xB7 gestion des contrats \xB7 finance et budget \xB7 gestion de la complexit\xE9 \xB7 sens des affaires", d: "Le management strat\xE9gique et m\xE9tier : alignement strat\xE9gique, contrats, finance et budget, complexit\xE9 et sens des affaires.", c: "#d1495b" }
          ] } },
          checkpoint: cp("\xAB N\xE9gociation \xBB et \xAB gestion des conflits \xBB rel\xE8vent de quelle famille ?", ["Technical Project Management", "Leadership", "Strategic & Business Management"], 1, "Team building, n\xE9gociation, influence, conflits et r\xE9solution de probl\xE8mes rel\xE8vent du leadership.")
        },
        {
          id: "c3s4",
          pageTitle: "Strat\xE9gie, portefeuille, programme et projet",
          objective: "Situer le projet dans la cha\xEEne strat\xE9gique de l'organisation.",
          theory: [
            "La <b>strat\xE9gie</b> est un compromis entre ce que l'organisation veut faire, ce qu'elle peut faire et ce qu'elle est autoris\xE9e \xE0 faire.",
            "Le <mark data-term='Portefeuille'>portefeuille</mark> jette un pont entre strat\xE9gie et mise en \u0153uvre : il \xE9quilibre initiatives de changement et retour sur investissement. Le <mark data-term='Programme'>programme</mark> groupe des projets connexes pour obtenir des b\xE9n\xE9fices qu'une gestion individuelle n'apporterait pas.",
            "Trois niveaux : <b>direction strat\xE9gique</b> (vision, investissements, portefeuilles), <b>gestion tactique</b> (synchroniser plusieurs \xE9quipes et projets) et <b>gestion op\xE9rationnelle</b> (efficacit\xE9 de chaque \xE9quipe projet)."
          ],
          takeaway: "Faire le bon projet (portefeuille), bien faire le projet (programme et projet).",
          visual: { type: "seq", data: { title: "De la strat\xE9gie au projet", items: [
            { t: "Strat\xE9gie", sub: "D\xE9cisions d'orientation \xE0 long terme : veut faire, peut faire, est autoris\xE9 \xE0 faire", d: "L'ensemble des d\xE9cisions qui orientent \xE0 long terme les activit\xE9s de l'organisation : un compromis entre ce qu'elle veut, peut et est autoris\xE9e \xE0 faire.", c: "#152058" },
            { t: "Portefeuille", sub: "Faire le bon projet : alignement sur les objectifs m\xE9tiers et retour sur investissement", d: "Choisit les programmes et projets selon leur contribution aux objectifs et le retour sur investissement : \xAB faire le bon projet \xBB.", c: "#37479c" },
            { t: "Programme", sub: "Projets connexes g\xE9r\xE9s de fa\xE7on coordonn\xE9e vers un m\xEAme but", d: "Groupe de projets connexes g\xE9r\xE9s de mani\xE8re coordonn\xE9e pour des b\xE9n\xE9fices que leur gestion individuelle n'apporterait pas.", c: "#c7a35a" },
            { t: "Projet", sub: "Bien faire le projet : r\xE9sultat unique", d: "L'unit\xE9 de r\xE9alisation : un r\xE9sultat unique, g\xE9r\xE9 par une \xE9quipe projet.", c: "#2f9e63" }
          ] } },
          checkpoint: cp("Que cherche \xE0 faire le management de portefeuille ?", ["Faire le bon projet, align\xE9 sur les objectifs", "\xC9crire le planning d\xE9taill\xE9 d'un projet", "Dissoudre l'\xE9quipe projet"], 0, "Le portefeuille arbitre les projets selon leur contribution aux objectifs et leur retour sur investissement.")
        }
      ]
    },
    // ============================================================ 4
    {
      id: "c4",
      title: "Cycle de vie et d\xE9marrage du projet",
      icon: "refresh-cw",
      spreads: [
        {
          id: "c4s1",
          pageTitle: "Le cycle de vie du projet",
          objective: "Situer les 4 phases et la surveillance transversale.",
          theory: [
            "Le projet se d\xE9roule en quatre phases : <b>d\xE9marrage, planification, ex\xE9cution, cl\xF4ture</b>. La <b>surveillance et ma\xEEtrise</b> est transversale : elle accompagne tout le projet.",
            "\xC0 chaque phase, le chef de projet se demande : o\xF9 en sommes-nous dans le cycle de vie ?"
          ],
          takeaway: "4 phases successives, 1 phase transversale de surveillance et ma\xEEtrise.",
          visual: { type: "lifecycle", data: {
            intro: "Quatre phases se succ\xE8dent, avec une surveillance et ma\xEEtrise tout au long du projet.",
            transverse: "Mesurer et ma\xEEtriser tout au long du projet : \xE9carts de d\xE9lais et de co\xFBts, changements, actions correctives.",
            tk: ["\xC9carts de d\xE9lais et de co\xFBts", "Changements", "Actions correctives", "Instances de suivi et r\xE9unions"],
            phases: [
              { t: "D\xE9marrage", d: "D\xE9finir et autoriser le projet : charte, \xE9quipe projet et parties prenantes.", k: ["Charte de projet", "\xC9quipe projet", "Parties prenantes"] },
              { t: "Planification", d: "D\xE9finir les objectifs et planifier : WBS, RACI, planning, chemin critique, ressources (RBS) et budget.", k: ["WBS", "RACI", "Planning et chemin critique", "Ressources (RBS)", "Budget"] },
              { t: "Ex\xE9cution", d: "R\xE9aliser le plan : coordonner les personnes et les ressources, g\xE9rer la qualit\xE9, la communication et les risques.", k: ["Coordonner personnes et ressources", "Qualit\xE9", "Communication", "Risques"] },
              { t: "Cl\xF4ture", d: "Cl\xF4turer officiellement le projet : recette, transfert, bilan et le\xE7ons apprises.", k: ["Recette", "Transfert", "Bilan", "Le\xE7ons apprises"] }
            ]
          } },
          checkpoint: cp("Quelle phase est transversale \xE0 tout le projet ?", ["Planification", "Cl\xF4ture", "Surveillance et ma\xEEtrise"], 2, "La surveillance et ma\xEEtrise mesure les \xE9carts et d\xE9clenche les actions correctives du d\xE9but \xE0 la fin.")
        },
        {
          id: "c4s2",
          pageTitle: "La phase de d\xE9marrage et la charte",
          objective: "Savoir quelles questions poser au d\xE9marrage et ce que contient la charte.",
          theory: [
            "La phase de d\xE9marrage <b>d\xE9finit et autorise</b> le projet. Questions cl\xE9s : projet ou op\xE9ration ? Objectif global et probl\xE8me \xE0 r\xE9soudre ? Qui sont le sponsor, le chef de projet, les clients, fournisseurs et contributeurs ? Quels sont les <b>3 objectifs</b> (p\xE9rim\xE8tre/qualit\xE9, co\xFBt, d\xE9lai) ? Quelle organisation mettre en place ?",
            "La <mark data-term='Charte de projet'>charte de projet</mark> est d\xE9livr\xE9e par le commanditaire : elle autorise formellement le projet et donne au chef de projet le pouvoir d'utiliser les ressources. Elle explique pourquoi le projet existe, d\xE9finit son p\xE9rim\xE8tre g\xE9n\xE9ral, pr\xE9sente le chef de projet et l'autorit\xE9 qui approuve."
          ],
          takeaway: "Sans charte, pas de projet formellement autoris\xE9 : elle donne le pouvoir d'agir au chef de projet.",
          visual: { type: "seq", data: { title: "\xC0 quoi sert la charte de projet ?", items: [
            { t: "Comprendre le projet", sub: "pourquoi il existe, quelle justification", d: "Fournir une compr\xE9hension du projet : pourquoi il existe et quelle en est la justification." },
            { t: "D\xE9finir le p\xE9rim\xE8tre g\xE9n\xE9ral", d: "D\xE9finir le p\xE9rim\xE8tre g\xE9n\xE9ral du projet." },
            { t: "Introduire le chef de projet", sub: "et son niveau d'autorit\xE9", d: "Introduire le chef de projet et son niveau d'autorit\xE9." },
            { t: "Nommer l'autorit\xE9 qui approuve", d: "D\xE9finir l'autorit\xE9 qui approuve le projet." }
          ] } },
          checkpoint: cp("Qui d\xE9livre la charte de projet ?", ["Le chef de projet", "L'initiateur ou le commanditaire", "Les utilisateurs"], 1, "La charte est d\xE9livr\xE9e par l'initiateur ou le commanditaire, qui autorise formellement l'existence du projet.")
        },
        {
          id: "c4s3",
          pageTitle: "\xC9tude de cas Khadra : la charte",
          objective: "Remplir une charte de projet sur un cas concret.",
          theory: [
            "La famille KHADRA (4 personnes, \xE9cologique, adepte des nouvelles technologies) r\xEAve d'une <b>maison verte mais intelligente</b>, autonome en \xE9nergie, avec recyclage des d\xE9chets et connect\xE9e. Elle veut s'y installer l'\xE9t\xE9 2027.",
            "Elle confie la construction \xE0 votre cabinet d'architecture. <b>Quelle est la charte de ce projet ?</b>"
          ],
          takeaway: "Une charte tient en une page : pr\xE9sentation, objectifs, p\xE9rim\xE8tre, d\xE9lais, co\xFBt, contraintes, parties prenantes, validation.",
          visual: { type: "seq", data: { title: "Charte : construction d'une maison", layout: "grid", cols: 2, items: [
            { t: "Pr\xE9sentation", sub: "Construire une maison intelligente et autonome", d: "Pr\xE9sentation du projet : construire une maison intelligente et autonome." },
            { t: "Objectifs", sub: "Maison \xB7 jardin \xE9cologique \xB7 maison connect\xE9e \xB7 production d'\xE9nergie", d: "Quatre objectifs : construction, jardin \xE9cologique, maison connect\xE9e, syst\xE8me de production d'\xE9nergie." },
            { t: "P\xE9rim\xE8tre", sub: "Terrain \xB7 maison \xB7 installation informatique \xB7 installation \xE9nergie", d: "Le p\xE9rim\xE8tre couvre le terrain, la maison, l'installation informatique et l'installation \xE9nergie." },
            { t: "Jalons / d\xE9lais", sub: "Choix du terrain, installation pour l'\xE9t\xE9 2027", d: "Principaux jalons : choix du terrain, puis installation de la famille pour l'\xE9t\xE9 2027 (juin, juillet ou ao\xFBt ?)." },
            { t: "Co\xFBt", sub: "Quel budget pour la famille ? \xC9tude pr\xE9liminaire des co\xFBts", d: "Quel est le budget de la famille Khadra ? \xC9tude pr\xE9liminaire : prix et cl\xF4ture du terrain, travaux, panneaux solaires, traitement des eaux us\xE9es." },
            { t: "Contraintes", sub: "Budget limit\xE9 \xB7 expertise maison verte \xB7 certification", d: "Choix des mat\xE9riaux, budget limit\xE9, expertise en maison verte, autorisation ou certification aupr\xE8s du minist\xE8re de l'environnement." },
            { t: "Parties prenantes", sub: "B\xE2timent \xB7 \xE9nergie renouvelable \xB7 \xE9lectronique \xB7 informatique", d: "Expertises n\xE9cessaires : b\xE2timent/g\xE9nie civil, \xE9nergie renouvelable, \xE9lectronique, informatique." },
            { t: "Validation", sub: "Par la famille Khadra et les parties prenantes", d: "La charte est valid\xE9e par la famille Khadra et par les parties prenantes." }
          ] } },
          checkpoint: cp("Quel objectif fait partie de la charte du projet Khadra ?", ["Un syst\xE8me de production d'\xE9nergie", "Un centre commercial", "Une application bancaire"], 0, "Les objectifs : construction, jardin \xE9cologique, maison connect\xE9e et syst\xE8me de production d'\xE9nergie.")
        },
        {
          id: "c4s4",
          pageTitle: "Parties prenantes : pouvoir et int\xE9r\xEAt",
          objective: "Choisir une strat\xE9gie pour chaque partie prenante.",
          theory: [
            "Lister toutes les \xE9quipes, personnes et organisations qui <b>agissent</b> dans le projet (sponsor, <mark data-term='MOA / MOE'>MOA, MOE</mark>, contributeurs), qui ont de l'<b>influence</b> ou qui sont <b>impact\xE9es</b> (clients internes ou externes, utilisateurs, \xC9tat, fournisseurs, producteurs).",
            "Puis d\xE9terminer la strat\xE9gie selon leur <b>int\xE9r\xEAt</b> et leur <b>pouvoir</b> : satisfaire, manager, surveiller, informer. Adaptez votre mode de communication : proposer par exemple une r\xE9union mensuelle \xE0 la famille Khadra et lui faire visiter le chantier selon l'avancement."
          ],
          takeaway: "Pouvoir et int\xE9r\xEAt d\xE9terminent le niveau et le mode de communication avec chaque partie prenante.",
          visual: { type: "stakeholders", data: { stakeholders: [
            { t: "Monsieur et Madame Khadra", z: "manager" },
            { t: "La Mairie", z: "manager" },
            { t: "Expert \xE9nergie", z: "satisfaire" },
            { t: "Organisme de certification", z: "satisfaire" },
            { t: "Le voisinage", z: "informer" },
            { t: "\xC9lectricit\xE9", z: "surveiller" }
          ] } },
          checkpoint: cp("Une partie prenante \xE0 fort pouvoir ET fort int\xE9r\xEAt doit \xEAtre\u2026", ["Surveill\xE9e", "Manag\xE9e de pr\xE8s", "Seulement inform\xE9e"], 1, "Fort pouvoir et fort int\xE9r\xEAt : on la manage de pr\xE8s.")
        },
        {
          id: "c4s5",
          pageTitle: "Le Project Book : le classeur du projet",
          objective: "Situer les feuilles d'initialisation dans le Project Book.",
          theory: [
            "Le <mark data-term='Project Book'>Project Book</mark> est le classeur Excel du projet : un <b>tableau de bord</b> et une feuille mod\xE8le par artefact de management. Il suit le cycle de vie du spread pr\xE9c\xE9dent : chaque feuille correspond \xE0 une phase.",
            "Le tableau de bord donne les liens vers chaque feuille et consolide l'intitul\xE9, le PMO, le chef de projet, le sponsor, les dates, le budget (pr\xE9vu, effectif, restant) et l'\xE9tat des t\xE2ches (accomplies, en retard, en cours, pas commenc\xE9es).",
            "Les quatre feuilles d'<b>initialisation</b> sont d\xE9taill\xE9es dans les spreads suivants. Les feuilles des autres phases sont pr\xE9sent\xE9es aux chapitres 5 et 6 : elles ne sont pas red\xE9finies ici."
          ],
          takeaway: "Project Book = 1 tableau de bord + 1 feuille par artefact. Au d\xE9marrage, on remplit quatre feuilles : charte, parties prenantes, objectifs, risques.",
          visual: { type: "seq", data: { title: "Les feuilles du Project Book, par phase", layout: "grid", cols: 2, items: [
            { t: "Tableau de bord", sub: "page d'accueil et indicateurs", d: "Liens vers chaque feuille, identit\xE9 du projet, budget pr\xE9vu / effectif / restant, \xE9tat d'avancement des t\xE2ches." },
            { t: "Initialisation", sub: "ce chapitre", c: "#c7a35a", d: "Quatre feuilles : Charte du projet, Registre des parties prenantes, Suivi des objectifs, Registre de risques. Elles sont remplies avant tout planning." },
            { t: "Planification", sub: "chapitre 5", d: "WBS, \xE9ch\xE9ancier du projet (Gantt hebdomadaire), budget et plan de ressources, plan de communication." },
            { t: "Ex\xE9cution et ma\xEEtrise", sub: "chapitre 6", d: "Suivi des livrables, comptes rendus des r\xE9unions, journal des obstacles." },
            { t: "Cl\xF4ture", sub: "chapitre 6", d: "Le\xE7ons tir\xE9es : ce qui s'est bien pass\xE9, ce qui aurait pu \xEAtre mieux fait, actions \xE0 entreprendre." },
            { t: "Variante agile", sub: "Partie 2", d: "Backlog, plan de projet agile, burndown chart et charte d'\xE9quipe agile compl\xE8tent le classeur pour les projets agiles." }
          ] } },
          checkpoint: cp("Quelle feuille n'appartient PAS \xE0 l'initialisation ?", ["Charte du projet", "Registre des parties prenantes", "\xC9ch\xE9ancier du projet"], 2, "L'\xE9ch\xE9ancier (Gantt) rel\xE8ve de la planification ; la charte, les parties prenantes, les objectifs et les risques ouvrent le projet.")
        },
        {
          id: "c4s6",
          pageTitle: "Charte du Project Book : sections I \xE0 V",
          objective: "Ranger les \xE9l\xE9ments d'une charte dans le mod\xE8le du Project Book.",
          theory: [
            "Le mod\xE8le de charte tient sur une feuille : un <b>en-t\xEAte</b> (intitul\xE9, cat\xE9gorie, chef de projet, sponsor, dates, phase) puis <b>cinq sections</b>.",
            "La <b>section I, Besoin de l'entreprise</b>, dit le pourquoi et le quoi : contexte, objectifs m\xE9tier, p\xE9rim\xE8tre, livrables avec crit\xE8res d'acceptation, risques et obstacles, hypoth\xE8ses. Elle ne d\xE9taille pas : elle renvoie aux feuilles Suivi des objectifs, Suivi de livrables, Registre de risques et Journal des obstacles.",
            "Les sections <b>II \xE0 V</b> donnent les finances, le calendrier des jalons, l'\xE9quipe (r\xF4le, affectation en %, organisation, nom) et l'examen/approbation par signature. <b>Exercice :</b> rangez les huit rubriques de la charte Khadra."
          ],
          takeaway: "En-t\xEAte + 5 sections : la charte du Project Book tient sur une page et renvoie vers les feuilles de d\xE9tail.",
          visual: { type: "charteMap", data: {
            head: "En-t\xEAte de la feuille : intitul\xE9 du projet, cat\xE9gorie, chef de projet, sponsor, date de d\xE9but, date de fin, phase.",
            sections: [
              { k: "I", t: "I \xB7 Besoin de l'entreprise", sub: "contexte, objectifs, p\xE9rim\xE8tre, livrables, risques, hypoth\xE8ses" },
              { k: "II", t: "II \xB7 Finances", sub: "budget du projet" },
              { k: "III", t: "III \xB7 Calendrier des jalons", sub: "jalons et dates cibles" },
              { k: "IV", t: "IV \xB7 \xC9quipe de projet", sub: "r\xF4le, affectation en %, organisation, nom" },
              { k: "V", t: "V \xB7 Examen / approbation", sub: "r\xF4le, signature" }
            ],
            items: [
              { t: "Pr\xE9sentation", z: "I", why: "Le contexte, en section I, dit pourquoi le projet existe." },
              { t: "Objectifs", z: "I", why: "Les objectifs m\xE9tier sont en section I ; ils sont suivis dans la feuille Suivi des objectifs." },
              { t: "P\xE9rim\xE8tre", z: "I", why: "P\xE9rim\xE8tre, livrables et crit\xE8res d'acceptation sont en section I ; les livrables sont suivis dans la feuille Suivi de livrables." },
              { t: "Jalons / d\xE9lais", z: "III", why: "Les jalons et leurs dates cibles ont leur propre section : la section III." },
              { t: "Co\xFBt", z: "II", why: "Le co\xFBt estim\xE9 du projet va dans la section II, Finances." },
              { t: "Contraintes", z: "I", why: "Contraintes, risques, obstacles et hypoth\xE8ses sont en section I ; les risques renvoient au registre de risques." },
              { t: "Parties prenantes", z: "IV", why: "Les expertises \xE0 mobiliser deviennent les r\xF4les de l'\xE9quipe (section IV) ; le d\xE9tail des parties prenantes est dans leur registre." },
              { t: "Validation", z: "V", why: "La validation par la famille et les parties prenantes correspond \xE0 la section V : examen et approbation par signature." }
            ]
          } },
          checkpoint: cp("Dans quelle section de la charte se trouve la signature d'approbation ?", ["Section I", "Section III", "Section V"], 2, "La section V, Examen / approbation, porte les r\xF4les et les signatures.")
        },
        {
          id: "c4s7",
          pageTitle: "Registre des parties prenantes : scorer int\xE9r\xEAt et pouvoir",
          objective: "Calculer l'int\xE9r\xEAt et le pouvoir d'une partie prenante avec le questionnaire du registre.",
          theory: [
            "Le <mark data-term='Registre des parties prenantes'>registre des parties prenantes</mark> liste pour chacune : nom, r\xF4le, organisation, contact, cat\xE9gorie (<b>interne</b> ou <b>externe</b>), int\xE9r\xEAt, pouvoir, exigences et besoins, pr\xE9f\xE9rences de communication. Mise \xE0 jour au minimum chaque semaine.",
            "Plut\xF4t que de deviner, le mod\xE8le <b>calcule</b> l'int\xE9r\xEAt et le pouvoir : cinq questions chacune, pond\xE9r\xE9es, dont les poids totalisent 100 %. De 0 \xE0 50 % : <b>Faible</b> ; de 51 \xE0 100 % : <b>\xC9lev\xE9</b>.",
            "Le couple obtenu range la partie prenante dans l'une des quatre strat\xE9gies du spread pr\xE9c\xE9dent (manager, satisfaire, informer, surveiller). Testez les profils exemples, puis changez les r\xE9ponses."
          ],
          takeaway: "Int\xE9r\xEAt et pouvoir se calculent par un questionnaire pond\xE9r\xE9 (seuil \xE0 50 %) : le registre n'est pas une impression.",
          visual: { type: "stakeScore", data: {
            interest: [
              { k: "i1", q: "Souhaitez-vous participer \xE0 la r\xE9union hebdomadaire de gestion des risques ?", w: 10, yes: true },
              { k: "i2", q: "Seriez-vous pr\xEAt \xE0 faire appel \xE0 l'\xE9chelon sup\xE9rieur si le projet n'avance pas bien ?", w: 30, yes: true },
              { k: "i3", q: "Souhaitez-vous participer \xE0 la r\xE9union hebdomadaire d'\xE9tat d'avancement ?", w: 10, yes: true },
              { k: "i4", q: "Souhaitez-vous participer \xE0 la prise de d\xE9cision ?", w: 20, yes: true },
              { k: "i5", q: "Ce projet est-il une d\xE9pendance pour vos autres projets ou initiatives ?", w: 30, yes: true }
            ],
            power: [
              { k: "p1", q: "Votre signature est-elle requise sur les documents officiels (charte, rapport de livraison) ?", w: 15, yes: true },
              { k: "p2", q: "Le comit\xE9 de pilotage peut-il se tenir sans votre pr\xE9sence ?", w: 30, yes: false },
              { k: "p3", q: "Faut-il votre approbation pour toute modification du p\xE9rim\xE8tre, du budget ou du calendrier ?", w: 15, yes: true },
              { k: "p4", q: "Avez-vous un droit de veto sur une partie ou un aspect du projet ?", w: 30, yes: true },
              { k: "p5", q: "Le travail du projet d\xE9pend-il de votre livraison ?", w: 10, yes: true }
            ],
            strat: {
              manager: { t: "Manager de pr\xE8s", d: "Pouvoir et int\xE9r\xEAt \xE9lev\xE9s." },
              satisfaire: { t: "Satisfaire", d: "Pouvoir \xE9lev\xE9, int\xE9r\xEAt faible." },
              informer: { t: "Informer", d: "Pouvoir faible, int\xE9r\xEAt \xE9lev\xE9." },
              surveiller: { t: "Surveiller", d: "Pouvoir et int\xE9r\xEAt faibles." }
            },
            presets: [
              { t: "Sponsor", n: "Exemple illustratif : le sponsor de LivraisonProxi.", yes: ["i2", "i3", "i4", "p1", "p3", "p4"] },
              { t: "Autorit\xE9 INPDP", n: "Exemple illustratif : le r\xE9gulateur des donn\xE9es personnelles.", yes: ["p1", "p2", "p4", "p5"] },
              { t: "Coursiers partenaires", n: "Exemple illustratif : les futurs utilisateurs de l'application.", yes: ["i3", "i4", "i5", "p2"] },
              { t: "H\xE9bergeur cloud", n: "Exemple illustratif : un fournisseur dont le projet d\xE9pend un peu.", yes: ["p2", "p5"] }
            ]
          } },
          checkpoint: cp("Une partie prenante obtient 60 % d'int\xE9r\xEAt et 30 % de pouvoir. Quelle strat\xE9gie ?", ["Manager de pr\xE8s", "Informer", "Surveiller"], 1, "Int\xE9r\xEAt \xC9lev\xE9 (plus de 50 %) et pouvoir Faible : on l'informe r\xE9guli\xE8rement.")
        },
        {
          id: "c4s8",
          pageTitle: "Suivi des objectifs : le test SMART",
          objective: "Formuler un objectif SMART et calculer son avancement.",
          theory: [
            "La feuille <b>Suivi des objectifs</b> d\xE9cline chaque objectif m\xE9tier de la charte : r\xE9sultat attendu, <b>type de m\xE9trique</b> (pourcentage ou chiffre), <b>valeur initiale</b>, <b>valeur cible</b>, m\xE9thode de suivi et avancement.",
            "Sous chaque objectif, cinq lignes de contr\xF4le <mark data-term='Objectif SMART'>SMART</mark> : Sp\xE9cifique, Mesurable, Atteignable, R\xE9alisable, Temporellement d\xE9fini, chacune avec sa description, la personne qui l'a propos\xE9e et un owner. Le mod\xE8le distingue <b>atteignable</b> (\xE0 port\xE9e) et <b>r\xE9alisable</b> (possible avec les moyens disponibles).",
            "\xC0 ne pas confondre avec les trois objectifs du d\xE9marrage (p\xE9rim\xE8tre/qualit\xE9, co\xFBt, d\xE9lai), qui sont les contraintes du projet. <small>Formulations et valeurs ci-contre : exemples illustratifs.</small>"
          ],
          takeaway: "Un objectif utile a une valeur initiale, une cible et une \xE9ch\xE9ance : l'avancement se calcule, il ne se ressent pas.",
          visual: { type: "smart", data: {
            criteria: [
              { l: "Sp\xE9cifique", d: "Dit pr\xE9cis\xE9ment quoi et pour qui." },
              { l: "Mesurable", d: "Se mesure par un chiffre ou un pourcentage." },
              { l: "Atteignable", d: "Ambitieux mais \xE0 port\xE9e de la situation de d\xE9part." },
              { l: "R\xE9alisable", d: "Possible avec les ressources, le budget et l'\xE9quipe." },
              { l: "Temporel", d: "A une \xE9ch\xE9ance ou une p\xE9riode pr\xE9cise." }
            ],
            options: [
              { t: "Am\xE9liorer le service de livraison.", f: [false, false, true, true, false], why: "Trop vague : ni pr\xE9cis, ni chiffr\xE9, ni dat\xE9." },
              { t: "R\xE9duire le d\xE9lai moyen de livraison de 45 \xE0 30 minutes.", f: [true, true, true, true, false], why: "Pr\xE9cis et mesurable, mais sans \xE9ch\xE9ance : il manque le T (temporellement d\xE9fini)." },
              { t: "Devenir le num\xE9ro un de la livraison de proximit\xE9 en Tunisie.", f: [true, false, false, false, false], why: "Ambitieux mais non mesurable, hors de port\xE9e d'un MVP, sans date." },
              { t: "Atteindre 95 % de livraisons \xE0 l'heure pendant le pilote de 4 semaines, avant le 30/04/2027.", f: [true, true, true, true, true], why: "" }
            ],
            calc: { a: 45, b: 30, c: 38, note: "Le calcul fonctionne aussi quand la valeur doit baisser." }
          } },
          checkpoint: cp("Que manque-t-il \xE0 \xAB R\xE9duire le d\xE9lai moyen de livraison de 45 \xE0 30 minutes \xBB pour \xEAtre SMART ?", ["Une \xE9ch\xE9ance", "Un chiffre", "Un responsable"], 0, "L'objectif est pr\xE9cis, chiffr\xE9 et plausible, mais sans date : il n'est pas temporellement d\xE9fini.")
        },
        {
          id: "c4s9",
          pageTitle: "Registre de risques : \xE9chelles et niveau",
          objective: "Calculer le niveau d'un risque avec les \xE9chelles du Project Book.",
          theory: [
            "Le <mark data-term='Registre de risques'>registre de risques</mark> compte une ligne par action : r\xE9f\xE9rence, cat\xE9gorie, description et d\xE9clencheur, <b>opportunit\xE9 ou menace</b>, probabilit\xE9, impact, niveau, plan de r\xE9ponse (r\xE9ponse et actions), propri\xE9taire, statut.",
            "Deux \xE9chelles de 1 \xE0 4. <b>Probabilit\xE9</b> = fr\xE9quence : 1 fois par an (1), par semestre (2), par mois (3), au moins par semaine (4). <b>Impact</b> : mineur (1), mod\xE9r\xE9 (2), majeur (3), s\xE9v\xE8re (4). Le <mark data-term='Criticit\xE9 d&#39;un risque'>niveau</mark> est la moyenne (P + I) / 2 : Faible sous 2, Moyen de 2 \xE0 moins de 3, Significatif \xE0 partir de 3.",
            "Chaque risque re\xE7oit une <b>r\xE9ponse</b> (Att\xE9nuer ou \xC9viter dans le mod\xE8le), un <b>propri\xE9taire</b> et un <b>statut</b> : Actuel, R\xE9siduel (ce qui reste apr\xE8s l'action) ou Obsol\xE8te. La revue en ex\xE9cution est trait\xE9e au chapitre 6."
          ],
          takeaway: "Probabilit\xE9 et impact (1 \xE0 4) donnent le niveau (P + I) / 2, puis une r\xE9ponse, un propri\xE9taire et un statut.",
          visual: { type: "riskScore", data: {
            p: [{ v: "Impossible \xE0 improbable", d: "Probabilit\xE9 : 1 fois par an." }, { v: "Peu probable", d: "Probabilit\xE9 : 1 fois par semestre." }, { v: "Probable", d: "Probabilit\xE9 : 1 fois par mois." }, { v: "Tr\xE8s probable \xE0 certain", d: "Probabilit\xE9 : 1 fois ou plus par semaine." }],
            i: [{ v: "Mineur", d: "Impact mineur : cons\xE9quences sans pr\xE9judice pour le projet (ex : retard simple)." }, { v: "Mod\xE9r\xE9", d: "Impact mod\xE9r\xE9 : report, prolongation des d\xE9lais, exigence non satisfaite." }, { v: "Majeur", d: "Impact majeur : arr\xEAt, prolongation importante, plusieurs exigences non satisfaites." }, { v: "S\xE9v\xE8re", d: "Impact s\xE9v\xE8re : sant\xE9 et s\xE9curit\xE9 des utilisateurs, exigence l\xE9gale non respect\xE9e, objectif non satisfait." }],
            advice: ["\xC0 surveiller.", "Action pr\xE9vue et propri\xE9taire d\xE9sign\xE9.", "R\xE9ponse planifi\xE9e n\xE9cessaire, sans attendre."],
            examples: [
              { t: "Syst\xE8me complexe", p: 2, i: 2, r: "Le nouveau syst\xE8me pourrait \xEAtre complexe pour les nouveaux utilisateurs.", a: "Att\xE9nuer : cr\xE9er une documentation claire et d\xE9taill\xE9e.", o: "Responsable IT" },
              { t: "Tra\xE7abilit\xE9 perdue", p: 4, i: 2, r: "Perte de tra\xE7abilit\xE9 des lots lib\xE9r\xE9s par d\xE9rogation.", a: "\xC9viter : cr\xE9ation d'un identifiant unique.", o: "Responsable IT" },
              { t: "Perte de donn\xE9es", p: 1, i: 3, r: "Donn\xE9es critiques perdues ou corrompues lors de la migration.", a: "\xC9viter : proc\xE9dures de sauvegarde et de restauration avant et pendant la migration.", o: "Responsable IT" },
              { t: "R\xE9sistance au changement", p: 3, i: 3, r: "Forte r\xE9sistance des employ\xE9s au nouveau syst\xE8me.", a: "Plusieurs actions, une ligne chacune : conduite du changement, communication r\xE9guli\xE8re, implication des utilisateurs, formation.", o: "un propri\xE9taire par action" }
            ]
          } },
          checkpoint: cp("Un risque de probabilit\xE9 4 et d'impact 2 a pour niveau\u2026", ["3 : Significatif", "2 : Moyen", "6 : Significatif"], 0, "(4 + 2) / 2 = 3 : niveau Significatif.")
        }
      ]
    },
    // ============================================================ 5
    {
      id: "c5",
      title: "La phase de planification",
      icon: "trending-up",
      spreads: [
        {
          id: "c5s1",
          pageTitle: "Pourquoi planifier ?",
          objective: "Comprendre le besoin de planifier et ce qu'apporte la planification.",
          theory: [
            "La planification d\xE9finit et affine les objectifs et pr\xE9voit le d\xE9roulement des actions. Le chef de projet d\xE9termine le p\xE9rim\xE8tre d\xE9taill\xE9, g\xE8re les d\xE9pendances, d\xE9finit les r\xF4les, planifie les co\xFBts, b\xE2tit le planning et assure la communication.",
            "\xAB If you fail to plan, you plan to fail \xBB : planifier \xE9vite le chaos et la panique, et le risque d'\xE9chec. Le conseil : <b>clarifier le besoin tout le temps et lever le flou</b>."
          ],
          takeaway: "Planifier, c'est conjuguer dans le temps les ressources humaines et financi\xE8res selon un rythme de travail pr\xE9cis.",
          visual: { type: "seq", data: { title: "Planifier pour\u2026", layout: "grid", cols: 2, items: [
            { t: "\xC9valuer les dur\xE9es", d: "\xC9valuer les dur\xE9es des diff\xE9rentes t\xE2ches." },
            { t: "Ordonnancer les t\xE2ches", d: "D\xE9cider de l'ordre des t\xE2ches." },
            { t: "Fixer un calendrier commun", d: "Fixer un calendrier pr\xE9cis et commun." },
            { t: "Voir le calendrier global", sub: "n\xE9cessit\xE9 pour le chef de projet", d: "La vision d'un calendrier global est une n\xE9cessit\xE9 pour le chef de projet." },
            { t: "D\xE9tecter les d\xE9rapages", d: "D\xE9tecter imm\xE9diatement tout d\xE9rapage dans le calendrier et \xE9valuer le risque sur la r\xE9alisation finale." },
            { t: "Bon suivi, bonne coordination", d: "Assurer un bon suivi et une bonne coordination." }
          ] } },
          checkpoint: cp("Que signifie \xAB If you fail to plan, you plan to fail \xBB ?", ["Planifier est facultatif", "Ne pas planifier, c'est pr\xE9parer l'\xE9chec", "Il faut planifier pour d\xE9penser moins"], 1, "Sans planification, le risque d'\xE9chec augmente.")
        },
        {
          id: "c5s2",
          pageTitle: "Le vocabulaire de la planification",
          objective: "Ma\xEEtriser t\xE2che, jalon, livrable, marge et les types d'encha\xEEnement.",
          theory: [
            "Une <mark data-term='T\xE2che'>t\xE2che</mark> est une action \xE0 mener pour aboutir \xE0 un r\xE9sultat : objectif pr\xE9cis et mesurable, ressources adapt\xE9es, charge de travail, dur\xE9e, dates de d\xE9but et de fin.",
            "Un <mark data-term='Jalon'>jalon</mark> est un \xE9v\xE9nement cl\xE9 ; un <mark data-term='Livrable'>livrable</mark> est un r\xE9sultat qui repr\xE9sente l'ach\xE8vement d'une partie du projet ; la <mark data-term='Marge'>marge</mark> est la possibilit\xE9 de retarder une t\xE2che sans impacter le projet.",
            "Les activit\xE9s peuvent \xEAtre <b>s\xE9quentielles</b> (l'une doit finir avant que l'autre d\xE9marre) ou <b>parall\xE8les</b> (aucune d\xE9pendance d'ordre de r\xE9alisation)."
          ],
          takeaway: "\xC0 retenir : ce qui doit \xEAtre fait (t\xE2ches), par qui (ressources), comment pr\xE9senter les r\xE9sultats (livrables) et comment les valider (jalons).",
          visual: { type: "seq", data: { title: "Vocabulaire", layout: "grid", cols: 2, items: [
            { t: "T\xE2che", sub: "Action avec objectif, ressources, charge, dur\xE9e et dates", d: "Ce qui doit \xEAtre fait." },
            { t: "Jalon", sub: "\xC9v\xE9nement cl\xE9, point de synchronisation", d: "Comment valider les r\xE9sultats : \xE9v\xE9nement cl\xE9 montrant une progression." },
            { t: "Livrable", sub: "R\xE9sultat marquant l'ach\xE8vement d'une partie du projet", d: "Comment pr\xE9senter les r\xE9sultats : tout r\xE9sultat repr\xE9sentant l'ach\xE8vement d'une partie du projet." },
            { t: "Marge", sub: "Retard possible sans impact sur le projet", d: "Possibilit\xE9 qu'une t\xE2che soit retard\xE9e sans impacter le projet." },
            { t: "T\xE2ches s\xE9quentielles", sub: "l'une finit avant que l'autre commence", d: "Chaque activit\xE9 doit finir avant le d\xE9marrage de l'activit\xE9 suivante." },
            { t: "T\xE2ches parall\xE8les", sub: "aucune d\xE9pendance d'ordre", d: "Aucune d\xE9pendance \xE0 la r\xE9alisation : elles peuvent \xEAtre faites n'importe quand pendant ou apr\xE8s une phase d\xE9termin\xE9e." }
          ] } },
          checkpoint: cp("Un \xE9v\xE9nement cl\xE9 qui marque une progression s'appelle\u2026", ["Un livrable", "Un jalon", "Une marge"], 1, "Le jalon est un \xE9v\xE9nement cl\xE9, point de synchronisation.")
        },
        {
          id: "c5s3",
          pageTitle: "Le WBS : d\xE9couper le projet",
          objective: "Construire un WBS hi\xE9rarchique \xE0 partir du p\xE9rim\xE8tre.",
          theory: [
            "Le <mark data-term='WBS'>WBS</mark> (Work Breakdown Structure) est la d\xE9composition visuelle du p\xE9rim\xE8tre en livrables sp\xE9cifiques : projet, sous-projets, packages de travail, activit\xE9s et t\xE2ches.",
            "Il divise l'ensemble du projet en sous-ensembles compr\xE9hensibles par l'\xE9quipe. <b>Essentiel pour tout projet.</b>"
          ],
          takeaway: "Le WBS dit QUOI livrer : il est la base du planning, du RACI et du budget.",
          visual: { type: "wbs", data: {
            root: "Maison Khadra",
            d0: "Le projet complet est \xE0 la racine du WBS : la maison \xE9cologique et connect\xE9e.",
            d1: "Premier niveau : les grands livrables (maison, syst\xE8me solaire, jardin, t\xE9l\xE9surveillance).",
            last: "Le WBS est discut\xE9 et compl\xE9t\xE9 avec le client : la piscine ? le garage ? autre chose ?",
            branches: [
              { t: "Maison", d: "Maquette (salon, cuisine\u2026), fondations et sanitaire, murs (peinture, isolation), plafonds, \xE9lectricit\xE9, d\xE9coration.", k: ["Maquette de la maison", "Fondations, sanitaire", "Murs, peinture, isolation", "Plafonds", "\xC9lectricit\xE9", "D\xE9coration"] },
              { t: "Syst\xE8me solaire", d: "Panneaux solaires, centrale d'\xE9nergie, connexion au r\xE9seau \xE9lectrique, syst\xE8me de contr\xF4le, formation.", k: ["Panneaux solaires", "Centrale \xE9nergie", "Connexion r\xE9seau", "Syst\xE8me de contr\xF4le", "Formation"] },
              { t: "Jardin", d: "Cloisons, d\xE9coupage agricole et loisirs, plantation d'arbres, syst\xE8me d'arrosage.", k: ["Cloisons", "Agricole / loisirs", "Plantation d'arbres", "Syst\xE8me d'arrosage"] },
              { t: "T\xE9l\xE9surveillance", d: "Installation des cam\xE9ras, syst\xE8me wifi, acc\xE8s \xE0 distance, formation.", k: ["Installation cam\xE9ras", "Syst\xE8me wifi", "Acc\xE8s \xE0 distance", "Formation"] }
            ]
          } },
          checkpoint: cp("Que d\xE9crit le WBS ?", ["Qui fait quoi", "La d\xE9composition hi\xE9rarchique du p\xE9rim\xE8tre en livrables", "Le budget par mois"], 1, "Le WBS d\xE9coupe le p\xE9rim\xE8tre en livrables, du projet aux t\xE2ches.")
        },
        {
          id: "c5s4",
          pageTitle: "La matrice RACI",
          objective: "Attribuer r\xF4les et responsabilit\xE9s sans ambigu\xEFt\xE9.",
          theory: [
            "La matrice <mark data-term='RACI'>RACI</mark> (ou RAM) d\xE9finit les r\xF4les et responsabilit\xE9s : pour chaque t\xE2che, qui est <b>R</b>, <b>A</b>, <b>C</b> et <b>I</b> ? La variante RASCI ajoute <b>S</b> (Supportive) : il peut y en avoir plusieurs.",
            "<b>Exercice d'application :</b> \xE0 vous de remplir la matrice pour les quatre grands livrables du WBS Khadra. R\xE8gle : un seul A par t\xE2che et au moins un R."
          ],
          takeaway: "Un seul A par t\xE2che : il r\xE9pond du r\xE9sultat, m\xEAme s'il n'est pas celui qui l'ex\xE9cute.",
          visual: { type: "raci", data: {
            roles: ["Sponsor", "Chef de projet", "\xC9quipe projet", "Famille Khadra"],
            tasks: ["Maison", "Syst\xE8me solaire", "Jardin", "T\xE9l\xE9surveillance"],
            legend: [["R", "Responsable : r\xE9alise le travail."], ["A", "Autorit\xE9 (Approbateur) : r\xE9pond du r\xE9sultat et valide."], ["C", "Consult\xE9 : donne son avis avant la d\xE9cision."], ["I", "Inform\xE9 : est tenu au courant du r\xE9sultat."], ["S", "Supportive : apporte des ressources suppl\xE9mentaires \xE0 R."]]
          } },
          checkpoint: cp("Combien de A faut-il par t\xE2che dans une matrice RACI ?", ["Un seul", "Autant que de participants", "Aucun"], 0, "Un seul A par t\xE2che, pour garder une responsabilit\xE9 finale claire.")
        },
        {
          id: "c5s5",
          pageTitle: "Gantt et PERT : deux visions du planning",
          objective: "Comparer le diagramme de Gantt et le r\xE9seau PERT.",
          theory: [
            "<mark data-term='Gantt'>Gantt</mark> (1910) : t\xE2ches en ordonn\xE9e, temps en abscisse ; il montre la date de d\xE9but, de fin, la dur\xE9e et le chevauchement. Logiciels : Microsoft Project, PSNext, Gantt Project, Open Workbench.",
            "<mark data-term='PERT'>PERT</mark> : r\xE9seau de d\xE9pendance entre t\xE2ches (arcs = t\xE2ches, n\u0153uds = \xE9tapes) ; il calcule le chemin critique. Limite : il ne repr\xE9sente pas la notion de date ou de dur\xE9e \xE0 l'\xE9chelle.",
            "Ils se compl\xE8tent : le PERT calcule, le Gantt visualise."
          ],
          takeaway: "PERT = qui d\xE9pend de qui ; Gantt = quand et combien de temps.",
          visual: { type: "definitions", data: { title: "Gantt vs PERT", items: [
            { t: "Diagramme de Gantt", sub: "T\xE2ches en ordonn\xE9e, temps en abscisse. Visualise d\xE9but, fin, dur\xE9e et chevauchements.", d: "Cr\xE9\xE9 vers 1910 : un ordre de passage donn\xE9 et le temps correspondant, pour mieux utiliser les ressources.", c: "#c7a35a" },
            { t: "R\xE9seau PERT", sub: "Arcs = t\xE2ches, n\u0153uds = \xE9tapes. Calcule dates au plus t\xF4t/tard, marges et chemin critique.", d: "R\xE9seau de d\xE9pendance entre t\xE2ches : d\xE9composition structur\xE9e, calcul du chemin critique. Limite : pas de notion de date \xE0 l'\xE9chelle.", c: "#37479c" }
          ] } },
          checkpoint: cp("Quelle technique calcule le chemin critique ?", ["Le PERT", "Le RACI", "Le WBS"], 0, "Le r\xE9seau PERT calcule les dates au plus t\xF4t/tard et le chemin critique.")
        },
        {
          id: "c5s6",
          pageTitle: "R\xE9seau PERT : dates et marges",
          objective: "Calculer dates au plus t\xF4t/tard, marges libre et totale.",
          theory: [
            "On appelle <b>\xE9tape</b> le d\xE9but ou la fin d'une t\xE2che. Pour chaque \xE9tape : date au <b>plus t\xF4t</b> (on avance en cumulant les dur\xE9es, on garde le <b>max</b>) et date au <b>plus tard</b> (on recule, on garde le <b>min</b>).",
            "Le <mark data-term='Chemin critique'>chemin critique</mark> est la cha\xEEne de t\xE2ches la plus longue : sa dur\xE9e donne le d\xE9lai du projet ; marge nulle.",
            "<mark data-term='Marge libre'>Marge libre</mark> : ML = fin au plus t\xF4t \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e. <mark data-term='Marge totale'>Marge totale</mark> : MT = fin au plus tard \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e."
          ],
          takeaway: "T\xE2che critique = marge totale nulle ; tout retard sur le chemin critique retarde le projet.",
          visual: { type: "pertAnatomy", data: {} },
          checkpoint: cp("Pour calculer la date au plus t\xF4t d'une \xE9tape o\xF9 deux t\xE2ches convergent, on prend\u2026", ["La plus petite valeur", "La plus grande valeur", "La moyenne"], 1, "Au plus t\xF4t : max ; au plus tard : min.")
        },
        {
          id: "c5s7",
          pageTitle: "Exercice : pr\xE9parer un repas",
          objective: "Calculer le chemin critique et les marges d'un vrai r\xE9seau.",
          theory: [
            "<b>Exercice du cours :</b> pr\xE9parer un repas. Contraintes : B apr\xE8s A ; C et F apr\xE8s B ; E apr\xE8s D ; G apr\xE8s F ; H apr\xE8s C, G et E.",
            "Corrig\xE9 : dur\xE9e totale 220 min, chemin critique <b>A \u2013 B \u2013 F \u2013 G \u2013 H</b>. La t\xE2che C a 60 min de marge ; D et E, 190 min.",
            "Modifiez une dur\xE9e ci-contre : les dates, les marges et le chemin critique se recalculent en direct."
          ],
          takeaway: "Allonger une t\xE2che critique allonge le projet ; allonger une t\xE2che avec marge ne le fait pas\u2026 jusqu'\xE0 \xE9puisement de la marge.",
          visual: { type: "pertCalc", data: { tasks: [
            { n: "A", l: "Choisir le menu", d: 30, pre: [] },
            { n: "B", l: "Acheter les ingr\xE9dients", d: 90, pre: ["A"] },
            { n: "C", l: "Pr\xE9parer l'ap\xE9ritif", d: 30, pre: ["B"] },
            { n: "D", l: "Nettoyer la table", d: 10, pre: [] },
            { n: "E", l: "Mettre la table", d: 10, pre: ["D"] },
            { n: "F", l: "Pr\xE9parer les ingr\xE9dients", d: 30, pre: ["B"] },
            { n: "G", l: "Cuisiner les plats", d: 60, pre: ["F"] },
            { n: "H", l: "Servir le repas", d: 10, pre: ["C", "G", "E"] }
          ] } },
          checkpoint: cp("Dans le corrig\xE9, quelle est la dur\xE9e totale du repas ?", ["120 minutes", "220 minutes", "210 minutes"], 1, "Chemin critique A-B-F-G-H : 30 + 90 + 30 + 60 + 10 = 220 minutes.")
        },
        {
          id: "c5s8",
          pageTitle: "Atelier : du WBS au chemin critique",
          objective: "D\xE9rouler la cha\xEEne WBS, activit\xE9s, Gantt, r\xE9seau et chemin critique sur le cas fil rouge.",
          theory: [
            "<b>LivraisonProxi</b> (MVP d'une application de livraison locale, Grand Tunis) : l'atelier d\xE9roule en 76 \xE9tapes la cha\xEEne <b>WBS \u2192 activit\xE9s \u2192 Gantt \u2192 r\xE9seau \u2192 passe aller \u2192 passe retour \u2192 marges \u2192 chemin critique</b>.",
            "Le WBS compte 5 livrables \xD7 5 lots = 25 lots, regroup\xE9s en 12 activit\xE9s (A \xE0 L). Planning du <b>23/11/2026 au 30/04/2027</b> : 115 jours ouvr\xE9s. Jalons : version alpha (fin de D, 19/02/2027), b\xEAta (fin de G, 26/03/2027), pilote, fin du projet.",
            "R\xE9sultat : chemin critique <b>A\u2013C\u2013D\u2013G\u2013K\u2013L</b> ; marges totales de 5 jours (B, E, F), 25 jours (H, I) et 40 jours (J). Les formules sont celles du spread \xAB R\xE9seau PERT \xBB : ici on les applique \xE0 12 activit\xE9s, puis en mode exercice."
          ],
          takeaway: "Le planning r\xE9pond \xE0 \xAB quand ? \xBB. Il reste \xE0 r\xE9pondre \xE0 \xAB avec quoi ? \xBB puis \xAB combien ? \xBB.",
          visual: { type: "wbsCpm", data: {
            src: "wbs-cpm.html",
            title: "Du WBS au chemin critique",
            text: "Atelier pas \xE0 pas sur LivraisonProxi : trois plateaux (WBS, Gantt, r\xE9seau), 76 \xE9tapes, vitesse r\xE9glable, th\xE8me clair ou sombre et mode exercice o\xF9 vous calculez vous-m\xEAme.",
            parts: [
              { t: "WBS et activit\xE9s", d: "11 \xE9tapes : 5 livrables, 25 lots, 12 activit\xE9s." },
              { t: "Gantt", d: "12 \xE9tapes : les barres sur le calendrier ouvr\xE9." },
              { t: "R\xE9seau, passe aller, passe retour", d: "39 \xE9tapes : dates au plus t\xF4t et au plus tard." },
              { t: "Marges et chemin critique", d: "14 \xE9tapes, puis mode exercice." }
            ]
          } },
          checkpoint: cp("Quel est le chemin critique de LivraisonProxi ?", ["A\u2013C\u2013D\u2013G\u2013K\u2013L", "A\u2013B\u2013C\u2013D", "H\u2013I\u2013J"], 0, "Les t\xE2ches A, C, D, G, K et L ont une marge nulle : aucun retard permis.")
        },
        {
          id: "c5s9",
          pageTitle: "Trois types de co\xFBts",
          objective: "Calculer le co\xFBt d'une t\xE2che : travail, consommable, co\xFBt fixe.",
          theory: [
            "Trois fa\xE7ons de facturer : <b>Travail</b> (par unit\xE9 de temps, TND/heure), <b>Consommable</b> (par unit\xE9 de mesure, TND/unit\xE9), <mark data-term='Co\xFBt fixe'>Co\xFBt fixe</mark> (par t\xE2che, forfait).",
            "Travail : co\xFBt = dur\xE9e \xD7 8 h \xD7 unit\xE9s \xD7 taux horaire (t\xE2che D : 30 j \xD7 8 h \xD7 100 % \xD7 60 = 14 400 TND). Consommable : quantit\xE9 \xD7 prix unitaire (40 kits \xD7 35 = 1 400 TND). Co\xFBt fixe : forfait (6 000 TND d'assurance).",
            "<small>Taux de travail issus du cas. Consommables et co\xFBts fixes : valeurs fictives ajout\xE9es pour l'exemple.</small>"
          ],
          takeaway: "Dur\xE9e \u2191 = co\xFBt du travail \u2191 ; quantit\xE9 \u2191 = co\xFBt consommable \u2191 ; le forfait ne d\xE9pend pas de la dur\xE9e.",
          visual: { type: "costCalc", data: { types: [
            { t: "Travail", d: "Factur\xE9 par unit\xE9 de temps : co\xFBt = dur\xE9e \xD7 8 h \xD7 unit\xE9s \xD7 taux horaire. Exemple : d\xE9veloppeur mobile 60 TND/h.", info: "T\xE2che D \xB7 Application client : 30 j \u2192 14 400 TND ; 36 j \u2192 17 280 TND." },
            { t: "Consommable", d: "Factur\xE9 par unit\xE9 de mesure : co\xFBt = quantit\xE9 \xD7 prix unitaire. La dur\xE9e n'intervient pas. Exemple : kit coursier 35 TND l'unit\xE9.", info: "T\xE2che K \xB7 40 kits \xD7 35 = 1 400 TND ; si on double, 2 800 TND. La dur\xE9e de K est inchang\xE9e." },
            { t: "Co\xFBt fixe", d: "Factur\xE9 par t\xE2che : forfait quelle que soit la dur\xE9e. Exemple : prime d'assurance de 6 000 TND (t\xE2che I, 15 jours).", info: "T\xE2che I : 15 jours ou 30 jours (hypoth\xE8se), le co\xFBt fixe reste de 6 000 TND." }
          ] } },
          checkpoint: cp("Si la dur\xE9e d'une t\xE2che \xE0 co\xFBt fixe double, son co\xFBt fixe\u2026", ["Double", "Reste identique", "Est divis\xE9 par deux"], 1, "Le co\xFBt fixe est un forfait par t\xE2che, ind\xE9pendant de la dur\xE9e.")
        },
        {
          id: "c5s10",
          pageTitle: "Le co\xFBt d'un projet et sa rentabilit\xE9",
          objective: "Distinguer d\xE9penses internes et externes et pr\xE9voir une provision.",
          theory: [
            "Le <b>co\xFBt d'un projet n'est pas le co\xFBt du produit</b>. On utilise un business plan pour v\xE9rifier la rentabilit\xE9 du projet.",
            "D\xE9penses <b>internes</b> : ressources humaines (main-d'\u0153uvre), mat\xE9riels, essais. D\xE9penses <b>externes</b> : achats de prestations, expertise, audit, contr\xF4le, mat\xE9riels. Il faut aussi <b>d\xE9finir la provision pour risques</b>."
          ],
          takeaway: "Budg\xE9tiser, c'est additionner d\xE9penses internes, externes et une provision pour risques.",
          visual: { type: "seq", data: { title: "Composer le co\xFBt du projet", layout: "grid", cols: 2, items: [
            { t: "D\xE9penses internes", sub: "Ressources humaines \xB7 mat\xE9riels \xB7 essais", d: "Les d\xE9penses internes : ressources humaines, main-d'\u0153uvre, mat\xE9riels, essais.", c: "#152058" },
            { t: "D\xE9penses externes", sub: "Prestations \xB7 expertise \xB7 audit \xB7 contr\xF4le \xB7 mat\xE9riels", d: "Les d\xE9penses externes : achat de prestations, expertise, audit, contr\xF4le, mat\xE9riels.", c: "#37479c" },
            { t: "Provision pour risques", sub: "D\xE9finir la r\xE9serve", d: "D\xE9finir la provision pour risques.", c: "#d1495b" },
            { t: "Business plan", sub: "V\xE9rifier la rentabilit\xE9", d: "Un business plan v\xE9rifie la rentabilit\xE9 du projet.", c: "#2f9e63" }
          ] } },
          checkpoint: cp("Que faut-il ajouter aux d\xE9penses internes et externes ?", ["Une provision pour risques", "Le salaire du client", "Rien"], 0, "Le cours demande de d\xE9finir la provision pour risques.")
        },
        {
          id: "c5s11",
          pageTitle: "Le mariage WBS \xD7 RBS : le budget",
          objective: "Construire le budget d'un projet en croisant WBS et RBS.",
          theory: [
            "Le <mark data-term='RBS'>RBS</mark> classe les ressources par type de co\xFBt : 9 personnes \xE0 taux horaire (de 40 \xE0 80 TND/h), 2 consommables (kit coursier 35 TND, SMS 0,06 TND) et 3 co\xFBts fixes (assurance 6 000, INPDP 1 500, salle 900 TND).",
            "Chaque case du tableau croise <b>une t\xE2che (WBS) et un type de ressource (RBS)</b>. Budget = somme des co\xFBts des t\xE2ches, phase par phase : <b>157 100 TND</b> pour LivraisonProxi.",
            "<small>Travail : 146 100 TND du cas. Consommables et co\xFBts fixes : valeurs fictives.</small>"
          ],
          takeaway: "WBS (quoi) \xD7 RBS (avec quoi) = budget (combien). Suite : saisie dans MS Project (TP).",
          visual: { type: "budget", data: {
            rows: [{ t: "D \xB7 App client", w: 14400, c: 0, f: 0 }, { t: "H \xB7 INPDP", w: 16800, c: 0, f: 1500 }, { t: "I \xB7 Assurance", w: 4200, c: 0, f: 6e3 }, { t: "K \xB7 Formation", w: 4800, c: 1400, f: 900 }, { t: "L \xB7 Pilote", w: 16400, c: 1200, f: 0 }, { t: "Autres t\xE2ches", w: 89500, c: 0, f: 0 }],
            phases: [{ t: "Cadrage", v: 28800 }, { t: "D\xE9veloppement", v: 67900 }, { t: "Conformit\xE9", v: 35700 }, { t: "D\xE9ploiement", v: 24700 }]
          } },
          checkpoint: cp("Quel est le budget total de LivraisonProxi ?", ["146 100 TND", "157 100 TND", "89 500 TND"], 1, "146 100 (travail) + 2 600 (consommable) + 8 400 (co\xFBts fixes) = 157 100 TND.")
        }
      ]
    },
    // ============================================================ 6
    {
      id: "c6",
      title: "Ex\xE9cution, cl\xF4ture et ma\xEEtrise",
      icon: "activity",
      spreads: [
        {
          id: "c6s1",
          pageTitle: "La phase d'ex\xE9cution",
          objective: "Lister les activit\xE9s du chef de projet pendant l'ex\xE9cution.",
          theory: [
            "La phase d'ex\xE9cution <b>int\xE8gre les personnes et les ressources</b> pour ex\xE9cuter le plan de management du projet.",
            "En IT : recette, validation, testing. L'ex\xE9cution est aussi le moment d'identifier et de suivre les risques."
          ],
          takeaway: "Ex\xE9cuter, c'est piloter l'\xE9quipe, assurer la qualit\xE9, communiquer et suivre les risques.",
          visual: { type: "seq", data: { title: "Pendant l'ex\xE9cution", layout: "grid", cols: 2, items: [
            { t: "Piloter l'\xE9quipe projet", d: "Piloter et diriger l'\xE9quipe projet." },
            { t: "Diriger le travail", d: "Diriger et g\xE9rer le travail du projet." },
            { t: "Assurance qualit\xE9", sub: "IT : recette, validation, testing", d: "Mettre en \u0153uvre l'assurance qualit\xE9 (IT : recette, validation, testing)." },
            { t: "G\xE9rer la communication", d: "G\xE9rer la communication." },
            { t: "Engager les parties prenantes", d: "G\xE9rer l'engagement des parties prenantes." },
            { t: "V\xE9rifier la r\xE9alisation", d: "V\xE9rifier la r\xE9alisation des travaux planifi\xE9s." },
            { t: "Suivre les risques", d: "Identification et suivi des risques." },
            { t: "Ajuster le projet", sub: "suivi des \xE9quipes", d: "Suivi des \xE9quipes et ajustement du projet." }
          ] } },
          checkpoint: cp("Que fait-on pendant l'ex\xE9cution ?", ["Dissoudre l'\xE9quipe", "Piloter l'\xE9quipe et suivre les risques", "R\xE9diger la charte"], 1, "Piloter, diriger, assurer la qualit\xE9, communiquer et suivre les risques.")
        },
        {
          id: "c6s2",
          pageTitle: "Suivi du risque : r\xE9viser le registre",
          objective: "Faire vivre le registre de risques pendant l'ex\xE9cution.",
          theory: [
            "La gestion des risques suit 5 \xE9tapes, et chacune a sa place dans le registre construit au d\xE9marrage : <b>inventorier</b> (cat\xE9gorie, description), <b>valoriser</b> (probabilit\xE9, impact, niveau), <b>d\xE9finir les parades</b> (r\xE9ponse, actions, propri\xE9taire), <b>identifier les points critiques</b> (niveau Significatif) et <b>r\xE9viser</b> (statut, mise \xE0 jour). \xC9liminer, limiter ou accepter correspondent \xE0 \xE9viter, att\xE9nuer ou accepter.",
            "Pendant l'ex\xE9cution, la cinqui\xE8me \xE9tape domine : on relit le registre en r\xE9union d'\xE9valuation des risques (mensuelle ou ponctuelle, selon le plan de communication) et on met \xE0 jour niveaux, actions et statuts.",
            "Exemples du cours : serveur mon\xE9tique indisponible (demander un expert au fournisseur, Alain, 2 mai) ; client m\xE9content de l'application (revoir l'ergonomie, Ghassan, 30 mai) ; d\xE9rapage du budget (d\xE9prioriser des options, Ghassan, 30 mai)."
          ],
          takeaway: "Un registre qui n'est pas relu devient obsol\xE8te : chaque revue met \xE0 jour les niveaux, les actions et les statuts.",
          visual: { type: "seq", data: { title: "Les 5 \xE9tapes dans le registre de risques", items: [
            { t: "1 \xB7 Inventorier", sub: "colonnes Cat\xE9gorie, Description et d\xE9clencheur", d: "Financiers, organisationnels, techniques, sociaux, environnementaux : on liste tous les risques." },
            { t: "2 \xB7 Valoriser", sub: "colonnes Probabilit\xE9, Impact, Niveau", d: "Gravit\xE9 et probabilit\xE9 donnent le niveau (P + I) / 2." },
            { t: "3 \xB7 D\xE9finir les parades", sub: "colonnes R\xE9ponse, Actions, Propri\xE9taire", d: "\xC9viter, att\xE9nuer ou accepter, avec une action et un propri\xE9taire." },
            { t: "4 \xB7 Points critiques", sub: "niveau Significatif", d: "Les risques de niveau Significatif appellent une r\xE9ponse planifi\xE9e sans attendre." },
            { t: "5 \xB7 R\xE9viser", sub: "colonne Statut", d: "Chaque ligne passe en Actuel, R\xE9siduel ou Obsol\xE8te \xE0 chaque revue." }
          ] } },
          checkpoint: cp("Quel est le niveau d'un risque de probabilit\xE9 4 et d'impact 3 ?", ["Moyen", "Significatif", "Faible"], 1, "(4 + 3) / 2 = 3,5 : niveau Significatif, donc r\xE9ponse planifi\xE9e sans attendre.")
        },
        {
          id: "c6s3",
          pageTitle: "La phase de cl\xF4ture",
          objective: "Clore ordonn\xE9ment le projet et en tirer les le\xE7ons.",
          theory: [
            "Un projet n'est pas termin\xE9 tant qu'il n'est pas officiellement cl\xF4tur\xE9. La cl\xF4ture formalise l'acceptation du produit, conclut le projet ou une phase, transf\xE8re le r\xE9sultat aux \xE9quipes concern\xE9es (IT : hotline ; produit : marketing/commerciaux) et n'oublie pas le SAV.",
            "On fait un <b>bilan</b> (ce qui a march\xE9, points d'am\xE9lioration) puis on <b>dissout l'\xE9quipe projet</b>."
          ],
          takeaway: "Sans bilan, on refait les m\xEAmes erreurs au projet suivant.",
          visual: { type: "seq", data: { title: "Cl\xF4turer proprement", items: [
            { t: "Formaliser l'acceptation", d: "Formaliser l'acceptation du produit, du service ou du r\xE9sultat." },
            { t: "Transf\xE9rer", sub: "IT : hotline \xB7 produit : marketing/commerciaux", d: "Transf\xE9rer le projet ou le service aux \xE9quipes concern\xE9es, sans oublier le SAV." },
            { t: "Faire le bilan", sub: "ce qui a march\xE9 \xB7 points d'am\xE9lioration", d: "Faire un bilan du projet pour en tirer des le\xE7ons." },
            { t: "Dissoudre l'\xE9quipe", d: "Dissoudre l'\xE9quipe projet." }
          ] } },
          checkpoint: cp("Que fait-on en toute fin de cl\xF4ture ?", ["On dissout l'\xE9quipe projet", "On r\xE9dige la charte", "On d\xE9finit le WBS"], 0, "Bilan puis dissolution de l'\xE9quipe.")
        },
        {
          id: "c6s4",
          pageTitle: "Surveillance et ma\xEEtrise",
          objective: "Mesurer les \xE9carts et d\xE9clencher les actions correctives.",
          theory: [
            "La surveillance et ma\xEEtrise mesure r\xE9guli\xE8rement la progression pour identifier les <b>\xE9carts</b> par rapport au plan et permettre les actions correctives.",
            "Elle passe par des instances de suivi (\xE9quipe projet, parties prenantes, comit\xE9 de direction/sponsor), le suivi des demandes de modification et de la documentation, et la tra\xE7abilit\xE9 des d\xE9cisions."
          ],
          takeaway: "On compare en permanence le r\xE9alis\xE9 au plan pour corriger t\xF4t.",
          visual: { type: "seq", data: { title: "\xC9carts \xE0 ma\xEEtriser", layout: "grid", cols: 2, items: [
            { t: "Co\xFBts et d\xE9lais", d: "Analyser les \xE9carts de co\xFBts et de d\xE9lais." },
            { t: "Budgets", d: "Analyser les \xE9carts de budget." },
            { t: "Risques et enjeux", d: "Suivre les risques et les enjeux." },
            { t: "P\xE9rim\xE8tre initial", d: "Ma\xEEtriser le contenu : \xE9carts par rapport au p\xE9rim\xE8tre initial." },
            { t: "Qualit\xE9", sub: "d\xE9faillances, anomalies", d: "Suivre la qualit\xE9 (d\xE9faillances, anomalies)." },
            { t: "Demandes de modification", d: "Suivre les demandes de modification." }
          ] } },
          checkpoint: cp("La surveillance et ma\xEEtrise sert \xE0\u2026", ["Mesurer les \xE9carts et corriger", "Choisir le sponsor", "Dissoudre l'\xE9quipe"], 0, "Elle compare le r\xE9alis\xE9 au plan pour permettre les actions correctives.")
        }
      ]
    },
    // ============================================================ 7
    {
      id: "c7",
      title: "Conclusion g\xE9n\xE9rale",
      icon: "git-compare",
      spreads: [
        {
          id: "c7s1",
          pageTitle: "Du pr\xE9dictif\u2026 vers l'agilit\xE9",
          objective: "Faire la synth\xE8se du management pr\xE9dictif.",
          theory: [
            "Le management <b>pr\xE9dictif</b> repose sur un plan d\xE9fini \xE0 l'avance : d\xE9marrage, planification (WBS, RACI, Gantt/PERT, budget), ex\xE9cution, cl\xF4ture, avec une surveillance continue.",
            "Il fonctionne quand le p\xE9rim\xE8tre est stable ; ses limites (effet tunnel, changements) ouvrent la voie au management <b>agile</b>, objet de la Partie 2."
          ],
          takeaway: "Pr\xE9dictif : on planifie tout, puis on ex\xE9cute. Agile : on planifie par cycles courts et on s'adapte.",
          visual: { type: "seq", data: { title: "Le fil de la Partie 1", layout: "grid", cols: 2, items: [
            { t: "Comprendre le projet", sub: "d\xE9finition, \xE9tat des lieux, historique", d: "Qu'est-ce qu'un projet, pourquoi tant d'\xE9checs, d'o\xF9 viennent les outils." },
            { t: "Les acteurs", sub: "commanditaire, chef de projet, \xE9quipe\u2026", d: "Qui fait quoi autour du projet." },
            { t: "Management de projet", sub: "gestion + direction, groupes de processus", d: "Gestion (op\xE9rationnel) + direction (strat\xE9gique) ; 10 domaines, groupes de processus." },
            { t: "D\xE9marrage", sub: "charte, parties prenantes", d: "Autoriser le projet et analyser les parties prenantes." },
            { t: "Planification", sub: "WBS, RACI, Gantt/PERT, RBS, budget", d: "WBS \xD7 RBS = budget ; PERT et Gantt pour le calendrier." },
            { t: "Ex\xE9cution, cl\xF4ture, ma\xEEtrise", sub: "risques, bilan, \xE9carts", d: "Piloter, clore, mesurer les \xE9carts." }
          ] } },
          checkpoint: cp("Quelle limite du pr\xE9dictif ouvre la voie \xE0 l'agilit\xE9 ?", ["Un plan fig\xE9 qui s'adapte mal aux changements", "Un manque de documents", "Un nombre insuffisant d'acteurs"], 0, "Un plan d\xE9fini \xE0 l'avance s'adapte mal aux changements : c'est le point de d\xE9part de l'agilit\xE9.")
        }
      ]
    }
  ];
  var FINAL_QUIZ = [
    { q: "Qu'est-ce qui caract\xE9rise un projet ?", options: ["Il est r\xE9p\xE9titif", "Il est temporaire et cr\xE9e un r\xE9sultat unique", "Il n'a pas de contraintes"], correct: 1, explanation: "D\xE9but et fin d\xE9termin\xE9s, r\xE9sultat unique, \xE9laboration progressive." },
    { q: "Quelle part des projets est livr\xE9e hors budget selon le Standish Group (2003) ?", options: ["30 %", "54 %", "90 %"], correct: 1, explanation: "54 % hors budget ; 90 % en retard ; 66 % non r\xE9ussis ; 30 % abandonn\xE9s." },
    { q: "Quelle technique est n\xE9e pour le missile Polaris ?", options: ["Gantt", "PERT", "RACI"], correct: 1, explanation: "Le PERT (1958, Marine am\xE9ricaine)." },
    { q: "Qui finance le projet et en est le porte-parole aupr\xE8s de la direction ?", options: ["Le commanditaire", "Le vendeur", "Le directeur de programme"], correct: 0, explanation: "Le commanditaire finance, soutient et escalade." },
    { q: "Quel niveau rel\xE8ve de la direction de projet ?", options: ["Op\xE9rationnel", "Strat\xE9gique", "Technique"], correct: 1, explanation: "Gestion = op\xE9rationnel ; direction = strat\xE9gique." },
    { q: "Quel document autorise formellement l'existence du projet ?", options: ["Le WBS", "La charte de projet", "Le diagramme de Gantt"], correct: 1, explanation: "La charte est d\xE9livr\xE9e par le commanditaire." },
    { q: "Une partie prenante \xE0 faible pouvoir et fort int\xE9r\xEAt doit \xEAtre\u2026", options: ["Inform\xE9e", "Surveill\xE9e", "Satisfaite"], correct: 0, explanation: "Faible pouvoir, int\xE9r\xEAt \xE9lev\xE9 : \xE0 informer." },
    { q: "Que repr\xE9sente le WBS ?", options: ["Le calendrier", "Le d\xE9coupage hi\xE9rarchique du p\xE9rim\xE8tre en livrables", "Le budget"], correct: 1, explanation: "Work Breakdown Structure : d\xE9composition du p\xE9rim\xE8tre." },
    { q: "Dans une matrice RACI, combien de A par t\xE2che ?", options: ["Un seul", "Deux", "Autant que n\xE9cessaire"], correct: 0, explanation: "Un seul A, pour une responsabilit\xE9 finale claire." },
    { q: "Que vaut la marge totale d'une t\xE2che du chemin critique ?", options: ["Z\xE9ro", "La dur\xE9e de la t\xE2che", "Une valeur n\xE9gative"], correct: 0, explanation: "Chemin critique = marge totale nulle." },
    { q: "Pour la date au plus tard, quand deux valeurs sont possibles, on garde\u2026", options: ["La plus grande", "La plus petite", "La moyenne"], correct: 1, explanation: "Plus t\xF4t : max ; plus tard : min." },
    { q: "Quel est le chemin critique de l'exercice \xAB pr\xE9parer un repas \xBB ?", options: ["A-B-F-G-H", "A-B-C-H", "D-E-H"], correct: 0, explanation: "Dur\xE9e totale 220 minutes." },
    { q: "Co\xFBt d'une t\xE2che dans LivraisonProxi = \u2026", options: ["Travail + consommable + co\xFBt fixe", "Dur\xE9e \xD7 taux uniquement", "Forfait uniquement"], correct: 0, explanation: "Les trois types de co\xFBts s'additionnent." },
    { q: "Quel est le budget total de LivraisonProxi ?", options: ["146 100 TND", "157 100 TND", "168 000 TND"], correct: 1, explanation: "157 100 TND, fin le 30/04/2027." },
    { q: "Dans le Project Book, de combien de feuilles se compose l'initialisation ?", options: ["Une : la charte", "Quatre : charte, parties prenantes, objectifs, risques", "Toutes les feuilles"], correct: 1, explanation: "Charte, registre des parties prenantes, suivi des objectifs et registre de risques." },
    { q: "Quel seuil s\xE9pare un int\xE9r\xEAt ou un pouvoir Faible d'un \xC9lev\xE9 ?", options: ["25 %", "50 %", "75 %"], correct: 1, explanation: "De 0 \xE0 50 % : Faible ; de 51 \xE0 100 % : \xC9lev\xE9." },
    { q: "Quel est le niveau d'un risque de probabilit\xE9 3 et d'impact 3 ?", options: ["Moyen", "Significatif", "Faible"], correct: 1, explanation: "(3 + 3) / 2 = 3 : niveau Significatif." },
    { q: "Que manque-t-il \xE0 un objectif sans \xE9ch\xE9ance pour \xEAtre SMART ?", options: ["Le T : temporellement d\xE9fini", "Le S : sp\xE9cifique", "Le M : mesurable"], correct: 0, explanation: "SMART : sp\xE9cifique, mesurable, atteignable, r\xE9alisable, temporellement d\xE9fini." },
    { q: "Que fait-on \xE0 la cl\xF4ture d'un projet ?", options: ["On fait le bilan et on dissout l'\xE9quipe", "On r\xE9dige la charte", "On d\xE9finit le WBS"], correct: 0, explanation: "Acceptation, transfert, bilan, dissolution de l'\xE9quipe." }
  ];
  function GOLD_() {
    return "#c7a35a";
  }

  // engine.js
  var NS = "http://www.w3.org/2000/svg";
  var NAVY = "#152058";
  var GOLD = "#c7a35a";
  var GREEN = "#2f9e63";
  var RED = "#d1495b";
  var SLATE = "#64708f";
  var LIGHT = "#eef0f8";
  var PAPER = "#ffffff";
  var GREY = "#e4e6ee";
  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function wrap(s, n) {
    const words = String(s).split(" "), out = [];
    let cur = "";
    words.forEach((w) => {
      if ((cur + " " + w).trim().length > n && cur) {
        out.push(cur);
        cur = w;
      } else cur = (cur + " " + w).trim();
    });
    if (cur) out.push(cur);
    return out;
  }
  function label(parent, x, y, s, { size = 12, color = NAVY, weight = 600, anchor = "middle", n = 0, lh = 1.25 } = {}) {
    const lines = n ? wrap(s, n) : String(s).split("\n");
    const t = el("text", {
      x,
      y,
      "text-anchor": anchor,
      fill: color,
      "font-size": size,
      "font-weight": weight,
      "font-family": "Inter, sans-serif"
    }, parent);
    const y0 = -((lines.length - 1) * size * lh) / 2 + size * 0.35;
    lines.forEach((ln, i) => {
      const ts = el("tspan", { x, y: y + y0 + i * size * lh }, t);
      ts.textContent = ln;
    });
    return t;
  }
  function sp(parent, x = 0, y = 0) {
    const g = el("g", { class: "sp" }, parent);
    g.__h = { x, y };
    g.style.opacity = 0;
    g.style.transform = `translate(${x}px,${y}px)`;
    return g;
  }
  function show(g, cond, { d = 0, dx = 0, dy = 14, s = 1, o = 1 } = {}) {
    const h = g.__h;
    g.style.transitionDelay = d + "s";
    g.style.opacity = cond ? o : 0;
    g.style.transform = cond ? `translate(${h.x}px,${h.y}px) scale(${s})` : `translate(${h.x + dx}px,${h.y + dy}px) scale(${s * 0.92})`;
  }
  function move(g, x, y, s = 1, d = 0) {
    g.style.transitionDelay = d + "s";
    g.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  }
  function card(parent, x, y, { w = 120, h = 40, fill = PAPER, stroke = NAVY, r = 10, text = "", size = 12, color = NAVY, weight = 600, n = 0 } = {}) {
    const g = sp(parent, x, y);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: r, fill, stroke, "stroke-width": 1.6, class: "tr" }, g);
    if (text) label(g, 0, 0, text, { size, color, weight, n });
    return g;
  }
  function bar(parent, x, y, w, h, fill) {
    const g = sp(parent, x, y);
    const r = el("rect", { x: 0, y: -h / 2, width: w, height: h, rx: 4, fill, class: "tr" }, g);
    r.style.transformBox = "fill-box";
    r.style.transformOrigin = "left center";
    r.style.transform = "scaleX(0)";
    r.style.transition = "transform .5s cubic-bezier(.3,.7,.2,1)";
    g.style.opacity = 1;
    g.__r = r;
    return g;
  }
  function growBar(g, k, d = 0) {
    g.__r.style.transitionDelay = d + "s";
    g.__r.style.transform = `scaleX(${k})`;
  }
  function title(svg, s) {
    return label(svg, 280, 24, s, { size: 13, color: SLATE, weight: 600 });
  }
  function mountExplainer(container, sceneDef, { onInfo }) {
    container.innerHTML = "";
    const wrap2 = document.createElement("div");
    wrap2.className = "xp-wrap";
    const svg = el("svg", { viewBox: "0 0 560 420", class: "xp-svg", preserveAspectRatio: "xMidYMid meet" });
    const svgHost = document.createElement("div");
    svgHost.className = "xp-host";
    svgHost.appendChild(svg);
    const ctrl = document.createElement("div");
    ctrl.className = "xp-ctrl";
    ctrl.innerHTML = `<button class="xp-b" data-a="prev" aria-label="\xC9tape pr\xE9c\xE9dente">\u25C0</button>
    <button class="xp-b xp-play" data-a="play" aria-label="Lecture">\u25B6 Lecture</button>
    <button class="xp-b" data-a="next" aria-label="\xC9tape suivante">\u25B6</button>
    <div class="xp-dots"></div>`;
    wrap2.appendChild(svgHost);
    wrap2.appendChild(ctrl);
    container.appendChild(wrap2);
    const S = sceneDef.build(svg);
    const n = sceneDef.steps.length;
    const dots = ctrl.querySelector(".xp-dots");
    for (let k = 0; k < n; k++) {
      const d = document.createElement("button");
      d.className = "xp-dot";
      d.setAttribute("aria-label", "\xC9tape " + (k + 1));
      d.dataset.i = k;
      dots.appendChild(d);
    }
    let i = 0, timer = null;
    const playBtn = ctrl.querySelector(".xp-play");
    function render() {
      sceneDef.update(S, i);
      const st = sceneDef.steps[i];
      onInfo(`\xC9tape ${i + 1}/${n} \u2014 ${st.t}`, st.d);
      dots.querySelectorAll(".xp-dot").forEach((d, k) => d.classList.toggle("on", k === i));
      ctrl.querySelector('[data-a="prev"]').disabled = i === 0;
      ctrl.querySelector('[data-a="next"]').disabled = i === n - 1;
    }
    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      playBtn.textContent = i >= n - 1 ? "\u21BA Rejouer" : "\u25B6 Lecture";
    }
    function play() {
      if (i >= n - 1) {
        i = 0;
        render();
      }
      playBtn.textContent = "\u275A\u275A Pause";
      timer = setInterval(() => {
        if (i < n - 1) {
          i++;
          render();
        }
        if (i >= n - 1) stop();
      }, 2800);
    }
    ctrl.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.i !== void 0) {
        stop();
        i = +b.dataset.i;
        render();
        return;
      }
      const a = b.dataset.a;
      if (a === "prev") {
        stop();
        if (i > 0) {
          i--;
          render();
        }
      } else if (a === "next") {
        stop();
        if (i < n - 1) {
          i++;
          render();
        }
      } else if (a === "play") {
        timer ? stop() : play();
      }
    });
    render();
    setTimeout(() => {
      if (!timer && i === 0 && container.isConnected) play();
    }, 600);
    return { dispose() {
      stop();
      container.innerHTML = "";
    }, resize() {
    } };
  }

  // scenes.js
  var PAL = [NAVY, "#37479c", GOLD, GREEN, RED, SLATE];
  function sceneSeq(data) {
    const items = data.items, n = items.length, layout = data.layout || "col", cols = data.cols || 2;
    const steps = data.steps || items.map((it, k) => ({ t: it.t, d: it.d || it.sub || "", upTo: k + 1 }));
    return {
      steps,
      build(svg) {
        const S = { cards: [] };
        if (data.title) title(svg, data.title);
        const top = data.title ? 52 : 24;
        items.forEach((it, k) => {
          let x, y, w, h, tn, sn;
          if (layout === "col") {
            const gap = Math.min(70, (390 - top) / n);
            w = 440;
            h = gap - 8;
            x = 280;
            y = top + gap / 2 + k * gap;
            tn = 52;
            sn = 70;
          } else if (layout === "row") {
            w = Math.min(150, 520 / n - 8);
            h = 190;
            x = 280 - (n - 1) * (w + 8) / 2 + k * (w + 8);
            y = 215;
            tn = Math.max(8, Math.floor(w / 7.2));
            sn = Math.floor(w / 5.6);
          } else {
            w = 520 / cols - 10;
            const rows = Math.ceil(n / cols);
            h = Math.min(74, (380 - top) / rows - 8);
            x = 280 - (cols - 1) * (w + 10) / 2 + k % cols * (w + 10);
            y = top + h / 2 + Math.floor(k / cols) * (h + 8);
            tn = Math.floor(w / 7.4);
            sn = Math.floor(w / 5.6);
          }
          const c = it.c || PAL[k % PAL.length];
          const g = sp(svg, x, y);
          const r = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: LIGHT, stroke: c, "stroke-width": 1.8 }, g);
          const tl = label(g, 0, it.sub ? layout === "row" ? -h / 2 + 24 : -h * 0.2 : 0, it.t, { size: layout === "row" ? 12.5 : 12.5, color: NAVY, weight: 700, n: tn });
          let sl = null;
          if (it.sub) sl = label(g, 0, layout === "row" ? 12 : h * 0.2, it.sub, { size: 10, color: SLATE, weight: 500, n: sn });
          g.__c = { r, tl, sl, col: c };
          S.cards.push(g);
        });
        return S;
      },
      update(S, i) {
        const upTo = steps[i].upTo ?? n, prev = i > 0 ? steps[i - 1].upTo ?? n : 0;
        S.cards.forEach((g, k) => {
          show(g, k < upTo, { d: k % 4 * 0.08 });
          const focus = steps[i].focus ? steps[i].focus.includes(k) : k >= prev && k < upTo || upTo === prev && k === upTo - 1;
          const { r, tl, sl, col } = g.__c;
          r.style.fill = focus ? col : LIGHT;
          tl.style.fill = focus ? "#fff" : NAVY;
          if (sl) sl.style.fill = focus ? "rgba(255,255,255,.85)" : SLATE;
          g.style.opacity = k < upTo ? focus ? 1 : 0.72 : 0;
        });
      }
    };
  }
  function sceneTimeline(data) {
    const ev = data.events, n = ev.length;
    return {
      steps: ev.map((e) => ({ t: `${e.y} \u2014 ${e.t}`, d: e.d })),
      build(svg) {
        const S = { dots: [] };
        title(svg, data.title || "Rep\xE8res historiques");
        el("line", { x1: 40, y1: 210, x2: 520, y2: 210, stroke: GREY, "stroke-width": 4, "stroke-linecap": "round" }, svg);
        ev.forEach((e, k) => {
          const x = 70 + k * (420 / (n - 1)), up = k % 2 === 0;
          const g = sp(svg, x, 210);
          el("line", { x1: 0, y1: 0, x2: 0, y2: up ? -48 : 48, stroke: GOLD, "stroke-width": 2 }, g);
          const c = el("circle", { r: 11, fill: NAVY, stroke: "#fff", "stroke-width": 3 }, g);
          label(g, 0, up ? -112 : 112, e.y, { size: 16, color: NAVY, weight: 800 });
          label(g, 0, up ? -78 : 78, e.t, { size: 10.5, color: SLATE, weight: 600, n: 16 });
          g.__c = c;
          S.dots.push(g);
        });
        return S;
      },
      update(S, i) {
        S.dots.forEach((g, k) => {
          show(g, k <= i, { dy: 0 });
          g.__c.style.fill = k === i ? GOLD : NAVY;
          g.style.opacity = k <= i ? k === i ? 1 : 0.6 : 0;
          move(g, g.__h.x, g.__h.y, k === i ? 1.12 : 1);
        });
      }
    };
  }
  function sceneBarsPct(data) {
    const B = data.bars;
    return {
      steps: [...B.map((b, k) => ({ t: `${b.value} % \u2014 ${b.label}`, d: b.d || data.note || "" })), { t: "Un constat", d: data.conclusion }],
      build(svg) {
        const S = { rows: [] };
        title(svg, data.title);
        B.forEach((b, k) => {
          const y = 85 + k * 70;
          const lab = label(svg, 40, y - 24, b.label, { size: 13, color: NAVY, weight: 700, anchor: "start" });
          const track = el("rect", { x: 40, y: y - 12, width: 420, height: 26, rx: 13, fill: GREY }, svg);
          const g = bar(svg, 40, y + 1, 4.2 * b.value, 26, b.c || [RED, GOLD, NAVY, SLATE][k % 4]);
          const v = label(svg, 40 + 4.2 * b.value + 10, y + 1, b.value + " %", { size: 15, color: NAVY, weight: 800, anchor: "start" });
          [lab, track, v].forEach((e) => {
            e.style.transition = "opacity .5s";
            e.style.opacity = 0;
          });
          S.rows.push({ lab, track, g, v });
        });
        return S;
      },
      update(S, i) {
        S.rows.forEach((r, k) => {
          const on = k <= i || i >= B.length;
          [r.lab, r.track, r.v].forEach((e) => e.style.opacity = on ? 1 : 0);
          growBar(r.g, on ? 1 : 0, 0.1);
        });
      }
    };
  }
  function sceneLifecycle(data) {
    const P = data.phases;
    return {
      steps: [{ t: "Le cycle de vie du projet", d: data.intro }, ...P.map((p) => ({ t: p.t, d: p.d })), { t: "Surveillance et ma\xEEtrise", d: data.transverse }],
      build(svg) {
        const S = { ph: [] };
        title(svg, "O\xF9 en sommes-nous dans le cycle de vie ?");
        P.forEach((p, k) => {
          const x = 75 + k * 130;
          const g = sp(svg, x, 110);
          el("polygon", { points: "-58,-34 40,-34 60,0 40,34 -58,34 -38,0", fill: LIGHT, stroke: NAVY, "stroke-width": 1.8, class: "tr" }, g);
          label(g, 4, 0, p.t, { size: 12.5, color: NAVY, weight: 800 });
          S.ph.push(g);
        });
        S.tv = sp(svg, 280, 190);
        el("rect", { x: -250, y: -22, width: 500, height: 44, rx: 22, fill: LIGHT, stroke: GOLD, "stroke-width": 2, class: "tr" }, S.tv);
        label(S.tv, 0, 0, "Surveillance et ma\xEEtrise \u2014 transversale, tout au long du projet", { size: 12, color: NAVY, weight: 700 });
        S.box = sp(svg, 280, 310);
        S.boxR = el("rect", { x: -250, y: -75, width: 500, height: 150, rx: 14, fill: "#fff", stroke: NAVY, "stroke-width": 1.6 }, S.box);
        S.boxT = label(S.box, 0, -52, "", { size: 14, color: NAVY, weight: 800 });
        S.chips = [];
        for (let k = 0; k < 6; k++) {
          const t = label(S.box, -230, -26 + k * 17, "", { size: 11, color: SLATE, weight: 500, anchor: "start" });
          S.chips.push(t);
        }
        return S;
      },
      update(S, i) {
        P.forEach((p, k) => {
          const on = i === k + 1;
          const pg = S.ph[k];
          pg.style.opacity = 1;
          show(pg, true);
          const pl = pg.querySelector("polygon");
          pl.style.fill = on ? NAVY : LIGHT;
          pg.querySelector("text").style.fill = on ? "#fff" : NAVY;
        });
        const tvOn = i === P.length + 1;
        S.tv.style.opacity = 1;
        show(S.tv, true);
        S.tv.querySelector("rect").style.fill = tvOn ? GOLD : LIGHT;
        const sel = i >= 1 && i <= P.length ? P[i - 1] : tvOn ? { t: "Surveillance et ma\xEEtrise", k: data.tk } : null;
        show(S.box, !!sel, { dy: 12 });
        if (sel) {
          S.boxT.textContent = sel.t;
          S.chips.forEach((c, j) => {
            c.textContent = sel.k[j] ? "\u2022 " + sel.k[j] : "";
          });
        }
      }
    };
  }
  function sceneGroups(data) {
    const G = data.groups;
    return {
      steps: [{ t: "6 temps, 5 groupes de processus", d: data.intro }, ...G.map((g) => ({ t: `${g.n} \xB7 ${g.t}`, d: g.d })), { t: "Ce que le chef de projet doit retenir", d: data.outro }],
      build(svg) {
        const S = { cols: [] };
        title(svg, "Les groupes de processus du management de projet");
        el("rect", { x: 20, y: 100, width: 520, height: 10, rx: 5, fill: GOLD }, svg);
        G.forEach((g, k) => {
          const x = 20 + k * 87;
          const c = sp(svg, x + 43, 70);
          el("rect", { x: -41, y: -34, width: 82, height: 68, rx: 10, fill: LIGHT, stroke: NAVY, "stroke-width": 1.6, class: "tr" }, c);
          label(c, 0, -17, g.t, { size: 10.5, color: NAVY, weight: 800, n: 12 });
          label(c, 0, 10, g.sub, { size: 7.6, color: SLATE, weight: 500, n: 19 });
          const dot = sp(svg, x + 43, 105);
          el("circle", { r: 11, fill: GOLD, stroke: "#fff", "stroke-width": 2 }, dot);
          label(dot, 0, 0, String(g.n), { size: 11, color: "#fff", weight: 800 });
          const it = sp(svg, x + 43, 128);
          g.items.forEach((s, j) => label(it, 0, 8 + j * 24, s, { size: 8.6, color: NAVY, weight: 500, n: 17 }));
          S.cols.push({ c, dot, it });
        });
        return S;
      },
      update(S, i) {
        S.cols.forEach((c, k) => {
          const act = i === k + 1, all = i === 0 || i > G.length;
          show(c.c, true);
          show(c.dot, true);
          show(c.it, i >= k + 1 && i <= G.length ? act : i > G.length, { dy: 8 });
          c.c.style.opacity = all || act ? 1 : 0.35;
          c.dot.style.opacity = all || act ? 1 : 0.35;
          const r = c.c.querySelector("rect");
          r.style.fill = act ? NAVY : LIGHT;
          c.c.querySelectorAll("text").forEach((t, j) => t.style.fill = act ? "#fff" : j ? SLATE : NAVY);
        });
      }
    };
  }
  function sceneWBS(data) {
    const B = data.branches;
    return {
      steps: [{ t: "Le projet complet \xE0 la racine", d: data.d0 }, { t: "Un premier niveau de livrables", d: data.d1 }, ...B.map((b) => ({ t: b.t, d: b.d })), { t: "Un d\xE9coupage vivant", d: data.last }],
      build(svg) {
        const S = { br: [], kids: [] };
        S.root = card(svg, 280, 45, { w: 190, h: 42, text: data.root, size: 14, fill: NAVY, stroke: NAVY, color: "#fff" });
        S.lines = sp(svg, 0, 0);
        S.lines.__h = { x: 0, y: 0 };
        B.forEach((b, k) => {
          const x = 70 + k * 140;
          el("path", { d: `M 280 66 C 280 90, ${x} 80, ${x} 108`, fill: "none", stroke: GREY, "stroke-width": 2 }, S.lines);
          S.br.push(card(svg, x, 126, { w: 124, h: 36, text: b.t, size: 11.5, fill: LIGHT, stroke: [GOLD, GREEN, "#37479c", RED][k] }));
          S.kids.push(b.k.map((s, j) => card(svg, x, 170 + j * 30, { w: 128, h: 25, text: s, size: 9.2, fill: "#fff", stroke: "#b8bdcf", r: 6 })));
        });
        S.more = card(svg, 280, 385, { w: 300, h: 30, text: "La piscine ? Le garage ? Autre chose ?", size: 12, fill: "#fff7e0", stroke: GOLD });
        return S;
      },
      update(S, i) {
        show(S.root, true);
        show(S.lines, i >= 1);
        S.br.forEach((b, k) => {
          show(b, i >= 1, { d: k * 0.12 });
          b.style.opacity = i >= 1 ? i === k + 2 || i < 2 || i > B.length + 1 ? 1 : 0.55 : 0;
        });
        S.kids.forEach((ks, k) => ks.forEach((c, j) => {
          show(c, i >= k + 2, { d: j * 0.06, dy: -8 });
          c.style.opacity = i >= k + 2 ? i === k + 2 || i > B.length + 1 ? 1 : 0.5 : 0;
        }));
        show(S.more, i >= B.length + 2);
      }
    };
  }
  function sceneCycle(data) {
    const I = data.items, n = I.length;
    return {
      steps: I.map((it) => ({ t: it.t, d: it.d })),
      build(svg) {
        const S = { c: [] };
        title(svg, data.title);
        const ctr = sp(svg, 280, 215);
        el("circle", { r: 62, fill: "#fff", stroke: GREY, "stroke-width": 3 }, ctr);
        label(ctr, 0, 0, data.center, { size: 13, color: NAVY, weight: 800, n: 12 });
        show(ctr, true);
        I.forEach((it, k) => {
          const a = -Math.PI / 2 + k * (2 * Math.PI / n), x = 280 + Math.cos(a) * 130, y = 215 + Math.sin(a) * 120;
          S.c.push(card(svg, x, y, { w: 130, h: 54, text: it.t, size: 12.5, fill: LIGHT, stroke: PAL[k % 6], n: 16 }));
        });
        return S;
      },
      update(S, i) {
        S.c.forEach((c, k) => {
          show(c, k <= i, { dy: 0 });
          const r = c.querySelector("rect");
          r.style.fill = k === i ? PAL[k % 6] : LIGHT;
          c.querySelector("text").style.fill = k === i ? "#fff" : NAVY;
          c.style.opacity = k <= i ? k === i ? 1 : 0.7 : 0;
        });
      }
    };
  }
  function scenePertAnatomy() {
    return {
      steps: [
        { t: "Une \xE9tape = un n\u0153ud", d: "On appelle \xE9tape le d\xE9but ou la fin d'une t\xE2che. On num\xE9rote les \xE9tapes et on indique, pour chacune, sa date au plus t\xF4t et sa date au plus tard." },
        { t: "Date au plus t\xF4t", d: "On cumule les dur\xE9es des t\xE2ches vers la droite. Quand deux t\xE2ches convergent, on choisit la plus grande valeur (max)." },
        { t: "Date au plus tard", d: "On d\xE9compte les dur\xE9es vers la gauche. Quand deux valeurs sont possibles, on choisit la plus petite (min)." },
        { t: "Marge libre", d: "Retard que peut prendre une t\xE2che sans retarder le d\xE9but au plus t\xF4t des t\xE2ches suivantes. ML = fin au plus t\xF4t \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e." },
        { t: "Marge totale", d: "Retard que peut prendre une t\xE2che sans retarder le projet. MT = fin au plus tard \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e. Chemin critique : marge nulle." }
      ],
      build(svg) {
        const S = {};
        title(svg, "Anatomie du r\xE9seau PERT");
        S.node = sp(svg, 110, 200);
        el("circle", { r: 62, fill: "#fff", stroke: NAVY, "stroke-width": 3 }, S.node);
        el("line", { x1: -62, y1: 0, x2: 62, y2: 0, stroke: NAVY, "stroke-width": 2 }, S.node);
        el("line", { x1: 0, y1: 0, x2: 0, y2: 62, stroke: NAVY, "stroke-width": 2 }, S.node);
        label(S.node, 0, -30, "n\xB0 4", { size: 18, color: NAVY, weight: 800 });
        S.early = label(S.node, -31, 31, "50", { size: 17, color: GREEN, weight: 800 });
        S.late = label(S.node, 31, 31, "70", { size: 17, color: RED, weight: 800 });
        S.nl = sp(svg, 110, 290);
        label(S.nl, 0, 0, "n\xB0 de l'\xE9tape", { size: 10.5, color: SLATE });
        S.el = sp(svg, 40, 290);
        label(S.el, 0, 14, "au plus t\xF4t", { size: 10.5, color: GREEN, weight: 700 });
        S.ll = sp(svg, 180, 290);
        label(S.ll, 0, 14, "au plus tard", { size: 10.5, color: RED, weight: 700 });
        S.fw = sp(svg, 390, 130);
        el("rect", { x: -150, y: -34, width: 300, height: 68, rx: 12, fill: "#e8f6ee", stroke: GREEN }, S.fw);
        label(S.fw, 0, -10, "Plus t\xF4t : on avance, on garde le MAX", { size: 12, color: "#1d6b43", weight: 700 });
        label(S.fw, 0, 14, "ex. 0 \u2192 +30 \u2192 30 \u2192 +90 \u2192 120", { size: 11, color: SLATE });
        S.bw = sp(svg, 390, 215);
        el("rect", { x: -150, y: -34, width: 300, height: 68, rx: 12, fill: "#fdeaee", stroke: RED }, S.bw);
        label(S.bw, 0, -10, "Plus tard : on recule, on garde le MIN", { size: 12, color: RED, weight: 700 });
        label(S.bw, 0, 14, "ex. 220 \u2192 \u221210 \u2192 210 \u2192 \u221260 \u2192 150", { size: 11, color: SLATE });
        S.ml = sp(svg, 390, 300);
        el("rect", { x: -150, y: -34, width: 300, height: 68, rx: 12, fill: "#fff", stroke: GOLD, "stroke-width": 2 }, S.ml);
        S.mlT1 = label(S.ml, 0, -10, "", { size: 11.5, color: NAVY, weight: 700 });
        S.mlT2 = label(S.ml, 0, 14, "", { size: 10.5, color: SLATE });
        return S;
      },
      update(S, i) {
        show(S.node, true);
        ["nl", "el", "ll"].forEach((k) => show(S[k], i === 0, { dy: 0 }));
        show(S.fw, i >= 1 && i < 3, { dx: 20, dy: 0 });
        show(S.bw, i >= 2 && i < 3, { dx: 20, dy: 0 });
        show(S.fw, i === 1 || i === 2, { dx: 20, dy: 0 });
        show(S.bw, i === 2, { dx: 20, dy: 0 });
        show(S.ml, i >= 3, { dx: 20, dy: 0 });
        S.mlT1.textContent = i === 3 ? "ML = Fin t\xF4t \u2212 D\xE9but t\xF4t \u2212 Dur\xE9e" : "MT = Fin tard \u2212 D\xE9but t\xF4t \u2212 Dur\xE9e";
        S.mlT2.textContent = i === 3 ? "ne d\xE9cale aucune t\xE2che suivante" : "ne d\xE9cale pas la fin du projet";
        S.early.style.opacity = i === 2 ? 0.4 : 1;
        S.late.style.opacity = i === 1 ? 0.35 : 1;
      }
    };
  }
  function sceneDefinitions(data) {
    return sceneSeq({ ...data, layout: "col" });
  }
  var SCENES = {
    seq: sceneSeq,
    timeline: sceneTimeline,
    barsPct: sceneBarsPct,
    lifecycle: sceneLifecycle,
    groups: sceneGroups,
    wbs: sceneWBS,
    cycle: sceneCycle,
    pertAnatomy: scenePertAnatomy,
    definitions: sceneDefinitions
  };

  // interactive-dom.js
  function el2(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== void 0) e.innerHTML = html;
    return e;
  }
  function noop() {
  }
  var fmt = (n) => Math.round(n * 100) / 100 === Math.round(n) ? Math.round(n).toLocaleString("fr-FR").replace(/ /g, " ") : (Math.round(n * 100) / 100).toLocaleString("fr-FR");
  function base(container, cls) {
    container.classList.add("dom-visual");
    const wrap2 = el2("div", cls);
    container.appendChild(wrap2);
    return { wrap: wrap2, api: { dispose: () => {
      container.innerHTML = "";
      container.classList.remove("dom-visual");
    }, resize: noop } };
  }
  function chipSort(root, chips, zones, onDrop) {
    let sel = null;
    const pick = (c) => {
      root.querySelectorAll(".chip.sel").forEach((x) => x.classList.remove("sel"));
      sel = sel === c ? null : c;
      if (sel) c.classList.add("sel");
    };
    chips.forEach((c) => {
      c.draggable = true;
      c.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", c.dataset.i);
        pick(c);
        sel = c;
      });
      c.addEventListener("click", (e) => {
        e.stopPropagation();
        pick(c);
      });
    });
    zones.forEach((z) => {
      const drop = (c) => {
        if (!c) return;
        z.querySelector(".zone-body, .zone-list") ? z.querySelector(".zone-body, .zone-list").appendChild(c) : z.appendChild(c);
        c.classList.remove("sel");
        sel = null;
        onDrop(c, z);
      };
      z.addEventListener("dragover", (e) => e.preventDefault());
      z.addEventListener("drop", (e) => {
        e.preventDefault();
        drop(chips.find((c) => c.dataset.i === e.dataTransfer.getData("text/plain")));
      });
      z.addEventListener("click", () => drop(sel));
    });
  }
  function mountActors(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "ap-wrap");
    wrap2.innerHTML = `<div class="ap-grid"></div><div class="ap-detail"><b>Choisissez un acteur</b><span>Cliquez une carte pour lire sa d\xE9finition (terminologie PMI du cours).</span></div>`;
    const grid = wrap2.querySelector(".ap-grid"), det = wrap2.querySelector(".ap-detail");
    data.actors.forEach((a, i) => {
      const b = el2("button", "ap-card", `<span class="ap-ico">${a.ico}</span><span>${a.n}</span>`);
      b.addEventListener("click", () => {
        grid.querySelectorAll(".ap-card").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        det.innerHTML = `<b>${a.n}</b><span>${a.d}</span>`;
        onInfo(a.n, a.short);
      });
      grid.appendChild(b);
    });
    onInfo("Les acteurs du projet", "10 acteurs \xE0 distinguer : cliquez chacun d'eux pour lire sa d\xE9finition.");
    return api;
  }
  function mountGestionSort(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "gs-wrap");
    wrap2.innerHTML = `
    <div class="gs-zones">
      <div class="gs-zone" data-z="gestion"><div class="gs-h">La GESTION<small>niveau op\xE9rationnel \u2014 aide \xE0 la d\xE9cision</small></div><div class="zone-list"></div></div>
      <div class="gs-zone" data-z="direction"><div class="gs-h">La DIRECTION<small>niveau strat\xE9gique \u2014 d\xE9cision</small></div><div class="zone-list"></div></div>
    </div>
    <div class="gs-tray"></div><div class="gs-score"></div>`;
    const tray = wrap2.querySelector(".gs-tray"), score = wrap2.querySelector(".gs-score");
    const items = data.items.map((it, i) => ({ ...it, i })).sort((a, b) => (a.t.length * 7 + a.i * 13) % 5 - (b.t.length * 7 + b.i * 13) % 5);
    const chips = items.map((it) => {
      const c = el2("button", "chip", it.t);
      c.dataset.i = it.i;
      c.__z = it.z;
      tray.appendChild(c);
      return c;
    });
    let ok = 0, tot = 0;
    chipSort(wrap2, chips, [...wrap2.querySelectorAll(".gs-zone")], (c, z) => {
      const good = z.dataset.z === c.__z;
      c.classList.toggle("good", good);
      c.classList.toggle("bad", !good);
      ok = chips.filter((x) => x.classList.contains("good")).length;
      tot = chips.filter((x) => x.parentElement.classList.contains("zone-list")).length;
      score.textContent = `${ok} bien class\xE9(s) sur ${tot} plac\xE9(s) \u2014 ${chips.length} \xE9l\xE9ments au total`;
      onInfo(good ? "Bien class\xE9" : "\xC0 revoir", good ? `\xAB ${c.textContent} \xBB rel\xE8ve bien de la ${z.dataset.z === "gestion" ? "GESTION (op\xE9rationnel)" : "DIRECTION (strat\xE9gique)"}.` : `\xAB ${c.textContent} \xBB ne rel\xE8ve pas de ce niveau : essayez l'autre colonne.`);
    });
    onInfo("Gestion ou Direction ?", "S\xE9lectionnez un \xE9l\xE9ment puis cliquez une colonne (ou glissez-le) : 13 \xE9l\xE9ments \xE0 classer.");
    return api;
  }
  function mountStakeholders(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "sh-wrap");
    wrap2.innerHTML = `
    <div class="sh-axes"><span class="sh-yl">Pouvoir \u25B2</span>
    <div class="sh-grid">
      <div class="sh-z" data-z="satisfaire"><div class="zone-body"></div><i>Satisfaire</i></div>
      <div class="sh-z" data-z="manager"><div class="zone-body"></div><i>Manager de pr\xE8s</i></div>
      <div class="sh-z" data-z="surveiller"><div class="zone-body"></div><i>Surveiller</i></div>
      <div class="sh-z" data-z="informer"><div class="zone-body"></div><i>Informer</i></div>
    </div><span class="sh-xl">Int\xE9r\xEAt \u25B6</span></div>
    <div class="gs-tray"></div>`;
    const tray = wrap2.querySelector(".gs-tray");
    const chips = data.stakeholders.map((s, i) => {
      const c = el2("button", "chip", s.t);
      c.dataset.i = i;
      tray.appendChild(c);
      return c;
    });
    const strat = { satisfaire: "Pouvoir \xE9lev\xE9, int\xE9r\xEAt faible : \xE0 satisfaire.", manager: "Pouvoir et int\xE9r\xEAt \xE9lev\xE9s : \xE0 manager de pr\xE8s.", surveiller: "Pouvoir et int\xE9r\xEAt faibles : \xE0 surveiller.", informer: "Pouvoir faible, int\xE9r\xEAt \xE9lev\xE9 : \xE0 informer." };
    chipSort(wrap2, chips, [...wrap2.querySelectorAll(".sh-z")], (c, z) => {
      const s = data.stakeholders[+c.dataset.i];
      onInfo(`${s.t} \u2192 ${z.dataset.z}`, `${strat[z.dataset.z]} ${s.z === z.dataset.z ? "C'est la proposition du cours." : "Proposition du cours : " + s.z + "."}`);
      c.classList.toggle("good", s.z === z.dataset.z);
      c.classList.toggle("bad", s.z !== z.dataset.z);
    });
    onInfo("Quelle strat\xE9gie par partie prenante ?", "Placez chaque partie prenante de la famille Khadra selon son pouvoir et son int\xE9r\xEAt.");
    return api;
  }
  function mountRaci(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "ra-wrap");
    const codes = ["", "R", "A", "C", "I", "S"];
    const state = data.tasks.map(() => data.roles.map(() => 0));
    wrap2.innerHTML = `<div class="ra-legend">${data.legend.map((l) => `<span><b>${l[0]}</b> ${l[1]}</span>`).join("")}</div><div class="ra-scroll"><table class="ra-table"></table></div><div class="ra-check"></div>`;
    const table = wrap2.querySelector(".ra-table"), chk = wrap2.querySelector(".ra-check");
    function render() {
      table.innerHTML = `<tr><th>T\xE2che (WBS)</th>${data.roles.map((r) => `<th>${r}</th>`).join("")}<th></th></tr>` + data.tasks.map((t, i) => {
        const row = state[i].map((v) => codes[v]);
        const nA = row.filter((c) => c === "A").length, nR = row.filter((c) => c === "R").length;
        const okRow = nA === 1 && nR >= 1;
        const msg = nA === 0 ? "il manque un A" : nA > 1 ? "un seul A" : nR === 0 ? "il manque un R" : "\u2713";
        return `<tr><td class="ra-t">${t}</td>${state[i].map((v, j) => `<td><button class="ra-c ra-${codes[v] || "x"}" data-i="${i}" data-j="${j}">${codes[v] || "\xB7"}</button></td>`).join("")}<td class="ra-s ${okRow ? "ok" : ""}">${msg}</td></tr>`;
      }).join("");
      const done = data.tasks.every((t, i) => state[i].filter((v) => codes[v] === "A").length === 1 && state[i].some((v) => codes[v] === "R"));
      chk.textContent = done ? "\u2713 Matrice coh\xE9rente : chaque t\xE2che a exactement un A (responsable final) et au moins un R." : "R\xE8gle : pour chaque t\xE2che, un seul A (celui qui r\xE9pond du r\xE9sultat) et au moins un R (celui qui r\xE9alise).";
      chk.className = "ra-check" + (done ? " ok" : "");
    }
    table.addEventListener("click", (e) => {
      const b = e.target.closest(".ra-c");
      if (!b) return;
      const i = +b.dataset.i, j = +b.dataset.j;
      state[i][j] = (state[i][j] + 1) % codes.length;
      render();
      const c = codes[state[i][j]];
      const d = data.legend.find((l) => l[0] === c);
      if (d) onInfo(`${data.roles[j]} = ${c}`, `${d[1]}`);
    });
    render();
    onInfo("Construisez la matrice RACI", "Cliquez une case pour parcourir R \u2192 A \u2192 C \u2192 I \u2192 S. Chaque t\xE2che doit avoir un seul A et au moins un R.");
    return api;
  }
  function mountPertCalc(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "pc-wrap");
    const T = data.tasks.map((t) => ({ ...t, d: t.d }));
    wrap2.innerHTML = `<div class="pc-scroll"><table class="pc-table"></table></div><div class="pc-gantt"></div><div class="pc-res"></div>`;
    const table = wrap2.querySelector(".pc-table"), gantt = wrap2.querySelector(".pc-gantt"), res = wrap2.querySelector(".pc-res");
    function compute() {
      const by = Object.fromEntries(T.map((t) => [t.n, t]));
      const order = [];
      const seen = {};
      const visit = (n) => {
        if (seen[n]) return;
        seen[n] = 1;
        by[n].pre.forEach(visit);
        order.push(n);
      };
      T.forEach((t) => visit(t.n));
      order.forEach((n) => {
        const t = by[n];
        t.es = Math.max(0, ...t.pre.map((p) => by[p].ef));
        t.ef = t.es + t.d;
      });
      const end = Math.max(...T.map((t) => t.ef));
      T.forEach((t) => {
        t.suc = T.filter((u) => u.pre.includes(t.n)).map((u) => u.n);
      });
      [...order].reverse().forEach((n) => {
        const t = by[n];
        t.lf = t.suc.length ? Math.min(...t.suc.map((s) => by[s].ls)) : end;
        t.ls = t.lf - t.d;
      });
      T.forEach((t) => {
        t.mt = t.ls - t.es;
        t.ml = (t.suc.length ? Math.min(...t.suc.map((s) => by[s].es)) : end) - t.ef;
        t.crit = t.mt === 0;
      });
      return end;
    }
    function render() {
      const end = compute();
      table.innerHTML = `<tr><th>T\xE2che</th><th>Dur\xE9e</th><th>Ant\xE9r.</th><th>D\xE9but t\xF4t</th><th>Fin t\xF4t</th><th>D\xE9but tard</th><th>Fin tard</th><th>M. libre</th><th>M. totale</th></tr>` + T.map((t) => `<tr class="${t.crit ? "crit" : ""}"><td><b>${t.n}</b> <small>${t.l}</small></td><td><input type="number" min="1" max="999" value="${t.d}" data-n="${t.n}"></td><td>${t.pre.join(", ") || "\u2013"}</td><td>${t.es}</td><td>${t.ef}</td><td>${t.ls}</td><td>${t.lf}</td><td>${t.ml}</td><td><b>${t.mt}</b></td></tr>`).join("");
      gantt.innerHTML = `<div class="pc-g-head"><span>0</span><span>${Math.round(end / 2)}</span><span>${end} min</span></div>` + T.map((t) => `<div class="pc-g-row"><label>${t.n}</label><div class="pc-g-track"><i class="${t.crit ? "crit" : ""}" style="left:${t.es / end * 100}%;width:${Math.max(1.2, t.d / end * 100)}%"></i>${t.mt > 0 ? `<u style="left:${t.ef / end * 100}%;width:${t.mt / end * 100}%"></u>` : ""}</div></div>`).join("");
      res.innerHTML = `Dur\xE9e du projet : <b>${end} min</b> \xB7 Chemin critique : <b>${T.filter((t) => t.crit).map((t) => t.n).join(" \u2013 ")}</b>`;
    }
    table.addEventListener("input", (e) => {
      const i = e.target.closest("input");
      if (!i) return;
      const t = T.find((x) => x.n === i.dataset.n);
      const v = Math.max(1, Math.min(999, +i.value || 1));
      t.d = v;
      const pos = i.selectionStart;
      render();
      const ni = table.querySelector(`input[data-n="${t.n}"]`);
      if (ni) {
        ni.focus();
        try {
          ni.setSelectionRange(pos, pos);
        } catch (e2) {
        }
      }
      onInfo("Recalcul instantan\xE9", `La dur\xE9e de ${t.n} passe \xE0 ${v} min : les dates au plus t\xF4t/au plus tard, les marges et le chemin critique sont recalcul\xE9s.`);
    });
    render();
    onInfo("Exercice : pr\xE9parer un repas", "Modifiez une dur\xE9e : le chemin critique (en rouge) peut changer. Marge totale nulle = t\xE2che critique.");
    return api;
  }
  function mountCostCalc(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "cc-wrap");
    wrap2.innerHTML = `
    <div class="cc-tabs">${data.types.map((t, i) => `<button data-i="${i}">${t.t}</button>`).join("")}</div>
    <div class="cc-body"></div>`;
    const body = wrap2.querySelector(".cc-body"), tabs = wrap2.querySelectorAll(".cc-tabs button");
    function show2(i) {
      tabs.forEach((b, k) => b.classList.toggle("on", k === i));
      const t = data.types[i];
      if (i === 0) {
        body.innerHTML = `<p class="cc-p">${t.d}</p>
        <label>Dur\xE9e (jours) <input id="c1" type="range" min="5" max="60" value="30"><b id="v1"></b></label>
        <label>Affectation (%) <input id="c2" type="range" min="25" max="200" step="25" value="100"><b id="v2"></b></label>
        <label>Taux horaire (TND/h) <input id="c3" type="range" min="40" max="80" step="5" value="60"><b id="v3"></b></label>
        <div class="cc-f" id="f"></div>`;
        const up = () => {
          const d = +body.querySelector("#c1").value, a = +body.querySelector("#c2").value, r = +body.querySelector("#c3").value;
          body.querySelector("#v1").textContent = d + " j";
          body.querySelector("#v2").textContent = a + " %";
          body.querySelector("#v3").textContent = r;
          const h = d * 8 * a / 100;
          body.querySelector("#f").innerHTML = `${d} j \xD7 8 h \xD7 ${a} % = <b>${fmt(h)} h</b><br>${fmt(h)} h \xD7 ${r} TND/h = <b class="big">${fmt(h * r)} TND</b><small>Dur\xE9e \u2191 = co\xFBt \u2191 (t\xE2che D du cas : 30 j \u2192 14 400 TND)</small>`;
        };
        body.querySelectorAll("input").forEach((x) => x.addEventListener("input", up));
        up();
      } else if (i === 1) {
        body.innerHTML = `<p class="cc-p">${t.d}</p>
        <label>Quantit\xE9 de kits <input id="c1" type="range" min="10" max="200" step="10" value="40"><b id="v1"></b></label>
        <label>Prix unitaire (TND/kit) <input id="c2" type="range" min="15" max="60" step="5" value="35"><b id="v2"></b></label>
        <label>Dur\xE9e de la t\xE2che (jours) <input id="c3" type="range" min="1" max="20" value="5"><b id="v3"></b></label>
        <div class="cc-f" id="f"></div>`;
        const up = () => {
          const q = +body.querySelector("#c1").value, p = +body.querySelector("#c2").value, d = +body.querySelector("#c3").value;
          body.querySelector("#v1").textContent = q;
          body.querySelector("#v2").textContent = p;
          body.querySelector("#v3").textContent = d + " j";
          body.querySelector("#f").innerHTML = `${q} kits \xD7 ${p} TND = <b class="big">${fmt(q * p)} TND</b><small>Modifiez la dur\xE9e (${d} j) : le co\xFBt ne bouge pas. Cas : 40 kits \xD7 35 = 1 400 TND.</small>`;
        };
        body.querySelectorAll("input").forEach((x) => x.addEventListener("input", up));
        up();
      } else {
        body.innerHTML = `<p class="cc-p">${t.d}</p>
        <label>Dur\xE9e de la t\xE2che I (jours) <input id="c1" type="range" min="5" max="60" value="15"><b id="v1"></b></label>
        <div class="cc-f" id="f"></div>`;
        const up = () => {
          const d = +body.querySelector("#c1").value;
          body.querySelector("#v1").textContent = d + " j";
          body.querySelector("#f").innerHTML = `Forfait de la t\xE2che = <b class="big">6 000 TND</b><small>Quelle que soit la dur\xE9e (${d} j) : la prime d'assurance reste de 6 000 TND.</small>`;
        };
        body.querySelectorAll("input").forEach((x) => x.addEventListener("input", up));
        up();
      }
      onInfo(t.t, t.info);
    }
    tabs.forEach((b, i) => b.addEventListener("click", () => show2(i)));
    show2(0);
    return api;
  }
  function mountBudget(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "bm-wrap");
    const rows = data.rows.map((r) => ({ ...r }));
    wrap2.innerHTML = `<div class="bm-scroll"><table class="bm-table"></table></div><div class="bm-ph"></div><button class="bm-reset">\u21BA Valeurs du cours</button>`;
    const table = wrap2.querySelector(".bm-table"), ph = wrap2.querySelector(".bm-ph");
    const sum = (k) => rows.reduce((s, r) => s + (+r[k] || 0), 0);
    function render() {
      table.innerHTML = `<tr><th>T\xE2che (WBS)</th><th>Travail</th><th>Consom.</th><th>Fixe</th><th>Total</th></tr>` + rows.map((r, i) => `<tr><td>${r.t}</td>${["w", "c", "f"].map((k) => `<td><input type="number" min="0" data-i="${i}" data-k="${k}" value="${r[k]}"></td>`).join("")}<td><b>${fmt(r.w + r.c + r.f)}</b></td></tr>`).join("") + `<tr class="tot"><td>Total</td><td>${fmt(sum("w"))}</td><td>${fmt(sum("c"))}</td><td>${fmt(sum("f"))}</td><td><b>${fmt(sum("w") + sum("c") + sum("f"))}</b></td></tr>`;
      const total = sum("w") + sum("c") + sum("f");
      ph.innerHTML = `<div class="bm-total">Budget total : <b>${fmt(total)} TND</b></div>` + data.phases.map((p) => `<div class="bm-pr"><span>${p.t}</span><div><i style="width:${p.v / 157100 * 100}%"></i></div><b>${fmt(p.v)}</b></div>`).join("");
    }
    table.addEventListener("input", (e) => {
      const i = e.target.closest("input");
      if (!i) return;
      rows[+i.dataset.i][i.dataset.k] = Math.max(0, +i.value || 0);
      const pos = i.selectionStart;
      render();
      const ni = table.querySelector(`input[data-i="${i.dataset.i}"][data-k="${i.dataset.k}"]`);
      if (ni) {
        ni.focus();
        try {
          ni.setSelectionRange(pos, pos);
        } catch (e2) {
        }
      }
      onInfo("Budget recalcul\xE9", "Total t\xE2che = travail + consommable + co\xFBt fixe ; budget du projet = somme des t\xE2ches.");
    });
    wrap2.querySelector(".bm-reset").addEventListener("click", () => {
      data.rows.forEach((r, i) => Object.assign(rows[i], r));
      render();
    });
    render();
    onInfo("WBS \xD7 RBS = budget", "Chaque case croise une t\xE2che (WBS) et un type de ressource (RBS). Modifiez un montant et regardez le total.");
    return api;
  }
  function mountRiskScore(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "rk-wrap");
    const lv = ["Faible", "Moyen", "Significatif"];
    const level = (p, i) => {
      const n = (p + i) / 2;
      return n < 2 ? 0 : n < 3 ? 1 : 2;
    };
    let P = 2, I = 2;
    wrap2.innerHTML = `<div class="rk-ex"></div>
    <div class="rk-sel"><label>Probabilit\xE9 <select class="rk-p">${data.p.map((x, k) => `<option value="${k + 1}">${k + 1} \xB7 ${x.v}</option>`).join("")}</select></label>
    <label>Impact <select class="rk-i">${data.i.map((x, k) => `<option value="${k + 1}">${k + 1} \xB7 ${x.v}</option>`).join("")}</select></label></div>
    <div class="rk-grid"></div><div class="rk-res"></div>`;
    const grid = wrap2.querySelector(".rk-grid"), res = wrap2.querySelector(".rk-res"), sp2 = wrap2.querySelector(".rk-p"), si = wrap2.querySelector(".rk-i"), ex = wrap2.querySelector(".rk-ex");
    grid.innerHTML = `<span></span>` + [1, 2, 3, 4].map((p) => `<b class="rk-h">P${p}</b>`).join("");
    [4, 3, 2, 1].forEach((i) => {
      grid.insertAdjacentHTML("beforeend", `<b class="rk-h rk-l">Impact ${i}</b>`);
      [1, 2, 3, 4].forEach((p) => grid.insertAdjacentHTML("beforeend", `<button class="rk-c rk-v${level(p, i)}" data-p="${p}" data-i="${i}">${lv[level(p, i)]}</button>`));
    });
    ex.innerHTML = `<span>Exemples du Project Book :</span>` + data.examples.map((e, k) => `<button class="chip" data-k="${k}">${e.t}</button>`).join("");
    function render(note) {
      sp2.value = P;
      si.value = I;
      const n = (P + I) / 2, l = level(P, I);
      grid.querySelectorAll(".rk-c").forEach((b) => b.classList.toggle("on", +b.dataset.p === P && +b.dataset.i === I));
      res.innerHTML = `<div class="rk-calc">Niveau = (P + I) / 2 = (${P} + ${I}) / 2 = <b>${String(n).replace(".", ",")}</b> \u2192 <b class="rk-lv rk-v${l}">${lv[l]}</b></div>${note || ""}`;
      onInfo(`Probabilit\xE9 ${P} \xD7 impact ${I}`, `${data.p[P - 1].d} \u2014 ${data.i[I - 1].d} Niveau ${lv[l]} : ${data.advice[l]}`);
    }
    sp2.addEventListener("change", () => {
      P = +sp2.value;
      render();
    });
    si.addEventListener("change", () => {
      I = +si.value;
      render();
    });
    grid.addEventListener("click", (e) => {
      const b = e.target.closest(".rk-c");
      if (!b) return;
      P = +b.dataset.p;
      I = +b.dataset.i;
      render();
    });
    ex.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      const x = data.examples[+b.dataset.k];
      ex.querySelectorAll(".chip").forEach((c) => c.classList.remove("sel"));
      b.classList.add("sel");
      P = x.p;
      I = x.i;
      render(`<div class="rk-row"><b>${x.r}</b> \u2014 ${x.a}<small>Propri\xE9taire : ${x.o}</small></div>`);
    });
    render();
    return api;
  }
  function mountCharteMap(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "gs-wrap");
    wrap2.innerHTML = `<div class="cm-head">${data.head}</div><div class="cm-zones">${data.sections.map((s) => `<div class="gs-zone cm-z" data-z="${s.k}"><div class="gs-h">${s.t}<small>${s.sub}</small></div><div class="zone-list"></div></div>`).join("")}</div><div class="gs-tray"></div><div class="gs-score"></div>`;
    const tray = wrap2.querySelector(".gs-tray"), score = wrap2.querySelector(".gs-score");
    const chips = data.items.map((it, i) => {
      const c = el2("button", "chip", it.t);
      c.dataset.i = i;
      tray.appendChild(c);
      return c;
    });
    const upd = () => {
      const ok = chips.filter((c) => c.classList.contains("good")).length, placed = chips.filter((c) => c.classList.contains("good") || c.classList.contains("bad")).length;
      score.textContent = `${ok} / ${chips.length} bien plac\xE9s${placed === chips.length && ok === chips.length ? " \u2014 la charte Khadra tient dans le mod\xE8le du Project Book." : ""}`;
    };
    chipSort(wrap2, chips, [...wrap2.querySelectorAll(".cm-z")], (c, z) => {
      const it = data.items[+c.dataset.i], good = it.z === z.dataset.z;
      c.classList.toggle("good", good);
      c.classList.toggle("bad", !good);
      onInfo(`${it.t} \u2192 section ${z.dataset.z}`, good ? it.why : `Pas tout \xE0 fait. ${it.why}`);
      upd();
    });
    score.textContent = `0 / ${chips.length} bien plac\xE9s`;
    onInfo("O\xF9 va chaque \xE9l\xE9ment ?", "Placez les 8 rubriques de la charte Khadra dans les 5 sections du mod\xE8le du Project Book.");
    return api;
  }
  function mountStakeScore(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "sh-wrap");
    const ans = {};
    const all = [...data.interest, ...data.power];
    all.forEach((q) => ans[q.k] = false);
    wrap2.innerHTML = `<div class="ss-pre"><span>Profils exemples :</span>${data.presets.map((p, k) => `<button class="chip" data-k="${k}">${p.t}</button>`).join("")}</div>
    <div class="ss-cols">
      <div class="ss-col"><div class="ss-h">Int\xE9r\xEAt <em class="ss-iv"></em></div><div class="ss-bar"><i class="ss-ib"></i><u></u></div>${data.interest.map((q) => qHtml(q)).join("")}</div>
      <div class="ss-col"><div class="ss-h">Pouvoir <em class="ss-pv"></em></div><div class="ss-bar"><i class="ss-pb"></i><u></u></div>${data.power.map((q) => qHtml(q)).join("")}</div>
    </div><div class="ss-res"></div>`;
    function qHtml(q) {
      return `<div class="ss-q" data-k="${q.k}"><span>${q.q}<small>${q.w} % si \xAB ${q.yes ? "Oui" : "Non"} \xBB</small></span><span class="ss-sw"><button data-v="1">Oui</button><button data-v="0">Non</button></span></div>`;
    }
    const sc = (list) => list.reduce((t, q) => t + (ans[q.k] === q.yes ? q.w : 0), 0);
    function render(note) {
      all.forEach((q) => {
        const row = wrap2.querySelector(`.ss-q[data-k="${q.k}"]`);
        row.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.v === "1" === ans[q.k]));
      });
      const i = sc(data.interest), p = sc(data.power), hi = i > 50, hp = p > 50;
      wrap2.querySelector(".ss-iv").textContent = `${i} % \xB7 ${hi ? "\xC9lev\xE9" : "Faible"}`;
      wrap2.querySelector(".ss-pv").textContent = `${p} % \xB7 ${hp ? "\xC9lev\xE9" : "Faible"}`;
      wrap2.querySelector(".ss-ib").style.width = i + "%";
      wrap2.querySelector(".ss-pb").style.width = p + "%";
      const z = hp ? hi ? "manager" : "satisfaire" : hi ? "informer" : "surveiller";
      const s = data.strat[z];
      wrap2.querySelector(".ss-res").innerHTML = `<b>${s.t}</b> \u2014 ${s.d}${note ? `<small>${note}</small>` : ""}`;
      onInfo(`Int\xE9r\xEAt ${i} % \xB7 pouvoir ${p} %`, `Seuil du mod\xE8le : 0\u201350 % = Faible, 51\u2013100 % = \xC9lev\xE9. Strat\xE9gie : ${s.t.toLowerCase()}.`);
    }
    wrap2.addEventListener("click", (e) => {
      const b = e.target.closest(".ss-sw button");
      if (b) {
        ans[b.closest(".ss-q").dataset.k] = b.dataset.v === "1";
        wrap2.querySelectorAll(".ss-pre .chip").forEach((c2) => c2.classList.remove("sel"));
        render();
        return;
      }
      const c = e.target.closest(".ss-pre .chip");
      if (!c) return;
      const pr = data.presets[+c.dataset.k];
      wrap2.querySelectorAll(".ss-pre .chip").forEach((x) => x.classList.remove("sel"));
      c.classList.add("sel");
      all.forEach((q) => ans[q.k] = pr.yes.includes(q.k));
      render(pr.n);
    });
    render();
    return api;
  }
  function mountSmart(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "cc-wrap");
    wrap2.innerHTML = `<div class="sm-t">1 \xB7 Quelle formulation est un objectif SMART ?</div><div class="sm-opts">${data.options.map((o, k) => `<button class="sm-o" data-k="${k}">${o.t}</button>`).join("")}</div>
    <div class="sm-crit"></div>
    <div class="sm-t">2 \xB7 Suivre l'avancement</div>
    <div class="sm-calc"><label>Initiale <input class="sm-a" type="number" value="${data.calc.a}"></label><label>Cible <input class="sm-b" type="number" value="${data.calc.b}"></label><label>Actuelle <input class="sm-c" type="number" value="${data.calc.c}"></label></div>
    <div class="sm-bar"><i></i></div><div class="sm-out"></div>`;
    const crit = wrap2.querySelector(".sm-crit");
    wrap2.querySelector(".sm-opts").addEventListener("click", (e) => {
      const b = e.target.closest(".sm-o");
      if (!b) return;
      const o = data.options[+b.dataset.k];
      wrap2.querySelectorAll(".sm-o").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      crit.innerHTML = data.criteria.map((c, j) => `<div class="sm-c ${o.f[j] ? "ok" : "ko"}"><b>${c.l}</b> ${o.f[j] ? "\u2713" : "\u2717"}<small>${c.d}</small></div>`).join("") + `<div class="sm-v">${o.f.every(Boolean) ? "Objectif SMART : les 5 crit\xE8res sont remplis." : o.why}</div>`;
      onInfo(o.f.every(Boolean) ? "Objectif SMART" : "Objectif \xE0 reformuler", o.why);
    });
    const A = wrap2.querySelector(".sm-a"), B = wrap2.querySelector(".sm-b"), C = wrap2.querySelector(".sm-c"), out = wrap2.querySelector(".sm-out"), bar2 = wrap2.querySelector(".sm-bar i");
    function calc() {
      const a = parseFloat(A.value), b = parseFloat(B.value), c = parseFloat(C.value);
      if ([a, b, c].some(isNaN) || a === b) {
        out.textContent = "Saisissez trois valeurs, avec une cible diff\xE9rente de la valeur initiale.";
        bar2.style.width = "0";
        return;
      }
      const pct = Math.max(0, Math.min(100, (c - a) / (b - a) * 100));
      bar2.style.width = pct + "%";
      out.innerHTML = `Avancement = (actuelle \u2212 initiale) / (cible \u2212 initiale) = (${c} \u2212 ${a}) / (${b} \u2212 ${a}) = <b>${(Math.round(pct * 10) / 10).toString().replace(".", ",")} %</b>`;
      onInfo("Avancement d'un objectif", `${data.calc.note} Ici : ${Math.round(pct)} % du chemin parcouru.`);
    }
    [A, B, C].forEach((x) => x.addEventListener("input", calc));
    calc();
    onInfo("Objectifs SMART", "Choisissez une formulation : les cinq crit\xE8res s'affichent. Puis testez le calcul d'avancement.");
    return api;
  }
  function mountWbsCpm(container, data, { onInfo }) {
    const { wrap: wrap2, api } = base(container, "wc-wrap");
    wrap2.innerHTML = `<div class="wc-card"><div class="wc-ico">\u25B6</div><h3>${data.title}</h3><p>${data.text}</p>
    <ul>${data.parts.map((p) => `<li><b>${p.t}</b> ${p.d}</li>`).join("")}</ul>
    <button class="wc-go">Ouvrir l'atelier en plein \xE9cran</button><a class="wc-new" href="${data.src}" target="_blank" rel="noopener">ou dans un nouvel onglet</a></div>`;
    let ov = null;
    const close = () => {
      if (ov) {
        ov.remove();
        ov = null;
        document.removeEventListener("keydown", onKey, true);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    wrap2.querySelector(".wc-go").addEventListener("click", () => {
      close();
      ov = el2("div", "wc-ov", `<div class="wc-bar"><b>${data.title}</b><button class="wc-x">Fermer \u2715</button></div><iframe src="${data.src}" title="${data.title}"></iframe>`);
      document.body.appendChild(ov);
      ov.querySelector(".wc-x").addEventListener("click", close);
      document.addEventListener("keydown", onKey, true);
      onInfo("Atelier ouvert", "Utilisez les fl\xE8ches du clavier ou les boutons Pr\xE9c\xE9dent / Suivant, puis le mode exercice.");
    });
    onInfo(data.title, "Cliquez sur le bouton pour d\xE9rouler les 76 \xE9tapes, du WBS au chemin critique.");
    return { dispose: () => {
      close();
      api.dispose();
    }, resize: noop };
  }
  var DOM_SCENES = {
    actors: mountActors,
    gestionSort: mountGestionSort,
    stakeholders: mountStakeholders,
    raci: mountRaci,
    pertCalc: mountPertCalc,
    costCalc: mountCostCalc,
    budget: mountBudget,
    riskScore: mountRiskScore,
    charteMap: mountCharteMap,
    stakeScore: mountStakeScore,
    smart: mountSmart,
    wbsCpm: mountWbsCpm
  };

  // icons.js
  var ICONS = {
    toc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="14" y2="18"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    help: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 2-3 4"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    chevLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`
  };

  // app.js
  var STORAGE_KEY = "ihec-predictif-book-progress-v1";
  var NAV = [{ type: "cover" }, { type: "toc" }];
  CHAPTERS.forEach((ch, ci) => {
    ch.spreads.forEach((sp2, si) => {
      NAV.push({ type: "content", chapterIndex: ci, spreadIndex: si, chapter: ch, spread: sp2 });
    });
  });
  var CONTENT_TOTAL = NAV.filter((n) => n.type === "content").length;
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
    }
    return { visited: [], checkpoints: {} };
  }
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
    }
  }
  var progress = loadProgress();
  function markVisited(spreadId) {
    if (!progress.visited.includes(spreadId)) {
      progress.visited.push(spreadId);
      saveProgress();
    }
    updateProgressUI();
  }
  function updateProgressUI() {
    const pct = CONTENT_TOTAL ? Math.round(progress.visited.length / CONTENT_TOTAL * 100) : 0;
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("progress-label").textContent = pct + "% compl\xE9t\xE9";
    renderChapterRail();
  }
  var currentIndex = 0;
  var currentVisual = null;
  function disposeCurrentVisual() {
    if (currentVisual && currentVisual.dispose) {
      try {
        currentVisual.dispose();
      } catch (e) {
        console.warn(e);
      }
    }
    currentVisual = null;
  }
  function buildCoverHTML() {
    return {
      left: `
      <div class="page-content theory" style="justify-content:center;align-items:center;">
        <div class="cover-wrap"><img class="cover-logo" src="logo-ihec.png" alt="IHEC Carthage">
          <div class="cover-crest">IH</div>
          <h1>${COURSE_META.title}</h1>
          <h2>${COURSE_META.subtitle}</h2>
          <div class="cover-meta">${COURSE_META.institution} \u2014 ${COURSE_META.author}<br/>Ann\xE9e ${COURSE_META.year}</div>
          <button class="open-btn" id="btn-open-book">Ouvrir le livre</button>
        </div>
      </div>`,
      right: `
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`
    };
  }
  function buildTocHTML() {
    const items = CHAPTERS.map((ch, i) => {
      const total = ch.spreads.length;
      const done = ch.spreads.filter((sp2) => progress.visited.includes(sp2.id)).length;
      return `<li data-chapter="${i}">
      <span class="num">${i + 1}</span>
      <span>
        <span class="ch-title">${ch.title}</span>
        <span class="ch-sub">${total} page${total > 1 ? "s" : ""}</span>
      </span>
      <span class="toc-progress-dot ${done === total ? "done" : ""}"></span>
    </li>`;
    }).join("");
    return {
      left: `
      <div class="page-content theory">
        <div class="page-kicker">Sommaire</div>
        <div class="page-title">Table des mati\xE8res</div>
        <ul class="toc-list" id="toc-list-inline">${items}</ul>
      </div>`,
      right: `
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`
    };
  }
  function glossaryify(text) {
    return text;
  }
  function buildContentHTML(item) {
    const { chapter, spread, chapterIndex, spreadIndex } = item;
    const theoryBlocks = spread.theory.map((t) => `<p class="theory-block">${glossaryify(t)}</p>`).join("");
    const checkpointBtn = spread.checkpoint ? `<button class="checkpoint-btn" id="checkpoint-btn" data-done="${progress.checkpoints[spread.id] ? "1" : "0"}">
         ${progress.checkpoints[spread.id] ? "\u2713 V\xE9rifi\xE9" : "\u2713 V\xE9rifier ma compr\xE9hension"}
       </button>` : "";
    return {
      left: `
      <div class="page-content theory">
        <div class="page-kicker">${chapter.title} \xB7 ${spreadIndex + 1}/${chapter.spreads.length}</div>
        <div class="page-title">${spread.pageTitle}</div>
        ${spread.objective ? `<div class="page-objective">\u{1F3AF} ${spread.objective}</div>` : ""}
        ${theoryBlocks}
        <div class="takeaway-box"><b>\xC0 retenir \u2014</b> ${spread.takeaway}</div>
        ${checkpointBtn}
      </div>`,
      right: `
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`
    };
  }
  function buildHTMLFor(item) {
    if (item.type === "cover") return buildCoverHTML();
    if (item.type === "toc") return buildTocHTML();
    return buildContentHTML(item);
  }
  function mountVisualFor(item) {
    const stage = document.getElementById("visual-stage");
    const infoPanel = document.getElementById("visual-info");
    if (!stage) return;
    function onInfo(title2, text) {
      if (!infoPanel) return;
      infoPanel.innerHTML = `<b>${title2}</b>${text}`;
    }
    if (item.type === "cover") {
      const lc = CHAPTERS[3].spreads[0].visual.data;
      currentVisual = mountExplainer(stage, SCENES.lifecycle(lc), { onInfo });
      return;
    }
    if (item.type === "toc") {
      const d = { title: "Votre parcours en 7 chapitres", layout: "grid", cols: 2, items: CHAPTERS.map((c, k) => ({ t: `${k + 1}. ${c.title}`, sub: `${c.spreads.length} double${c.spreads.length > 1 ? "s" : ""} page${c.spreads.length > 1 ? "s" : ""}`, d: c.spreads.map((s) => s.pageTitle).join(" \xB7 ") })) };
      currentVisual = mountExplainer(stage, SCENES.seq(d), { onInfo });
      return;
    }
    const visual = item.spread.visual;
    const sceneFn = SCENES[visual.type];
    const mountFn = sceneFn ? (st, data, o) => mountExplainer(st, sceneFn(data), o) : DOM_SCENES[visual.type];
    if (!mountFn) {
      stage.innerHTML = `<div style="padding:20px;font-family:Inter,sans-serif;color:#999;">Visualisation indisponible.</div>`;
      return;
    }
    currentVisual = mountFn(stage, visual.data, { onInfo });
  }
  function openCheckpoint(item) {
    const cp2 = item.spread.checkpoint;
    if (!cp2) return;
    const rightPageEl = document.getElementById("page-right");
    const overlay = document.createElement("div");
    overlay.className = "checkpoint-overlay";
    overlay.innerHTML = `
    <button class="checkpoint-close" id="cp-close">\u2715</button>
    <div class="tag">V\xE9rification rapide</div>
    <div class="quiz-q">${cp2.q}</div>
    <div id="cp-opts">
      ${cp2.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join("")}
    </div>
    <div id="cp-explain" class="hidden"></div>
  `;
    rightPageEl.appendChild(overlay);
    overlay.querySelector("#cp-close").addEventListener("click", () => overlay.remove());
    overlay.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.i;
        overlay.querySelectorAll(".quiz-opt").forEach((b, bi) => {
          b.disabled = true;
          if (bi === cp2.correct) b.classList.add("correct");
          else if (bi === i) b.classList.add("incorrect");
        });
        const explainEl = overlay.querySelector("#cp-explain");
        explainEl.className = "quiz-explain";
        explainEl.textContent = cp2.explanation;
        progress.checkpoints[item.spread.id] = true;
        saveProgress();
        const btnTrigger = document.getElementById("checkpoint-btn");
        if (btnTrigger) {
          btnTrigger.textContent = "\u2713 V\xE9rifi\xE9";
          btnTrigger.classList.add("done");
        }
      });
    });
  }
  function renderImmediate(index) {
    const item = NAV[index];
    const html = buildHTMLFor(item);
    document.getElementById("page-left").innerHTML = html.left;
    document.getElementById("page-right").innerHTML = html.right;
    disposeCurrentVisual();
    mountVisualFor(item);
    wirePageEvents(item);
    if (item.type === "content") markVisited(item.spread.id);
    updateNavArrows();
    updateChapterRailActive();
  }
  function wirePageEvents(item) {
    const openBtn = document.getElementById("btn-open-book");
    if (openBtn) openBtn.addEventListener("click", () => goTo(2));
    if (item.type === "toc") {
      document.querySelectorAll("#toc-list-inline li").forEach((li) => {
        li.addEventListener("click", () => {
          const ci = +li.dataset.chapter;
          const idx = NAV.findIndex((n) => n.type === "content" && n.chapterIndex === ci);
          if (idx >= 0) goTo(idx);
        });
      });
    }
    if (item.type === "content") {
      document.querySelectorAll(".theory-block mark[data-term]").forEach((mark) => {
        mark.addEventListener("click", () => openGlossary(mark.dataset.term));
      });
      const cpBtn = document.getElementById("checkpoint-btn");
      if (cpBtn) cpBtn.addEventListener("click", () => openCheckpoint(item));
    }
  }
  var isFlipping = false;
  function goTo(newIndex, { animate = true } = {}) {
    if (newIndex < 0 || newIndex >= NAV.length || newIndex === currentIndex || isFlipping) return;
    const direction = newIndex > currentIndex ? "next" : "prev";
    if (!animate) {
      currentIndex = newIndex;
      renderImmediate(currentIndex);
      return;
    }
    isFlipping = true;
    const turnPage = document.getElementById("turn-page");
    const frontFace = turnPage.querySelector(".turn-face.front");
    const backFace = turnPage.querySelector(".turn-face.back");
    if (direction === "next") {
      frontFace.innerHTML = document.getElementById("page-right").innerHTML;
      const nextItem = NAV[newIndex];
      const nextHTML = buildHTMLFor(nextItem);
      backFace.innerHTML = nextHTML.left;
      document.getElementById("page-left").innerHTML = nextHTML.left;
      document.getElementById("page-right").innerHTML = nextHTML.right;
      turnPage.style.transition = "none";
      turnPage.style.transform = "rotateY(0deg)";
      void turnPage.offsetWidth;
      turnPage.classList.add("flipping");
      turnPage.style.transition = "";
      requestAnimationFrame(() => {
        turnPage.style.transform = "rotateY(-180deg)";
      });
    } else {
      const prevItem = NAV[newIndex];
      const prevHTML = buildHTMLFor(prevItem);
      frontFace.innerHTML = document.getElementById("page-left").innerHTML;
      backFace.innerHTML = prevHTML.right;
      document.getElementById("page-left").innerHTML = prevHTML.left;
      document.getElementById("page-right").innerHTML = prevHTML.right;
      turnPage.style.transition = "none";
      turnPage.style.transform = "rotateY(-180deg)";
      void turnPage.offsetWidth;
      turnPage.classList.add("flipping");
      turnPage.style.transition = "";
      requestAnimationFrame(() => {
        turnPage.style.transform = "rotateY(0deg)";
      });
    }
    const onEnd = () => {
      turnPage.removeEventListener("transitionend", onEnd);
      turnPage.classList.remove("flipping");
      turnPage.style.transition = "none";
      turnPage.style.transform = "rotateY(0deg)";
      frontFace.innerHTML = "";
      backFace.innerHTML = "";
      currentIndex = newIndex;
      const item = NAV[currentIndex];
      disposeCurrentVisual();
      mountVisualFor(item);
      wirePageEvents(item);
      if (item.type === "content") markVisited(item.spread.id);
      updateNavArrows();
      updateChapterRailActive();
      isFlipping = false;
    };
    turnPage.addEventListener("transitionend", onEnd);
  }
  function updateNavArrows() {
    document.getElementById("nav-prev").toggleAttribute("disabled", currentIndex <= 0);
    document.getElementById("nav-next").toggleAttribute("disabled", currentIndex >= NAV.length - 1);
  }
  function renderChapterRail() {
    const rail = document.getElementById("chapter-rail");
    rail.innerHTML = CHAPTERS.map((ch, i) => {
      const done = ch.spreads.every((sp2) => progress.visited.includes(sp2.id));
      return `<div class="ch-dot ${done ? "done" : ""}" data-chapter="${i}" title="${ch.title}"></div>`;
    }).join("");
    rail.querySelectorAll(".ch-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const ci = +dot.dataset.chapter;
        const idx = NAV.findIndex((n) => n.type === "content" && n.chapterIndex === ci);
        if (idx >= 0) goTo(idx);
      });
    });
    updateChapterRailActive();
  }
  function updateChapterRailActive() {
    const item = NAV[currentIndex];
    document.querySelectorAll(".ch-dot").forEach((d) => d.classList.remove("active"));
    if (item && item.type === "content") {
      const dot = document.querySelector(`.ch-dot[data-chapter="${item.chapterIndex}"]`);
      if (dot) dot.classList.add("active");
    }
  }
  function openModal(id) {
    document.getElementById(id).classList.add("open");
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-backdrop").forEach((mb) => {
    mb.addEventListener("click", (e) => {
      if (e.target === mb) mb.classList.remove("open");
    });
  });
  function renderTocModal() {
    const list = document.getElementById("toc-list");
    list.innerHTML = CHAPTERS.map((ch, i) => {
      const total = ch.spreads.length;
      const done = ch.spreads.filter((sp2) => progress.visited.includes(sp2.id)).length;
      return `<li data-chapter="${i}">
      <span class="num">${i + 1}</span>
      <span><span class="ch-title">${ch.title}</span><span class="ch-sub">${done}/${total} pages vues</span></span>
      <span class="toc-progress-dot ${done === total ? "done" : ""}"></span>
    </li>`;
    }).join("");
    list.querySelectorAll("li").forEach((li) => {
      li.addEventListener("click", () => {
        const ci = +li.dataset.chapter;
        const idx = NAV.findIndex((n) => n.type === "content" && n.chapterIndex === ci);
        closeModal("modal-toc");
        if (idx >= 0) goTo(idx);
      });
    });
  }
  document.getElementById("btn-toc").addEventListener("click", () => {
    renderTocModal();
    openModal("modal-toc");
  });
  function renderGlossaryList(filter = "") {
    const list = document.getElementById("glossary-list");
    const f = filter.trim().toLowerCase();
    const items = GLOSSARY.filter((g) => !f || g.term.toLowerCase().includes(f) || g.def.toLowerCase().includes(f));
    list.innerHTML = items.map((g) => `<div class="glossary-item" id="gloss-${slug(g.term)}"><b>${g.term}</b><span>${g.def}</span></div>`).join("") || `<div style="color:#999;font-size:.84rem;padding:14px 0;">Aucun terme trouv\xE9.</div>`;
  }
  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
  }
  function openGlossary(term) {
    renderGlossaryList("");
    openModal("modal-glossary");
    document.getElementById("glossary-search").value = "";
    requestAnimationFrame(() => {
      const target = document.getElementById("gloss-" + slug(term));
      if (target) {
        target.scrollIntoView({ block: "center" });
        target.style.background = "#eef0f8";
      }
    });
  }
  document.getElementById("btn-glossary").addEventListener("click", () => {
    renderGlossaryList();
    openModal("modal-glossary");
  });
  document.getElementById("glossary-search").addEventListener("input", (e) => renderGlossaryList(e.target.value));
  var flashIndex = 0;
  function renderFlash() {
    const g = GLOSSARY[flashIndex];
    document.getElementById("flash-front").textContent = g.term;
    document.getElementById("flash-back").textContent = g.def;
    document.getElementById("flashcard").classList.remove("flipped");
    document.getElementById("flash-progress").textContent = `${flashIndex + 1} / ${GLOSSARY.length}`;
  }
  document.getElementById("btn-flash").addEventListener("click", () => {
    flashIndex = 0;
    renderFlash();
    openModal("modal-flash");
  });
  document.getElementById("flashcard").addEventListener("click", () => document.getElementById("flashcard").classList.toggle("flipped"));
  document.getElementById("flash-prev").addEventListener("click", () => {
    flashIndex = (flashIndex - 1 + GLOSSARY.length) % GLOSSARY.length;
    renderFlash();
  });
  document.getElementById("flash-next").addEventListener("click", () => {
    flashIndex = (flashIndex + 1) % GLOSSARY.length;
    renderFlash();
  });
  var quizIndex = 0;
  var quizScore = 0;
  function renderQuiz() {
    const body = document.getElementById("quiz-body");
    if (quizIndex >= FINAL_QUIZ.length) {
      const pct = Math.round(quizScore / FINAL_QUIZ.length * 100);
      body.innerHTML = `
      <div class="quiz-score">
        <div class="big">${quizScore} / ${FINAL_QUIZ.length}</div>
        <p>${pct}% de bonnes r\xE9ponses</p>
        <button class="quiz-next" id="quiz-restart">Recommencer le quiz</button>
      </div>`;
      document.getElementById("quiz-restart").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        renderQuiz();
      });
      return;
    }
    const q = FINAL_QUIZ[quizIndex];
    body.innerHTML = `
    <div class="quiz-progress">Question ${quizIndex + 1} / ${FINAL_QUIZ.length}</div>
    <div class="quiz-q">${q.q}</div>
    ${q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join("")}
    <div id="quiz-explain" class="hidden"></div>
  `;
    body.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.i;
        if (btn.disabled) return;
        body.querySelectorAll(".quiz-opt").forEach((b, bi) => {
          b.disabled = true;
          if (bi === q.correct) b.classList.add("correct");
          else if (bi === i) b.classList.add("incorrect");
        });
        if (i === q.correct) quizScore++;
        const ex = document.getElementById("quiz-explain");
        ex.className = "quiz-explain";
        ex.textContent = q.explanation;
        const nextBtn = document.createElement("button");
        nextBtn.className = "quiz-next";
        nextBtn.textContent = quizIndex === FINAL_QUIZ.length - 1 ? "Voir mon score" : "Question suivante";
        nextBtn.addEventListener("click", () => {
          quizIndex++;
          renderQuiz();
        });
        body.appendChild(nextBtn);
      });
    });
  }
  document.getElementById("btn-quiz").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
    openModal("modal-quiz");
  });
  document.getElementById("nav-prev").addEventListener("click", () => goTo(currentIndex - 1));
  document.getElementById("nav-next").addEventListener("click", () => goTo(currentIndex + 1));
  document.addEventListener("keydown", (e) => {
    const anyModalOpen = document.querySelector(".modal-backdrop.open");
    if (anyModalOpen) {
      if (e.key === "Escape") anyModalOpen.classList.remove("open");
      return;
    }
    if (e.key === "ArrowRight") goTo(currentIndex + 1);
    if (e.key === "ArrowLeft") goTo(currentIndex - 1);
  });
  document.getElementById("btn-toc").innerHTML = ICONS.toc;
  document.getElementById("btn-glossary").innerHTML = ICONS.book;
  document.getElementById("btn-flash").innerHTML = ICONS.layers;
  document.getElementById("btn-quiz").innerHTML = ICONS.help;
  document.getElementById("nav-prev").innerHTML = ICONS.chevLeft;
  document.getElementById("nav-next").innerHTML = ICONS.chevRight;
  updateProgressUI();
  renderImmediate(0);
})();
