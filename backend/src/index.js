const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/gastos', (req, res) => {
  // Datos de ejemplo con el formato correcto
  const gastosEjemplo = [
    {
      id: 1, 
      monto: 750, 
      categoria: 'servicios', 
      descripcion: 'Internet',
      fecha: new Date().toISOString(),
      icono: '💡',
      color: '#7CFC00'
    },
    {
      id: 2, 
      monto: 1200, 
      categoria: 'renta', 
      descripcion: 'Alquiler',
      fecha: new Date().toISOString(),
      icono: '🏠',
      color: '#FF6B35'
    },
    {
      id: 3, 
      monto: 350, 
      categoria: 'comida', 
      descripcion: 'Supermercado',
      fecha: new Date().toISOString(),
      icono: '🍔',
      color: '#FF7A59'
    }
  ]

  res.json({
    success: true,
    gastos: gastosEjemplo
  })
})

app.post('/api/gastos', (req, res) => {
  console.log('📝 Datos recibidos:', req.body)
  res.json({
    success: true,
    mensaje: 'Gasto registrado correctamente',
    datos: req.body
  })
})
const PORT = process.env.PORT || 4000
app.listen(PORT, '0.0.0.0', () => {
  console.log('')
  console.log('🚀 FinanzasVibe API iniciada')
  console.log(`📍 URL: http://localhost:${PORT}`)
  console.log('⏰ Hora:', new Date().toLocaleString())
  console.log('')
})