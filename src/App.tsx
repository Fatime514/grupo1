/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Droplet, 
  Camera, 
  Truck, 
  ShieldCheck, 
  Leaf, 
  Clock, 
  MapPin, 
  Calendar, 
  Home,
  Star,
  CheckCircle2,
  BugOff,
  Files,
  Heart,
  ChevronRight,
  Instagram,
  Facebook,
} from 'lucide-react';

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="w-10 h-12 border-2 border-green-deep flex items-center justify-center rounded-t-full rounded-b-lg p-1">
      <Leaf className="text-green-deep w-6 h-6" />
    </div>
    <div>
      <h1 className="font-serif text-2xl tracking-tight leading-none font-semibold uppercase">The Green Suite</h1>
      <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 italic">Hotel vacacional para plantas</p>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-green-deep selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-deep/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-80">
            {['Inicio', 'Nuestro Hotel', 'Servicios', 'Cómo funciona', 'Galería', 'Preguntas frecuentes'].map((item) => (
              <a key={item} href="#" className="hover:text-green-accent transition-colors">{item}</a>
            ))}
          </div>

          <button className="bg-green-deep text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-green-accent transition-all shadow-sm">
            Reservar ahora
          </button>
        </div>
      </nav>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="font-serif text-6xl lg:text-7xl leading-[1.1] font-semibold">
                El primer hotel vacacional para plantas.
              </h2>
              <p className="font-serif text-3xl italic opacity-80">
                Porque ellas también merecen unas vacaciones.
              </p>
            </div>
            
            <p className="text-lg leading-relaxed max-w-xl opacity-90">
              En The Green Suite cuidamos de tus plantas como si fueran nuestras. 
              Hidratación personalizada, sesiones de fotos diarias y transporte VIP 
              de puerta a puerta para que tú viajes tranquilo y ellas vivan su mejor estancia.
            </p>

            <div className="grid md:grid-cols-3 gap-8 pb-4">
              <div className="space-y-3">
                <Droplet className="text-green-accent w-8 h-8" />
                <h3 className="font-serif text-xl font-semibold italic">Hidratación personalizada</h3>
                <p className="text-xs opacity-80 leading-relaxed">Cada planta recibe justo la cantidad de agua que necesita. Ni más, ni menos. Como en un spa, pero con raíces.</p>
              </div>
              <div className="space-y-3">
                <Camera className="text-green-accent w-8 h-8" />
                <h3 className="font-serif text-xl font-semibold italic">Fotos diarias</h3>
                <p className="text-xs opacity-80 leading-relaxed">Sesiones de fotos diarias para que veas lo feliz que está tu planta y no tenga que escribirte (sí, ellas también extrañan).</p>
              </div>
              <div className="space-y-3">
                <Truck className="text-green-accent w-8 h-8" />
                <h3 className="font-serif text-xl font-semibold italic">Transporte VIP</h3>
                <p className="text-xs opacity-80 leading-relaxed">Servicio de recogida y entrega puerta a puerta. Cómodo, seguro y con chofer profesional (para plantas exigentes).</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button className="bg-green-deep text-white px-8 py-4 rounded-md font-medium hover:bg-green-accent transition-all shadow-lg transform hover:-translate-y-1">
                Reservar ahora
              </button>
              <button className="flex items-center gap-2 font-medium hover:text-green-accent transition-colors group">
                Conoce nuestro hotel <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=1000" 
                alt="Lobby del hotel" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/5"></div>
              
              {/* Floating Plant Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] text-center"
              >
                <div className="flex justify-center mb-2">
                  <Heart className="w-5 h-5 text-red-400 fill-red-400" />
                </div>
                <p className="text-[10px] leading-tight font-medium uppercase mb-2">Amado por más de 500 plantas y sus dueños</p>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                </div>
              </motion.div>

              {/* Main Plant In Pot Overlay */}
              <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[120%]">
                 <img 
                  src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800" 
                  alt="Planta destacada"
                  className="w-80 mx-auto drop-shadow-2xl rounded-full border-8 border-white p-2"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Premium Experience Section */}
        <section className="bg-white py-24 mt-24">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl text-center mb-16 italic font-medium">Más que un cuidado, una experiencia premium</h2>
            
            <div className="grid md:grid-cols-4 gap-12">
              {[
                { icon: ShieldCheck, title: "Instalaciones de lujo", desc: "Ambientes diseñados para el descanso, la luz perfecta y la paz que toda planta merece." },
                { icon: Leaf, title: "Lo mejor de la naturaleza", desc: "Sustratos premium, productos naturales y mimos expertos." },
                { icon: Clock, title: "Atención experta 24/7", desc: "Nuestro equipo botánico está siempre atento a cada detalle." },
                { icon: Home, title: "Ambiente seguro y relajante", desc: "Sin plagas, sin estrés y con la tranquilidad de un hogar lejos de casa." }
              ].map((item, i) => (
                <div key={i} className="space-y-4 border-l border-green-deep/10 pl-8">
                  <item.icon className="w-10 h-10 text-green-accent" />
                  <h3 className="font-serif text-xl font-semibold italic">{item.title}</h3>
                  <p className="text-sm opacity-80 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works Flow */}
        <section className="py-24 bg-green-soft/50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl mb-24 italic font-medium">Así funciona la mejor estancia de su vida</h2>
            
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative">
               {/* Dash Connectors (Visible on desktop) */}
               <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] border-t-2 border-dashed border-green-deep/10 pointer-events-none"></div>

              {[
                { icon: Calendar, step: "1. Reserva", desc: "Elige las fechas y el tipo de cuidado que tu planta necesita." },
                { icon: Truck, step: "2. Recogida VIP", desc: "Pasamos por tu planta a la puerta de tu casa. Viaja en primera clase." },
                { icon: Leaf, step: "3. Estancia premium", desc: "Disfruta de hidratación personalizada, luz ideal y cuidados expertos." },
                { icon: Camera, step: "4. Fotos diarias", desc: "Te enviamos fotos diarias para que veas qué bien la está pasando." },
                { icon: Home, step: "5. Regreso feliz", desc: "Te llevamos tu planta sana, radiante y lista para seguir creciendo." }
              ].map((item, i) => (
                <div key={i} className="flex-1 space-y-6 relative z-10">
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto border border-green-deep/5">
                    <item.icon className="w-10 h-10 text-green-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold italic">{item.step}</h3>
                    <p className="text-sm opacity-80 max-w-[200px] mx-auto">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[350px_1fr] gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-serif text-5xl leading-tight font-semibold italic">Un hotel pensado para su bienestar</h2>
              <p className="text-lg opacity-90 leading-relaxed">
                Suites diseñadas para cada tipo de planta. Luz natural, humedad perfecta y espacios que invitan al descanso (y a la fotosíntesis).
              </p>
              <button className="bg-green-deep text-white px-8 py-4 rounded-md font-medium hover:bg-green-accent transition-all shadow-md">
                Ver galería completa
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 aspect-video lg:aspect-auto">
              {[
                "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=600"
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden shadow-lg h-64 md:h-80"
                >
                  <img src={img} alt={`Suite ${i+1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="border-t border-green-deep/10 pt-16 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center justify-between border-b border-green-deep/10 pb-16">
              <div className="flex items-center gap-4 border-l-4 border-green-deep pl-6">
                 <p className="font-serif text-3xl font-medium italic">"Tu tranquilidad es nuestra prioridad. Tu planta, nuestra pasión."</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { icon: ShieldCheck, text: "Seguro de estancia incluido" },
                  { icon: BugOff, text: "Sin insectos ni plagas" },
                  { icon: Files, text: "Reportes diarios garantizados" },
                  { icon: CheckCircle2, text: "Satisfacción 100% garantizada" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 opacity-80">
                    <item.icon className="w-6 h-6 text-green-accent shrink-0" />
                    <span className="text-sm font-medium leading-tight">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-green-deep text-white/90 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-16 mb-24">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-12 border-2 border-white flex items-center justify-center rounded-t-full rounded-b-lg p-1">
                  <Leaf className="text-white w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl tracking-tight leading-none font-semibold uppercase">The Green Suite</h2>
                  <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 italic">Hotel vacacional para plantas</p>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors"><Facebook className="w-5 h-5" /></a>
                <div className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors flex items-center justify-center">
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 448 512"><path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h.14a122.18 122.18 0 0 0 108.15 101.32v86.42z"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest opacity-60">Hotel</h3>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Nuestro Hotel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instalaciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seguridad</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest opacity-60">Servicios</h3>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Hidratación personalizada</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fotos diarias</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Transporte VIP</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest opacity-60">Ayuda</h3>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Preguntas frecuentes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Políticas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs opacity-60">
            <p>© 2026 The Green Suite. Todos los derechos reservados.</p>
            <p className="flex items-center gap-1">Hecho con <Heart className="w-3 h-3 fill-green-accent text-green-accent" /> para las plantas.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
