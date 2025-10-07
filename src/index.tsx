import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { renderer } from './renderer'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

app.use(renderer)

// Main landing page
app.get('/', (c) => {
  return c.render(
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white shadow-md">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <img src="/static/logo-amplifon.png" alt="Amplifon" className="h-10 mr-3" />
            <span className="text-2xl font-nunito font-bold text-amplifon-blue">Amplifon</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#servicios" className="text-gray-700 hover:text-amplifon-blue transition-colors">Servicios</a>
            <a href="#productos" className="text-gray-700 hover:text-amplifon-blue transition-colors">Productos</a>
            <a href="#nosotros" className="text-gray-700 hover:text-amplifon-blue transition-colors">Nosotros</a>
            <a href="#contacto" className="text-gray-700 hover:text-amplifon-blue transition-colors">Contacto</a>
          </div>
          <button 
            className="bg-amplifon-orange text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
            onclick="document.getElementById('formulario-cita').scrollIntoView({behavior: 'smooth'})"
          >
            Cita Gratuita
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-amplifon-gray to-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-nunito font-bold text-amplifon-dark leading-tight">
                Redescubre el
                <span className="text-amplifon-orange"> Placer</span>
                <br />de Escuchar
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Con más de 75 años de experiencia, Amplifon te ofrece las mejores soluciones auditivas. 
                Prueba gratuita, tecnología avanzada y atención personalizada.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  className="bg-amplifon-orange text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
                  onclick="document.getElementById('formulario-cita').scrollIntoView({behavior: 'smooth'})"
                >
                  <i className="fas fa-calendar-alt mr-2"></i>
                  Agenda tu Cita Gratuita
                </button>
                <button className="border-2 border-amplifon-blue text-amplifon-blue px-8 py-4 rounded-full text-lg font-semibold hover:bg-amplifon-blue hover:text-white transition-all">
                  <i className="fas fa-phone mr-2"></i>
                  900 123 456
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amplifon-blue">75+</div>
                  <div className="text-sm text-gray-500">Años de experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amplifon-blue">500+</div>
                  <div className="text-sm text-gray-500">Centros en España</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amplifon-blue">98%</div>
                  <div className="text-sm text-gray-500">Satisfacción</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="/static/hero-audifonos.jpg" alt="Mujer feliz usando audífonos Amplifon" className="rounded-2xl shadow-2xl w-full" />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-star text-yellow-400 text-xl"></i>
                  <div>
                    <div className="font-semibold">4.8/5 estrellas</div>
                    <div className="text-sm text-gray-500">+10,000 reseñas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-nunito font-bold text-amplifon-dark mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos una gama completa de servicios auditivos para mejorar tu calidad de vida
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-amplifon-gray hover:shadow-lg transition-all">
              <div className="bg-amplifon-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-user-md text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Evaluación Auditiva Gratuita</h3>
              <p className="text-gray-600 mb-6">
                Prueba completa de audición realizada por especialistas certificados
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Audiometría completa</li>
                <li>• Sin compromiso</li>
                <li>• Resultados inmediatos</li>
              </ul>
            </div>

            <div className="text-center p-8 rounded-2xl bg-amplifon-gray hover:shadow-lg transition-all">
              <div className="bg-amplifon-orange text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-headphones text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Prueba de Audífonos</h3>
              <p className="text-gray-600 mb-6">
                Prueba diferentes modelos durante 30 días sin compromiso
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• 30 días de prueba</li>
                <li>• Múltiples modelos</li>
                <li>• Ajuste personalizado</li>
              </ul>
            </div>

            <div className="text-center p-8 rounded-2xl bg-amplifon-gray hover:shadow-lg transition-all">
              <div className="bg-amplifon-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-tools text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Mantenimiento y Reparación</h3>
              <p className="text-gray-600 mb-6">
                Servicio técnico especializado para mantener tus audífonos en perfecto estado
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Limpieza profesional</li>
                <li>• Reparaciones rápidas</li>
                <li>• Garantía extendida</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Section */}
      <section id="productos" className="py-20 bg-amplifon-gray">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-nunito font-bold text-amplifon-dark mb-4">
              Tecnología Avanzada
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los audífonos más innovadores del mercado, adaptados a tu estilo de vida
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
              <img src="/static/audifonos-invisibles.jpg" alt="Audífonos invisibles" className="w-full h-40 object-cover rounded-lg mb-4" />
              <h3 className="font-semibold mb-2">Invisibles</h3>
              <p className="text-sm text-gray-600 mb-4">Discretos y cómodos, prácticamente invisibles</p>
              <div className="text-amplifon-orange font-semibold">Desde €890</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
              <img src="/static/audifonos-ric.jpg" alt="Audífonos RIC" className="w-full h-40 object-cover rounded-lg mb-4" />
              <h3 className="font-semibold mb-2">RIC</h3>
              <p className="text-sm text-gray-600 mb-4">Receptor en el conducto, máxima naturalidad</p>
              <div className="text-amplifon-orange font-semibold">Desde €1,200</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
              <img src="/static/audifonos-bte.jpg" alt="Audífonos BTE" className="w-full h-40 object-cover rounded-lg mb-4" />
              <h3 className="font-semibold mb-2">BTE</h3>
              <p className="text-sm text-gray-600 mb-4">Detrás del oído, máxima potencia</p>
              <div className="text-amplifon-orange font-semibold">Desde €1,500</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
              <img src="/static/audifonos-smart.jpg" alt="Audífonos inteligentes" className="w-full h-40 object-cover rounded-lg mb-4" />
              <h3 className="font-semibold mb-2">Inteligentes</h3>
              <p className="text-sm text-gray-600 mb-4">Conectividad Bluetooth y app móvil</p>
              <div className="text-amplifon-orange font-semibold">Desde €1,800</div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              💰 <strong>Financiación sin intereses</strong> hasta 24 meses | 🔄 <strong>Garantía</strong> de 4 años
            </p>
            <button 
              className="bg-amplifon-blue text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
              onclick="document.getElementById('formulario-cita').scrollIntoView({behavior: 'smooth'})"
            >
              Ver Todos los Modelos
            </button>
          </div>
        </div>
      </section>

      {/* Testimonios Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-nunito font-bold text-amplifon-dark mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <div className="flex justify-center items-center space-x-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fas fa-star text-yellow-400 text-xl"></i>
              ))}
              <span className="ml-3 text-lg font-semibold">4.8/5 (10,247 reseñas)</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-amplifon-gray p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Después de años sin escuchar bien, Amplifon me ha devuelto la alegría de las conversaciones. 
                El trato ha sido excelente desde el primer día."
              </p>
              <div className="flex items-center">
                <img src="/static/testimonio-1.jpg" alt="María González" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold">María González</div>
                  <div className="text-sm text-gray-500">Madrid</div>
                </div>
              </div>
            </div>

            <div className="bg-amplifon-gray p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Los audífonos invisibles de Amplifon han cambiado mi vida. Nadie nota que los llevo 
                y la calidad del sonido es increíble."
              </p>
              <div className="flex items-center">
                <img src="/static/testimonio-2.jpg" alt="Carlos Ruiz" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold">Carlos Ruiz</div>
                  <div className="text-sm text-gray-500">Barcelona</div>
                </div>
              </div>
            </div>

            <div className="bg-amplifon-gray p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "El servicio técnico es excepcional. Siempre están disponibles para cualquier ajuste 
                o consulta. Muy recomendable."
              </p>
              <div className="flex items-center">
                <img src="/static/testimonio-3.jpg" alt="Ana Fernández" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold">Ana Fernández</div>
                  <div className="text-sm text-gray-500">Valencia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="formulario-cita" className="py-20 bg-gradient-to-br from-amplifon-blue to-amplifon-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-nunito font-bold text-white mb-4">
                Agenda tu Cita Gratuita
              </h2>
              <p className="text-xl text-blue-100">
                Evaluación auditiva completa sin compromiso. ¡Te llamamos en menos de 2 horas!
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <form id="contact-form" className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre completo *</label>
                  <input type="text" name="nombre" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue" placeholder="Tu nombre completo" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono *</label>
                  <input type="tel" name="telefono" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue" placeholder="600 123 456" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input type="email" name="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue" placeholder="tu@email.com" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Edad</label>
                  <select name="edad" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue">
                    <option value="">Selecciona tu edad</option>
                    <option value="18-35">18-35 años</option>
                    <option value="36-50">36-50 años</option>
                    <option value="51-65">51-65 años</option>
                    <option value="66-80">66-80 años</option>
                    <option value="80+">Más de 80 años</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Centro preferido</label>
                  <select name="centro" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue">
                    <option value="">Selecciona un centro</option>
                    <option value="madrid-centro">Madrid Centro</option>
                    <option value="madrid-norte">Madrid Norte</option>
                    <option value="barcelona-centro">Barcelona Centro</option>
                    <option value="valencia-centro">Valencia Centro</option>
                    <option value="sevilla-centro">Sevilla Centro</option>
                    <option value="otros">Otro centro</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">¿Cuándo prefieres que te contactemos?</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="horario" value="manana" className="mr-2" />
                      Mañana (9-13h)
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="horario" value="tarde" className="mr-2" />
                      Tarde (14-18h)
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="horario" value="cualquiera" className="mr-2" checked />
                      Cualquier momento
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="horario" value="urgente" className="mr-2" />
                      ¡Ahora mismo!
                    </label>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Comentarios adicionales</label>
                  <textarea name="comentarios" rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amplifon-blue" placeholder="Cuéntanos sobre tu situación auditiva actual..."></textarea>
                </div>
                
                <div className="md:col-span-2">
                  <label className="flex items-start">
                    <input type="checkbox" name="privacidad" required className="mt-1 mr-3" />
                    <span className="text-sm text-gray-600">
                      Acepto la <a href="#" className="text-amplifon-blue underline">política de privacidad</a> y autorizo el tratamiento de mis datos para recibir información comercial de Amplifon España.
                    </span>
                  </label>
                </div>
                
                <div className="md:col-span-2 text-center">
                  <button type="submit" className="bg-amplifon-orange text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg">
                    <i className="fas fa-calendar-check mr-2"></i>
                    Enviar Solicitud
                  </button>
                  <p className="text-sm text-gray-500 mt-4">
                    <i className="fas fa-shield-alt mr-1"></i>
                    Te contactaremos en menos de 2 horas laborales
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amplifon-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl font-nunito font-bold">Amplifon</span>
              </div>
              <p className="text-gray-300 mb-4">
                Líder mundial en soluciones auditivas con más de 75 años de experiencia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-facebook text-xl"></i></a>
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-twitter text-xl"></i></a>
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-instagram text-xl"></i></a>
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-youtube text-xl"></i></a>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Servicios</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Evaluación auditiva</a></li>
                <li><a href="#" className="hover:text-white">Prueba de audífonos</a></li>
                <li><a href="#" className="hover:text-white">Mantenimiento</a></li>
                <li><a href="#" className="hover:text-white">Accesorios</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Productos</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Audífonos invisibles</a></li>
                <li><a href="#" className="hover:text-white">RIC</a></li>
                <li><a href="#" className="hover:text-white">BTE</a></li>
                <li><a href="#" className="hover:text-white">Inteligentes</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2 text-gray-300">
                <li><i className="fas fa-phone mr-2"></i> 900 123 456</li>
                <li><i className="fas fa-envelope mr-2"></i> info@amplifon.es</li>
                <li><i className="fas fa-map-marker-alt mr-2"></i> +500 centros</li>
                <li><i className="fas fa-clock mr-2"></i> Lun-Vie 9:00-18:00</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-12 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Amplifon España. Todos los derechos reservados. | <a href="#" className="hover:text-white">Política de Privacidad</a> | <a href="#" className="hover:text-white">Términos de Uso</a></p>
          </div>
        </div>
      </footer>

      {/* JavaScript para el formulario */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.getElementById('contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            // Por ahora, mostramos un mensaje de confirmación
            
            alert('¡Gracias! Hemos recibido tu solicitud. Te contactaremos en las próximas 2 horas laborales.');
            
            // Opcional: resetear el formulario
            this.reset();
          });
          
          // Smooth scroll para los enlaces del menú
          document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                target.scrollIntoView({
                  behavior: 'smooth'
                });
              }
            });
          });
        `
      }} />
    </div>
  )
})

// API endpoint para el formulario de contacto
app.post('/api/contact', async (c) => {
  const data = await c.req.json()
  
  // Aquí se procesaría el formulario (envío de email, guardar en DB, etc.)
  console.log('Nuevo contacto:', data)
  
  return c.json({ 
    success: true, 
    message: 'Solicitud recibida correctamente' 
  })
})

export default app
