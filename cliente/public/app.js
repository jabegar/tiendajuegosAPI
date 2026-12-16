const API = 'http://localhost:3000/api/juegos'

const divError = document.getElementById('error')
const formulario = document.getElementById('formulario')
const total = document.getElementById('total')
const tbody = document.getElementById('juegos')

function mostrarError(mensaje) {
    divError.textContent = mensaje
    divError.classList.remove('d-none')
}

function ocultarError() {
    divError.textContent = ''
    divError.classList.add('d-none')
}

async function cargar() {
    try {
        const respuesta = await fetch(API)
        const juegos = await respuesta.json()
        ocultarError()
        total.textContent = `Total: ${juegos.length} juegos`
        tbody.innerHTML = ''
        juegos.forEach(juego => {
            const fila = document.createElement('tr')
            fila.innerHTML = `
                <td>${juego.titulo}</td>
                <td>${juego.plataforma}</td>
                <td>${juego.precio} €</td>
                <td><button class="btn btn-danger btn-sm borrar" data-id="${juego._id}">Borrar</button></td>
            `
            tbody.appendChild(fila)
        })
    } catch {
        total.textContent = ''
        tbody.innerHTML = ''
        mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
    }
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault()
    const juego = {
        titulo: document.getElementById('titulo').value.trim(),
        plataforma: document.getElementById('plataforma').value.trim(),
        precio: document.getElementById('precio').value
    }
    try {
        const respuesta = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(juego)
        })
        if (respuesta.status === 201) {
            formulario.reset()
            ocultarError()
            cargar()
        } else {
            const datos = await respuesta.json()
            mostrarError(datos.error)
        }
    } catch {
        mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
    }
})

tbody.addEventListener('click', async (e) => {
    if (!e.target.classList.contains('borrar')) return
    if (!confirm('¿Seguro que quieres borrar este juego?')) return
    const id = e.target.dataset.id
    try {
        const respuesta = await fetch(`${API}/${id}`, { method: 'DELETE' })
        if (respuesta.status === 204) {
            cargar()
        } else {
            const datos = await respuesta.json()
            mostrarError(datos.error)
        }
    } catch {
        mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
    }
})

cargar()
