"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  CarFront,
  ChevronLeft,
  ChevronRight,
  CircleX,
  CheckCircle2,
  Clock3,
  Globe,
  HeartHandshake,
  House,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound
} from "lucide-react"

import { useEffect, useMemo, useState } from "react"

import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation"
import { Button } from "@/components/ui/button"

type Lang = "es" | "en" | "ca" | "it"

const copy: Record<
  Lang,
  {
    nav: { about: string; services: string; gallery: string; where: string; contact: string }
    badge: string
    title: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    langLabel: string
    whatsappShort: string
    whoTitle: string
    whoHeading: string
    whoBody: string
    whoMeta: string
    whyTitle: string
    values: string[]
    serviceTitle: string
    serviceHeading: string
    serviceBody: string
    serviceCards: string[]
    clinicalTitle: string
    clinicalBody: string
    clinicalPoints: string[]
    certTitle: string
    certBody: string
    certItems: string[]
    galleryTitle: string
    galleryBody: string
    galleryNav: string
    galleryEmpty: string
    galleryOpen: string
    galleryAlt: string
    whereTitle: string
    whereBody: string
    ownMobility: string
    trustTitle: string
    trustBody: string
    localHuman: string
    contactTitle: string
    contactHeading: string
    contactBody: string
    contactWhatsapp: string
    contactCall: string
    modalClose: string
    modalPrev: string
    modalNext: string
    modalAlt: string
    footer: string
  }
> = {
  es: {
    nav: { about: "Quien soy", services: "Servicios", gallery: "Galeria", where: "Zona", contact: "Contacto" },
    badge: "Acompanamiento humano en Resistencia, Chaco",
    title: "Melisa cuida con presencia, paciencia y compromiso real",
    subtitle:
      "Melisa esta buscando trabajo como cuidadora de personas mayores o ninera, brindando acompanamiento en casa, en consultas medicas y en momentos importantes.",
    ctaPrimary: "Escribir por WhatsApp",
    ctaSecondary: "Ver servicios",
    langLabel: "Idioma",
    whatsappShort: "WhatsApp",
    whoTitle: "Quien es Melisa",
    whoHeading: "Una persona de confianza para tu familia",
    whoBody:
      "Melisa es cuidadora y paramedico, cercana y responsable, con experiencia concreta en acompanamiento de personas mayores y asistencia en salud. Ademas, es madre de 2 hijos.",
    whoMeta: "Profesional en Emergencias Medicas (Paramedico) - Instituto FICDE (AAPA)",
    whyTitle: "Como trabaja",
    values: [
      "Escucha activa y trato calido",
      "Actitud practica en situaciones delicadas",
      "Responsabilidad con horarios y rutinas",
      "Apoyo personalizado para cada familia",
      "Movilidad propia para traslados"
    ],
    serviceTitle: "Servicios principales",
    serviceHeading: "Acompanamiento integral, cercano y flexible",
    serviceBody: "Cada acompanamiento se adapta al estado de salud, rutina y necesidades reales.",
    serviceCards: [
      "Compania en casa y apoyo diario",
      "Acompanamiento a consultas y estudios",
      "Traslado de pacientes y ninos con movilidad propia",
      "Apoyo durante tratamientos y recuperaciones",
      "Acompanamiento por horas o segun necesidad",
      "Contencion para familias en momentos sensibles"
    ],
    clinicalTitle: "Capacidades en salud y emergencias",
    clinicalBody:
      "Formacion especifica para actuar con criterio y acompanar de forma segura en situaciones de cuidado y urgencia.",
    clinicalPoints: [
      "Capacitacion en nefrologia y hemodialisis",
      "Control de sangrado y hemorragias masivas",
      "Soporte vital en trauma prehospitalario",
      "Manejo avanzado de vias aereas y atencion respiratoria",
      "Actuacion en desastres y emergencias prehospitalarias",
      "Practicas de vacunacion, hisopados y PCR"
    ],
    certTitle: "Certificaciones destacadas",
    certBody: "Formacion acreditada en areas clave de cuidado, trauma y emergencias.",
    certItems: [
      "Paramedico - Instituto FICDE con aval de AAPA (2024)",
      "3er Congreso Internacional de Emergencias Medicas Prehospitalarias y Rescate",
      "Control de sangrado y hemorragias masivas",
      "Master Class de Crush Syndrome (Sindrome de aplastamiento)",
      "Seminario de vacunacion, hisopados y PCR",
      "Capacitacion en Nefrologia y Hemodialisis"
    ],
    galleryTitle: "Conocela un poco mas",
    galleryBody: "Un vistazo cercano para que las familias sepan con quien van a contar.",
    galleryNav: "Navegador de fotos",
    galleryEmpty: "Agrega fotos en public/fotosmelisa y apareceran automaticamente aqui.",
    galleryOpen: "Abrir foto",
    galleryAlt: "Melisa cuidando - foto",
    whereTitle: "Donde trabaja",
    whereBody:
      "Base en Resistencia, Chaco, con disponibilidad laboral y posibilidad de desplazamiento a zonas cercanas segun necesidad.",
    ownMobility: "Movilidad propia",
    trustTitle: "Confianza que se nota desde el primer contacto",
    trustBody:
      "La prioridad es que la persona mayor se sienta respetada y que la familia tenga tranquilidad real.",
    localHuman: "Servicio local y humano",
    contactTitle: "Contacto rapido",
    contactHeading: "Hablemos de tu situacion",
    contactBody: "Contacto directo por WhatsApp o llamada telefonica.",
    contactWhatsapp: "Escribir por WhatsApp",
    contactCall: "Llamar ahora",
    modalClose: "Cerrar vista completa",
    modalPrev: "Foto anterior",
    modalNext: "Foto siguiente",
    modalAlt: "Vista completa Melisa",
    footer: "Melisa Cuida - Acompanamiento en Resistencia, Chaco"
  },
  en: {
    nav: { about: "About", services: "Services", gallery: "Gallery", where: "Area", contact: "Contact" },
    badge: "Human care support in Resistencia, Chaco",
    title: "Melisa provides care with presence, patience and commitment",
    subtitle:
      "Melisa is currently looking for work as an elderly caregiver or nanny, providing support at home, medical visits and key life moments.",
    ctaPrimary: "Message on WhatsApp",
    ctaSecondary: "See services",
    langLabel: "Language",
    whatsappShort: "WhatsApp",
    whoTitle: "Who is Melisa",
    whoMeta: "Medical Emergencies Professional (Paramedic) - FICDE Institute (AAPA)",
    whoHeading: "A trusted person for your family",
    whoBody:
      "Melisa is a caregiver and paramedic, warm and reliable, with real experience supporting older adults and health assistance. She is also a mother of two children.",
    whyTitle: "How she works",
    values: [
      "Empathy and active listening",
      "Practical mindset in delicate situations",
      "Reliable routines and punctuality",
      "Personalized care for each family",
      "Own transportation for transfers"
    ],
    serviceTitle: "Core services",
    serviceHeading: "Comprehensive, warm and flexible support",
    serviceBody: "Support is tailored to health condition, routine and family needs.",
    serviceCards: [
      "Home companionship and daily support",
      "Medical appointments accompaniment",
      "Patient and child transportation with own vehicle",
      "Support during treatments and recovery",
      "Hourly or flexible care plans",
      "Family support during sensitive moments"
    ],
    clinicalTitle: "Health and emergency capabilities",
    clinicalBody:
      "Specific training to act with clear judgment and provide safe support in care and urgent situations.",
    clinicalPoints: [
      "Training in nephrology and hemodialysis",
      "Bleeding and massive hemorrhage control",
      "Prehospital trauma life support",
      "Advanced airway management and respiratory care",
      "Disaster response and prehospital emergencies",
      "Vaccination, swab and PCR practice"
    ],
    certTitle: "Highlighted certifications",
    certBody: "Accredited training in key care, trauma and emergency areas.",
    certItems: [
      "Paramedic - FICDE Institute with AAPA endorsement (2024)",
      "3rd International Congress on Prehospital Medical Emergencies and Rescue",
      "Bleeding and massive hemorrhage control",
      "Crush Syndrome Master Class",
      "Vaccination, swab and PCR seminar",
      "Nephrology and hemodialysis training"
    ],
    galleryTitle: "Get to know Melisa",
    galleryBody: "A close visual view to help families feel confident from the start.",
    galleryNav: "Photo navigator",
    galleryEmpty: "Add photos to public/fotosmelisa and they will appear here automatically.",
    galleryOpen: "Open photo",
    galleryAlt: "Melisa caregiving - photo",
    whereTitle: "Service area",
    whereBody: "Based in Resistencia, Chaco, with nearby travel options depending on schedule.",
    
    ownMobility: "Own transportation",
    trustTitle: "Trust from the very first conversation",
    trustBody: "The goal is dignity for the older adult and peace of mind for the family.",
    localHuman: "Local and human-centered service",
    contactTitle: "Quick contact",
    contactHeading: "Let us talk about your situation",
    contactBody: "Direct contact by WhatsApp or phone call.",
    contactWhatsapp: "Message on WhatsApp",
    contactCall: "Call now",
    modalClose: "Close full view",
    modalPrev: "Previous photo",
    modalNext: "Next photo",
    modalAlt: "Melisa full view",
    footer: "Melisa Cuida - Care support in Resistencia, Chaco"
  },
  ca: {
    nav: { about: "Qui soc", services: "Serveis", gallery: "Galeria", where: "Zona", contact: "Contacte" },
    badge: "Acompanyament huma a Resistencia, Chaco",
    title: "Melisa cuida amb presencia, paciencia i compromis",
    subtitle:
      "Melisa esta buscant feina com a cuidadora de persones grans o cangur, amb suport a casa, visites mediques i moments importants.",
    ctaPrimary: "Escriure per WhatsApp",
    ctaSecondary: "Veure serveis",
    langLabel: "Idioma",
    whatsappShort: "WhatsApp",
    whoTitle: "Qui es Melisa",
    whoMeta: "Professional en Emergencies Mediques (Paramedic) - Institut FICDE (AAPA)",
    whoHeading: "Una persona de confianca per a la teva familia",
    whoBody:
      "Melisa es cuidadora i paramedic, propera i responsable, amb experiencia real en persones grans i assistencia en salut. A mes, es mare de 2 fills.",
    whyTitle: "Com treballa",
    values: [
      "Escolta activa i tracte huma",
      "Actitud practica en moments delicats",
      "Responsabilitat amb horaris i rutines",
      "Suport personalitzat per a cada familia",
      "Mobilitat propia per a trasllats"
    ],
    serviceTitle: "Serveis principals",
    serviceHeading: "Acompanyament integral, proper i flexible",
    serviceBody: "Cada acompanyament s'adapta a la salut, la rutina i les necessitats reals.",
    serviceCards: [
      "Companyia a casa i ajuda diaria",
      "Acompanyament a consultes mediques",
      "Trasllat de pacients i infants amb mobilitat propia",
      "Suport durant tractaments i recuperacio",
      "Servei per hores o flexible",
      "Contencio per a families en moments sensibles"
    ],
    clinicalTitle: "Capacitats en salut i emergencies",
    clinicalBody:
      "Formacio especifica per actuar amb criteri i oferir suport segur en situacions de cura i urgencia.",
    clinicalPoints: [
      "Capacitacio en nefrologia i hemodialisi",
      "Control de sagnat i hemorràgies massives",
      "Suport vital en trauma prehospitalari",
      "Maneig avancat de vies aeries i atencio respiratoria",
      "Actuacio en desastres i emergencies prehospitalaries",
      "Practiques de vacunacio, hisopats i PCR"
    ],
    certTitle: "Certificacions destacades",
    certBody: "Formacio acreditada en arees clau de cura, trauma i emergencies.",
    certItems: [
      "Paramedic - Institut FICDE amb aval AAPA (2024)",
      "3r Congres Internacional d'Emergencies Mediques Prehospitalaries i Rescat",
      "Control de sagnat i hemorràgies massives",
      "Master Class de Crush Syndrome",
      "Seminari de vacunacio, hisopats i PCR",
      "Capacitacio en Nefrologia i Hemodialisi"
    ],
    galleryTitle: "Coneix-la una mica mes",
    galleryBody: "Una mirada propera per generar confianca des del primer moment.",
    galleryNav: "Navegador de fotos",
    galleryEmpty: "Afegeix fotos a public/fotosmelisa i apareixeran automaticament aqui.",
    galleryOpen: "Obrir foto",
    galleryAlt: "Melisa cuidant - foto",
    whereTitle: "On treballa",
    whereBody: "Base a Resistencia, Chaco, amb disponibilitat laboral i desplacament proper segons necessitat.",
    ownMobility: "Mobilitat propia",
    trustTitle: "Confianca des del primer contacte",
    trustBody: "La prioritat es la dignitat de la persona gran i la tranquilitat de la familia.",
    localHuman: "Servei local i huma",
    contactTitle: "Contacte rapid",
    contactHeading: "Parlem de la teva situacio",
    contactBody: "Contacte directe per WhatsApp o trucada telefonica.",
    contactWhatsapp: "Escriure per WhatsApp",
    contactCall: "Trucar ara",
    modalClose: "Tancar vista completa",
    modalPrev: "Foto anterior",
    modalNext: "Foto seguent",
    modalAlt: "Vista completa Melisa",
    footer: "Melisa Cuida - Acompanyament a Resistencia, Chaco"
  },
  it: {
    nav: { about: "Chi sono", services: "Servizi", gallery: "Galleria", where: "Zona", contact: "Contatto" },
    badge: "Assistenza umana a Resistencia, Chaco",
    title: "Melisa si prende cura con presenza, pazienza e impegno",
    subtitle:
      "Melisa e attualmente alla ricerca di lavoro come assistente per anziani o babysitter, con supporto a casa, visite mediche e momenti importanti.",
    ctaPrimary: "Scrivi su WhatsApp",
    ctaSecondary: "Vedi servizi",
    langLabel: "Lingua",
    whatsappShort: "WhatsApp",
    whoTitle: "Chi e Melisa",
    whoMeta: "Professionista in Emergenze Mediche (Paramedico) - Istituto FICDE (AAPA)",
    whoHeading: "Una persona di fiducia per la tua famiglia",
    whoBody:
      "Melisa e caregiver e paramedico, affidabile e vicina, con esperienza reale nell'assistenza agli anziani e supporto sanitario. E anche madre di 2 figli.",
    whyTitle: "Come lavora",
    values: [
      "Empatia e ascolto attivo",
      "Approccio pratico nei momenti delicati",
      "Responsabilita con orari e routine",
      "Supporto personalizzato per ogni famiglia",
      "Auto propria per gli spostamenti"
    ],
    serviceTitle: "Servizi principali",
    serviceHeading: "Supporto completo, vicino e flessibile",
    serviceBody: "Ogni supporto viene adattato a salute, routine e necessita reali.",
    serviceCards: [
      "Compagnia in casa e supporto quotidiano",
      "Accompagnamento a visite mediche",
      "Trasporto di pazienti e bambini con auto propria",
      "Supporto durante trattamenti e recupero",
      "Servizi a ore o flessibili",
      "Supporto alle famiglie nei momenti sensibili"
    ],
    clinicalTitle: "Competenze in salute ed emergenze",
    clinicalBody:
      "Formazione specifica per agire con criterio e offrire supporto sicuro nelle situazioni di assistenza e urgenza.",
    clinicalPoints: [
      "Formazione in nefrologia ed emodialisi",
      "Controllo del sanguinamento e delle emorragie massive",
      "Supporto vitale nel trauma preospedaliero",
      "Gestione avanzata delle vie aeree e assistenza respiratoria",
      "Intervento in disastri ed emergenze preospedaliere",
      "Pratiche di vaccinazione, tamponi e PCR"
    ],
    certTitle: "Certificazioni principali",
    certBody: "Formazione accreditata nelle aree chiave di assistenza, trauma ed emergenza.",
    certItems: [
      "Paramedico - Istituto FICDE con riconoscimento AAPA (2024)",
      "3 Congresso Internazionale di Emergenze Mediche Preospedaliere e Soccorso",
      "Controllo del sanguinamento e delle emorragie massive",
      "Master Class su Crush Syndrome",
      "Seminario su vaccinazione, tamponi e PCR",
      "Formazione in Nefrologia ed Emodialisi"
    ],
    galleryTitle: "Conosci Melisa",
    galleryBody: "Uno sguardo vicino per creare fiducia sin dal primo contatto.",
    galleryNav: "Navigatore foto",
    galleryEmpty: "Aggiungi foto in public/fotosmelisa e appariranno qui automaticamente.",
    galleryOpen: "Apri foto",
    galleryAlt: "Melisa assistenza - foto",
    whereTitle: "Dove lavora",
    whereBody: "Base a Resistencia, Chaco, con disponibilita lavorativa e spostamenti nelle zone vicine secondo necessità.",
    ownMobility: "Auto propria",
    trustTitle: "Fiducia fin dal primo contatto",
    trustBody: "Obiettivo: dignita per la persona anziana e serenita per la famiglia.",
    localHuman: "Servizio locale e umano",
    contactTitle: "Contatto rapido",
    contactHeading: "Parliamo della tua situazione",
    contactBody: "Contatto diretto via WhatsApp o chiamata telefonica.",
    contactWhatsapp: "Scrivi su WhatsApp",
    contactCall: "Chiama ora",
    modalClose: "Chiudi vista completa",
    modalPrev: "Foto precedente",
    modalNext: "Foto successiva",
    modalAlt: "Vista completa Melisa",
    footer: "Melisa Cuida - Assistenza a Resistencia, Chaco"
  }
}

const whatsappHref =
  "https://wa.me/5493624052446?text=Hola%20Melisa%2C%20me%20gustaria%20consultarte%20por%20acompanamiento."

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const fallbackGalleryImages: string[] = []

export function MelisaLandingPage() {
  const [lang, setLang] = useState<Lang>("es")
  const [galleryImages, setGalleryImages] = useState<string[]>(fallbackGalleryImages)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const t = useMemo(() => copy[lang], [lang])

  useEffect(() => {
    let isMounted = true
    const loadGallery = async () => {
      try {
        const response = await fetch("/api/gallery")
        if (!response.ok) return
        const data = (await response.json()) as { images?: string[] }
        if (isMounted && data.images && data.images.length > 0) {
          setGalleryImages(data.images)
        }
      } catch {
        // Keep fallback images when API is unavailable.
      }
    }

    void loadGallery()

    return () => {
      isMounted = false
    }
  }, [])

  const goPrev = () => {
    if (selectedImage === null || galleryImages.length === 0) return
    setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1)
  }

  const goNext = () => {
    if (selectedImage === null || galleryImages.length === 0) return
    setSelectedImage((selectedImage + 1) % galleryImages.length)
  }

  return (
    <div className="min-h-screen text-foreground" style={{ fontFamily: "var(--font-body)" }}>
      <BackgroundGradientAnimation
        interactive={false}
        containerClassName="min-h-screen w-full"
        className="relative z-10"
        gradientBackgroundStart="rgb(255, 232, 246)"
        gradientBackgroundEnd="rgb(224, 239, 255)"
        firstColor="255, 94, 181"
        secondColor="255, 120, 214"
        thirdColor="120, 204, 255"
        fourthColor="255, 160, 122"
        fifthColor="255, 205, 96"
        pointerColor="255, 84, 180"
        size="95%"
        blendingValue="hard-light"
      >
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/70 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <p className="text-lg font-semibold tracking-wide" style={{ fontFamily: "var(--font-title)" }}>
            Melisa Frencia
          </p>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            <a href="#about" className="hover:text-primary">
              {t.nav.about}
            </a>
            <a href="#services" className="hover:text-primary">
              {t.nav.services}
            </a>
            <a href="#gallery" className="hover:text-primary">
              {t.nav.gallery}
            </a>
            <a href="#where" className="hover:text-primary">
              {t.nav.where}
            </a>
            <a href="#contact" className="hover:text-primary">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="lang-switcher">
              {t.langLabel}
            </label>
            <select
              id="lang-switcher"
              value={lang}
              onChange={(event) => setLang(event.target.value as Lang)}
              className="h-9 rounded-xl border border-border/80 bg-background px-2 text-xs font-semibold text-foreground outline-none"
            >
              <option value="es">ES</option>
              <option value="en">EN</option>
              <option value="ca">CA</option>
              <option value="it">IT</option>
            </select>

            <Button asChild size="sm" className="gap-2">
              <Link href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> {t.whatsappShort}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
          <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-24">
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="overflow-hidden rounded-3xl border border-border/70 bg-background/75 p-7 shadow-[0_20px_60px_-35px_rgba(120,80,40,0.45)] backdrop-blur md:p-10"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-semibold text-muted-foreground">
                <HeartHandshake className="h-4 w-4 text-primary" /> {t.badge}
              </p>
              <h1
                className="mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl md:text-6xl"
                style={{ fontFamily: "var(--font-title)" }}
              >
                {t.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">{t.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2">
                  <Link href={whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t.ctaPrimary}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#services">{t.ctaSecondary}</a>
                </Button>
              </div>
            </motion.div>
          </section>

        <section id="about" className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <motion.article
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-[#fff9ee] p-7"
          >
            <p className="mb-2 text-sm font-semibold text-primary">{t.whoTitle}</p>
            <h2 className="text-3xl" style={{ fontFamily: "var(--font-title)" }}>
              {t.whoHeading}
            </h2>
            <p className="mt-4 text-muted-foreground">{t.whoBody}</p>
            <p className="mt-3 text-sm font-semibold text-primary/90">{t.whoMeta}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span className="rounded-full border border-border/70 px-3 py-1">Resistencia, Chaco</span>
              <span className="rounded-full border border-border/70 px-3 py-1">+54 9 362 405-2446</span>
            </div>
          </motion.article>

          <motion.article
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-[#eff8ef] p-7"
          >
            <p className="mb-2 text-sm font-semibold text-primary">{t.whyTitle}</p>
            <ul className="space-y-3">
              {t.values.map((value) => (
                <li key={value} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </section>

        <section id="services" className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 md:pb-20">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-background p-7"
          >
            <p className="text-sm font-semibold text-primary">{t.serviceTitle}</p>
            <h3 className="mt-2 text-3xl" style={{ fontFamily: "var(--font-title)" }}>
              {t.serviceHeading}
            </h3>
            <p className="mt-3 text-muted-foreground">{t.serviceBody}</p>

            <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {[
                House,
                Stethoscope,
                CarFront,
                Clock3,
                UserRound,
                ShieldCheck
              ].map((Icon, i) => (
                <motion.article
                  key={t.serviceCards[i]}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-border/70 bg-[#fffdf8] p-4"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm">{t.serviceCards[i]}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border/70 bg-[#fff6fb] p-5">
              <p className="text-sm font-semibold text-primary">{t.clinicalTitle}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t.clinicalBody}</p>
              <ul className="mt-4 grid gap-2 md:grid-cols-2">
                {t.clinicalPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-border/70 bg-[#fff1f9] p-5">
              <p className="text-sm font-semibold text-primary">{t.certTitle}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t.certBody}</p>
              <div className="mt-4 grid gap-2 md:grid-cols-2">
                {t.certItems.map((item) => (
                  <p key={item} className="rounded-xl border border-border/60 bg-background/70 px-3 py-2 text-sm">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section id="gallery" className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 md:pb-20">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-[#fef8ee] p-7"
          >
            <p className="text-sm font-semibold text-primary">{t.galleryTitle}</p>
            <p className="mt-2 max-w-2xl text-muted-foreground">{t.galleryBody}</p>

            {galleryImages.length > 0 ? (
              <div>
                <p className="mt-4 text-sm text-muted-foreground">{t.galleryNav}</p>
                <div className="mt-4 columns-2 gap-3 md:columns-3 lg:columns-4">
                  {galleryImages.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border/70 bg-background p-1 text-left shadow-sm transition-transform duration-300 hover:-translate-y-1"
                      aria-label={`${t.galleryOpen} ${index + 1}`}
                    >
                      <Image
                        src={image}
                        alt={`${t.galleryAlt} ${index + 1}`}
                        width={900}
                        height={1100}
                        className="h-auto w-full rounded-xl bg-[#f8f2e8] object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-4 rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-muted-foreground">
                {t.galleryEmpty}
              </p>
            )}
          </motion.div>
        </section>

        <section id="where" className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-14 sm:px-6 md:grid-cols-2 md:pb-20">
          <motion.article
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-[#f9f1e7] p-7"
          >
            <p className="text-sm font-semibold text-primary">{t.whereTitle}</p>
            <p className="mt-3 text-muted-foreground">{t.whereBody}</p>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Resistencia, Chaco
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> +54 9 362 405-2446
              </p>
              <p className="flex items-center gap-2">
                <CarFront className="h-4 w-4 text-primary" /> {t.ownMobility}
              </p>
            </div>
          </motion.article>

          <motion.article
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-[#eef5fa] p-7"
          >
            <p className="text-sm font-semibold text-primary">{t.trustTitle}</p>
            <p className="mt-3 text-muted-foreground">{t.trustBody}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-1 text-xs">
                <Languages className="h-4 w-4 text-primary" /> ES / EN / CA / IT
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-1 text-xs">
                <Globe className="h-4 w-4 text-primary" /> {t.localHuman}
              </span>
            </div>
          </motion.article>
        </section>

        <section id="contact" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-border/75 bg-background p-7"
          >
            <article>
              <p className="text-sm font-semibold text-primary">{t.contactTitle}</p>
              <h4 className="mt-2 text-3xl" style={{ fontFamily: "var(--font-title)" }}>
                {t.contactHeading}
              </h4>
              <p className="mt-3 text-muted-foreground">{t.contactBody}</p>
              <Button asChild className="mt-6 gap-2">
                <Link href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> {t.contactWhatsapp}
                </Link>
              </Button>
              <Button asChild variant="outline" className="mt-3 gap-2">
                <Link href="tel:+5493624052446">
                  <Phone className="h-4 w-4" /> {t.contactCall}
                </Link>
              </Button>
            </article>
          </motion.div>
        </section>
      </main>

      {selectedImage !== null && galleryImages[selectedImage] ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/50 p-2 text-white"
            aria-label={t.modalClose}
          >
            <CircleX className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/50 p-2 text-white"
            aria-label={t.modalPrev}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="relative w-full max-w-5xl rounded-2xl border border-white/20 bg-black/40 p-2">
            <Image
              src={galleryImages[selectedImage]}
              alt={`${t.modalAlt} ${selectedImage + 1}`}
              width={1800}
              height={1800}
              className="max-h-[82vh] w-full rounded-xl object-contain"
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/50 p-2 text-white"
            aria-label={t.modalNext}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      ) : null}

      <footer className="border-t border-border/75 px-4 py-6 text-center text-sm text-muted-foreground sm:px-6">
        {t.footer}
      </footer>
      </BackgroundGradientAnimation>
    </div>
  )
}
