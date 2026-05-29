import { 
  collection, 
  onSnapshot, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  getDocs
} from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Subscribes to products in real-time, ordered by creation date if available
 * @param {Function} onUpdate Callback when data changes
 * @param {Function} onError Callback on error
 * @returns {Function} Unsubscribe function
 */
export const subscribeProducts = (onUpdate, onError) => {
  const productsCol = collection(db, 'products');
  // Order by createdAt if possible, otherwise let it fetch raw
  const q = query(productsCol);
  
  return onSnapshot(q, (snapshot) => {
    const productsList = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        // Provide defaults and map Firestore fields to match application requirements
        name: data.name || '',
        category: data.category || '',
        subcategory: data.subcategory || '',
        description: data.description || '',
        image: data.image || '',
        type: data.type || 'Export',
        origin: data.origin || 'India',
        countries: data.countries || [],
        featured: !!data.featured,
        price: data.price || null,
        createdAt: data.createdAt || null
      };
    });
    onUpdate(productsList);
  }, (error) => {
    console.error("Firestore subscription error:", error);
    if (onError) onError(error);
  });
};

/**
 * Adds a new product to Firestore
 * @param {Object} productData 
 * @returns {Promise<Object>} Ref success and id
 */
export const addProduct = async (productData) => {
  try {
    const productsCol = collection(db, 'products');
    const docRef = await addDoc(productsCol, {
      name: productData.name,
      category: productData.category,
      subcategory: productData.subcategory || '',
      description: productData.description || '',
      image: productData.image || '',
      type: productData.type || 'Export',
      origin: productData.origin || 'India',
      countries: Array.isArray(productData.countries) 
        ? productData.countries 
        : (productData.countries || '').split(',').map(c => c.trim()).filter(Boolean),
      featured: !!productData.featured,
      price: productData.price || null,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding product to Firestore:", error);
    throw error;
  }
};

/**
 * Updates an existing product in Firestore
 * @param {String} productId 
 * @param {Object} productData 
 * @returns {Promise<Object>} Ref success
 */
export const updateProduct = async (productId, productData) => {
  try {
    const productDocRef = doc(db, 'products', productId);
    await updateDoc(productDocRef, {
      name: productData.name,
      category: productData.category,
      subcategory: productData.subcategory || '',
      description: productData.description || '',
      image: productData.image || '',
      type: productData.type || 'Export',
      origin: productData.origin || 'India',
      countries: Array.isArray(productData.countries) 
        ? productData.countries 
        : (productData.countries || '').split(',').map(c => c.trim()).filter(Boolean),
      featured: !!productData.featured,
      price: productData.price || null,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating product in Firestore:", error);
    throw error;
  }
};

/**
 * Deletes a product from Firestore
 * @param {String} productId 
 * @returns {Promise<Object>} Ref success
 */
export const deleteProduct = async (productId) => {
  try {
    const productDocRef = doc(db, 'products', productId);
    await deleteDoc(productDocRef);
    return { success: true };
  } catch (error) {
    console.error("Error deleting product from Firestore:", error);
    throw error;
  }
};

/**
 * Adds an inquiry to Firestore
 * @param {Object} formData 
 * @returns {Promise<Object>} Ref success
 */
export const addInquiry = async (formData) => {
  try {
    const inquiriesCol = collection(db, 'inquiries');
    await addDoc(inquiriesCol, {
      ...formData,
      createdAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error("Error adding inquiry to Firestore:", error);
    throw error;
  }
};

/**
 * Fetches all inquiries from Firestore
 * @returns {Promise<Array>} List of inquiries
 */
export const getInquiries = async () => {
  try {
    const inquiriesCol = collection(db, 'inquiries');
    const snapshot = await getDocs(inquiriesCol);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching inquiries from Firestore:", error);
    throw error;
  }
};

/**
 * Adds a newsletter subscriber to Firestore
 * @param {String} email 
 * @returns {Promise<Object>} Ref success
 */
export const subscribeNewsletter = async (email) => {
  try {
    const subscribersCol = collection(db, 'subscribers');
    const snapshot = await getDocs(subscribersCol);
    const exists = snapshot.docs.some(doc => doc.data().email?.toLowerCase() === email.toLowerCase());
    
    if (exists) {
      throw new Error('This email is already subscribed to our newsletter.');
    }
    
    await addDoc(subscribersCol, {
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error("Error subscribing newsletter in Firestore:", error);
    throw error;
  }
};

/**
 * Fetches all subscribers from Firestore
 * @returns {Promise<Array>} List of subscribers
 */
export const getSubscribers = async () => {
  try {
    const subscribersCol = collection(db, 'subscribers');
    const snapshot = await getDocs(subscribersCol);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching subscribers from Firestore:", error);
    throw error;
  }
};
