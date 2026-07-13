// Carga inicial del catálogo local (public/productos.json) a Cloud Firestore.
// Uso: npm run seed  (una sola vez). Requiere el .env completo y Firestore
// en modo de prueba (o reglas que permitan escritura).

import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')

function parseEnv(content) {
  const env = {}

  for (const line of content.split('\n')) {
    const trimmed = line.trim()

    if (!trimmed || trimmed.startsWith('#')) {
      continue
    }

    const separatorIndex = trimmed.indexOf('=')

    if (separatorIndex === -1) {
      continue
    }

    env[trimmed.slice(0, separatorIndex).trim()] = trimmed
      .slice(separatorIndex + 1)
      .trim()
  }

  return env
}

function writeFirestoreValue(value) {
  if (typeof value === 'number') {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value }
  }

  if (value && typeof value === 'object') {
    return {
      mapValue: {
        fields: Object.entries(value).reduce(
          (fields, [key, fieldValue]) => ({
            ...fields,
            [key]: writeFirestoreValue(fieldValue),
          }),
          {},
        ),
      },
    }
  }

  return { stringValue: String(value ?? '') }
}

function buildFirestoreBody(product) {
  return {
    fields: Object.entries(product).reduce(
      (fields, [key, value]) => ({
        ...fields,
        [key]: writeFirestoreValue(value),
      }),
      {},
    ),
  }
}

async function main() {
  const env = parseEnv(await readFile(join(rootDir, '.env'), 'utf8'))
  const projectId = env.VITE_FIREBASE_PROJECT_ID
  const apiKey = env.VITE_FIREBASE_API_KEY

  if (!projectId || !apiKey) {
    throw new Error('Faltan VITE_FIREBASE_PROJECT_ID o VITE_FIREBASE_API_KEY en el .env')
  }

  const baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/products`

  const listResponse = await fetch(`${baseUrl}?key=${apiKey}&pageSize=1`)
  const listData = await listResponse.json()

  if (!listResponse.ok) {
    throw new Error(listData.error?.message || 'No se pudo leer Firestore')
  }

  if (listData.documents && listData.documents.length > 0) {
    console.log('Firestore ya tiene productos. No se carga nada para evitar duplicados.')
    return
  }

  const products = JSON.parse(
    await readFile(join(rootDir, 'public', 'productos.json'), 'utf8'),
  )

  let count = 0

  for (const product of products) {
    const { id: _ignoredId, ...data } = product

    const response = await fetch(`${baseUrl}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildFirestoreBody(data)),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error?.message || `No se pudo cargar ${data.name}`)
    }

    count += 1
    console.log(`Cargado (${count}/${products.length}): ${data.name}`)
  }

  console.log(`\nListo. Se cargaron ${count} productos en Firestore.`)
}

main().catch((error) => {
  console.error('\nError al cargar el catálogo:', error.message)
  process.exit(1)
})
