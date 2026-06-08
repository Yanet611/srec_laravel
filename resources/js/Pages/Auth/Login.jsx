import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Eye, EyeOff, FileText, Globe, Lock, Mail, ShieldCheck, Users } from 'lucide-react';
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

        const dots = Array.from({ length: 55 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.3,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            o: Math.random() * 0.35 + 0.08,
        }));

        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            dots.forEach(d => {
                d.x += d.vx; d.y += d.vy;
                if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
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
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - dist / 110)})`;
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


/* ─── Main Login page ───────────────────────────────────────────────────── */
export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '', password: '', remember: false,
    });
    const [showPwd, setShowPwd] = useState(false);
    const [focused, setFocused] = useState(null);
    const [ready, setReady] = useState(false);

    useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t); }, []);
    const submit = e => { e.preventDefault(); post(route('login'), { onFinish: () => reset('password') }); };

    return (
        <div className="login-root">
            <Head title="Connexion — SREC UGANC" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap');
                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                html, body, #app { height: 100%; overflow: hidden; }

                .login-root {
                    height: 100vh;
                    width: 100vw;
                    display: flex;
                    font-family: 'Inter', sans-serif;
                    background: #060b18;
                    overflow: hidden;
                }

                /* ── LEFT PANEL ── */
                .left-panel {
                    display: none;
                    position: relative;
                    flex-direction: column;
                    justify-content: space-between;
                    padding: 44px 52px;
                    overflow: hidden;
                    background: linear-gradient(150deg, #0a1530 0%, #070f25 40%, #0c1d43 100%);
                }
                @media (min-width: 1024px) { .left-panel { display: flex; width: 54%; } }

                .left-deco-circle {
                    position: absolute;
                    border-radius: 50%;
                    pointer-events: none;
                }

                /* Brand */
                .panel-brand {
                    position: relative; z-index: 10;
                    display: flex; align-items: center; gap: 18px;
                }
                .brand-logo-box {
                    width: 56px; height: 56px; border-radius: 16px;
                    background: linear-gradient(135deg, rgba(59,130,246,.4), rgba(29,78,216,.6));
                    border: 1px solid rgba(59,130,246,.45);
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 900; font-size: 26px; color: #eff6ff;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    letter-spacing: -1px;
                    box-shadow: 0 0 30px rgba(37,99,235,.4), inset 0 1px 0 rgba(255,255,255,.15);
                }
                .brand-name { color: #f8fafc; font-size: 19px; font-weight: 800; letter-spacing: -.01em; }
                .brand-sub  { color: #94a3b8; font-size: 13px; font-weight: 500; margin-top: 3px; }

                /* Hero */
                .panel-hero {
                    position: relative; z-index: 10;
                    flex: 1; display: flex; flex-direction: column;
                    justify-content: center; padding: 20px 0;
                }
                .hero-eyebrow {
                    display: inline-flex; align-items: center; gap: 10px;
                    background: rgba(59,130,246,.15);
                    border: 1px solid rgba(59,130,246,.3);
                    border-radius: 99px; padding: 8px 20px;
                    font-size: 13px; font-weight: 700; color: #bfdbfe;
                    letter-spacing: .08em; text-transform: uppercase;
                    margin-bottom: 32px; width: fit-content;
                    box-shadow: 0 0 20px rgba(59,130,246,.1);
                }
                .hero-eyebrow-dot {
                    width: 8px; height: 8px; border-radius: 50%;
                    background: #60a5fa;
                    box-shadow: 0 0 10px #60a5fa;
                    animation: pulse-dot 2s ease-in-out infinite;
                }
                @keyframes pulse-dot {
                    0%,100% { opacity: 1; transform: scale(1); }
                    50% { opacity: .5; transform: scale(.7); }
                }
                .hero-title {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(38px, 4.5vw, 60px);
                    font-weight: 900;
                    line-height: 1.15;
                    color: #ffffff;
                    letter-spacing: -0.03em;
                    margin-bottom: 24px;
                    text-shadow: 0 4px 20px rgba(0,0,0,0.3);
                }
                .hero-title span {
                    background: linear-gradient(135deg, #93c5fd 0%, #c4b5fd 50%, #6ee7b7 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .hero-desc {
                    color: #cbd5e1; font-size: 17px; line-height: 1.8;
                    font-weight: 400;
                    max-width: 460px;
                }


                /* Footer quote */
                .panel-footer { position: relative; z-index: 10; }
                .panel-quote {
                    background: rgba(255,255,255,.05);
                    border: 1px solid rgba(255,255,255,.1);
                    border-left: 4px solid rgba(59,130,246,.7);
                    border-radius: 16px; padding: 22px 26px;
                    font-size: 14px; color: #cbd5e1; line-height: 1.8;
                    font-style: italic; font-weight: 400;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                }
                .panel-quote strong { color: #f8fafc; font-style: normal; font-weight: 700; }

                /* ── RIGHT PANEL ── */
                .right-panel {
                    flex: 1; display: flex; flex-direction: column;
                    align-items: center; justify-content: center;
                    padding: 28px 24px;
                    background: #080e1e; position: relative;
                    overflow: hidden;
                }
                .right-panel::before {
                    content: ''; position: absolute;
                    top: -240px; right: -240px;
                    width: 600px; height: 600px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(37,99,235,.07) 0%, transparent 70%);
                    pointer-events: none;
                }
                .right-panel::after {
                    content: ''; position: absolute;
                    bottom: -180px; left: -180px;
                    width: 500px; height: 500px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(139,92,246,.05) 0%, transparent 70%);
                    pointer-events: none;
                }

                /* Form wrapper */
                .form-wrapper {
                    width: 100%; max-width: 420px;
                    position: relative; z-index: 1;
                    opacity: 0; transform: translateY(24px);
                    transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1);
                }
                .form-wrapper.ready { opacity: 1; transform: translateY(0); }

                /* Mobile logo */
                .mobile-brand {
                    display: flex; flex-direction: column; align-items: center;
                    margin-bottom: 28px; text-align: center;
                }
                @media (min-width: 1024px) { .mobile-brand { display: none; } }
                .mobile-logo {
                    width: 60px; height: 60px; border-radius: 18px;
                    background: linear-gradient(135deg, rgba(59,130,246,.25), rgba(29,78,216,.4));
                    border: 1px solid rgba(59,130,246,.3);
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 900; font-size: 22px; color: #93c5fd;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    box-shadow: 0 0 28px rgba(37,99,235,.25); margin-bottom: 12px;
                }
                .mobile-brand-name { font-size: 20px; font-weight: 800; color: #f1f5f9; font-family: 'Plus Jakarta Sans', sans-serif; }
                .mobile-brand-sub  { font-size: 12px; color: #475569; margin-top: 4px; }

                /* Form heading */
                .form-heading { margin-bottom: 28px; }
                .form-heading h2 {
                    font-size: 26px; font-weight: 800; color: #f1f5f9;
                    font-family: 'Plus Jakarta Sans', sans-serif; letter-spacing: -.025em;
                }
                .form-heading p { font-size: 13px; color: #475569; margin-top: 6px; }

                /* Status */
                .status-banner {
                    display: flex; align-items: center; gap: 10px;
                    padding: 12px 16px;
                    background: rgba(16,185,129,.07);
                    border: 1px solid rgba(16,185,129,.2);
                    border-radius: 12px; margin-bottom: 20px;
                    font-size: 13px; color: #6ee7b7; font-weight: 500;
                }

                /* Fields */
                .field { margin-bottom: 18px; }
                .field-label {
                    display: flex; align-items: center; justify-content: space-between;
                    margin-bottom: 8px;
                }
                .field-label-text {
                    font-size: 13px; font-weight: 500; color: #94a3b8;
                    display: flex; align-items: center; gap: 6px;
                }
                .field-label-icon { color: #475569; }
                .forgot-link {
                    font-size: 12px; font-weight: 500; color: #3b82f6;
                    text-decoration: none; transition: color .2s;
                }
                .forgot-link:hover { color: #60a5fa; }

                .input-wrap { position: relative; }
                .form-input {
                    width: 100%;
                    background: rgba(255,255,255,.04);
                    border: 1px solid rgba(255,255,255,.08);
                    border-radius: 12px; padding: 13px 44px 13px 16px;
                    font-size: 14px; color: #f1f5f9; outline: none;
                    transition: all .25s ease;
                    font-family: 'Inter', sans-serif;
                }
                .form-input::placeholder { color: #334155; }
                .form-input:focus {
                    background: rgba(255,255,255,.06);
                    border-color: rgba(59,130,246,.5);
                    box-shadow: 0 0 0 3px rgba(37,99,235,.1), 0 0 20px rgba(37,99,235,.06);
                }
                .form-input.has-error {
                    border-color: rgba(239,68,68,.4);
                    box-shadow: 0 0 0 3px rgba(239,68,68,.07);
                }
                .input-icon {
                    position: absolute; right: 14px; top: 50%;
                    transform: translateY(-50%);
                    color: #475569; cursor: pointer;
                    background: none; border: none;
                    display: flex; align-items: center; padding: 2px;
                    transition: color .2s;
                }
                .input-icon:hover { color: #94a3b8; }
                .field-error { font-size: 12px; color: #f87171; margin-top: 6px; }

                /* Remember */
                .remember-row {
                    display: flex; align-items: center; gap: 10px;
                    margin-bottom: 24px; cursor: pointer; user-select: none;
                }
                .custom-checkbox {
                    width: 18px; height: 18px; border-radius: 6px;
                    border: 1px solid rgba(255,255,255,.15);
                    background: rgba(255,255,255,.04);
                    display: flex; align-items: center; justify-content: center;
                    transition: all .2s; flex-shrink: 0;
                }
                .custom-checkbox.checked {
                    background: rgba(37,99,235,.25);
                    border-color: rgba(59,130,246,.5);
                }
                .remember-label { font-size: 13px; color: #64748b; }

                /* Submit */
                .submit-btn {
                    width: 100%; padding: 14px 24px;
                    border-radius: 12px; border: none;
                    font-size: 14px; font-weight: 700; color: #fff;
                    cursor: pointer;
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    position: relative; overflow: hidden;
                    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
                    box-shadow: 0 4px 24px rgba(37,99,235,.4), inset 0 1px 0 rgba(255,255,255,.12);
                    transition: all .3s ease; font-family: 'Inter', sans-serif;
                }
                .submit-btn::before {
                    content: ''; position: absolute; inset: 0;
                    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
                    opacity: 0; transition: opacity .3s;
                }
                .submit-btn:hover::before { opacity: 1; }
                .submit-btn:hover {
                    box-shadow: 0 8px 32px rgba(37,99,235,.55), inset 0 1px 0 rgba(255,255,255,.15);
                    transform: translateY(-2px);
                }
                .submit-btn:active { transform: translateY(0); }
                .submit-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }
                .submit-btn span { position: relative; z-index: 1; display: flex; align-items: center; gap: 8px; }
                .submit-arrow { transition: transform .3s; }
                .submit-btn:hover .submit-arrow { transform: translateX(5px); }

                /* Spinner */
                .spin { animation: spin .8s linear infinite; }
                @keyframes spin { to { transform: rotate(360deg); } }



                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* ══ LEFT PANEL ══ */}
            
            <div className="left-panel glass-panel">

                <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
                    <AnimatedBg />
                </div>
                <div className="left-deco-circle" style={{ width: 600, height: 600, top: -250, right: -250, background: 'radial-gradient(circle, rgba(37,99,235,.13) 0%, transparent 65%)' }} />
                <div className="left-deco-circle" style={{ width: 400, height: 400, bottom: -120, left: -120, background: 'radial-gradient(circle, rgba(139,92,246,.09) 0%, transparent 65%)' }} />

                <div className="panel-brand">
                    <div className="brand-logo-box">S</div>
                    <div>
                        <div className="brand-name">SREC — UGANC</div>
                        <div className="brand-sub">Portail Institutionnel</div>
                    </div>
                </div>

                <div className="panel-hero">
                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-dot" /> Plateforme sécurisée
                    </div>
                    <h1 className="hero-title">
                        Gérez vos<br />
                        <span>relations extérieures</span><br />
                        en toute sérénité.
                    </h1>
                    <p className="hero-desc">
                        Le portail officiel du Service des Relations Extérieures et de la Coopération
                        de l'Université Gamal Abdel Nasser de Conakry.
                    </p>
                </div>

                <div className="panel-footer">
                    <div className="panel-quote">
                        <strong>Université Gamal Abdel Nasser de Conakry</strong> — Fondée en 1962,
                        ouverte sur le monde grâce aux partenariats académiques internationaux.
                    </div>
                </div>
            </div>

                

                

                {/*

                <div className="panel-brand">
                    <div className="brand-logo-box">S</div>
                    <div>
                        <div className="brand-name">SREC — UGANC</div>
                        <div className="brand-sub">Portail Institutionnel</div>
                    </div>
                </div>

                <div className="panel-hero">
                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-dot" /> Plateforme sécurisée
                    </div>
                    <h1 className="hero-title">
                        Gérez vos<br />
                        <span>relations extérieures</span><br />
                        en toute sérénité.
                    </h1>
                    <p className="hero-desc">
                        Le portail officiel du Service des Relations Extérieures et de la Coopération
                        de l'Université Gamal Abdel Nasser de Conakry.
                    </p>
                </div>

                <div className="panel-footer">
                    <div className="panel-quote">
                        <strong>Université Gamal Abdel Nasser de Conakry</strong> — Fondée en 1962,
                        ouverte sur le monde grâce aux partenariats académiques internationaux.
                    </div>
                </div>
            </div >

                    
                </div >
                <div className="left-deco-circle" style={{ width: 600, height: 600, top: -250, right: -250, background: 'radial-gradient(circle, rgba(37,99,235,.13) 0%, transparent 65%)' }} />
                <div className="left-deco-circle" style={{ width: 400, height: 400, bottom: -120, left: -120, background: 'radial-gradient(circle, rgba(139,92,246,.09) 0%, transparent 65%)' }} />

                <div className="panel-brand">
                    <div className="brand-logo-box">S</div>
                    <div>
                        <div className="brand-name">SREC — UGANC</div>
                        <div className="brand-sub">Portail Institutionnel</div>
                    </div>
                </div>

                <div className="panel-hero">
                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-dot" />
                        Plateforme sécurisée
                    </div>
                    <h1 className="hero-title">
                        Gérez vos<br />
                        <span>relations extérieures</span><br />
                        en toute sérénité.
                    </h1>
                    <p className="hero-desc">
                        Le portail officiel du Service des Relations Extérieures et de la Coopération
                        de l'Université Gamal Abdel Nasser de Conakry.
                    </p>
                </div>

                <div className="panel-footer">
                    <div className="panel-quote">
                        <strong>Université Gamal Abdel Nasser de Conakry</strong> — Fondée en 1962,
        */}
{/* ══ RIGHT PANEL ══ */}
        <div className="right-panel">
            <div className={`form-wrapper ${ready ? 'ready' : ''}`}>

                <div className="mobile-brand">
                    <div className="mobile-logo">S</div>
                    <div className="mobile-brand-name">SREC — UGANC</div>
                    <div className="mobile-brand-sub">Portail Institutionnel Sécurisé</div>
                </div>

                <div className="form-heading">
                    <h2>Connexion</h2>
                    <p>Entrez vos identifiants pour accéder à votre espace</p>
                </div>

                {status && (
                    <div className="status-banner">
                        <ShieldCheck size={15} style={{ flexShrink: 0 }} />
                        {status}
                    </div>
                )}

                <form onSubmit={submit} noValidate>
                    {/* Email */}
                    <div className="field">
                        <div className="field-label">
                            <span className="field-label-text">
                                <Mail size={13} className="field-label-icon" />
                                Adresse email
                            </span>
                        </div>
                        <div className="input-wrap">
                            <input
                                id="login-email"
                                type="email"
                                autoComplete="username"
                                required
                                placeholder="vous@uganc.edu.gn"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused(null)}
                                className={`form-input ${errors.email ? 'has-error' : ''}`}
                                style={{ paddingRight: '16px' }}
                            />
                        </div>
                        {errors.email && <p className="field-error">⚠ {errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="field">
                        <div className="field-label">
                            <span className="field-label-text">
                                <Lock size={13} className="field-label-icon" />
                                Mot de passe
                            </span>
                            {canResetPassword && (
                                <Link href={route('password.request')} className="forgot-link">
                                    Mot de passe oublié ?
                                </Link>
                            )}
                        </div>
                        <div className="input-wrap">
                            <input
                                id="login-password"
                                type={showPwd ? 'text' : 'password'}
                                autoComplete="current-password"
                                required
                                placeholder="••••••••••"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                onFocus={() => setFocused('password')}
                                onBlur={() => setFocused(null)}
                                className={`form-input ${errors.password ? 'has-error' : ''}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPwd(v => !v)}
                                className="input-icon"
                                tabIndex={-1}
                                aria-label={showPwd ? 'Masquer' : 'Afficher'}
                            >
                                {showPwd
                                    ? <EyeOff size={16} />
                                    : <Eye size={16} />
                                }
                            </button>
                        </div>
                        {errors.password && <p className="field-error">⚠ {errors.password}</p>}
                    </div>

                    {/* Remember */}
                    <label className="remember-row" htmlFor="login-remember">
                        <input
                            id="login-remember"
                            type="checkbox"
                            checked={data.remember}
                            onChange={e => setData('remember', e.target.checked)}
                            style={{ display: 'none' }}
                        />
                        <div className={`custom-checkbox ${data.remember ? 'checked' : ''}`}>
                            {data.remember && (
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                    <path d="M1 4L3.5 6.5L9 1" stroke="#60a5fa" strokeWidth="1.8"
                                        strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </div>
                        <span className="remember-label">Mémoriser ma session</span>
                    </label>

                    {/* Submit */}
                    <button id="login-submit" type="submit" disabled={processing} className="submit-btn">
                        <span>
                            {processing ? (
                                <>
                                    <svg className="spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity=".25" />
                                        <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                    Connexion en cours…
                                </>
                            ) : (
                                <>
                                    Se connecter
                                    <ArrowRight size={16} className="submit-arrow" />
                                </>
                            )}
                        </span>
                    </button>
                </form>
            </div>
            </div >
        </div >
    );
}
