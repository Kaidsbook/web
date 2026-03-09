import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Flex } from '@chakra-ui/react'

import FooterSection from '../components/FooterSection'
import Header from '../components/Header'

import heroImg from '../static/nosotros/nosotros_hero.jpg'
import experienciaImg from '../static/nosotros/nosotros_experiencia.jpg'
import bellezaImg from '../static/nosotros/nosotros_belleza.jpg'
import ideasImg from '../static/nosotros/nosotros_ideas.jpg'
import equipoImg from '../static/nosotros/nosotros_equipo.jpg'

import './Nosotros.css'

/* ===== Fade-in on scroll observer hook ===== */
function useFadeIn(): React.RefObject<HTMLDivElement> {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const node = ref.current
        if (!node) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    node.classList.add('visible')
                }
            },
            { threshold: 0.15 },
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return ref
}

/* ===== Individual Fade-in component ===== */
function FadeIn({
    children,
    delay = 0,
    className = '',
}: {
    children: React.ReactNode
    delay?: number
    className?: string
}) {
    const ref = useFadeIn()
    return (
        <div ref={ref} className={`fade-in-section ${delay ? `delay-${delay}` : ''} ${className}`}>
            {children}
        </div>
    )
}

/* ===== MAIN PAGE COMPONENT ===== */
function Nosotros(): JSX.Element {
    const [t] = useTranslation()
    const navigate = useNavigate()
    const [toggleMenu, setToggleMenu] = useState(false)

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <>
            <Flex direction="column" minHeight="100vh" className="nosotros-page">
                <Header toggleMenu={toggleMenu} setToggleMenu={setToggleMenu} isHome={false} />

                {/* ===== HERO — Kaidsbook Factory ===== */}
                <section
                    className="nosotros-section nosotros-hero"
                    style={{ backgroundImage: `url(${heroImg})` }}
                >
                    <div className="section-content">
                        <FadeIn>
                            <h1 className="nosotros-title-main">{t('nosotros_hero_title')}</h1>
                        </FadeIn>
                        <FadeIn delay={1}>
                            <p className="nosotros-subtitle">{t('nosotros_hero_subtitle')}</p>
                        </FadeIn>
                    </div>
                </section>

                {/* ===== LA EXPERIENCIA KAIDSBOOK ===== */}
                <section
                    className="nosotros-section nosotros-experiencia"
                    style={{ backgroundImage: `url(${experienciaImg})` }}
                >
                    <div className="section-content">
                        <FadeIn>
                            <h2 className="section-title-decorative">{t('nosotros_experiencia_title')}</h2>
                        </FadeIn>
                        <FadeIn delay={1}>
                            <p className="section-text">{t('nosotros_experiencia_text')}</p>
                        </FadeIn>
                    </div>
                </section>

                {/* ===== BELLEZA & CALIDAD ===== */}
                <section
                    className="nosotros-section nosotros-belleza"
                    style={{ backgroundImage: `url(${bellezaImg})` }}
                >
                    <div className="section-content">
                        <FadeIn>
                            <h2 className="section-title-decorative">{t('nosotros_belleza_title')}</h2>
                        </FadeIn>
                        <FadeIn delay={1}>
                            <p className="section-text">{t('nosotros_belleza_text')}</p>
                        </FadeIn>
                    </div>
                </section>

                {/* ===== IDEAS QUE CAEN DEL CIELO — Fundadores ===== */}
                <section
                    className="nosotros-section nosotros-ideas"
                    style={{ backgroundImage: `url(${ideasImg})` }}
                >
                    <div className="section-content">
                        <FadeIn>
                            <h2 className="ideas-title">{t('nosotros_ideas_title')}</h2>
                        </FadeIn>
                        <FadeIn delay={1}>
                            <p className="ideas-text">{t('nosotros_ideas_text')}</p>
                        </FadeIn>
                        <div className="founders-container">
                            <FadeIn delay={2} className="founder-card">
                                <h3>Eloy Gaite | CEO</h3>
                                <p className="founder-country">Argentina</p>
                                <p className="founder-quote">
                                    &ldquo;{t('nosotros_founder1_quote')}&rdquo;
                                </p>
                            </FadeIn>
                            <FadeIn delay={3} className="founder-card" >
                                <h3>Daniel Sotillo | CEO</h3>
                                <p className="founder-country">Venezuela</p>
                                <p className="founder-quote">
                                    &ldquo;{t('nosotros_founder2_quote')}&rdquo;
                                </p>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* ===== EQUIPO DE DESARROLLO IT ===== */}
                <section
                    className="nosotros-section nosotros-equipo"
                    style={{ backgroundImage: `url(${equipoImg})` }}
                >
                    <div className="section-content">
                        <FadeIn>
                            <p className="equipo-pretitle">{t('nosotros_equipo_subtitle')}</p>
                        </FadeIn>
                        <FadeIn delay={1}>
                            <h2 className="equipo-title">{t('nosotros_equipo_title')}</h2>
                        </FadeIn>
                        <FadeIn delay={2}>
                            <p className="equipo-text">{t('nosotros_equipo_text')}</p>
                        </FadeIn>
                        <FadeIn delay={3}>
                            <button
                                className="equipo-cta"
                                onClick={() => navigate('/crear')}
                            >
                                {t('nosotros_equipo_cta')}
                            </button>
                        </FadeIn>
                    </div>
                </section>

                {/* ===== FOOTER ===== */}
                <FooterSection />
            </Flex>
        </>
    )
}

export default Nosotros
