import request from 'supertest'
import app from '../app.js'

let productoId

describe('API CRUD Productos', () => {

  test('Debe crear un nuevo producto', async () => {
    const res = await request(app)
      .post('/api/productos')
      .send({
        codigo: 1001,
        nombre: "Laptop Test",
        precio: 2500,
        categoria: "Electrodomestico"
      })

    expect(res.statusCode).toBe(201)
    expect(res.body.nombre).toBe("Laptop Test")

    productoId = res.body._id
  })

  test('Debe obtener todos los productos', async () => {
    const res = await request(app)
      .get('/api/productos')

    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  test('Debe obtener un producto por ID', async () => {
    const res = await request(app)
      .get(`/api/productos/${productoId}`)

    expect(res.statusCode).toBe(200)
    expect(res.body._id).toBe(productoId)
  })

  test('Debe actualizar un producto', async () => {
    const res = await request(app)
      .put(`/api/productos/${productoId}`)
      .send({
        nombre: "Laptop Actualizada"
      })

    expect(res.statusCode).toBe(200)
  })

  test('Debe eliminar un producto', async () => {
    const res = await request(app)
      .delete(`/api/productos/${productoId}`)

    expect(res.statusCode).toBe(200)
  })

})

// Cerrar conexión cuando terminen los tests
import mongoose from 'mongoose'

afterAll(async () => {
  await mongoose.connection.close()
})