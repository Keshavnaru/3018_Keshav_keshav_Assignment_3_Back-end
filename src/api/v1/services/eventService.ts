import { Event } from "../models/eventModel";
import { createEventSchema } from "../validation/eventValidation";
import { EventRepository } from "../repositories/eventRepository";

export const EventService = {
  async createEvent(eventData: Partial<Event>): Promise<string> {
    const { error, value } = createEventSchema.validate(eventData);

    if (error) {
      throw new Error(`Validation error: ${error.message}`);
    }

    if (
      value.registrationCount !== undefined &&
      value.registrationCount > value.capacity
    ) {
      throw new Error(
        'Validation error: registrationCount must be less than or equal to capacity'
      );
    }

    const finalEvent: Event = {
      name: value.name,
      date: value.date,
      capacity: value.capacity,
      registrationCount: value.registrationCount ?? 0,
      status: value.status ?? "active",
      category: value.category ?? "general",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return await EventRepository.createEvent(finalEvent);
  },

  async getAllEvents(): Promise<Event[]> {
    return await EventRepository.getAllEvents();
  }
};