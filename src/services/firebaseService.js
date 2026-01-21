import { 
  collection, 
  addDoc, 
  onSnapshot, 
  doc, 
  deleteDoc, 
  updateDoc, 
  serverTimestamp, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase';

export const subscribeToTickets = (callback) => {
  const q = query(collection(db, 'tickets'), orderBy('createdAt', 'desc'));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(docSnap => {
      const data = docSnap.data();
      let date = '';
      if (data.createdAt && data.createdAt.toDate) {
        date = data.createdAt.toDate().toLocaleDateString();
      }
      return {
        id: docSnap.id,
        title: data.title,
        type: data.type,
        priority: data.priority,
        status: data.status,
        date,
      };
    });
    callback(items);
  }, (error) => {
    console.error('Tickets snapshot error:', error);
  });

  return unsubscribe;
};

export const createTicket = async (ticketData) => {
  try {
    const docRef = await addDoc(collection(db, 'tickets'), {
      title: ticketData.title,
      type: ticketData.type,
      priority: ticketData.priority || 'Media',
      status: 'Abierto',
      createdBy: null,
      assignedTo: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding ticket:', error);
    return { success: false, error };
  }
};

export const removeTicket = async (id) => {
  try {
    await deleteDoc(doc(db, 'tickets', id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting ticket:', error);
    return { success: false, error };
  }
};

export const updateTicketStatus = async (id, currentStatus) => {
  try {
    const newStatus = currentStatus === 'Abierto' ? 'Resuelto' : 'Abierto';
    await updateDoc(doc(db, 'tickets', id), { 
      status: newStatus, 
      updatedAt: serverTimestamp() 
    });
    return { success: true };
  } catch (error) {
    console.error('Error toggling status:', error);
    return { success: false, error };
  }
};