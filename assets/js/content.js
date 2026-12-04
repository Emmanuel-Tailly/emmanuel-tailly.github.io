/*
 * CONTENU DU SITE
 * ----------------
 * Tout le texte du portfolio se modifie ici. Aucune autre page n'est a retoucher
 * pour ajouter un projet, changer la disponibilite ou mettre a jour un lien.
 * Un champ laisse vide ("") ou une liste vide ([]) n'est simplement pas affiche.
 */
window.SITE = {

  /* ---------- Identite ---------- */
  profil: {
    nom: "Emmanuel Tailly",
    titre: "Étudiant en BUT Réseaux & Télécommunications, spécialisation Cybersécurité",
    etablissement: "IUT d'Auxerre",
    ville: "Auxerre",
    accroche:
      "Je configure, durcis et teste des infrastructures réseau : pare-feu, commutateurs, serveurs Linux et Windows, supervision."
  },

  /* ---------- Disponibilite (indicateur de l'accueil) ----------
   * etat : "disponible" (point cyan) ou "indisponible" (point gris)
   */
  disponibilite: [
    { etat: "disponible", texte: "Disponible en stage du 15 mars au 18 juin 2027" },
    { etat: "disponible", texte: "Disponible en alternance dès septembre 2027" }
  ],

  /* ---------- Liens ---------- */
  liens: {
    email: "noeminemmanuel@gmail.com",
    linkedin: "https://www.linkedin.com/in/tailly",
    github: "https://github.com/emmanuel-tailly"
  },

  /* ---------- A propos ---------- */
  aPropos: {
    paragraphes: [
      "Étudiant en 3ème année de BUT Réseaux et Télécommunications à l'IUT d'Auxerre, spécialisation cybersécurité. " +
      "Stage à la Mairie de Périgueux (2026) : dépannage de commutateurs, configurations types, authentification TACACS+.",
      "Je recherche un stage, puis une alternance, en cybersécurité ou en administration réseaux."
    ]
  },

  /* ---------- Competences (sans niveaux de maitrise) ---------- */
  competences: [
    { categorie: "Sécurité offensive", items: ["Nmap", "Metasploit", "Hydra", "Burp Suite", "sslscan", "hping3", "Kali Linux"] },
    { categorie: "Sécurité défensive", items: ["Wazuh", "Suricata", "Splunk", "Fail2ban", "Analyse de journaux", "Stormshield SNS", "PKI et TLS"] },
    { categorie: "Réseaux", items: ["Cisco", "VLAN", "ACL", "OSPF", "NAT", "DHCP", "DNS", "TACACS+"] },
    { categorie: "Systèmes", items: ["Linux", "Windows Server", "Active Directory", "Samba / NFS"] },
    { categorie: "Développement", items: ["Python", "Bash", "PHP", "SQL", "Git"] }
  ],

  /* ---------- Projets ----------
   * L'ordre de la liste est l'ordre d'affichage.
   * statut      -> "termine", "en-cours" ou "a-venir"
   * type, annee -> affiches en haut de la carte (ex. "SAÉ 401", "2026")
   * pointsCles  -> 2 ou 3 points courts affiches sur la carte
   * dossier     -> PDF du dossier technique dans assets/docs/ ("" si aucun)
   * documents   -> plusieurs PDF : [{ titre, fichier }] (facultatif)
   * github      -> lien du depot ("" si aucun)
   * masque      -> true pour ne pas afficher le projet sur le site
   * image       -> photo de la carte (Unsplash ou Pexels) et son credit ; omettre pour aucune image
   * missions    -> ce que vous avez fait personnellement (laisser [] si non precise)
   * difficultes -> difficultes rencontrees et solutions ([] si non precise)
   */
  projets: [
    {
      id: "sae-401",
      image: { src: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "panumas nikhomkhai", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/gros-plan-photo-de-plate-forme-miniere-1148820/" },
      type: "SAÉ 401",
      annee: "2026",
      dossier: "assets/docs/SAE401_Securisation_SI_agence.pdf",
      pointsCles: ["Pare-feu Stormshield : filtrage par zones, NAT, Syslog", "Switch Cisco : port-security, storm-control, DHCP snooping", "Serveur Linux durci et supervision Wazuh"],
      titre: "Audit offensif et durcissement d'un SI multi-zones",
      cadre: "SAÉ 401, en binôme avec Ali El Magri",
      periode: "Juin 2026",
      duree: "50 heures",
      statut: "termine",
      resume:
        "Pare-feu, switch, serveurs et supervision d'une agence, chaque mesure vérifiée par une attaque.",
      contexte:
        "L'agence 5 fait partie d'un réseau d'entreprise multi-sites relié par un backbone commun. Son système d'information devait être sécurisé de bout en bout, puis placé sous surveillance pour détecter les incidents.",
      objectifs: [
        "Cloisonner le réseau et filtrer les flux entre le LAN, la DMZ et le backbone",
        "Durcir les serveurs Windows et Linux et chiffrer tous les services exposés",
        "Vérifier chaque mesure par un test d'intrusion ciblé",
        "Centraliser les journaux et superviser l'infrastructure"
      ],
      problematique:
        "Comment rendre une infrastructure réelle résistante aux attaques courantes (saturation du switch, déni de service, brute force, usurpation) sans casser les services dont l'agence a besoin ?",
      technologies: [
        "Stormshield SN320", "Cisco C1000", "Ubuntu Server", "Windows Server 2022", "OpenSSL", "Apache",
        "Postfix", "OpenSSH", "Fail2ban", "rsyslog", "Wazuh", "Kali Linux", "Nmap", "Hydra", "Metasploit", "hping3", "macof", "sslscan"
      ],
      missions: [
        "Configuration du pare-feu Stormshield : interfaces et VLAN, politique de filtrage explicite entre LAN, DMZ et Internet, NAT, relais DHCP, envoi des journaux en Syslog",
        "Sécurisation du switch Cisco C1000 : port-security, storm-control, ACL anti-usurpation d'adresse IP, DHCP snooping",
        "Durcissement du serveur Linux de la DMZ : autorité de certification interne, HTTPS limité à TLS 1.2 et 1.3, SSH par clé Ed25519 sans compte root, messagerie SMTPS, passage de FTPS à SFTP chrooté, Fail2ban",
        "Mise en place du collecteur Syslog central et déploiement de Wazuh avec des agents sur les serveurs Windows et Linux",
        "Tests d'attaque sur mes équipements : saturation de la table MAC, SYN flood, brute force SSH, analyse TLS, énumération SMTP"
      ],
      architecture: {
        texte:
          "L'agence repose sur trois zones. Le switch assure la commutation et le cloisonnement par VLAN ; le pare-feu filtre les flux, fait la translation d'adresses et sert de passerelle vers le backbone.",
        points: [
          "LAN (VLAN 10) : postes clients Linux et Windows",
          "DMZ (VLAN 20) : serveur Linux (Web, SSH/SFTP, messagerie, Syslog), serveur Windows (AD, DNS, DHCP), serveur Wazuh",
          "Backbone : liaison inter-agences et accès Internet, derrière le pare-feu"
        ]
      },
      resultats: [
        "Après filtrage, les ports du serveur Windows ne sont plus visibles depuis le LAN, sauf ceux ouverts volontairement",
        "Hydra échoue dès la première tentative : le serveur SSH n'accepte plus l'authentification par mot de passe",
        "sslscan confirme que seuls TLS 1.2 et 1.3 restent actifs",
        "Une attaque de saturation de la table MAC ne touche plus qu'un seul port, coupé automatiquement"
      ],
      difficultes: [
        "Fail2ban ne détectait aucune tentative : les versions récentes d'OpenSSH journalisent sous sshd-session, il a fallu adapter le filtre (journalmatch)",
        "Conflit de port entre une règle NAT et l'interface d'administration du Stormshield",
        "Erreurs de chemins et de droits sur les certificats d'Apache",
        "Directives en double dans sshd_config qui réactivaient l'authentification par mot de passe"
      ],
      competencesAcquises: [
        "Concevoir une politique de filtrage par zones",
        "Durcir des services Linux en suivant les recommandations de l'ANSSI",
        "Valider une mesure de sécurité par un test plutôt que la supposer efficace",
        "Diagnostiquer des problèmes réels (journalisation Fail2ban, conflits de ports, chemins de certificats)"
      ],
      note: "Projet réalisé en binôme : la partie Windows (Active Directory, DNS, DHCP, GPO) a été prise en charge par Ali El Magri.",
      github: ""
    },

    {
      id: "audit-windows",
      image: { src: "https://images.pexels.com/photos/5483248/pexels-photo-5483248.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "cottonbro studio", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/ordinateur-portable-texte-ecran-nature-morte-5483248/" },
      type: "TP R5.10",
      annee: "2026",
      dossier: "assets/docs/R510_Audit_poste_Windows.pdf",
      pointsCles: ["Malware caché sous un faux nom Microsoft démasqué", "Comptes, droits NTFS, journalisation et correctifs audités", "Plan de correction priorisé de P1 à P5"],
      titre: "Audit de sécurité d'un poste Windows",
      cadre: "TP du module Audits de sécurité (R5.10), individuel",
      periode: "Novembre 2026",
      duree: "",
      statut: "termine",
      resume: "Audit d'un poste de secrétariat médical volontairement infecté, comparé aux recommandations de l'ANSSI, avec plan de correction priorisé.",
      contexte: "Le poste audité est celui de la secrétaire d'un cabinet médical. Il contient les dossiers des patients. La machine fournie est volontairement compromise : le but est de trouver ce qui ne va pas.",
      objectifs: ["Vérifier le niveau de sécurité du poste et proposer un durcissement", "Vérifier que le poste n'est pas infecté", "Comparer la configuration aux recommandations de l'ANSSI"],
      technologies: ["Windows 10", "Process Explorer", "Autoruns", "PowerShell", "secedit", "auditpol", "icacls", "netstat", "BCDEdit"],
      missions: [
        "Audit de huit points de contrôle : démarrage, processus et services, programmes au démarrage, comptes, sécurité du système, droits NTFS, journalisation, correctifs et filtrage réseau",
        "Analyse des processus (signatures numériques) et des programmes lancés au démarrage pour isoler les éléments non signés",
        "Analyse détaillée du service suspect : compte d'exécution, fichier, éditeur déclaré",
        "Recherche et installation des mises à jour manquantes, puis rédaction d'un plan de correction priorisé"
      ],
      architecture: {
        texte: "Principaux constats :",
        points: [
          "Service malveillant osrss : démarrage automatique, droits LocalSystem, fichier caché dans system32 et éditeur Microsoft usurpé",
          "Presque tous les comptes sont administrateurs, et le compte d'un ancien stagiaire est toujours actif",
          "Aucune règle de mot de passe (longueur minimale 0, pas de verrouillage)",
          "Dossiers des patients modifiables par tout utilisateur connecté",
          "Aucun audit activé, et des correctifs datant de 2016"
        ]
      },
      difficultes: [],
      resultats: [
        "Malware identifié et plan d'action rédigé : suppression du service, nettoyage des comptes, restriction des dossiers patients, activation de la journalisation, mises à jour",
        "Priorités classées de P1 (malware et comptes) à P5 (séquence de démarrage, sans anomalie)"
      ],
      competencesAcquises: ["Méthode d'audit d'un poste Windows", "Repérer un logiciel malveillant qui imite un composant système", "Hiérarchiser des risques pour un décideur"],
      note: "",
      github: ""
    },

    {
      id: "sae-503",
      image: { src: "https://images.pexels.com/photos/5380618/pexels-photo-5380618.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "Tima Miroshnichenko", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/internet-technologie-ordinateur-afficher-5380618/" },
      type: "SAÉ 503",
      annee: "2026",
      dossier: "",
      pointsCles: ["Wazuh pour la sécurité, Zabbix pour la disponibilité", "Responsable de la supervision et du serveur interne"],
      titre: "Sécurisation et supervision d'un système d'information",
      cadre: "SAÉ 503, travail en équipe",
      periode: "Depuis septembre 2026",
      duree: "",
      statut: "en-cours",
      resume:
        "Supervision d'un SI d'entreprise avec Wazuh et Zabbix.",
      contexte:
        "Chaque groupe sécurise et supervise le système d'information d'une entreprise fictive, avec un switch Cisco Catalyst 1000 et un pare-feu Stormshield.",
      objectifs: ["Superviser la sécurité et la disponibilité des serveurs", "Sécuriser le serveur interne"],
      problematique: "",
      technologies: ["Wazuh", "Zabbix", "Stormshield", "Cisco Catalyst 1000", "Linux"],
      missions: [
        "Responsable de la supervision : Wazuh et Zabbix installés sur deux machines dédiées",
        "Responsable du serveur interne de l'entreprise"
      ],
      architecture: null,
      resultats: [],
      competencesAcquises: [],
      note: "Projet en cours : le serveur Active Directory et le serveur DMZ sont gérés par un autre membre de l'équipe.",
      github: ""
    },

    {
      id: "root-me-pro",
      image: { src: "https://images.pexels.com/photos/7107487/pexels-photo-7107487.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "Gagareen", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/texte-varan-controleur-surveillant-7107487/" },
      type: "SAÉ 3.04",
      annee: "2025",
      dossier: "",
      pointsCles: ["Détection d'AS-REP Roasting et de brute force dans des journaux", "Reconnaissance Active Directory", "Élévation de privilèges Linux"],
      titre: "CTF et forensic sur Root-Me PRO",
      cadre: "SAÉ 3.04, en binôme avec Ali El Magri",
      periode: "BUT 2",
      duree: "",
      statut: "termine",
      resume:
        "Une vingtaine de challenges : analyse de journaux, détection, reconnaissance AD, élévation de privilèges.",
      contexte:
        "Découverte du pentesting et de l'analyse SOC sur des environnements d'entraînement fournis par Root-Me PRO.",
      objectifs: [
        "Appliquer une méthode d'analyse sur des cas réalistes",
        "Comprendre les attaques pour mieux les détecter"
      ],
      problematique: "",
      technologies: ["OpenSearch / Kibana", "Wireshark", "Zeek", "gpg", "grep", "Kali Linux"],
      missions: [],
      architecture: {
        texte: "Exemples de challenges résolus :",
        points: [
          "Détection d'une attaque AS-REP Roasting dans les journaux Windows (événement 4768, pré-authentification désactivée)",
          "Reconstitution d'une compromission à partir de journaux Apache : adresse de l'attaquant, commandes exécutées, fichier exfiltré",
          "Repérage d'un brute force web (Ffuf puis Hydra) et identification de la faiblesse CWE-307",
          "Reconnaissance Active Directory : délégations dangereuses, GPO, identifiants de sécurité",
          "Élévation de privilèges Linux par une tâche cron modifiable et par une clé SSH exposée",
          "Analyse de captures réseau : scan de ports avec Zeek, DHCP, mot de passe GPP récupéré dans un partage SMB"
        ]
      },
      resultats: [],
      competencesAcquises: [
        "Filtrer et corréler des journaux pour reconstruire une attaque",
        "Relier une observation à une vulnérabilité connue (CVE, CWE)",
        "Méthode de reconnaissance avant exploitation"
      ],
      note: "Les solutions complètes et les flags ne sont volontairement pas publiés.",
      github: ""
    },

    {
      id: "parc-eolien",
      image: { src: "https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "Brett Sayles", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/cables-connectes-aux-ports-ethernet-2881232/" },
      type: "SAÉ 2.01",
      annee: "2025",
      dossier: "assets/docs/SAE201_Reseau_parcs_eoliens.pdf",
      pointsCles: ["11 switchs, 5 routeurs, 5 serveurs", "Un VLAN par service, ACL, NAT/PAT", "Domaine Active Directory, profils itinérants"],
      titre: "Infrastructure réseau multi-sites",
      cadre: "SAÉ 2.01, en binôme",
      periode: "BUT 1",
      duree: "",
      statut: "termine",
      resume:
        "Réseau multi-sites sous Packet Tracer : VLAN, ACL, NAT et Active Directory.",
      contexte:
        "Le projet visait à concevoir un réseau sécurisé et efficace pour une entreprise de gestion de parcs éoliens, avec plusieurs sites et services.",
      objectifs: ["Dimensionner l'infrastructure", "Mettre en place les services réseau et la sécurité", "Gérer les utilisateurs de façon centralisée"],
      problematique: "",
      technologies: ["Cisco Packet Tracer", "Windows Server", "AD DS", "DHCP", "DNS", "ACL", "NAT/PAT"],
      missions: [],
      architecture: {
        texte: "Dimensionnement : 11 switchs, 5 routeurs, 5 serveurs et 1 point d'accès.",
        points: [
          "Un VLAN par service : direction, ingénierie, commercial, DSI, imprimantes, serveurs",
          "Routage inter-VLAN, ACL et NAT/PAT",
          "Serveurs DHCP, DNS, web en DMZ et supervision",
          "Domaine Active Directory avec unités d'organisation par service et profils itinérants"
        ]
      },
      resultats: [],
      competencesAcquises: ["Plan d'adressage multi-sites", "Segmentation par VLAN", "Mise en place d'un domaine Active Directory"],
      note: "",
      github: ""
    },

    {
      id: "supervision",
      image: { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=70&auto=format&fit=crop", auteur: "Luke Chesser", site: "Unsplash", lien: "https://unsplash.com/fr/photos/JKUTrJ4vK00" },
      type: "TP R5.11",
      annee: "2026",
      dossier: "",
      documents: [
        { titre: "Compte rendu Splunk (PDF)", fichier: "assets/docs/R511_TP2-TP3_Splunk.pdf" },
        { titre: "Compte rendu Grafana (PDF)", fichier: "assets/docs/R511_TP1_Grafana.pdf" }
      ],
      pointsCles: ["Force brute SSH repérée dans les journaux avec Splunk", "Tableaux de bord Grafana avec seuils d'alerte", "Alerte Splunk sur les échecs de connexion"],
      titre: "Supervision et monitoring réseau",
      cadre: "TP du module Supervision de la sécurité (R5.11) ; TP Grafana en binôme avec Ali El Magri",
      periode: "Septembre à octobre 2026",
      duree: "",
      statut: "termine",
      resume: "Collecte de métriques et de journaux, recherches, tableaux de bord et alertes avec Splunk et Grafana.",
      contexte: "Série de travaux pratiques sur la supervision de la sécurité : on ne détecte pas un incident qu'on ne surveille pas. Deux outils complémentaires ont été mis en place, Splunk pour l'analyse des journaux et Grafana pour les métriques de performance.",
      objectifs: ["Centraliser et analyser des journaux pour repérer des comportements suspects", "Superviser les performances d'un poste Windows depuis un serveur Linux", "Construire des tableaux de bord lisibles et des alertes"],
      technologies: ["Splunk", "SPL", "Grafana", "InfluxDB", "Telegraf", "Linux", "Windows", "PowerShell"],
      missions: [
        "Installation de Splunk Enterprise sur Linux, gestion de la licence et création d'un utilisateur au rôle limité",
        "Ingestion de trois sources (serveur web, authentification SSH, base de données) et recherches SPL : fields, table, top, rare, stats",
        "Rapports, tableau de bord, pivots, enrichissement par lookup et alerte planifiée sur les échecs de connexion",
        "En binôme : chaîne Telegraf, InfluxDB et Grafana ; agent Telegraf sur Windows (processeur, disque, mémoire) et trois tableaux de bord avec seuils de couleur"
      ],
      architecture: {
        texte: "Deux chaînes de supervision :",
        points: [
          "Splunk Enterprise sur une machine Linux, alimenté par des journaux web, SSH et base de données",
          "Telegraf sur une station Windows, base InfluxDB et Grafana sur un serveur Linux, sur un réseau de supervision séparé"
        ]
      },
      difficultes: [
        "Faux positifs dans les recherches : le terme 22 sans guillemets correspondait aussi à l'heure des événements ; la recherche exacte \"port 22\" les élimine",
        "Synchronisation des horloges (NTP, fuseau) entre serveur et station, indispensable pour aligner les séries temporelles dans InfluxDB",
        "Conversion des unités : le compteur de latence disque renvoie des secondes, converties en millisecondes pour appliquer les seuils"
      ],
      resultats: [
        "Attaque par force brute SSH identifiée : 78 tentatives en une heure depuis une même adresse, sur des comptes différents",
        "Adresse cumulant 200 accès refusés (erreur 403), très au-dessus des autres",
        "Fichier sensible passwords.pdf repéré parmi les fichiers les moins consultés",
        "Tableaux de bord Grafana colorés selon les seuils : processeur à 80 et 90 %, latence disque à 15 et 26 ms"
      ],
      competencesAcquises: ["Écrire des recherches SPL ciblées", "Interpréter des journaux pour repérer une attaque", "Choisir le bon type de visualisation pour chaque métrique"],
      note: "",
      github: ""
    },

    {
      id: "wifi-controleur",
      image: { src: "https://images.pexels.com/photos/29711663/pexels-photo-29711663/free-photo-of-equipement-de-reseau-sans-fil-routeur-domestique.jpeg?auto=compress&cs=tinysrgb&w=800", auteur: "Jakub Zerdzicki", site: "Pexels", lien: "https://www.pexels.com/fr-fr/photo/equipement-de-reseau-sans-fil-routeur-domestique-29711663/" },
      type: "TP R5.01",
      annee: "2026",
      dossier: "assets/docs/R501_TP4_Controleur_WiFi.pdf",
      pointsCles: ["Contrôleur UniFi et deux points d'accès adoptés", "VLAN administration et invité, SSID associés", "Portail captif et authentification RADIUS (WPA2-Enterprise)"],
      titre: "Architecture Wi-Fi d'entreprise avec contrôleur",
      cadre: "TP du module R5.01, en binôme avec Ali El Magri",
      periode: "Novembre 2026",
      duree: "",
      statut: "termine",
      resume: "Déploiement d'un Wi-Fi d'entreprise centralisé : points d'accès gérés par un contrôleur, réseau segmenté en VLAN, portail captif pour les invités et RADIUS pour l'administration.",
      contexte: "Mise en place sur matériel réel d'une architecture Wi-Fi d'entreprise avec un contrôleur Ubiquiti UniFi Dream Machine, deux points d'accès U6 LR répartis dans deux salles et un commutateur Cisco.",
      objectifs: ["Gérer plusieurs points d'accès depuis un contrôleur central", "Séparer administration et invités dans des VLAN distincts", "Sécuriser l'accès : portail captif pour les invités, RADIUS pour l'administration"],
      technologies: ["UniFi Dream Machine", "Points d'accès U6 LR", "Cisco IOS", "VLAN 802.1Q", "WPA2-Enterprise", "RADIUS", "Portail captif"],
      missions: [
        "Adoption des deux points d'accès par le contrôleur, câblage entre deux salles et vérification de la topologie",
        "Création des VLAN 10 (administration) et 20 (invité) sur le contrôleur et sur le commutateur Cisco (ports trunk et access)",
        "Isolation du VLAN invité : accès à Internet, mais plus aucun accès aux réseaux internes",
        "Deux SSID associés aux VLAN : portail captif pour les invités, WPA2-Enterprise avec le RADIUS intégré pour l'administration"
      ],
      architecture: {
        texte: "Contrôleur UniFi relié à Internet, deux points d'accès et un commutateur Cisco :",
        points: [
          "Canaux 6 et 11 en 2,4 GHz, qui ne se chevauchent pas, pour éviter les interférences entre les deux points d'accès",
          "VLAN 10 administration et VLAN 20 invité, chacun avec sa passerelle et son DHCP sur le contrôleur",
          "SSID WiFi_administration (802.1X) et WiFi_invite (portail captif)"
        ]
      },
      difficultes: ["La partie RADIUS externe (FreeRADIUS sur Raspberry Pi) a été commencée mais pas terminée pendant la séance"],
      resultats: [
        "Clients Windows, Android, iPhone et Linux connectés et visibles dans la topologie",
        "Authentification 802.1X réussie sur un client Linux avec le compte RADIUS créé"
      ],
      competencesAcquises: ["Déployer un Wi-Fi d'entreprise centralisé", "Segmenter un réseau sans fil par VLAN", "Mettre en place une authentification 802.1X"],
      note: "Les mots de passe du matériel présents dans l'énoncé ont été masqués dans le compte rendu publié.",
      github: ""
    },

    {
      id: "wifi-eap-tls",
      image: { src: "https://images.unsplash.com/photo-1670235727895-3dc64cbc2418?w=800&q=70&auto=format&fit=crop&crop=right", auteur: "yasara hansani", site: "Unsplash", lien: "https://unsplash.com/fr/photos/Y81s6NPBRC8" },
      type: "SAÉ",
      annee: "2026",
      dossier: "",
      pointsCles: ["Autorité de certification OpenSSL", "FreeRADIUS sur Raspberry Pi", "Prochaine étape : VLAN dynamiques"],
      titre: "Réseau Wi-Fi sécurisé par certificats",
      cadre: "SAÉ, 3ème année",
      periode: "Depuis novembre 2026",
      duree: "70 heures",
      statut: "en-cours",
      resume:
        "Authentification Wi-Fi par certificats (EAP-TLS) avec FreeRADIUS.",
      contexte:
        "Le sujet demande de sécuriser un réseau Wi-Fi avec des certificats numériques, pour répondre aux exigences d'un environnement professionnel ou industriel.",
      objectifs: [
        "Empêcher les connexions non autorisées",
        "Protéger les données échangées",
        "Garantir l'identité des utilisateurs et des objets connectés"
      ],
      problematique:
        "Comment remplacer un mot de passe Wi-Fi partagé par une authentification individuelle, révocable et résistante aux attaques ?",
      technologies: ["EAP-TLS", "FreeRADIUS", "OpenSSL", "Raspberry Pi 4", "Linksys WRT54GL", "Point d'accès Cisco"],
      missions: [],
      architecture: {
        texte: "Une autorité de certification OpenSSL et un serveur FreeRADIUS tournent sur un Raspberry Pi 4 ; le routeur Linksys WRT54GL joue le rôle d'authentificateur.",
        points: [
          "Configuration de base EAP-TLS validée et fonctionnelle",
          "Étapes suivantes : VLAN dynamiques, objet connecté simulé par une machine Linux, tableau de couverture des exigences"
        ]
      },
      resultats: [],
      competencesAcquises: ["802.1X et EAP-TLS", "Gestion d'une autorité de certification", "Configuration d'un serveur RADIUS"],
      note: "Projet en cours : cette fiche sera complétée à la fin de la SAÉ.",
      github: ""
    },

    {
      id: "scanner-nmap",
      masque: true,
      type: "Projet BUT 1",
      annee: "2025",
      dossier: "assets/docs/Projet_BUT1_Surveillance_reseau_Nmap.pdf",
      pointsCles: ["Scans nmap -sn, -sV et -O depuis une interface web", "Sessions PHP et export des résultats en CSV"],
      titre: "Application web de surveillance réseau avec Nmap",
      cadre: "Projet intégratif, BUT 1",
      periode: "BUT 1",
      duree: "",
      statut: "termine",
      resume:
        "Application PHP qui scanne un réseau avec Nmap : hôtes actifs, systèmes, ports ouverts.",
      contexte: "Projet de première année combinant développement web et outils réseau.",
      objectifs: [
        "Découvrir toutes les machines d'un réseau",
        "Déterminer le système d'exploitation de chaque machine",
        "Lister les ports ouverts",
        "Sauvegarder les résultats"
      ],
      problematique: "",
      technologies: ["PHP", "HTML5", "CSS3", "Nmap"],
      missions: [],
      architecture: {
        texte: "Trois modes de scan s'appuient sur Nmap :",
        points: [
          "Réseau complet : nmap -sn pour détecter les hôtes actifs",
          "Machine unique : nmap -sV pour les services, -O --osscan-guess pour le système",
          "Scan d'un port précis",
          "Accès protégé par une page de connexion et sessions PHP, export des résultats en CSV"
        ]
      },
      resultats: [],
      competencesAcquises: ["Options de scan Nmap", "Sessions PHP", "Export de données"],
      note:
        "Avec le recul : les identifiants étaient écrits en dur et les paramètres transmis à Nmap n'étaient pas filtrés. " +
        "Aujourd'hui, je stockerais des mots de passe hachés et j'échapperais chaque argument avant de lancer une commande système.",
      github: ""
    }
  ],

  /* ---------- Certifications et formations ----------
   * type : "Certification" uniquement avec justificatif officiel ;
   *        sinon "Attestation", "Formation" ou "En cours"
   */
  certifications: [
    { nom: "Stormshield Certified Network Administrator (CSNA)", organisme: "Stormshield", date: "Décembre 2026", type: "En cours",
      description: "Administration des pare-feu Stormshield SNS.", lien: "" },
    { nom: "CCNA : Enterprise Networking, Security and Automation", organisme: "Cisco Networking Academy", date: "Janvier 2026", type: "Cours validé",
      description: "Cours de la formation CCNA : OSPF, ACL, NAT, VPN, sécurité et automatisation des réseaux d'entreprise.", lien: "assets/docs/certificats/Cisco_CCNA_Enterprise_Networking_Security_Automation.pdf" },
    { nom: "CCNA : Présentation des réseaux", organisme: "Cisco Networking Academy", date: "Mai 2025", type: "Cours validé",
      description: "Cours de la formation CCNA : architecture réseau, adressage IPv4 et IPv6, Ethernet, configuration de base des équipements Cisco.", lien: "assets/docs/certificats/Cisco_CCNA_Presentation_des_reseaux.pdf" },
    { nom: "MOOC SecNumacadémie", organisme: "ANSSI", date: "Décembre 2024", type: "Attestation",
      description: "Sécurité du numérique, authentification, sécurité sur Internet, protection des données.", lien: "" }
  ],

  /* ---------- CV ---------- */
  cv: [
    { titre: "CV pour un stage", texte: "Stage du 15 mars au 18 juin 2027, en réseaux ou en cybersécurité.",
      fichier: "assets/cv/CV_Emmanuel_Tailly_Stage.pdf" },
    { titre: "CV pour une alternance", texte: "Alternance en cybersécurité à partir de septembre 2027.",
      fichier: "assets/cv/CV_Emmanuel_Tailly_Alternance.pdf" }
  ],

  /* ---------- Contact ----------
   * formulaire : laisser "" pour n'afficher que l'e-mail.
   * Pour activer le formulaire, creer un formulaire gratuit sur formspree.io
   * et coller ici son adresse (ex. "https://formspree.io/f/abcdwxyz").
   */
  contact: {
    phrase: "Pour une offre de stage ou d'alternance :",
    formulaire: ""
  }
};
