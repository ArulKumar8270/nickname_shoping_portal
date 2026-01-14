"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg nn-navbar fixed-top">
            <div className="container">

                {/* LOGO */}
                <Link href="/" className="navbar-brand d-flex align-items-center gap-3 nn-logo-wrap">
                    <Image
                        src="/images/logo.png"
                        alt="NickName Infotech"
                        width={48}
                        height={48}
                        priority
                        className="nn-logo-img"
                    />
                    <span className="nn-brand-text">NickName</span>
                </Link>

                {/* TOGGLER */}
                <button
                    className="navbar-toggler nn-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#nnNavbar"
                    aria-controls="nnNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* MENU */}
                <div className="collapse navbar-collapse" id="nnNavbar">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

                        <li className="nav-item">
                            <a className="nav-link nn-nav-link" href="#features">Features</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link nn-nav-link" href="#pricing">Pricing</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link nn-nav-link" href="#admin">Admin</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link nn-nav-link" href="#faq">FAQ</a>
                        </li>

                        <li className="nav-item ms-lg-3">
                            <a href="#get-started" className="nn-btn-primary">
                                Get Started
                            </a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}
