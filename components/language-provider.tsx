"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type Language = "fr" | "en"

export const translations = {
    fr: {
        hero: {
            title: "SPIRITUAL GRAVITY CENTER CHURCH",
            subtitle: "",
            description: "SGCC est une église chrétienne qui prêche la Parole de Dieu au Burundi et dans le monde entier pour que les âmes soient sauvées.",
            secondary: "Jésus-Christ est le Centre de Gravité"
        },
        about: {
            intro: "SGCC est une église chrétienne qui prêche la Parole de Dieu au Burundi et dans le monde entier pour que les âmes soient sauvées.",
            meaning: "Le centre de gravité spirituel est le point où différentes forces se rencontrent pour permettre à un corps de se tenir en équilibre.",
            christ: "le centre de gravité c'est Jésus-Christ. ",
            christDescription: "Il est l’origine et la subsistance de toute chose.",
            verse: "Colossiens 1:16-17",
            governingBodies: {
                title: "ORGANES DIRIGEANTES / ORGANIGRAMME",
                items: [
                    "L'Assemblée Générale",
                    "Le Conseil Pastoral",
                    "Le Comité Exécutif",
                    "Le Conseil d’arbitrage",
                    "Les Départements"
                ]
            }
        },
        missionTitle: "NOTRE MISSION",
        mission: "Révéler Jésus-Christ et ses œuvres accomplies",
        visionTitle: "NOTRE VISION",
        vision: "Toute personne née de nouveau en Jésus-Christ mène une vie spirituelle et physique équilibrée",
        verse: "Jean 10:10, Jacques 1:17",
        values: [
            {
                title: "Sainteté et Obéissance",
                description: "« La Sainteté et l'obéissance, c'est vivre selon la parole de Dieu. Nous sommes convaincus que la sainteté et l'obéissance n'est pas une norme, mais un mode de vie qui reflète le caractère du Christ ».",
                verse: "1 Pierre 1:15-16"
            },
            {
                title: "Prospérité",
                description: "« La véritable prospérité vient de Jésus-Christ. Une vie abondante dans les dimensions spirituelle, physique, émotionnelle financière constitue un héritage de toute personne-née de nouveau ».",
                verse: "Jean 10:10, 3 Jean 1:2"
            },
            {
                title: "Communion",
                description: "« Bâtir une relation individuelle avec Dieu et une relation entre les fidèles. La communion fraternelle demeure un principe de l'église, où la richesse est partagée et les fardeaux sont allégés ».",
                verse: "Actes des Apôtres 2:42"
            }
        ],
        foundation: "Bienvenue à",
        foundationDescription: "Chaque pas que nous faisons est ancré dans notre engagement à révéler le Christ et à aider les croyants à mener une vie équilibrée et pleine de sens",
        purpose: {
            title: "NOS OBJECTIFS",
            main: "« Etre une lueur d'espoir au Burundi et au-delà, guidant les âmes vers le centre de toute chose : Jésus-Christ »",
            evangelism: [
                "Réalisation des croisades d’évangélisation en milieu public",
                "Ouverture des branches SGCC",
                "Construction du temple",
                "Création d’une station Radio-Télévision"
            ],
            social: [
                "Réalisation des actions de bienfaisance aux gens les plus démunis se trouvant dans les hôpitaux, les prisons, les orphelinats, les foyers pour les personnes âgées",
                "Création des écoles, des hôpitaux",
                "Ouverture d’Orphelinat et Foyer pour personnes âgées",
                "Création d’un centre d’écoute pour un accompagnement spirituel et psychologique",
                "Projet de réinsertion familiale des enfants de la rue",
                "Projet d’encadrement et de réinsertion socio-professionnelle des prostitués",
                "Création des activités génératrices de revenues"
            ]
        },
        activities: {
            evangelism: [
                "Culte dominical",
                "Croisades",
                "40 jours de jeûne et prière",
                "Baptêmes",
                "Retraites des jeunes"
            ],
            social: [
                "Dons aux indigents",
                "Visites hospitalières",
                "Soutien aux enfants de la rue",
                "Actions de Noël"
            ]
        },
        contact: {
            hero: {
                badge: "Contactez-nous",
                title: "Entrez en",
                accent: "Contact",
                description: "Nous serions ravis de vous entendre. Que vous ayez des questions, besoin de prière ou que vous souhaitiez nous rendre visite, contactez-nous."
            },
            form: {
                title: "Envoyez-nous un message",
                firstName: "Prénom",
                lastName: "Nom",
                email: "Adresse Email",
                phone: "Numéro de Téléphone (Optionnel)",
                subject: "Sujet",
                message: "Message",
                placeholderSubject: "Comment pouvons-nous vous aider ?",
                placeholderMessage: "Dites-nous en plus sur votre demande...",
                send: "Envoyer le message",
                sending: "Envoi en cours...",
                sent: "Message Envoyé",
                success: "Message envoyé avec succès ! Nous vous répondrons bientôt."
            },
            info: {
                title: "Informations de Contact",
                address: "Adresse",
                phone: "Téléphone",
                email: "Email",
                hours: "Heures d'ouverture",
                monFri: "Lundi - Vendredi: 8:00 - 17:00",
                sat: "Samedi: 9:00 - 12:00",
                connect: "Suivez-nous",
                findUs: "Retrouvez-nous à Bujumbura"
            },
            prayer: {
                title: "Besoin de Prière ?",
                description: "Notre équipe de prière est prête à se tenir à vos côtés. Partagez vos requêtes et laissez-nous intercéder pour vous. Vous n'êtes pas seul.",
                confidential: "Toutes les requêtes de prière restent confidentielles."
            }
        },
        organigram: {
            title: "Organes Dirigeantes",
            items: [
                "Assemblée Générale",
                "Conseil",
                "Comité Exécutif",
                "Conseil d’arbitrage"
            ],
            departmentsTitle: "Départements",
            departments: [
                "Chorale",
                "Social",
                "Protocole & Sécurité",
                "Jeunesse",
                "Mamans & Jeunes Filles",
                "Hygiène",
                "Media",
                "Finances",
                "Sunday School",
                "Intercession"
            ]
        },
        events: {
            badge: "Événements & Annonces",
            title: "Événements",
            accent: "à Venir",
            description: "Restez connecté avec ce qui se passe à SGCC. Trouvez des événements qui inspirent, élèvent et rassemblent notre communauté.",
            filter: "Filtrer Par :",
            all: "Tous les Événements",
            featured: "Événements à la une",
            upcoming: "Tous les Événements à Venir",
            details: "Détails",
            learnMore: "En savoir plus",
            noEvents: "Aucun événement trouvé dans cette catégorie. Revenez bientôt !",
            cta: {
                title: "Ne manquez jamais un événement",
                description: "Restez informé des derniers événements et annonces de SGCC. Connectez-vous avec nous pour recevoir des mises à jour.",
                getUpdates: "Recevoir les mises à jour",
                viewSchedule: "Voir le calendrier"
            }
        },
        gallery: {
            badge: "Notre Voyage Visuel",
            title: "Galerie",
            description: "Visitez en images les moments forts de nos activités.",
            search: "Rechercher des photos...",
            all: "Tout",
            worship: "Adoration",
            evangelization: "Évangélisation",
            community: "Communauté",
            youth: "Jeunesse",
            noMoments: "Aucun moment trouvé",
            developing: "Développement des photos..."
        }
    },
    en: {
        hero: {
            title: "SPIRITUAL GRAVITY CENTER CHURCH",
            subtitle: "",
            description: "SGCC is a Christian church that preaches the Word of God in Burundi and worldwide so that souls may be saved.",
            secondary: "Jesus Christ is the Center of Gravity"
        },
        about: {
            intro: "SGCC is a Christian church that preaches the Word of God in Burundi and worldwide so that souls may be saved.",
            meaning: "The spiritual center of gravity is the point where different forces meet to keep a body in balance.",
            christ: "The center of gravity is Jesus Christ. He is the origin and sustainer of all things.",
            christDescription: "He is the beginning and the end, the sustainer of all existence.",
            verse: "Colossians 1:16-17",
            governingBodies: {
                title: "GOVERNING BODIES / ORGANIZATIONAL CHART",
                items: [
                    "The General Assembly",
                    "The Pastoral Council",
                    "The Executive Committee",
                    "The Arbitration Council",
                    "The Departments"
                ]
            }
        },
        missionTitle: "OUR MISSION",
        mission: "Revealing Jesus Christ and His accomplished works",
        visionTitle: "OUR VISION",
        vision: "Every born-again person lives a balanced spiritual and physical life",
        verse: "John 10:10, James 1:17",
        values: [
            {
                title: "Holiness and Obedience",
                description: "\"Holiness and obedience mean living according to the word of God. We are convinced that holiness and obedience are not just a standard, but a way of life that reflects the character of Christ.\"",
                verse: "1 Peter 1:15-16"
            },
            {
                title: "Prosperity",
                description: "\"True prosperity comes from Jesus Christ. An abundant life in spiritual, physical, emotional, and financial dimensions is the heritage of every born-again person.\"",
                verse: "John 10:10, 3 John 1:2"
            },
            {
                title: "Fellowship",
                description: "\"Building an individual relationship with God and a relationship among the faithful. Fraternal communion remains a principle of the church, where wealth is shared and burdens are lightened.\"",
                verse: "Acts of the Apostles 2:42"
            }
        ],
        foundation: "Welcome to",
        foundationDescription: "Every step we take is anchored in our commitment to reveal Christ and help believers live balanced, purposeful lives",
        purpose: {
            title: "OUR OBJECTIVES",
            main: "To be a beacon of hope in Burundi and beyond, guiding souls to the center of all things: Jesus Christ",
            evangelism: [
                "Evangelistic crusades in public places",
                "Opening SGCC branches",
                "Temple construction",
                "Creation of a Radio-TV station"
            ],
            social: [
                "Carrying out charitable actions for the most destitute in hospitals, prisons, orphanages, and homes for the elderly",
                "Creation of schools and hospitals",
                "Opening of orphanages and homes for the elderly",
                "Creation of a listening center for spiritual and psychological accompaniment",
                "Family reintegration project for street children",
                "Supervision and socio-professional reintegration project for prostitutes",
                "Creation of income-generating activities"
            ]
        },
        activities: {
            evangelism: [
                "Sunday services",
                "Crusades",
                "Fasting and prayer",
                "Baptisms",
                "Youth retreats"
            ],
            social: [
                "Donations",
                "Hospital visits",
                "Street children support",
                "Christmas actions"
            ]
        },
        contact: {
            hero: {
                badge: "Contact Us",
                title: "Get in",
                accent: "Touch",
                description: "We'd love to hear from you. Whether you have questions, need prayer, or want to visit, reach out to us."
            },
            form: {
                title: "Send Us a Message",
                firstName: "First Name",
                lastName: "Last Name",
                email: "Email Address",
                phone: "Phone Number (Optional)",
                subject: "Subject",
                message: "Message",
                placeholderSubject: "How can we help you ?",
                placeholderMessage: "Tell us more about your inquiry...",
                send: "Send Message",
                sending: "Sending...",
                sent: "Message Sent",
                success: "Message sent successfully! We'll get back to you soon."
            },
            info: {
                title: "Contact Information",
                address: "Address",
                phone: "Phone",
                email: "Email",
                hours: "Office Hours",
                monFri: "Monday - Friday: 8:00 AM - 5:00 PM",
                sat: "Saturday: 9:00 AM - 12:00 PM",
                connect: "Connect With Us",
                findUs: "Find Us in Bujumbura"
            },
            prayer: {
                title: "Need Prayer?",
                description: "Our prayer team is ready to stand with you. Share your prayer requests and let us intercede on your behalf. You are not alone.",
                confidential: "All prayer requests are kept confidential."
            }
        },
        organigram: {
            title: "Leadership Structure",
            items: [
                "General Assembly",
                "Pastoral Council",
                "Executive Committee",
                "Arbitration Council"
            ],
            departmentsTitle: "Departments",
            departments: [
                "Choir",
                "Hygiene",
                "Protocol & Security",
                "Women & Young Girls",
                "Finance",
                "Youth",
                "Intercession",
                "Sunday School",
                "Media",
                "Social"
            ]
        },
        events: {
            badge: "Events & Announcements",
            title: "Upcoming",
            accent: "Events",
            description: "Stay connected with what's happening at SGCC. Find events that inspire, uplift, and bring our community together.",
            filter: "Filter By:",
            all: "All Events",
            featured: "Featured Events",
            upcoming: "All Upcoming Events",
            details: "Details",
            learnMore: "Learn More",
            noEvents: "No events found in this category. Check back soon!",
            cta: {
                title: "Stay Connected",
                description: "Subscribe to our newsletter to receive updates about upcoming events and church news.",
                getUpdates: "Subscribe",
                viewSchedule: "View Schedule"
            },
            watchLive: "Watch Live"
        },
        gallery: {
            badge: "Our Visual Journey",
            title: "Church Gallery",
            description: "Capturing the moments of faith, community impact, and spiritual growth at SGCC.",
            search: "Search photos...",
            all: "All",
            worship: "Worship",
            evangelization: "Evangelization",
            community: "Community",
            youth: "Youth",
            noMoments: "No moments found",
            developing: "Developing photos..."
        }
    }
}

export type Translations = typeof translations.fr

interface LanguageContextType {
    lang: Language
    setLang: (lang: Language) => void
    t: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>("fr")

    useEffect(() => {
        const saved = localStorage.getItem("lang") as Language
        if (saved === "en" || saved === "fr") {
            setLang(saved)
        }
    }, [])

    const handleSetLang = (newLang: Language) => {
        setLang(newLang)
        localStorage.setItem("lang", newLang)
    }

    return (
        <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t: translations[lang] }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}
