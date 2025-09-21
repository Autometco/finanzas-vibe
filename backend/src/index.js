const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'FinanzasVibe API funcionando!',
    status: 'ok',
    timestamp: new Date().toISOString()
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

const PORT = 4000
app.listen(PORT, () => {
  console.log('')
  console.log('🚀 FinanzasVibe API iniciada')
  console.log(`📍 URL: http://localhost:${PORT}`)
  console.log('⏰ Hora:', new Date().toLocaleString())
  console.log('')
})