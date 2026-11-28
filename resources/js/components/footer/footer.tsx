'use client';

import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Youtube } from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';

type FooterLink = {
    label: string;
    href?: string;
};

type FooterPageProps = Record<string, unknown> & {
    footer?: {
        brands: Array<{ id: number; name: string }>;
        categories: Array<{ id: number; name: string }>;
    };
};

const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
    const { footer } = usePage<FooterPageProps>().props;
    const footerLinks: Array<{ title: string; links: FooterLink[] }> = [
        {
            title: 'Linkek',
            links: [
                { label: 'Motorok', href: '/motorok' },
                { label: 'Bemutatkozás', href: '/bemutatkozas' },
                { label: 'Hasznos', href: '/hasznos' },
                { label: 'Felvásárlás', href: '/felvasarlas' },
                { label: 'Elérhetőségek', href: '/elerhetosegek' },
            ],
        },
        {
            title: 'Márkák',
            links: (footer?.brands ?? []).map((brand) => ({
                label: brand.name,
                href: `/motorok?brand_id=${brand.id}`,
            })),
        },
        {
            title: 'Kategóriák',
            links: (footer?.categories ?? []).map((category) => ({
                label: category.name,
                href: `/motorok?category_id=${category.id}`,
            })),
        },
        {
            title: 'Legal',
            links: ['Privacy', 'Terms', 'Security', 'Cookies'].map((label) => ({
                label,
                href: '#',
            })),
        },
    ];

    return (
        <footer className="bg-foreground text-background pt-20 pb-8">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Main footer content */}
                <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-12">
                    {/* Brand column */}
                    <div className="col-span-2 mb-8 md:col-span-3 lg:col-span-1 lg:mb-0">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Logo */}
                            <Link
                                href="/"
                                className="mb-4 flex items-center gap-2"
                            >
                                <div className="bg-teal flex h-8 w-8 items-center justify-center rounded-lg">
                                    {/* <svg
                                        viewBox="0 0 24 24"
                                        className="text-foreground h-5 w-5"
                                        fill="currentColor"
                                    >
                                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                    </svg> */}
                                </div>
                                <span className="text-xl font-bold">
                                    Marka Motor Center
                                </span>
                            </Link>
                            <p className="text-background/60 mb-6 max-w-xs text-sm leading-relaxed">
                                Motorjaink előzetes telefonos bejelentkezés alapján, nyitvatartáson kívüli időpontban is megtekinthetőek!
                            </p>
                            {/* Social links */}
                            <div className="flex gap-4">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        className="bg-background/10 text-background/60 hover:bg-background/20 hover:text-background flex h-9 w-9 items-center justify-center rounded-full transition-colors"
                                        aria-label={social.label}
                                    >
                                        <social.icon className="h-4 w-4" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Link columns */}
                    {footerLinks.map(({ title, links }, index) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                        >
                            <h4 className="text-background mb-4 text-sm font-semibold">
                                {title}
                            </h4>
                            <ul className="space-y-3">
                                {links.length > 0 ? (
                                    links.map((link) => (
                                        <li key={link.label}>
                                            {link.href?.startsWith('/') ? (
                                                <Link
                                                    href={link.href}
                                                    className="text-background/60 hover:text-teal text-sm transition-colors"
                                                >
                                                    {link.label}
                                                </Link>
                                            ) : link.href ? (
                                                <a
                                                    href={link.href}
                                                    className="text-background/60 hover:text-teal text-sm transition-colors"
                                                >
                                                    {link.label}
                                                </a>
                                            ) : (
                                                <span className="text-background/60 text-sm">
                                                    {link.label}
                                                </span>
                                            )}
                                        </li>
                                    ))
                                ) : (
                                    <li className="text-background/60 text-sm">
                                        Nincs elérhető elem
                                    </li>
                                )}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-background/10 border-t pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <p className="text-background/50 text-sm">
                            &copy; {new Date().getFullYear()} Marka Motor Center. Minden jog fenntartva.
                        </p>
                        <div className="text-background/50 flex items-center gap-6 text-sm">
                            <a
                                href="#"
                                className="hover:text-background transition-colors"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#"
                                className="hover:text-background transition-colors"
                            >
                                Terms of Service
                            </a>
                            <a
                                href="#"
                                className="hover:text-background transition-colors"
                            >
                                Cookie Settings
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
