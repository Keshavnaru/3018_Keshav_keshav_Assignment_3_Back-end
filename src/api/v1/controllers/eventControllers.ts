import { Request, Response, NextFunction } from "express";
import { EventService } from "../services/eventService";

export const createEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const event = await EventService.createEvent(req.body);

    res.status(201).json({
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const events = await EventService.getAllEvents();

    res.status(200).json({
      message: "Events fetched successfully",
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (
  req: Request,
  res: Response
): Promise<void> => {
  res.status(200).json({
    message: "Get event by ID placeholder",
    id: req.params.id,
  });
};

export const updateEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  res.status(200).json({
    message: "Update event placeholder",
    id: req.params.id,
  });
};

export const deleteEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  res.status(200).json({
    message: "Delete event placeholder",
    id: req.params.id,
  });
};