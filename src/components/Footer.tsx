import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="py-16 px-6 md:px-20 bg-dark-main border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
                <div className="col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center">
                            <Image
                                src="/hannah (1).webp"
                                alt="Hannah Lab Logo"
                                width={50}
                                height={50}
                                className="w-16 h-16 object-contain"
                            />
                        </div>
                        <h2 className="font-righteous text-3xl font-bold tracking-wider text-white leading-none">
                            <span className="text-primary">Hannah</span>
                            <br />
                            <span className="text-white">Lab</span>
                        </h2>
                    </div>
                    <p className="text-sm text-white/40 mb-6">Construyendo la infraestructura para la empresa inteligente.</p>
                    <div className="flex gap-4">
                        <div
                            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-primary hover:text-dark-main transition-all text-white">
                            <span className="material-symbols-outlined text-sm">alternate_email</span></div>
                        <div
                            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-primary hover:text-dark-main transition-all text-white">
                            <span className="material-symbols-outlined text-sm">share</span></div>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-secondary">Product</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li><Link className="hover:text-primary transition-colors" href="#">OCR Engine</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">NLP Lab</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">API Reference</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Enterprise Security</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-secondary">Soluciones</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li><Link className="hover:text-primary transition-colors" href="#">Finanzas</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Legal</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Healthcare</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Logística</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-secondary">Empresa</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li><Link className="hover:text-primary transition-colors" href="#">Sobre Nosotros</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Carreras</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Blog</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Newsroom</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-secondary">Support</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li><Link className="hover:text-primary transition-colors" href="#">Centro de Ayuda</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Contacto</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Estado</Link></li>
                    </ul>
                </div>
            </div>
            <div
                className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 text-[12px] font-medium text-white/30 uppercase tracking-widest">
                <p>© 2024 Hannah Lab. All rights reserved.</p>
                <div className="flex gap-8">
                    <Link className="hover:text-white transition-colors" href="#">Privacy Policy</Link>
                    <Link className="hover:text-white transition-colors" href="#">Terms of Service</Link>
                    <Link className="hover:text-white transition-colors" href="#">Cookie Policy</Link>
                </div>
            </div>
        </footer>
    );
}
