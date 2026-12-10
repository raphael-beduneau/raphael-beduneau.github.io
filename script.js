document.getElementById('year').textContent = new Date().getFullYear();

/* Barre de progression de lecture */
const doc = document.documentElement;
addEventListener('scroll', () => {
  const p = doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1);
  doc.style.setProperty('--progress', Math.min(1, Math.max(0, p)));
}, { passive: true });

/* Lien de navigation actif */
const links = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => s && io.observe(s));

/* ---------- Traductions (le français est le texte du HTML) ---------- */
const T = {
en: {
title:"Raphaël Beduneau – Portfolio",
n_qui:"Profile",n_form:"Education",n_exp:"Experience",n_proj:"Projects",n_eng:"Involvement",n_synth:"Skills",n_metier:"Career goal",n_contact:"Contact",
role:"Cybersecurity engineering student, ESAIP",
hello:"Hello, I’m <em>Raphaël</em>.",

/* 01 Profil */
t_qui:"Profile",
p_pres:"I am a 4th-year engineering student at ESAIP. After two years of a preparatory cycle in digital engineering, I specialised in cybersecurity. An Erasmus semester in Finland and an internship in Spain taught me to adapt quickly to a new environment, in English as well as in Spanish.",
m1p:"Networks and systems security fascinate me. After my home was burgled when I was in middle school, I realised how important security is, especially the security of our sensitive computer data. Identity theft does more damage than a stolen car.",

/* 02 Formations */
t_form:"Education",l_form:"My academic path, from the baccalauréat to the engineering cycle.",
esc1_date:"Since 2025",esc1_t:"Engineering cycle – cybersecurity specialisation",
esc1_d:"Engineering school. Erasmus semester in Finland and workshop internship in Spain as part of the programme.",
esc1_m:"Networks, systems, offensive and defensive security, Windows / Linux administration.",
esc2_date:"2023 – 2025",esc2_t:"Preparatory cycle in digital engineering",
esc2_d:"Two years of core curriculum: mathematics, computer science, networks...",
bac_date:"2023",bac_t:"Baccalauréat général – graduated with honours (Bien)",bac_d:"Specialities: Mathematics and Physics-Chemistry",

/* 03 Expériences */
t_exp:"Professional experience",l_exp:"Internships and jobs, most recent first.",
stage:"Workshop internship",
lbl_m:"Duties",lbl_c:"Skills used",lbl_b:"Takeaway",
fc_date:"June – July 2026",
fc_d:"Catalan industrial company based in Manresa, near Barcelona.",
fc_m1:"Helped migrate the ERP to a new system.",fc_m2:"Identified repetitive tasks and automated them with AI.",fc_m3:"Observed workshop flows and suggested production improvements.",
fc_c:"Analysis, automation, rigour, communication in Spanish and English.",
fc_b:"I learned to work in a foreign environment and to propose solutions based on concrete observations.",
pm_date:"February 2024",
pm_d:"Industrial company based in Avrillé, near Angers.",
pm_m1:"Support for production management, document creation.",pm_m2:"Help with scheduling.",pm_m3:"Stock inventory for the technical maintenance department.",
pm_c:"Organisation, rigour, following procedures.",pm_b:"First insight into how an industrial company works.",
lc_job:"Cashier and rental agent",
lc_date:"Summer 2024, then September 2024 – September 2025",
lc_d:"Large retail chain: hypermarket in Angers, with a rental service.",
lc_m1:"Managing rentals at the rental desk.",lc_m2:"Checkout work: customer reception and service, handling.",
lc_c:"Customer relations, versatility, teamwork.",lc_b:"A year of work alongside my studies, which gave me regularity and a sense of service.",

/* 04 Projets */
t_proj:"Projects",l_proj:"What I build and experiment with outside the classroom.",
lbl_m2:"Content",lbl_m4:"About the milling machine project",
pr1_t:"Homelab",
pr1_d:"Personal server used to learn networking and system administration in real-world conditions.",
pr1_m:"Proxmox, network services (DHCP), firewall, backups (NAS).",
pr2_t:"Websites (Innov’Lab)",
pr2_d:"Creation of a WordPress website to manage group spaces dedicated to the blogs of students on Erasmus.",
pr2_m:"Design, WordPress integration, deployment and maintenance (managing the FAQ, answering questions from students and teachers, formatting the main pages).",
pr3_t:"Automation with AI agents",
pr3_d:"Internship at Fuste Carreras: automating repetitive tasks during the ERP migration.",
pr3_m:"Analysis of repetitive tasks, scripts and AI tools to automate them, documentation of procedures.",
pr4_t:"Industrial milling machine simulation and control project, and other PLC / IoT projects",
pr4_d:"Industrial automation projects carried out during my Erasmus semester in Finland.",
pr4_p1:"Team project carried out in Seinäjoki, Finland, as part of my Erasmus semester.",
pr4_p2:"The goal was to configure, simulate and control an industrial milling machine using Beckhoff’s TwinCAT software.",
pr4_p3:"The work involved graphically modelling the machine’s axes and coordinate system, setting up and controlling the speed and position of each axis in real time, and developing an automatic tool-changing system. I was mainly responsible for programming the axis and motor control logic, managing their speeds and positions, and designing and building the human-machine interface (HMI).",
pr4_m:"PLC programming, sensors and connected devices, small automated systems.",
pr5_t:"CyberV – Android cybersecurity watch app",pr5_date:"ESAIP project",
pr5_d:"An Android app that brings ongoing attacks, exploited vulnerabilities and Microsoft patches into one place, so threats can be followed without jumping from site to site.",
pr5_h0:"Why CyberV?",pr5_why:"New ransomware victims, actively exploited vulnerabilities, patches to apply: this information changes every day and is scattered across many platforms. CyberV centralises it in a simple mobile interface for students, professionals and curious minds.",
pr5_h1:"Three sources to follow attacks",
pr5_s1:"Ransomware.live: recent victims of ransomware groups (victim, group, country, discovery date).",
pr5_s2:"CISA KEV: the official US catalogue of exploited vulnerabilities (product, description, use in ransomware campaigns).",
pr5_s3:"GreyNoise: IP address analysis (internet noise, benign or malicious behaviour, last observation).",
pr5_h2:"Microsoft bulletins (MSRC)",pr5_ms:"Security updates from the Microsoft Security Response Center, from newest to oldest.",
pr5_m2:"Live counters: total, critical, high or important vulnerabilities.",pr5_m3:"Cards with identifier, title, severity and publication date.",
pr5_h3:"Account security",pr5_sec:"A cybersecurity app should lead by example:",
pr5_x1:"Sign-in with e-mail, username or Google account (Firebase Authentication).",
pr5_x2:"Strong password: at least 8 characters, with an uppercase letter, a lowercase letter and a digit.",
pr5_x3:"Administration screens restricted to administrators, roles checked in the database.",
pr5_x4:"Accounts reserved for adults (18 or over).",pr5_x5:"Screenshots blocked on account creation.",
pr5_x6:"Atomic creation: if a step fails, no half-created account is left behind.",
pr5_h4:"Technical side",pr5_tech:"A centralised API client, a single data repository for threats, and one screen per feature, linked by a side menu.",

/* 05 Engagements */
t_eng:"Involvement and hobbies",l_eng:"Associations, citizenship and interests.",
lbl_cd:"Skills developed",
treasurer:"Treasurer",innov_date:"October 2026 – October 2027",
innov_d:"Student association dedicated to digital and environmental projects",
innov_des:"I have been part of this association since joining ESAIP in 2023. I joined as an active member, then served as vice-treasurer in 2025–2026.",
innov_m1:"Budget management, drafting administrative documents, managing the association’s bank account.",
innov_m2:"Taking over and restoring the association’s projects: arcade machines (reconfiguration, painting and reassembly) to make them available to students.",
innov_m3:"Homelab, website, low-tech and student projects.",
innov_c:"Project management and follow-through, rigour, teamwork.",
innov_c2:"Web development and user support (FAQ, assisting students and teachers).",
lk_link_innov:"View Innov’Lab on LinkedIn →",
snu_t:"National Universal Service",snu_org:"Civic engagement",snu_date:"June – July 2020",
snu_d:"Civic engagement programme for young people in France.",
snu_m:"Group cohesion, civic engagement and citizenship.",snu_c:"Autonomy, teamwork.",
h_loisirs:"Hobbies",lo1:"Piano",lo2:"Choir",lo3:"Reading",lo4:"Table tennis",
lo1d:"4 years of music theory and practice",lo2d:"1 year – Vox Campus",lo3d:"Novels, comic books...",lo4d:"6 years of practice",

/* 06 Compétences */
t_synth:"Skills",l_synth:"What I can do and where I developed it.",
th_skill:"Skill",th_type:"Type",th_exp:"Experience(s)",ty_t:"Technical",ty_c:"Behavioural",ty_tr:"Transversal",
s1:"Python, C++, HTML / CSS, JavaScript",s2:"Networks (Wireshark, Cisco, TCP/IP, DNS, DHCP)",s3:"Windows / Linux administration, VMware",
s4:"PLC, AI, IoT",s5:"Adaptability, initiative, curiosity",s6:"Teamwork, autonomy",s7:"English (C1), Spanish (B1)",
e1:"ESAIP curriculum, personal projects",e2:"ESAIP curriculum, homelab",e3:"Erasmus, Fuste Carreras",e4:"Leclerc, Innov’Lab, SNU",

/* 07 Métier visé */
t_met:"The job I’m aiming for",l_met:"Cybersecurity engineer focused on infrastructure and networks.",
met_p1:"I am aiming for a cybersecurity engineer role focused on infrastructure and networks: secure architecture, perimeter defence or incident response. What draws me is the hands-on, technical side: understanding how an infrastructure is built, how it can be attacked and how to protect it effectively. I already do this on a small scale with my Proxmox homelab, where I manage the network services, firewall and backups myself.",
met_p2:"I have practised network segmentation (VLANs, DMZ, pfSense firewall) and rights management with Active Directory, in class at ESAIP and on my homelab. With CyberV, I have also got into the habit of following threats daily: actively exploited vulnerabilities (CISA KEV), ransomware victims, IP address reputation (GreyNoise) and Microsoft patches.",
met_h:"What I want to develop further",
met_g1:"Detection and monitoring: deploying and configuring IDS/IPS sensors (such as Snort) and centralising logs to analyse alerts, moving from threat intelligence to detecting threats on a real network.",
met_g2:"Technical auditing and penetration testing: practising offensive security to better anticipate attack scenarios, building on the offensive security covered in class.",

/* 08 CV */
t_cv:"CV and contact",l_cv:"Get in touch or download my CV.",
dl_cv:"Download my CV (PDF)",permis:"Driving licence (B)"
},

es: {
title:"Raphaël Beduneau – Portafolio",
n_qui:"Perfil",n_form:"Formación",n_exp:"Experiencia",n_proj:"Proyectos",n_eng:"Compromisos",n_synth:"Competencias",n_metier:"Objetivo",n_contact:"Contacto",
role:"Estudiante de ingeniería en ciberseguridad, ESAIP",
hello:"Hola, soy <em>Raphaël</em>.",

/* 01 Perfil */
t_qui:"Perfil",
p_pres:"Soy estudiante de 4º curso de ingeniería en ESAIP. Tras dos años de ciclo preparatorio en ingeniería digital, me especialicé en ciberseguridad. Un semestre Erasmus en Finlandia y unas prácticas en España me enseñaron a adaptarme rápido a un nuevo entorno, tanto en inglés como en español.",
m1p:"Las redes y la seguridad de los sistemas me apasionan. Después de que entraran a robar en mi casa cuando estaba en el colegio, tomé conciencia de la importancia de la seguridad, y en particular de la de nuestros datos informáticos sensibles. Una suplantación de identidad causa más daño que el robo de un coche.",

/* 02 Formación */
t_form:"Formación",l_form:"Mi recorrido académico, del bachillerato al ciclo de ingeniería.",
esc1_date:"Desde 2025",esc1_t:"Ciclo de ingeniería – especialización en ciberseguridad",
esc1_d:"Escuela de ingenieros. Semestre Erasmus en Finlandia y prácticas de operario en España dentro del programa.",
esc1_m:"Redes, sistemas, seguridad ofensiva y defensiva, administración Windows / Linux.",
esc2_date:"2023 – 2025",esc2_t:"Ciclo preparatorio en ingeniería digital",
esc2_d:"Dos años de tronco común: matemáticas, informática, redes...",
bac_date:"2023",bac_t:"Baccalauréat général – mención Bien",bac_d:"Especialidades: Matemáticas y Física-Química",

/* 03 Experiencia */
t_exp:"Experiencia profesional",l_exp:"Prácticas y empleos, del más reciente al más antiguo.",
stage:"Prácticas de operario",
lbl_m:"Funciones",lbl_c:"Competencias aplicadas",lbl_b:"Balance",
fc_date:"Junio – julio de 2026",
fc_d:"Empresa industrial catalana con sede en Manresa, cerca de Barcelona.",
fc_m1:"Ayuda en la migración del ERP a un nuevo sistema.",fc_m2:"Identificación de tareas repetitivas y automatización con IA.",fc_m3:"Observación de los flujos del taller y propuestas de mejora de la producción.",
fc_c:"Análisis, automatización, rigor, comunicación en español e inglés.",
fc_b:"Aprendí a trabajar en un entorno extranjero y a proponer soluciones a partir de hechos concretos.",
pm_date:"Febrero de 2024",
pm_d:"Empresa industrial con sede en Avrillé, cerca de Angers.",
pm_m1:"Apoyo a la gestión de producción, creación de documentos.",pm_m2:"Ayuda con la planificación.",pm_m3:"Inventario de existencias en el servicio de mantenimiento técnico.",
pm_c:"Organización, rigor, seguimiento de procedimientos.",pm_b:"Primer contacto con el funcionamiento de una empresa industrial.",
lc_job:"Cajero y agente de alquiler",
lc_date:"Verano de 2024, luego septiembre de 2024 – septiembre de 2025",
lc_d:"Cadena de gran distribución: hipermercado en Angers, con servicio de alquiler.",
lc_m1:"Gestión de alquileres en el servicio de alquiler.",lc_m2:"Puesto de caja: atención y servicio al cliente, manipulación de mercancías.",
lc_c:"Atención al cliente, polivalencia, trabajo en equipo.",lc_b:"Un año de empleo junto a los estudios, que me dio constancia y sentido del servicio.",

/* 04 Proyectos */
t_proj:"Proyectos",l_proj:"Lo que construyo y experimento fuera de las clases.",
lbl_m2:"Contenido",lbl_m4:"Presentación del proyecto de fresadora industrial",
pr1_t:"Homelab",
pr1_d:"Servidor personal para aprender redes y administración de sistemas en condiciones reales.",
pr1_m:"Proxmox, servicios de red (DHCP), cortafuegos, copias de seguridad (NAS).",
pr2_t:"Sitios web (Innov’Lab)",
pr2_d:"Creación de un sitio WordPress para administrar espacios de grupo dedicados a los blogs de los estudiantes de Erasmus.",
pr2_m:"Diseño, integración en WordPress, publicación y mantenimiento (gestión de las FAQ, respuesta a las preguntas de estudiantes y profesores, maquetación de las páginas generales).",
pr3_t:"Automatización con agentes de IA",
pr3_d:"Prácticas en Fuste Carreras: automatización de tareas repetitivas durante la migración del ERP.",
pr3_m:"Análisis de tareas repetitivas, scripts y herramientas de IA para automatizarlas, documentación de procedimientos.",
pr4_t:"Proyecto de simulación y control de una fresadora industrial y otros proyectos PLC / IoT",
pr4_d:"Proyectos de automatización industrial realizados durante mi semestre Erasmus en Finlandia.",
pr4_p1:"Proyecto realizado en equipo en Seinäjoki, Finlandia, en el marco de mi semestre Erasmus.",
pr4_p2:"El objetivo era configurar, simular y controlar una fresadora industrial mediante el software TwinCAT de Beckhoff.",
pr4_p3:"El trabajo consistió en modelar gráficamente los ejes y el sistema de coordenadas de la máquina, parametrizar y controlar en tiempo real la velocidad y la posición de los distintos ejes, y desarrollar un sistema de cambio automático de herramienta. Por mi parte, fui principalmente responsable de la programación de la lógica de mando de los ejes y motores, de la gestión de sus velocidades y posiciones, así como del diseño y desarrollo de la interfaz hombre-máquina (IHM).",
pr4_m:"Programación de autómatas, sensores y dispositivos conectados, pequeños sistemas automatizados.",
pr5_t:"CyberV – aplicación Android de vigilancia en ciberseguridad",pr5_date:"Proyecto ESAIP",
pr5_d:"Una aplicación Android que reúne en un solo lugar los ataques en curso, las vulnerabilidades explotadas y los parches de Microsoft, para seguir las amenazas sin saltar de un sitio a otro.",
pr5_h0:"¿Por qué CyberV?",pr5_why:"Nuevas víctimas de ransomware, vulnerabilidades explotadas activamente, parches por aplicar: esta información cambia cada día y está dispersa en muchas plataformas. CyberV la centraliza en una interfaz móvil sencilla para estudiantes, profesionales y curiosos.",
pr5_h1:"Tres fuentes para seguir los ataques",
pr5_s1:"Ransomware.live: víctimas recientes de los grupos de ransomware (víctima, grupo, país, fecha de descubrimiento).",
pr5_s2:"CISA KEV: el catálogo oficial estadounidense de vulnerabilidades explotadas (producto, descripción, uso en campañas de ransomware).",
pr5_s3:"GreyNoise: análisis de una dirección IP (ruido de Internet, comportamiento benigno o malicioso, última observación).",
pr5_h2:"Boletines de Microsoft (MSRC)",pr5_ms:"Las actualizaciones de seguridad del Microsoft Security Response Center, de la más reciente a la más antigua.",
pr5_m2:"Contadores en directo: total, vulnerabilidades críticas, altas o importantes.",pr5_m3:"Fichas con identificador, título, gravedad y fecha de publicación.",
pr5_h3:"Seguridad de las cuentas",pr5_sec:"Una aplicación de ciberseguridad debe dar ejemplo:",
pr5_x1:"Inicio de sesión con correo, identificador o cuenta de Google (Firebase Authentication).",
pr5_x2:"Contraseña robusta: mínimo 8 caracteres, con mayúscula, minúscula y número.",
pr5_x3:"Pantallas de administración reservadas a los administradores, roles verificados en la base de datos.",
pr5_x4:"Cuentas reservadas a mayores de edad (18 años como mínimo).",pr5_x5:"Capturas de pantalla bloqueadas en la creación de cuenta.",
pr5_x6:"Creación atómica: si un paso falla, no queda ninguna cuenta a medio crear.",
pr5_h4:"Técnica",pr5_tech:"Un cliente API centralizado, un repositorio de datos único para las amenazas y una pantalla por función, conectadas mediante un menú lateral.",

/* 05 Compromisos */
t_eng:"Compromisos y aficiones",l_eng:"Vida asociativa, ciudadanía y centros de interés.",
lbl_cd:"Competencias desarrolladas",
treasurer:"Tesorero",innov_date:"Octubre de 2026 – octubre de 2027",
innov_d:"Asociación estudiantil dedicada a proyectos digitales y medioambientales",
innov_des:"Formo parte de esta asociación desde mi entrada en la ESAIP en 2023. Entré como miembro activo y luego fui vicetesorero en 2025-2026.",
innov_m1:"Gestión del presupuesto, redacción de documentos administrativos, gestión de la cuenta bancaria de la asociación.",
innov_m2:"Recuperación y restauración de los proyectos de la asociación: máquinas arcade (reconfiguración, pintura y montaje) para ponerlas a disposición de los estudiantes.",
innov_m3:"Proyectos de homelab, sitios web, low-tech y proyectos estudiantiles.",
innov_c:"Seguimiento y gestión de proyectos, rigor, trabajo en equipo.",
innov_c2:"Desarrollo web y soporte al usuario (FAQ, acompañamiento a estudiantes y profesores).",
lk_link_innov:"Ver Innov’Lab en LinkedIn →",
snu_t:"Servicio Nacional Universal",snu_org:"Compromiso ciudadano",snu_date:"Junio – julio de 2020",
snu_d:"Programa de compromiso cívico para jóvenes en Francia.",
snu_m:"Cohesión de grupo, compromiso cívico y ciudadanía.",snu_c:"Autonomía, trabajo en equipo.",
h_loisirs:"Aficiones",lo1:"Piano",lo2:"Coro",lo3:"Lectura",lo4:"Tenis de mesa",
lo1d:"4 años de solfeo y práctica",lo2d:"1 año – Vox Campus",lo3d:"Novelas, cómics...",lo4d:"6 años de práctica",

/* 06 Competencias */
t_synth:"Competencias",l_synth:"Lo que sé hacer y dónde lo he desarrollado.",
th_skill:"Competencia",th_type:"Tipo",th_exp:"Experiencia(s)",ty_t:"Técnica",ty_c:"Conductual",ty_tr:"Transversal",
s1:"Python, C++, HTML / CSS, JavaScript",s2:"Redes (Wireshark, Cisco, TCP/IP, DNS, DHCP)",s3:"Administración Windows / Linux, VMware",
s4:"Autómatas (PLC), IA, IoT",s5:"Adaptabilidad, iniciativa, curiosidad",s6:"Trabajo en equipo, autonomía",s7:"Inglés (C1), español (B1)",
e1:"Currículo ESAIP, proyectos personales",e2:"Currículo ESAIP, homelab",e3:"Erasmus, Fuste Carreras",e4:"Leclerc, Innov’Lab, SNU",

/* 07 Puesto objetivo */
t_met:"El puesto al que aspiro",l_met:"Ingeniero de ciberseguridad orientado a infraestructura y redes.",
met_p1:"Me oriento hacia un puesto de ingeniero de ciberseguridad centrado en infraestructura y redes: arquitectura segura, defensa perimetral o respuesta a incidentes. Lo que me atrae es el lado concreto y técnico: entender cómo se monta una infraestructura, cómo puede ser atacada y cómo protegerla eficazmente. Ya lo hago a pequeña escala con mi homelab en Proxmox, donde gestiono yo mismo los servicios de red, el cortafuegos y las copias de seguridad.",
met_p2:"He practicado la segmentación de red (VLAN, DMZ, cortafuegos pfSense) y la gestión de permisos con Active Directory, en clase en la ESAIP y en mi homelab. Con CyberV también he adquirido la costumbre de seguir las amenazas a diario: vulnerabilidades explotadas activamente (CISA KEV), víctimas de ransomware, reputación de direcciones IP (GreyNoise) y parches de Microsoft.",
met_h:"Lo que quiero profundizar",
met_g1:"Detección y supervisión: desplegar y configurar sondas IDS/IPS (como Snort) y centralizar logs para analizar alertas, pasando de la vigilancia de amenazas a su detección en una red real.",
met_g2:"Auditoría técnica y pruebas de intrusión: practicar la ofensiva para anticipar mejor los escenarios de ataque, en la línea de la seguridad ofensiva vista en clase.",

/* 08 CV */
t_cv:"CV y contacto",l_cv:"Contáctame o descarga mi CV.",
dl_cv:"Descargar mi CV (PDF)",permis:"Carné de conducir (B)"
}};

/* Textes sans data-i18n (pastilles techniques, lieux) : traduits d’après le texte français */
const TXT = {
en: {
"Administration Windows / Linux":"Windows / Linux administration","réseaux TCP/IP":"TCP/IP networking","sécurisation":"hardening",
"Développement web":"Web development","suivi de projet":"project follow-up","travail en équipe":"teamwork",
"Analyse":"Analysis","utilisation de l’IA":"use of AI","communication en espagnol et anglais":"communication in Spanish and English",
"Automatisme":"Industrial automation","électronique":"electronics","travail en équipe internationale":"international teamwork",
"Android natif":"Native Android",
"Fuste Carreras · Manresa – Barcelone, Espagne":"Fuste Carreras · Manresa – Barcelona, Spain",
"Association Innov’Lab":"Innov’Lab association",
"Seinäjoki, Finlande · Erasmus":"Seinäjoki, Finland · Erasmus"
},
es: {
"Administration Windows / Linux":"Administración Windows / Linux","réseaux TCP/IP":"redes TCP/IP","sécurisation":"securización",
"Développement web":"Desarrollo web","suivi de projet":"seguimiento de proyectos","travail en équipe":"trabajo en equipo",
"Analyse":"Análisis","utilisation de l’IA":"uso de la IA","communication en espagnol et anglais":"comunicación en español e inglés",
"Automatisme":"Automatización","électronique":"electrónica","travail en équipe internationale":"trabajo en equipo internacional",
"Android natif":"Android nativo",
"Fuste Carreras · Manresa – Barcelone, Espagne":"Fuste Carreras · Manresa – Barcelona, España",
"Association Innov’Lab":"Asociación Innov’Lab",
"Seinäjoki, Finlande · Erasmus":"Seinäjoki, Finlandia · Erasmus"
}};

/* Le titre du hero contient un <em> : traduit en HTML (clé "hello") */
const h1 = document.querySelector('.hero h1');
if (h1 && !h1.dataset.i18nHtml) h1.dataset.i18nHtml = 'hello';

/* Éléments en texte simple */
const nodes = [...document.querySelectorAll('[data-i18n]')];
nodes.forEach(n => n.dataset.fr = n.textContent);
/* Éléments contenant du HTML */
const htmlNodes = [...document.querySelectorAll('[data-i18n-html]')];
htmlNodes.forEach(n => n.dataset.frHtml = n.innerHTML);
/* Éléments traduits d’après leur texte */
const textNodes = [...document.querySelectorAll('.stack span, .org:not([data-i18n]), .date:not([data-i18n])')]
  .filter(n => TXT.en[n.textContent.trim()]);
textNodes.forEach(n => n.dataset.fr = n.textContent.trim());
const frTitle = document.title;

function setLang(l) {
  nodes.forEach(n => { n.textContent = (l !== 'fr' && T[l][n.dataset.i18n]) || n.dataset.fr; });
  htmlNodes.forEach(n => { n.innerHTML = (l !== 'fr' && T[l][n.dataset.i18nHtml]) || n.dataset.frHtml; });
  textNodes.forEach(n => { n.textContent = (l !== 'fr' && TXT[l][n.dataset.fr]) || n.dataset.fr; });
  document.title = l === 'fr' ? frTitle : T[l].title;
  document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

let start = '';
try { start = localStorage.getItem('lang') || ''; } catch (e) {}
if (!start) start = (navigator.language || 'fr').slice(0, 2);
setLang(T[start] ? start : 'fr');

/* ---------- CV : langue du PDF ---------- */
const cvLink = document.getElementById('cv-link');
document.querySelectorAll('.cv-lang button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.cv-lang button').forEach(x => x.setAttribute('aria-pressed', x === b));
  cvLink.href = 'CV_Raphael_Beduneau_(' + b.dataset.cv + ').pdf';
}));

/* ---------- Apparition douce ---------- */
/* .duo > section > * : les sections Profil et Formations sont dans .duo */
const revealEls = document.querySelectorAll('.hero > *, main > section > *, main > .duo > section > *');
revealEls.forEach(el => el.classList.add('reveal'));
const rio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); rio.unobserve(e.target); }
  });
}, { threshold: 0.06 });
revealEls.forEach(el => rio.observe(el));