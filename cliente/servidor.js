const express = require('express')
const app = express()
const PORT = 4200

app.use(express.static(__dirname + '/public'))

app.listen(PORT, () => {
    console.log(`Cliente en http://localhost:${PORT}`)
})
