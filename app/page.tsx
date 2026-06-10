"use client"

import { useState } from "react"
import { Check, Shield, Car, Percent, FileText, ArrowRight, Star, Clock, HelpCircle, Phone, Menu, X } from "lucide-react"

// Definición de Tipos
interface Policy {
  id: string
  insurer: "FEDPA" | "Regional de Seguros" | "Internacional de Seguros"
  name: string
  cashPrice: number
  creditPrice: number
  creditPayments: number
  color: string
  bgGradient: string
  borderColor: string
  benefits: string[]
  includes: string[]
}

// 9 Planes de Autos en Panamá (Distribuidos Fijos)
const policies: Policy[] = [
  // --- FEDPA ---
  {
    id: "fedpa-basico",
    insurer: "FEDPA",
    name: "Plan Básico",
    cashPrice: 130.00,
    creditPrice: 158.26,
    creditPayments: 2,
    color: "text-blue-600",
    bgGradient: "from-blue-50 to-white",
    borderColor: "border-blue-200",
    benefits: ["Cobertura legal", "Ambulancia por accidente", "Grúa por accidente (1 evento al año, límite anual de $100)"],
    includes: ["Daños a propiedad ajena: $5,000", "Gastos funerarios: $1,500", "Lesiones corporales: $5,000 / $10,000"]
  },
  {
    id: "fedpa-intermedio",
    insurer: "FEDPA",
    name: "Plan Intermedio",
    cashPrice: 151.75,
    creditPrice: 184.73,
    creditPayments: 3,
    color: "text-blue-600",
    bgGradient: "from-blue-50 to-white",
    borderColor: "border-blue-300",
    benefits: ["Cobertura legal", "Ambulancia por accidente", "Grúa por accidente (2 eventos al año, límite anual de $200)"],
    includes: ["Daños a propiedad ajena: $10,000", "Gastos funerarios: $2,000", "Lesiones corporales: $10,000 / $20,000"]
  },
  {
    id: "fedpa-completo",
    insurer: "FEDPA",
    name: "Plan Completo",
    cashPrice: 186.25,
    creditPrice: 226.73,
    creditPayments: 4,
    color: "text-blue-700",
    bgGradient: "from-blue-100 to-white",
    borderColor: "border-blue-400",
    benefits: ["Cobertura legal", "Ambulancia por accidente", "Grúa por accidente (3 eventos al año, límite anual de $300)"],
    includes: ["Daños a propiedad ajena: $15,000", "Gastos funerarios: $2,500", "Lesiones corporales: $15,000 / $30,000"]
  },

  // --- REGIONAL DE SEGUROS ---
  {
    id: "regional-bronce",
    insurer: "Regional de Seguros",
    name: "Plan Bronce",
    cashPrice: 110.00,
    creditPrice: 130.00,
    creditPayments: 2,
    color: "text-orange-600",
    bgGradient: "from-orange-50 to-white",
    borderColor: "border-orange-200",
    benefits: ["Asistencia vial básica", "Ambulancia", "Orientación legal telefónica"],
    includes: ["Daños a propiedad ajena: $5,000", "Gastos funerarios: $1,000", "Lesiones corporales: $5,000 / $10,000"]
  },
  {
    id: "regional-plata",
    insurer: "Regional de Seguros",
    name: "Plan Plata",
    cashPrice: 135.00,
    creditPrice: 160.00,
    creditPayments: 3,
    color: "text-orange-600",
    bgGradient: "from-orange-50 to-white",
    borderColor: "border-orange-300",
    benefits: ["Asistencia vial extendida", "Ambulancia ilimitada", "Cerrajeria y cambio de llanta"],
    includes: ["Daños a propiedad ajena: $10,000", "Gastos funerarios: $1,500", "Lesiones corporales: $10,000 / $20,000"]
  },
  {
    id: "regional-oro",
    insurer: "Regional de Seguros",
    name: "Plan Oro",
    cashPrice: 165.00,
    creditPrice: 195.00,
    creditPayments: 4,
    color: "text-orange-700",
    bgGradient: "from-orange-100 to-white",
    borderColor: "border-orange-400",
    benefits: ["Asistencia vial Premium", "Auto de sustitución (hasta 3 días)", "Gestión de trámites en accidentes"],
    includes: ["Daños a propiedad ajena: $20,000", "Gastos funerarios: $2,000", "Lesiones corporales: $20,000 / $40,000"]
  },

  // --- INTERNACIONAL DE SEGUROS ---
  {
    id: "is-estandar",
    insurer: "Internacional de Seguros",
    name: "Plan Estándar",
    cashPrice: 140.00,
    creditPrice: 165.00,
    creditPayments: 2,
    color: "text-emerald-600",
    bgGradient: "from-emerald-50 to-white",
    borderColor: "border-emerald-200",
    benefits: ["Red de talleres autorizados", "Asistencia en carretera las 24 horas", "Médico a domicilio por urgencia vial"],
    includes: ["Daños a propiedad ajena: $7,500", "Gastos funerarios: $1,500", "Lesiones corporales: $7,500 / $15,000"]
  },
  {
    id: "is-optimo",
    insurer: "Internacional de Seguros",
    name: "Plan Óptimo",
    cashPrice: 170.00,
    creditPrice: 200.00,
    creditPayments: 3,
    color: "text-emerald-600",
    bgGradient: "from-emerald-50 to-white",
    borderColor: "border-emerald-300",
    benefits: ["Asistencia vial completa nacional", "Grúa sin límite de kilometraje", "Defensa legal penal y civil"],
    includes: ["Daños a propiedad ajena: $12,500", "Gastos funerarios: $2,000", "Lesiones corporales: $12,500 / $25,000"]
  },
  {
    id: "is-maxima",
    insurer: "Internacional de Seguros",
    name: "Plan Máxima Protección",
    cashPrice: 210.00,
    creditPrice: 245.00,
    creditPayments: 5,
    color: "text-emerald-700",
    bgGradient: "from-emerald-100 to-white",
    borderColor: "border-emerald-400",
    benefits: ["Asistencia vial VIP con conductor elegido", "Sustitución de llantas gratis (1 al año)", "Mayor cobertura legal del mercado"],
    includes: ["Daños a propiedad ajena: $25,000", "Gastos funerarios: $3,000", "Lesiones corporales: $25,000 / $50,000"]
  }
]

export default function InsuranceLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "credit">("cash")
  const [selectedInsurer, setSelectedInsurer] = useState<"TODAS" | "FEDPA" | "Regional de Seguros" | "Internacional de Seguros">("TODAS")

  // Filtrado lógico de pólizas
  const filteredPolicies = selectedInsurer === "TODAS" 
    ? policies 
    : policies.filter(p => p.insurer === selectedInsurer)

  const handleWhatsApp = (planName: string, insurer: string) => {
    const message = encodeURIComponent(`Hola Afiaza, deseo solicitar una cotización formal para el "${planName}" de la aseguradora ${insurer}. Quedo atento a los requisitos.`)
    window.open(`https://wa.me/50760000000?text=${message}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-500 selection:text-white">
      
      {/* MENÚ DE NAVEGACIÓN */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-gradient-to-tr from-blue-600 to-blue-400 p-2.5 rounded-xl shadow-md shadow-blue-200">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                AFIAZA
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
              <a href="#planes" className="hover:text-blue-600 transition-colors">Planes Disponibles</a>
              <a href="#requisitos" className="hover:text-blue-600 transition-colors">Requisitos</a>
              <a href="#faq" className="hover:text-blue-600 transition-colors">Preguntas Frecuentes</a>
              <button 
                onClick={() => handleWhatsApp("Contacto General", "General")}
                className="bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-blue-600 shadow-md shadow-slate-200 hover:shadow-blue-200 transition-all flex items-center gap-2"
              >
                <Phone className="h-4 w-4" /> Soporte
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menú Móvil */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 flex flex-col gap-4 shadow-inner">
            <a href="#planes" onClick={() => setIsMenuOpen(false)} className="py-2 text-slate-600 font-medium">Planes Disponibles</a>
            <a href="#requisitos" onClick={() => setIsMenuOpen(false)} className="py-2 text-slate-600 font-medium">Requisitos</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)} className="py-2 text-slate-600 font-medium">Preguntas Frecuentes</a>
            <button 
              onClick={() => { setIsMenuOpen(false); handleWhatsApp("Contacto General", "General"); }}
              className="bg-blue-600 text-white w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4" /> Hablar con un Asesor
            </button>
          </div>
        )}
      </nav>

      {/* SECCIÓN HERO PRINCIPAL */}
      <header className="relative bg-white pt-12 pb-20 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 flex flex-col gap-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold self-center md:self-start border border-blue-100 shadow-sm">
                <Car className="h-3.5 w-3.5" /> Seguro Obligatorio de Daños a Terceros en Panamá
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Cotiza tu Seguro de Daños a Terceros en <span className="text-blue-600">1 Minuto</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                Compara, elige y ahorra en tu póliza vehicular con las tres aseguradoras líderes del país. Emisión 100% digital sin papeleos ni filas.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-4">
                <a 
                  href="#planes" 
                  className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 group text-base"
                >
                  Ver Planes y Cotizar <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center justify-center gap-6 text-slate-500 font-medium text-sm">
                  <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-500" /> 100% Online</span>
                  <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-500" /> Sin Papeles</span>
                  <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-500" /> Póliza al Instante</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-transparent rounded-3xl filter blur-3xl opacity-30 transform -rotate-6 scale-95"></div>
              <img 
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600" 
                alt="Seguro de Auto Afiaza Panamá" 
                className="rounded-3xl shadow-2xl border border-slate-100 object-cover h-[450px] w-full transform hover:scale-[1.01] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </header>

      {/* SECCIÓN MÓDULO DE COTIZACIÓN (LOS 9 PLANES FIJOS) */}
      <section id="planes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center flex flex-col gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nuestros Planes Disponibles
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Explora las opciones de pólizas completas que tenemos preparadas para ti. Filtra por tu aseguradora preferida y elige tu forma de pago.
          </p>

          {/* FILTROS INTERACTIVOS */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-6">
            {/* Filtro Aseguradora */}
            <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-1 justify-center">
              {(["TODAS", "FEDPA", "Regional de Seguros", "Internacional de Seguros"] as const).map((insurer) => (
                <button
                  key={insurer}
                  onClick={() => setSelectedInsurer(insurer)}
                  className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all ${
                    selectedInsurer === insurer
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {insurer}
                </button>
              ))}
            </div>

            {/* Filtro Modalidad Pago */}
            <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex gap-1">
              <button
                onClick={() => setPaymentMethod("cash")}
                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all flex items-center gap-1.5 ${
                  paymentMethod === "cash"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Percent className="h-3.5 w-3.5" /> Pago Contado
              </button>
              <button
                onClick={() => setPaymentMethod("credit")}
                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all flex items-center gap-1.5 ${
                  paymentMethod === "credit"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Clock className="h-3.5 w-3.5" /> Pago Cuotas
              </button>
            </div>
          </div>
        </div>

        {/* PARRILLA DE TARJETAS FIJAS (GRID RESPONSIVO DESDE 1 HASTA 3 COLUMNAS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredPolicies.map((policy) => (
            <div
              key={policy.id}
              className={`bg-white rounded-3xl border ${policy.borderColor} shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1`}
            >
              {/* Encabezado del Plan */}
              <div className={`p-6 bg-gradient-to-b ${policy.bgGradient} border-b border-slate-100 flex flex-col gap-2 relative`}>
                <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                  {policy.insurer}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{policy.name}</h3>
                
                {/* Precios Lógicos Dinámicos */}
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-sm font-semibold text-slate-500">B/.</span>
                  <span className="text-4xl font-black text-slate-900 tracking-tight">
                    {paymentMethod === "cash" 
                      ? policy.cashPrice.toFixed(2) 
                      : (policy.creditPrice / policy.creditPayments).toFixed(2)
                    }
                  </span>
                  <span className="text-xs font-semibold text-slate-500 ml-1">
                    {paymentMethod === "cash" ? "/ pago único" : `/ ${policy.creditPayments} cuotas`}
                  </span>
                </div>
                {paymentMethod === "credit" && (
                  <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 self-start mt-1">
                    Total financiado: B/. {policy.creditPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Contenido / Coberturas */}
              <div className="p-6 flex-1 flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
                    <Shield className="h-3.5 w-3.5 text-slate-400" /> Límites de Cobertura
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {policy.includes.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-slate-400" /> Beneficios Adicionales
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {policy.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full shrink-0 mt-1.5"></div>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Botón de Compra Directa */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 mt-auto">
                <button
                  onClick={() => handleWhatsApp(policy.name, policy.insurer)}
                  className="w-full bg-slate-900 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-blue-600 shadow-sm transition-colors text-xs flex items-center justify-center gap-2"
                >
                  Emitir esta Póliza <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN REQUISITOS (PASO A PASO) */}
      <section id="requisitos" className="bg-white border-t border-b border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center flex flex-col gap-3 mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900">Requisitos para Contratación</h2>
            <p className="text-slate-600 max-w-lg mx-auto">Solo necesitas enviarnos fotos legibles de 3 documentos básicos por WhatsApp.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-full text-blue-600"><FileText className="h-6 w-6" /></div>
              <h3 className="font-bold text-lg text-slate-900">1. Cédula o Pasaporte</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Documento de identidad vigente del propietario actual o responsable legal del vehículo.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-full text-blue-600"><FileText className="h-6 w-6" /></div>
              <h3 className="font-bold text-lg text-slate-900">2. Licencia de Conducir</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Licencia de conducir vigente emitida por la ATTT de la República de Panamá.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-full text-blue-600"><Car className="h-6 w-6" /></div>
              <h3 className="font-bold text-lg text-slate-900">3. Registro Único Vehicular</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Copia legible del documento del auto para verificar marca, modelo, motor y chasis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN PREGUNTAS FRECUENTES (FAQ) */}
      <section id="faq" className="max-w-4xl mx-auto px-4 py-20">
        <div className="text-center flex flex-col gap-3 mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">Preguntas Frecuentes</h2>
          <p className="text-slate-600">Resuelve tus dudas generales sobre el seguro obligatorio de daños a terceros de forma inmediata.</p>
        </div>

        <div className="flex flex-col gap-4">
          {[
            {
              q: "¿Qué cubre exactamente el seguro de daños a terceros?",
              a: "Cubre principalmente los gastos por lesiones corporales, daños a propiedad ajena (bienes públicos o privados) y gastos funerarios que provoques a otras personas en un accidente vehicular donde seas el responsable legal."
            },
            {
              q: "¿Cuánto tiempo toma la emisión de la póliza?",
              a: "La emisión toma entre 15 a 30 minutos una vez confirmados los documentos correctos y verificado el pago vía transferencia bancaria o Yappy. Te enviamos el PDF directo a tu WhatsApp."
            },
            {
              q: "¿Esta póliza me sirve para sacar el revisado y placa en Panamá?",
              a: "Sí, todas nuestras pólizas emitidas por FEDPA, Regional e Internacional de Seguros son 100% válidas y aceptadas por los municipios a nivel nacional para realizar tus trámites vehiculares anuales."
            }
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <HelpCircle className="h-6 w-6 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-slate-950 mb-1 text-sm sm:text-base">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-500" />
            <span className="text-lg font-black tracking-tight text-white">AFIAZA</span>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} Afiaza Panamá. Todos los derechos reservados. Corredor de Seguros Autorizado.</p>
        </div>
      </footer>

    </div>
  )
}
