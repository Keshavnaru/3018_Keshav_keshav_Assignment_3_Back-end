import { db } from "../../../config/firebaseConfig";
import { Event } from "../models/eventModel";

const COLLECTION_NAME = "Event register";

export const EventRepository = {
  async createEvent(event: Event): Promise<string> {
    const docRef = db.collection(COLLECTION_NAME).doc();

    const eventWithId = {
      ...event,
      id: docRef.id
    };

    await docRef.set(eventWithId);

    return docRef.id;
  },

  async getAllEvents(): Promise<Event[]> {
    const snapshot = await db.collection(COLLECTION_NAME).get();

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Event[];
  }
};