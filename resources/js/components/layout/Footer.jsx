import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Footer = () => {
    const footerLinks = {
        shop: [
            { name: 'All Products', href: '/shop' },
            { name: 'Featured', href: '/featured' },
            { name: 'Flash Sales', href: '/flash-sales' },
            { name: 'New Arrivals', href: '/new-arrivals' },
            { name: 'Best Sellers', href: '/best-sellers' },
        ],
        vendors: [
            { name: 'Become a Vendor', href: '/vendor/register' },
            { name: 'Vendor Dashboard', href: '/vendor/dashboard' },
            { name: 'Vendor Packages', href: '/vendor/packages' },
            { name: 'Success Stories', href: '/success-stories' },
            { name: 'Vendor Blog', href: '/vendor/blog' },
        ],
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Careers', href: '/careers' },
            { name: 'Press', href: '/press' },
            { name: 'Contact', href: '/contact' },
            { name: 'Blog', href: '/blog' },
        ],
        support: [
            { name: 'Help Center', href: '/help' },
            { name: 'Returns & Refunds', href: '/returns' },
            { name: 'Shipping Info', href: '/shipping' },
            { name: 'Track Order', href: '/track' },
            { name: 'My Dashboard', href: '/dashboard' },
            { name: 'FAQs', href: '/faqs' },
        ],
        legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Cookie Policy', href: '/cookies' },
            { name: 'Vendor Agreement', href: '/vendor-agreement' },
        ],
    };

    const socialLinks = [
        { name: 'Facebook', icon: 'line-md:facebook', href: 'https://facebook.com' },
        { name: 'Twitter', icon: 'line-md:twitter-x', href: 'https://twitter.com' },
        { name: 'Instagram', icon: 'line-md:instagram', href: 'https://instagram.com' },
        { name: 'LinkedIn', icon: 'line-md:linkedin', href: 'https://linkedin.com' },
        { name: 'YouTube', icon: 'line-md:youtube', href: 'https://youtube.com' },
    ];

    const paymentMethods = [
        { name: 'Visa', icon: 'logos:visa' },
        { name: 'Mastercard', icon: 'logos:mastercard' },
        { name: 'Amex', icon: 'logos:amex' },
        { name: 'PayPal', icon: 'logos:paypal' },
        { name: 'Apple Pay', icon: 'logos:apple-pay' },
        { name: 'Google Pay', icon: 'logos:google-pay-icon' },
    ];

    return (
        <footer className="relative bg-[#09090B] text-white pt-24 pb-12 overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-brand)]/10 blur-[120px] rounded-full" />

            <div className="container relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 mb-20">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-2">
                        <Link to="/" className="flex items-center gap-3 mb-8 group">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-light)] flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-[var(--color-brand)]/20 transition-transform duration-500 group-hover:rotate-12">
                                N
                            </div>
                            <span className="text-2xl font-black tracking-tighter">NexMart</span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-10 max-w-xs leading-relaxed font-medium">
                            The definitive destination for premium curation. Experience a world-class marketplace where quality meets global accessibility.
                        </p>

                        {/* Newsletter */}
                        <div className="mb-10">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-brand)] mb-6">Join the Circle</h4>
                            <div className="flex gap-2 p-1.5 bg-white/5 rounded-2xl border border-white/10 focus-within:border-[var(--color-brand)] transition-all">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 px-4 py-2 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
                                />
                                <button className="px-6 py-2.5 bg-white text-black text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[var(--color-brand)] hover:text-white transition-all duration-300">
                                    Join
                                </button>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[var(--color-brand)] hover:text-white hover:-translate-y-1 transition-all duration-300 border border-white/5"
                                    aria-label={social.name}
                                >
                                    <Icon icon={social.icon} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    {['shop', 'vendors', 'company', 'support'].map((section) => (
                        <div key={section}>
                            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-white mb-8">{section}</h4>
                            <ul className="space-y-4">
                                {footerLinks[section].map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.href}
                                            className="text-[13px] font-bold text-gray-400 hover:text-[var(--color-brand)] transition-colors inline-block group"
                                        >
                                            {link.name}
                                            <span className="block h-px w-0 bg-[var(--color-brand)] group-hover:w-full transition-all duration-300" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
                        <div className="flex flex-col items-center lg:items-start gap-2">
                            <p className="text-gray-500 text-[13px] font-bold">
                                © 2026 NEXMART HOLDINGS. ALL RIGHTS RESERVED.
                            </p>
                            <div className="flex gap-6 mt-2">
                                {footerLinks.legal.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className="text-[11px] font-black uppercase tracking-widest text-gray-600 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex flex-col items-center lg:items-end gap-5">
                            <div className="flex items-center gap-3">
                                <Icon icon="solar:shield-check-bold" className="text-[var(--color-success)] w-5 h-5" />
                                <span className="text-gray-500 text-[11px] font-black uppercase tracking-widest">Global Secure Transactions</span>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                {paymentMethods.map((method) => (
                                    <div
                                        key={method.name}
                                        className="h-8 px-3 bg-white/5 rounded-lg flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 border border-white/5"
                                        title={method.name}
                                    >
                                        <Icon icon={method.icon} className="h-4 w-auto" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
