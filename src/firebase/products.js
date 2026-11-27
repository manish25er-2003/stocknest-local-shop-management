import { getFirebaseDatabase } from './client.js'

export async function subscribeToProducts(userId, isAdmin, onProducts, onError) {
  const [{ db }, firestore] = await Promise.all([
    getFirebaseDatabase(),
    import('firebase/firestore'),
  ])
  const productsQuery = isAdmin
    ? firestore.query(
      firestore.collectionGroup(db, 'products'),
      firestore.orderBy('name'),
    )
    : firestore.query(
      firestore.collection(db, 'users', userId, 'products'),
      firestore.orderBy('name'),
    )

  return firestore.onSnapshot(
    productsQuery,
    (snapshot) => {
      onProducts(snapshot.docs.map((product) => ({
        id: product.id,
        shopOwnerId: product.ref.parent.parent?.id ?? userId,
        ...product.data(),
      })))
    },
    onError,
  )
}

export async function saveProduct(userId, product, productId) {
  const [{ db }, firestore] = await Promise.all([
    getFirebaseDatabase(),
    import('firebase/firestore'),
  ])
  const products = firestore.collection(db, 'users', userId, 'products')
  const productData = {
    ...product,
    updatedAt: firestore.serverTimestamp(),
  }

  if (productId) {
    return firestore.updateDoc(firestore.doc(products, productId), productData)
  }

  return firestore.addDoc(products, {
    ...productData,
    createdAt: firestore.serverTimestamp(),
  })
}

export async function deleteProduct(userId, productId) {
  const [{ db }, firestore] = await Promise.all([
    getFirebaseDatabase(),
    import('firebase/firestore'),
  ])
  return firestore.deleteDoc(
    firestore.doc(db, 'users', userId, 'products', productId),
  )
}
