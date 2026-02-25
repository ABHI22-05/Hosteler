"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/* ── Icon: Eye open/close ──────────────────────────────────── */
function EyeIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}
function EyeOffIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    );
}

/* ── Spinner ───────────────────────────────────────────────── */
function Spinner() {
    return (
        <svg className="auth-spinner" width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
    );
}

/* ── Social Icons ──────────────────────────────────────────── */
function GoogleIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
            <path d="M3.964 10.707A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05" />
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
        </svg>
    );
}
function GitHubIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1a1f36">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
    );
}
function FacebookIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.027 4.388 11.024 10.125 11.927v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.793-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796v8.437C19.612 23.097 24 18.1 24 12.073z" />
        </svg>
    );
}

/* ── Hosteler Logo Icon ─────────────────────────────────────── */
function HostelerIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="url(#hli_bg)" />
            <path d="M9 11h6v6H9zM9 19h6v6H9zM21 11h6v6h-6z" fill="white" opacity="0.9" />
            <path d="M21 19h6v6h-6z" fill="white" opacity="0.45" />
            <defs>
                <linearGradient id="hli_bg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#60a5fa" />
                    <stop offset="1" stopColor="#1d4ed8" />
                </linearGradient>
            </defs>
        </svg>
    );
}

/* ── Props ─────────────────────────────────────────────────── */
export interface LoginCardProps {
    /** Where to redirect after successful sign-in */
    redirectTo: string;
    /** Portal label shown under logo, e.g. "Landlord Portal" */
    portalLabel?: string;
    /** Link to the other portal */
    otherPortalHref?: string;
    /** Label for the other portal link */
    otherPortalLabel?: string;
}

/* ── LoginCard Component ────────────────────────────────────── */
export default function LoginCard({
    redirectTo,
    portalLabel,
    otherPortalHref,
    otherPortalLabel,
}: LoginCardProps) {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    function validate() {
        const e: { email?: string; password?: string } = {};
        if (!email) e.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
        if (!password) e.password = "Password is required";
        else if (password.length < 6) e.password = "Minimum 6 characters";
        return e;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setErrors({});
        setIsLoading(true);
        // Simulate API call — replace with real auth
        await new Promise((r) => setTimeout(r, 1200));
        router.push(redirectTo);
    }

    return (
        <div id="login-card" className="auth-card">

            {/* Logo */}
            <div className="auth-logo">
                <HostelerIcon />
                <span className="auth-logo__name">Hosteler</span>
                {portalLabel && (
                    <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)", marginTop: "-6px" }}>
                        {portalLabel}
                    </span>
                )}
            </div>

            <h1 className="auth-heading">Login</h1>

            <form onSubmit={handleSubmit} noValidate>

                {/* Email */}
                <div className="auth-field">
                    <label htmlFor="email" className="auth-label">Email</label>
                    <input
                        id="email"
                        type="email"
                        className="auth-input"
                        placeholder="username@gmail.com"
                        value={email}
                        autoComplete="email"
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors((p) => ({ ...p, email: undefined }));
                        }}
                    />
                    {errors.email && <p className="auth-error">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="auth-field">
                    <label htmlFor="password" className="auth-label">Password</label>
                    <div className="auth-input-wrap">
                        <input
                            id="password"
                            type={showPw ? "text" : "password"}
                            className="auth-input auth-input--padded"
                            placeholder="Password"
                            value={password}
                            autoComplete="current-password"
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrors((p) => ({ ...p, password: undefined }));
                            }}
                        />
                        <button
                            type="button"
                            id="toggle-password"
                            className="auth-pw-toggle"
                            onClick={() => setShowPw((v) => !v)}
                            aria-label={showPw ? "Hide password" : "Show password"}
                        >
                            {showPw ? <EyeOffIcon /> : <EyeIcon />}
                        </button>
                    </div>
                    {errors.password && <p className="auth-error">{errors.password}</p>}
                </div>

                {/* Forgot Password */}
                <a href="#" id="forgot-password-link" className="auth-forgot">
                    Forgot Password?
                </a>

                {/* Sign In */}
                <button
                    id="sign-in-btn"
                    type="submit"
                    className="auth-submit-btn"
                    disabled={isLoading}
                >
                    {isLoading ? <><Spinner /> Signing in…</> : "Sign in"}
                </button>
            </form>

            {/* Divider */}
            <div className="auth-divider">
                <div className="auth-divider__line" />
                <span className="auth-divider__text">or continue with</span>
                <div className="auth-divider__line" />
            </div>

            {/* Social */}
            <div className="auth-social-row">
                <button id="google-login-btn" className="auth-social-btn" type="button" title="Continue with Google">
                    <GoogleIcon />
                </button>
                <button id="github-login-btn" className="auth-social-btn" type="button" title="Continue with GitHub">
                    <GitHubIcon />
                </button>
                <button id="facebook-login-btn" className="auth-social-btn" type="button" title="Continue with Facebook">
                    <FacebookIcon />
                </button>
            </div>

            {/* Register / Switch portal */}
            <p className="auth-register-row">
                Don&apos;t have an account yet?{" "}
                <a href="#" id="register-link" className="auth-register-link">Register for free</a>
            </p>

            {otherPortalHref && otherPortalLabel && (
                <p className="auth-register-row" style={{ marginTop: "10px" }}>
                    <a href={otherPortalHref} className="auth-register-link">
                        {otherPortalLabel}
                    </a>
                </p>
            )}
        </div>
    );
}
