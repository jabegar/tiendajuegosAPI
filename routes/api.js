const express = require('express')
const Juego = require('../models/juegos')
const router = express.Router()


router.get('/', async (req, res) => {
    var filtro = {}
    if (req.query.plataforma) filtro.plataforma = req.query.plataforma
    if (req.query.max) {
        const max = Number(req.query.max)
        if (isNaN(max)) return res.status(400).json({ error: 'max debe ser un número' })
        filtro.precio = { $lte: max }
    }
    const arrayJuegos = await Juego.find(filtro).sort({ titulo: 1 })
    res.json(arrayJuegos)
})

router.get('/:id', async (req, res) => {
    try {
        const juego = await Juego.findById(req.params.id)
        if (!juego) return res.status(404).json({ error: 'Juego no encontrado' })
        res.json(juego)
    } catch {
        res.status(400).json({ error: 'Id no válido' })
    }
})

router.post('/', async (req, res) => {
    try {
        const nuevo = await Juego.create(req.body)
        res.status(201).json(nuevo)
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Ya existe un juego con ese título' })
        }
        res.status(400).json({ error: 'Revisa los datos: título, plataforma y precio son obligatorios y el precio no puede ser negativo' })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const opciones = {
            returnDocument: 'after',
            runValidators: true
        }
        const actualizado = await Juego.findByIdAndUpdate(req.params.id, req.body, opciones)
        if (!actualizado) {
            return res.status(404).json({ error: 'Juego no encontrado' })
        }
        res.json(actualizado)
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Ya existe un juego con ese título' })
        }
        res.status(400).json({ error: 'Revisa los datos: título, plataforma y precio son obligatorios y el precio no puede ser negativo' })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const borrado = await Juego.findByIdAndDelete(req.params.id)
        if (!borrado) {
            return res.status(404).json({ error: 'Juego no encontrado' })
        }
        res.status(204).end()
    } catch {
        res.status(400).json({ error: 'Id no válido' })
    }
})

module.exports = router