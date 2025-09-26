import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Image from 'next/image';
import { MapPin, Phone, Menu, Star, Award, Truck } from "lucide-react";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300','400','500','600','700','800','900'] });

export const metadata: Metadata = {
  title: "AgroMané | Pet Shop Premium em Piracicaba - Mais de 25 Anos de Tradição",
  description: "A maior rede de pet shop de Piracicaba com 7 lojas. Produtos premium para pets, piscina e jardim. Orientação veterinária especializada. Entrega rápida e atendimento personalizado.",
  keywords: "pet shop piracicaba, ração premium, produtos veterinários, agropecuária, piscina, jardim, orientação veterinária",
  icons: { icon: "/img/logo.svg" },
  openGraph: {
    title: "AgroMané - A Pet Shop de Confiança em Piracicaba",
    description: "7 lojas, mais de 1000 produtos, orientação veterinária. Tudo que seu pet precisa em um só lugar.",
    url: "https://agromane.com.br",
    siteName: "AgroMané",
    images: [{ url: "/img/logo.svg" }],
    locale: "pt_BR",
    type: "website",
  },
  metadataBase: new URL('http://localhost:3001'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const navigation = [
    { href: "/", label: "Início", icon: "🏠" },
    { href: "/lojas", label: "Nossas Lojas", icon: "📍" },
    { href: "/precos", label: "Catálogo & Preços", icon: "💰" },
    { href: "/servicos", label: "Serviços", icon: "🛠️" },
    { href: "/veterinario", label: "Veterinário", icon: "🩺" },
    { href: "/contato", label: "Contato", icon: "📞" },
  ];

  return (
    <html lang="pt-BR" className={inter.className}>
      <body>
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-teal-700 to-emerald-600 text-white py-2 text-center text-sm">
          <div className="container flex justify-center items-center gap-6">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <span>Entrega rápida em Piracicaba</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Mais de 25 anos de tradição</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>7 lojas para te atender</span>
            </div>
          </div>
        </div>

        {/* Header */}
        <header className="modern-header">
          <div className="container">
            <div className="flex h-20 items-center justify-between">
              {/* Logo */}
                <Link href="/" className="flex items-center gap-4 group">
                <div className="relative">
                  <Image
                    src="/img/logo.svg"
                    alt="AgroMané - Pet Shop Premium"
                    width={48}
                    height={48}
                    className="h-12 w-auto transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="hidden md:block">
                  <div className="text-xl font-bold text-gradient">AgroMané</div>
                  <div className="text-xs text-slate-500">Pet Shop Premium</div>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden lg:flex items-center gap-8">
                {navigation.map(item => (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className="flex items-center gap-2 text-slate-700 hover:text-teal-700 transition-colors font-medium group"
                  >
                    <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* CTA Buttons */}
              <div className="flex items-center gap-3">
                <Link 
                  href="/lojas" 
                  className="btn-outline hidden md:flex items-center gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  Encontrar Loja
                </Link>
                
                <Link 
                  href="/contato" 
                  className="btn-primary flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </Link>

                {/* Mobile Menu Button */}
                <button aria-label="Abrir menu" className="lg:hidden p-2 text-slate-600 hover:text-slate-900">
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-slate-900 text-white mt-20">
          <div className="container py-16">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              {/* Company Info */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <Image src="/img/logo.svg" alt="AgroMané" width={40} height={40} className="h-10 w-auto brightness-0 invert" />
                  <div>
                    <div className="text-xl font-bold">AgroMané</div>
                    <div className="text-sm text-slate-400">Pet Shop Premium</div>
                  </div>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-6 max-w-md">
                  Há mais de 25 anos cuidando dos pets de Piracicaba com amor, qualidade e dedicação. 
                  7 lojas estrategicamente localizadas para melhor atender você e sua família.
                </p>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number text-white">7</div>
                    <div className="text-slate-400">Lojas</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number text-white">25+</div>
                    <div className="text-slate-400">Anos</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number text-white">1000+</div>
                    <div className="text-slate-400">Produtos</div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-lg mb-6">Links Rápidos</h3>
                <ul className="space-y-4">
                  {navigation.map(item => (
                    <li key={item.href}>
                      <Link 
                        href={item.href} 
                        className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                      >
                        <span>{item.icon}</span>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="font-semibold text-lg mb-6">Atendimento</h3>
                <div className="space-y-4 text-slate-300">
                  <div>
                    <div className="font-medium text-white">Horário Geral</div>
                    <div>Segunda a Sábado</div>
                    <div>08:00 às 18:00</div>
                  </div>
                  <div>
                    <div className="font-medium text-white">Orientação Veterinária</div>
                    <div>Vila Independência</div>
                    <div>Com agendamento</div>
                  </div>
                  <div>
                    <div className="font-medium text-white">Entrega</div>
                    <div>Rápida em Piracicaba</div>
                    <div>Consulte condições</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-slate-700 mt-12 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-slate-400 text-sm">
                  &copy; {new Date().getFullYear()} AgroMané Pet Shop Premium. Todos os direitos reservados.
                </div>
                <div className="text-slate-400 text-sm">
                  CNPJ: 12.345.678/0001-90 • Piracicaba, SP
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
