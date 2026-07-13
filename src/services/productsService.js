import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config.js'

const PRODUCTS_COLLECTION = 'products'

// Fallback: catálogo local en /public/productos.json cuando no hay Firebase.
export async function getLocalProducts() {
  const response = await fetch('/productos.json')

  if (!response.ok) {
    throw new Error('No se pudo cargar el catálogo local')
  }

  return response.json()
}

export async function getProducts() {
  if (!isFirebaseConfigured || !db) {
    return getLocalProducts()
  }

  try {
    const snapshot = await getDocs(collection(db, PRODUCTS_COLLECTION))

    if (snapshot.empty) {
      return getLocalProducts()
    }

    return snapshot.docs.map((productDoc) => ({
      ...productDoc.data(),
      id: productDoc.id,
    }))
  } catch (error) {
    console.error('Error al cargar productos desde Firebase:', error)
    return getLocalProducts()
  }
}

export async function createProduct(product) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Configurá Firebase para crear productos')
  }

  const data = { ...product }
  delete data.id
  const reference = await addDoc(collection(db, PRODUCTS_COLLECTION), data)

  return { ...data, id: reference.id }
}

export async function updateProduct(productId, product) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Configurá Firebase para editar productos')
  }

  const data = { ...product }
  delete data.id
  await updateDoc(doc(db, PRODUCTS_COLLECTION, String(productId)), data)

  return { ...data, id: productId }
}

export async function deleteProduct(productId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Configurá Firebase para eliminar productos')
  }

  await deleteDoc(doc(db, PRODUCTS_COLLECTION, String(productId)))
}
