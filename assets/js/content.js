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
    titre: "Étudiant en BUT Réseaux et Télécommunications, spécialisation Cybersécurité",
    etablissement: "IUT d'Auxerre",
    ville: "Auxerre",
    photo: "assets/img/profil.jpg",
    accroche:
      "Je sécurise des infrastructures réseau de bout en bout : pare-feu, commutateurs, serveurs Linux et Windows, supervision. " +
      "Chaque protection que je mets en place, je la vérifie ensuite par un test d'attaque."
  },

  /* ---------- Disponibilite (indicateur de l'accueil) ----------
   * etat : "disponible" (point cyan) ou "indisponible" (point gris)
   */
  disponibilite: [
    { etat: "disponible", texte: "Stage du 15 mars au 18 juin 2027" },
    { etat: "disponible", texte: "Alternance à partir de septembre 2027" }
  ],

  /* ---------- Liens ---------- */
  liens: {
    email: "noeminemmanuel@gmail.com",
    linkedin: "https://www.linkedin.com/in/tailly",
    github: "" // ex. "https://github.com/votre-identifiant"
  },

  /* ---------- A propos ---------- */
  aPropos: {
    paragraphes: [
      "Après un baccalauréat général, j'ai rejoint le BUT Réseaux et Télécommunications de l'IUT d'Auxerre en 2024. " +
      "J'y ai choisi la spécialisation cybersécurité, parce que c'est là que l'administration réseau devient la plus exigeante : " +
      "une configuration n'est pas terminée tant qu'on ne sait pas comment elle peut être contournée.",
      "Mon stage à la Mairie de Périgueux m'a montré le quotidien d'une équipe réseau : pannes de commutateurs à diagnostiquer, " +
      "configurations types à déployer, authentification TACACS+ sur les équipements. En projet, je travaille sur des infrastructures complètes, " +
      "avec du matériel réel : pare-feu Stormshield, switchs Cisco, serveurs Linux et Windows, outils de supervision.",
      "Je cherche aujourd'hui un stage, puis une alternance, pour continuer à progresser au sein d'une équipe sécurité ou infrastructure."
    ],
    interets: [
      { titre: "Sécurité des infrastructures réseau", texte: "Cloisonnement par VLAN, filtrage, protection contre les attaques de niveau 2." },
      { titre: "Administration systèmes et réseaux", texte: "Linux et Windows Server, services d'annuaire, durcissement des services exposés." },
      { titre: "Supervision et détection d'incidents", texte: "Centralisation des journaux, Wazuh, Splunk, lecture des alertes." },
      { titre: "Environnements Linux et Windows", texte: "Debian, Ubuntu, Windows Server, Active Directory, PowerShell et Bash." }
    ]
  },

  /* ---------- Competences (sans niveaux de maitrise) ---------- */
  competences: [
    { categorie: "Réseaux", items: [
      "Configuration d'équipements Cisco", "VLAN, routage et commutation", "OSPF", "NAT et ACL",
      "Tunnels GRE", "Architecture multi-VLAN", "Port-security, storm-control, DHCP snooping", "TACACS+"
    ]},
    { categorie: "Cybersécurité", items: [
      "Pare-feu Stormshield SNS", "PKI et certificats (OpenSSL)", "Durcissement de services (SSH, TLS)",
      "Reconnaissance réseau avec Nmap", "Tests d'attaque (Hydra, Metasploit, hping3)",
      "Analyse de journaux et détection", "Hygiène informatique, recommandations ANSSI"
    ]},
    { categorie: "Systèmes", items: [
      "Linux : Debian, Ubuntu", "Windows Server", "Active Directory (AD DS)", "DNS et DHCP",
      "NFS et Samba", "Fail2ban, rsyslog", "Wazuh, Zabbix"
    ]},
    { categorie: "Programmation et outils", items: [
      "Python", "Bash", "PHP", "MySQL / PDO", "Git et GitHub", "Cisco Packet Tracer", "Wireshark", "GNU Radio"
    ]}
  ],

  /* ---------- Projets ----------
   * phare: true  -> mis en avant en grand sur l'accueil (un seul conseille)
   * statut       -> "termine" ou "en-cours"
   * missions     -> ce que vous avez fait personnellement (laisser [] si non precise)
   * images       -> chemins dans assets/img/projets/ ; la galerie est masquee si vide
   */
  projets: [
    {
      id: "sae-401",
      phare: true,
      titre: "Sécurisation du système d'information d'une agence",
      cadre: "SAÉ 401, en binôme avec Ali El Magri",
      periode: "Juin 2026",
      duree: "50 heures",
      statut: "termine",
      resume:
        "Sécurisation complète d'une agence d'entreprise multi-sites, du pare-feu jusqu'aux services, puis vérification de chaque mesure par une attaque réelle.",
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
      competencesAcquises: [
        "Concevoir une politique de filtrage par zones",
        "Durcir des services Linux en suivant les recommandations de l'ANSSI",
        "Valider une mesure de sécurité par un test plutôt que la supposer efficace",
        "Diagnostiquer des problèmes réels (journalisation Fail2ban, conflits de ports, chemins de certificats)"
      ],
      images: [
        { src: "assets/img/projets/sae401/topologie.jpg", legende: "Topologie de l'agence : LAN, DMZ et backbone derrière le pare-feu" },
        { src: "assets/img/projets/sae401/stormshield-filtrage.jpg", legende: "Politique de filtrage explicite sur le Stormshield" },
        { src: "assets/img/projets/sae401/sshd-config.jpg", legende: "Durcissement de la configuration SSH" },
        { src: "assets/img/projets/sae401/fail2ban-bannissement.jpg", legende: "Fail2ban coupe la connexion après plusieurs échecs" },
        { src: "assets/img/projets/sae401/mac-flooding.jpg", legende: "Table MAC saturée pendant l'attaque (15 355 entrées)" },
        { src: "assets/img/projets/sae401/port-security.jpg", legende: "Port-security activé sur les ports du switch" },
        { src: "assets/img/projets/sae401/sslscan.jpg", legende: "sslscan : seuls TLS 1.2 et 1.3 sont acceptés" },
        { src: "assets/img/projets/sae401/wazuh-agents.jpg", legende: "Agents Wazuh actifs sur les serveurs Windows et Linux" }
      ],
      note: "Projet réalisé en binôme : la partie Windows (Active Directory, DNS, DHCP, GPO) a été prise en charge par Ali El Magri.",
      github: ""
    },

    {
      id: "wifi-eap-tls",
      titre: "Réseau Wi-Fi sécurisé par certificats",
      cadre: "SAÉ, 3ème année",
      periode: "Depuis novembre 2026",
      duree: "70 heures",
      statut: "en-cours",
      resume:
        "Authentification Wi-Fi forte par certificats numériques (EAP-TLS) : seuls les utilisateurs et objets munis d'un certificat valide accèdent au réseau.",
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
      images: [],
      note: "Projet en cours : cette fiche sera complétée à la fin de la SAÉ.",
      github: ""
    },

    {
      id: "sae-503",
      titre: "Sécurisation et supervision avancée d'un SI",
      cadre: "SAÉ 503, travail en équipe",
      periode: "Depuis septembre 2026",
      duree: "",
      statut: "en-cours",
      resume:
        "Supervision d'un système d'information d'entreprise fictive avec deux outils complémentaires, Wazuh pour la sécurité et Zabbix pour la disponibilité.",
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
      images: [],
      note: "Projet en cours : le serveur Active Directory et le serveur DMZ sont gérés par un autre membre de l'équipe.",
      github: ""
    },

    {
      id: "root-me-pro",
      titre: "Root-Me PRO : challenges SOC et pentest",
      cadre: "SAÉ 3.04, en binôme avec Ali El Magri",
      periode: "BUT 2",
      duree: "",
      statut: "termine",
      resume:
        "Une vingtaine de challenges sur la plateforme Root-Me PRO, côté défense (analyse de journaux, détection) et côté attaque (reconnaissance, élévation de privilèges).",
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
      images: [],
      note: "Les solutions complètes et les flags ne sont volontairement pas publiés.",
      github: ""
    },

    {
      id: "parc-eolien",
      titre: "Réseau multi-sites pour une entreprise de parcs éoliens",
      cadre: "SAÉ 2.01, en binôme",
      periode: "BUT 1",
      duree: "",
      statut: "termine",
      resume:
        "Conception d'un réseau sécurisé pour une entreprise fictive répartie sur plusieurs sites, avec services réseau et Active Directory.",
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
      images: [],
      note: "",
      github: ""
    },

    {
      id: "scanner-nmap",
      titre: "Application web de surveillance réseau avec Nmap",
      cadre: "Projet intégratif, BUT 1",
      periode: "BUT 1",
      duree: "",
      statut: "termine",
      resume:
        "Application web qui découvre les machines d'un réseau, détecte leur système d'exploitation et leurs ports ouverts, puis sauvegarde les résultats.",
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
      images: [],
      note:
        "Avec le recul : les identifiants étaient écrits en dur et les paramètres transmis à Nmap n'étaient pas filtrés. " +
        "Aujourd'hui, je stockerais des mots de passe hachés et j'échapperais chaque argument avant de lancer une commande système.",
      github: ""
    }
  ],

  /* ---------- Autres travaux (TP), affiches en liste courte ---------- */
  autresTravaux: [
    { titre: "Labs Stormshield SNS", texte: "Onze labs : filtrage, NAT, VPN IPsec et SSL, authentification LDAP, PKI." },
    { titre: "Supervision Telegraf, InfluxDB et Grafana", texte: "Supervision d'un poste Windows depuis un serveur Linux, tableaux de bord CPU, disque et mémoire." },
    { titre: "Splunk", texte: "Parcours Splunk Fundamentals : ingestion de journaux, recherches SPL, tableaux de bord, alertes, forwarders." },
    { titre: "Transmission OFDM avec GNU Radio", texte: "Modulation OFDM et transmission d'image avec PlutoSDR et RTL-SDR à 433 MHz." }
  ],

  /* ---------- Certifications et formations ----------
   * type : "Certification" uniquement avec justificatif officiel ;
   *        sinon "Attestation", "Formation" ou "En cours"
   */
  certifications: [
    { nom: "Stormshield Certified Network Administrator (CSNA)", organisme: "Stormshield", date: "Décembre 2026", type: "En cours",
      description: "Administration des pare-feu Stormshield SNS.", lien: "" },
    { nom: "Notions fondamentales des réseaux", organisme: "Cisco Networking Academy", date: "Mars 2025", type: "Attestation",
      description: "TCP/IP, adressage IP, équipements réseau, modèle OSI.", lien: "" },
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
    phrase: "Vous recrutez un stagiaire ou un alternant en réseaux ou en cybersécurité ? Écrivez-moi, je réponds rapidement.",
    formulaire: ""
  }
};
