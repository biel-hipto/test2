import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Amplifon España - Audífonos y Soluciones Auditivas</title>
        <meta name="description" content="Mejora tu audición con Amplifon España. Audífonos de última tecnología, prueba gratuita y atención personalizada. ¡Agenda tu cita hoy!" />
        <meta name="theme-color" content="#ffffff" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet" />
        
        {/* Tailwind CSS */}
        <script src="https://cdn.tailwindcss.com"></script>
        
        {/* FontAwesome Icons */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        
        {/* Custom CSS */}
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Tailwind Config */}
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              theme: {
                extend: {
                  fontFamily: {
                    'nunito': ['Nunito', 'sans-serif'],
                    'roboto': ['Roboto', 'sans-serif'],
                  },
                  colors: {
                    'amplifon-blue': '#0066CC',
                    'amplifon-orange': '#FF6B35',
                    'amplifon-gray': '#F8F9FA',
                    'amplifon-dark': '#2C3E50'
                  }
                }
              }
            }
          `
        }} />
      </head>
      <body className="font-roboto">{children}</body>
    </html>
  )
})
