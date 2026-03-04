import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-total-dark px-6 md:px-20 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center">
                        <Image
                            src="/hannah (1).webp"
                            alt="Hannah Lab Logo"
                            width={46}
                            height={46}
                            className="w-11 h-11 object-contain"
                        />
                    </div>
                    <h2 className="font-righteous text-xl font-bold tracking-wider text-white leading-none">
                        <span className="text-secondary/90">Hannah</span>
                        <br />
                        <span className="text-white/90">Lab</span>
                    </h2>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    <Link className="text-sm font-medium text-white/70 hover:text-primary transition-colors" href="#">Plataforma</Link>
                    <Link className="text-sm font-medium text-white/70 hover:text-primary transition-colors" href="#">Soluciones</Link>
                    <Link className="text-sm font-medium text-white/70 hover:text-primary transition-colors" href="#">Empresas</Link>
                    <Link className="text-sm font-medium text-white/70 hover:text-primary transition-colors" href="#">Precios</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <button
                        className="hidden sm:block text-sm font-bold px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-all">Iniciar
                        Sesión</button>
                    <button
                        className="bg-secondary/90 text-dark-main text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-primary hover:shadow-[0_0_0_1px_rgba(89,255,0,0.4)]">Comenzar
                        Gratis</button>
                </div>
            </div>
        </header>
    );
}
