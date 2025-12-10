"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  Sparkles,
  Car,
  Shield,
  Droplets,
} from "lucide-react";

export default function AutoCleanSite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Lavagem Premium",
      description:
        "Lavagem detalhada com produtos premium e técnicas profissionais para um brilho impecável.",
      price: "A partir de R$ 45",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Polimento Cristalizado",
      description:
        "Remoção de riscos e imperfeições com polimento de alta performance e acabamento cristalizado.",
      price: "A partir de R$ 180",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Vitrificação de Pintura",
      description:
        "Proteção duradoura com nanotecnologia que preserva o brilho e protege contra intempéries.",
      price: "A partir de R$ 350",
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Higienização Interna",
      description:
        "Limpeza profunda do interior com produtos específicos e técnicas de higienização completa.",
      price: "A partir de R$ 80",
    },
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      rating: 5,
      comment:
        "Excelente trabalho! Meu carro ficou como novo. Profissionais muito competentes e atenciosos.",
      service: "Vitrificação Completa",
    },
    {
      name: "Ana Costa",
      rating: 5,
      comment:
        "Superou minhas expectativas. O polimento ficou perfeito e o atendimento foi excepcional.",
      service: "Polimento Premium",
    },
    {
      name: "Roberto Lima",
      rating: 5,
      comment:
        "Melhor estética automotiva de Fortaleza. Sempre deixo meu carro aqui, qualidade garantida!",
      service: "Lavagem + Enceramento",
    },
  ];

  const imagens = [
    "/auto1.jpeg",
    "/banner2.png",
    "/polimento.jpeg",
    "/vetrificaçao.jpeg",
    "/interno.png",
    "/interno4.jpg",
    "/lavagem.png",
    "/auto2.jpg",
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-28 h-28 rounded-full flex items-center justify-center">
              <img
                src="/logo.png?width=180&height=180"
                alt="Auto Clean Logo"
                className="w-28 h-28 object-contain"
              />
            </div>
            <div>
              <span className="hidden md:block font-bold text-xl bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent">
                Auto Clean
              </span>
              <span className="hidden md:block text-sm text-gray-500">
                Estética Premium
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-yellow-400 transition-colors">
              Início
            </a>
            <a
              href="#services"
              className="hover:text-yellow-400 transition-colors"
            >
              Serviços
            </a>
            <a
              href="#gallery"
              className="hover:text-yellow-400 transition-colors"
            >
              Galeria
            </a>
            <a
              href="#testimonials"
              className="hover:text-yellow-400 transition-colors"
            >
              Depoimentos
            </a>
            <a
              href="#contact"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-yellow-400/25 transition-all"
            >
              Contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              <a
                href="#home"
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </a>
              <a
                href="#services"
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </a>
              <a
                href="#gallery"
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Galeria
              </a>
              <a
                href="#testimonials"
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Depoimentos
              </a>
              <a
                href="#contact"
                className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2 rounded-full font-semibold text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/banner.png?height=1080&width=1920')`,
            filter: "brightness(0.4)",
          }}
        ></div>

        <div className="relative z-20 container mx-auto px-4 text-center md:text-left">
          <div className="max-w-4xl">
            <div className="flex items-center justify-center md:justify-start mb-4">
              <MapPin className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="text-yellow-400 font-medium">Fortaleza, CE</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Estética
              <span className="block bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Automotiva
              </span>
              <span className="block text-4xl md:text-5xl text-gray-300">
                Premium
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
              Transformamos seu veículo com serviços de alta qualidade,
              tecnologia de ponta e cuidado artesanal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-yellow-400/25 transition-all transform hover:scale-105">
                Agendar Agora
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
              <button className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:text-black transition-all">
                Ver Serviços
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 bg-gradient-to-b from-black to-gray-900"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nossos{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Serviços
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços premium para deixar seu
              veículo impecável
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-yellow-400 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-400 font-bold">
                    {service.price}
                  </span>
                  <button className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-yellow-500 transition-colors">
                    Agendar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nossos{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Resultados
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              Veja a transformação que fazemos em cada veículo
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {imagens.map((img, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-xl aspect-square"
              >
                <img
                  src={img}
                  alt={`Trabalho ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold">
                      Resultado Premium
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                300+
              </div>
              <p className="text-gray-400">Clientes Satisfeitos</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                5
              </div>
              <p className="text-gray-400">Anos de Experiência</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                1000+
              </div>
              <p className="text-gray-400">Serviços Realizados</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                100%
              </div>
              <p className="text-gray-400">Garantia de Qualidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O que nossos{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                clientes
              </span>{" "}
              dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-yellow-400">
                    {testimonial.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Pronto para transformar seu veículo?
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Agende agora mesmo e experimente o melhor em estética automotiva
            premium
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-yellow-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition-colors">
              <Phone className="inline w-5 h-5 mr-2" />
              Ligar Agora
            </button>
            <button className="border-2 border-black text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-black hover:text-yellow-400 transition-all">
              WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-b from-gray-900 to-black"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Visite nossa{" "}
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  estética
                </span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Localizada no coração de Fortaleza, oferecemos um ambiente
                moderno e profissional para cuidar do seu veículo.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 text-yellow-400 mr-4" />
                  <span>Fortaleza, Ceará - Brasil</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 text-yellow-400 mr-4" />
                  <span>Segunda à Sábado: 8h às 18h</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-yellow-400 mr-4" />
                  <span>(85) 9999-9999</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151501.0783801678!2d-38.72472007354288!3d-3.778111462359377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c74c3f464c783f%3A0x4661c60a0c6b37ca!2sFortaleza%20-%20Cear%C3%A1!5e0!3m2!1sen!2sbr!4v1737244280401!5m2!1sen!2sbr"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img
                src="/logo.png?width=180&height=180"
                alt="Auto Clean Logo"
                className="w-20 h-20 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Auto Clean
                </h3>
                <p className="text-sm text-gray-400">Estética Premium</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-400 mb-2">
                © 2024 Auto Clean. Todos os direitos reservados.
              </p>
              <p className="text-sm text-gray-500">
                Desenvolvido por{" "}
                <span className="text-yellow-400 font-semibold">
                  Francisco Marques
                </span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/5585999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-50"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
