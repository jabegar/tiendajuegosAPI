require('dotenv').config({ quiet: true })
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const PORT = process.env.PORT | 3000

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Base de datos conectada'))
    .catch((err) => console.error('Error BD:', err.message))
    
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use('/api', cors({ origin: 'http://localhost:4200' }))

app.use('/', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))
app.use('/api/juegos', require('./routes/api'))

app.use((req, res) => {
    res.status(404).render('404', { titulo: 'Página no encontrada' })
})
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`)
})
