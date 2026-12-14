import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const NOTES_COLLECTION = "notes";

function getNotesRef() {
  return collection(db, NOTES_COLLECTION);
}

export async function fetchUserNotes(userId) {
  if (!userId) throw new Error("User ID is required to fetch notes.");

  const q = query(
    getNotesRef(),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
}

export async function createUserNote(userId, { title, content }) {
  if (!userId) throw new Error("You must be signed in to create a note.");
  const cleanTitle = (title || "").trim();
  const cleanContent = (content || "").trim();

  if (!cleanTitle || !cleanContent) {
    throw new Error("Both title and note content are required.");
  }

  const docRef = await addDoc(getNotesRef(), {
    title: cleanTitle,
    content: cleanContent,
    userId,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function updateUserNote(noteId, userId, { title, content }) {
  if (!noteId || !userId) {
    throw new Error("Note ID and user ID are required to update a note.");
  }
  const cleanTitle = (title || "").trim();
  const cleanContent = (content || "").trim();

  if (!cleanTitle || !cleanContent) {
    throw new Error("Both title and note content are required.");
  }

  const noteDocRef = doc(db, NOTES_COLLECTION, noteId);
  await updateDoc(noteDocRef, {
    title: cleanTitle,
    content: cleanContent,
  });
}

export async function deleteUserNote(noteId, userId) {
  if (!noteId || !userId) {
    throw new Error("Note ID and user ID are required to delete a note.");
  }
  const noteDocRef = doc(db, NOTES_COLLECTION, noteId);
  await deleteDoc(noteDocRef);
}
