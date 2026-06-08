import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, Building2, Globe, ShieldCheck } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

/* ─── Animated background canvas ───────────────────────────────────────── */
function AnimatedBg() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let id;
        const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
        resize();
        window.addEventListener('resize', resize);

        const dots = Array.from({ length: 80 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            o: Math.random() * 0.4 + 0.1,
        }));

        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            dots.forEach(d => {
                d.x += d.vx; d.y += d.vy;
                if (d.x < 0 || d.x > canvas.width)  d.vx *= -1;
                if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${d.o})`;
                ctx.fill();
            });
            for (let i = 0; i < dots.length; i++)
                for (let j = i + 1; j < dots.length; j++) {
                    const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        ctx.strokeStyle = `rgba(255,255,255,${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            id = requestAnimationFrame(tick);
        };
        tick();
        return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function Welcome({ auth }) {
    const [ready, setReady] = useState(false);
    useEffect(() => { const t = setTimeout(() => setReady(true), 100); return () => clearTimeout(t); }, []);

    return (
        <div className="welcome-root">
            <Head title="Accueil — SREC UGANC" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap');
                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                html, body, #app { height: 100%; overflow: hidden; }

                .welcome-root {
                    height: 100vh;
                    width: 100vw;
                    display: flex;
                    flex-direction: column;
                    font-family: 'Inter', sans-serif;
                    background: #060b18;
                    overflow: hidden;
                    position: relative;
                }

                /* Background Effects */
                .bg-gradient-layer {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, #0a1530 0%, #070f25 50%, #0c1d43 100%);
                    z-index: 0;
                }
                .deco-circle {
                    position: absolute;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1;
                }
                .deco-top {
                    width: 800px; height: 800px;
                    top: -400px; right: -200px;
                    background: radial-gradient(circle, rgba(37,99,235,.15) 0%, transparent 65%);
                }
                .deco-bottom {
                    width: 600px; height: 600px;
                    bottom: -300px; left: -200px;
                    background: radial-gradient(circle, rgba(139,92,246,.1) 0%, transparent 65%);
                }

                /* Header */
                .header {
                    position: relative;
                    z-index: 10;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 24px 48px;
                    animation: fadeSlideDown .6s cubic-bezier(.16,1,.3,1) both;
                }
                .brand {
                    display: flex; align-items: center; gap: 14px;
                }
                .brand-logo {
                    width: 48px; height: 48px; border-radius: 14px;
                    background: linear-gradient(135deg, rgba(59,130,246,.3), rgba(29,78,216,.5));
                    border: 1px solid rgba(59,130,246,.35);
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 900; font-size: 18px; color: #93c5fd;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    box-shadow: 0 0 28px rgba(37,99,235,.25), inset 0 1px 0 rgba(255,255,255,.08);
                }
                .brand-text h1 { color: #f1f5f9; font-size: 16px; font-weight: 700; letter-spacing: -.01em; }
                .brand-text p { color: #64748b; font-size: 12px; font-weight: 500; }

                .nav-btn {
                    padding: 10px 24px;
                    border-radius: 10px;
                    font-size: 13px; font-weight: 600;
                    text-decoration: none;
                    transition: all .2s;
                }
                .btn-login {
                    background: rgba(255,255,255,.05);
                    color: #f1f5f9;
                    border: 1px solid rgba(255,255,255,.1);
                }
                .btn-login:hover {
                    background: rgba(255,255,255,.1);
                    border-color: rgba(255,255,255,.2);
                }
                .btn-dashboard {
                    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
                    color: white;
                    box-shadow: 0 4px 20px rgba(37,99,235,.4);
                }
                .btn-dashboard:hover {
                    box-shadow: 0 8px 28px rgba(37,99,235,.6);
                    transform: translateY(-1px);
                }

                /* Main Content */
                .main-content {
                    position: relative;
                    z-index: 10;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 0 24px;
                }
                .hero-badge {
                    display: inline-flex; align-items: center; gap: 8px;
                    background: rgba(16,185,129,.1);
                    border: 1px solid rgba(16,185,129,.2);
                    border-radius: 99px; padding: 6px 16px;
                    font-size: 12px; font-weight: 600; color: #6ee7b7;
                    letter-spacing: .05em; text-transform: uppercase;
                    margin-bottom: 32px;
                    opacity: 0; transform: translateY(20px);
                }
                .hero-badge.ready {
                    animation: fadeSlideUp .6s cubic-bezier(.16,1,.3,1) forwards;
                }
                
                .hero-title {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(40px, 6vw, 72px);
                    font-weight: 900;
                    line-height: 1.1;
                    color: #f1f5f9;
                    letter-spacing: -0.03em;
                    margin-bottom: 24px;
                    max-width: 900px;
                    opacity: 0; transform: translateY(20px);
                }
                .hero-title.ready {
                    animation: fadeSlideUp .6s cubic-bezier(.16,1,.3,1) .1s forwards;
                }
                .hero-title span {
                    background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #34d399 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .hero-subtitle {
                    color: #94a3b8;
                    font-size: clamp(16px, 2vw, 20px);
                    line-height: 1.6;
                    max-width: 700px;
                    margin-bottom: 48px;
                    opacity: 0; transform: translateY(20px);
                }
                .hero-subtitle.ready {
                    animation: fadeSlideUp .6s cubic-bezier(.16,1,.3,1) .2s forwards;
                }

                .cta-container {
                    display: flex;
                    gap: 16px;
                    opacity: 0; transform: translateY(20px);
                }
                .cta-container.ready {
                    animation: fadeSlideUp .6s cubic-bezier(.16,1,.3,1) .3s forwards;
                }
                .cta-primary {
                    display: inline-flex; align-items: center; gap: 10px;
                    padding: 16px 32px;
                    border-radius: 14px;
                    font-size: 16px; font-weight: 700; color: #fff;
                    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
                    box-shadow: 0 4px 24px rgba(37,99,235,.4), inset 0 1px 0 rgba(255,255,255,.12);
                    text-decoration: none;
                    transition: all .3s ease;
                }
                .cta-primary:hover {
                    box-shadow: 0 8px 32px rgba(37,99,235,.55), inset 0 1px 0 rgba(255,255,255,.15);
                    transform: translateY(-2px);
                }
                .cta-primary .arrow { transition: transform .3s; }
                .cta-primary:hover .arrow { transform: translateX(5px); }

                /* Feature Cards - bottom */
                .features {
                    position: absolute;
                    bottom: 48px;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    gap: 24px;
                    z-index: 10;
                    width: 100%;
                    max-width: 1000px;
                    padding: 0 24px;
                    opacity: 0;
                }
                .features.ready {
                    animation: fadeSlideUp .8s cubic-bezier(.16,1,.3,1) .5s forwards;
                }
                .feature-card {
                    flex: 1;
                    background: rgba(255,255,255,.03);
                    border: 1px solid rgba(255,255,255,.05);
                    border-radius: 16px;
                    padding: 20px;
                    display: flex;
                    align-items: flex-start;
                    gap: 16px;
                    backdrop-filter: blur(10px);
                    transition: all .3s ease;
                }
                .feature-card:hover {
                    background: rgba(255,255,255,.06);
                    border-color: rgba(59,130,246,.2);
                    transform: translateY(-4px);
                }
                .feat-icon {
                    width: 48px; height: 48px; border-radius: 12px;
                    background: rgba(59,130,246,.1);
                    color: #60a5fa;
                    display: flex; align-items: center; justify-content: center;
                    flex-shrink: 0;
                }
                .feat-text h3 { color: #f1f5f9; font-size: 15px; font-weight: 700; margin-bottom: 4px; font-family: 'Plus Jakarta Sans', sans-serif;}
                .feat-text p { color: #64748b; font-size: 13px; line-height: 1.5; }

                /* Animations */
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeSlideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 768px) {
                    .features { display: none; }
                    .header { padding: 20px; }
                    .hero-title { font-size: 36px; }
                }
            `}</style>

            <div className="bg-gradient-layer" />
            <div style={{ position: 'absolute', inset: 0, opacity: 0.6, zIndex: 1 }}>
                <AnimatedBg />
            </div>
            <div className="deco-circle deco-top" />
            <div className="deco-circle deco-bottom" />

            {/* Header */}
            <header className="header">
                <div className="brand">
                    <div className="brand-logo">S</div>
                    <div className="brand-text">
                        <h1>SREC UGANC</h1>
                        <p>Relations Extérieures & Coopération</p>
                    </div>
                </div>
                <nav>
                    {auth.user ? (
                        <Link href={route('dashboard')} className="nav-btn btn-dashboard">
                            Mon Tableau de bord
                        </Link>
                    ) : (
                        <Link href={route('login')} className="nav-btn btn-login">
                            Connexion
                        </Link>
                    )}
                </nav>
            </header>

            {/* Main */}
            <main className="main-content">
                <div className={`hero-badge ${ready ? 'ready' : ''}`}>
                    <ShieldCheck size={16} />
                    Portail Institutionnel Officiel
                </div>
                
                <h1 className={`hero-title ${ready ? 'ready' : ''}`}>
                    L'Excellence de la <br />
                    <span>Coopération Universitaire</span>
                </h1>
                
                <p className={`hero-subtitle ${ready ? 'ready' : ''}`}>
                    Plateforme centralisée pour la gestion des courriers, partenariats, conventions et mobilités de l'Université Gamal Abdel Nasser de Conakry.
                </p>

                <div className={`cta-container ${ready ? 'ready' : ''}`}>
                    {auth.user ? (
                        <Link href={route('dashboard')} className="cta-primary">
                            Accéder à l'application <ArrowRight size={18} className="arrow" />
                        </Link>
                    ) : (
                        <Link href={route('login')} className="cta-primary">
                            Se connecter à l'espace sécurisé <ArrowRight size={18} className="arrow" />
                        </Link>
                    )}
                </div>
            </main>

            {/* Features (hidden on mobile) */}
            <div className={`features ${ready ? 'ready' : ''}`}>
                <div className="feature-card">
                    <div className="feat-icon"><Globe size={24} /></div>
                    <div className="feat-text">
                        <h3>Réseau International</h3>
                        <p>Gestion des accords de coopération avec les universités du monde entier.</p>
                    </div>
                </div>
                <div className="feature-card">
                    <div className="feat-icon"><Building2 size={24} /></div>
                    <div className="feat-text">
                        <h3>Partenariats</h3>
                        <p>Suivi centralisé des relations avec les institutions et entreprises partenaires.</p>
                    </div>
                </div>
                <div className="feature-card">
                    <div className="feat-icon"><BookOpen size={24} /></div>
                    <div className="feat-text">
                        <h3>Mobilité Académique</h3>
                        <p>Organisation et suivi des programmes d'échanges d'étudiants et d'enseignants.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
