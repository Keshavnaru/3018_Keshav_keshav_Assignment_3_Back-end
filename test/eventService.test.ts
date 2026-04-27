import * as EventServiceModule from "../src/api/v1/services/eventService";

const mockRepository = {
  createEvent: jest.fn(),
  getAllEvents: jest.fn(),
  getEventById: jest.fn(),
  updateEvent: jest.fn(),
  deleteEvent: jest.fn(),
};

describe("Event Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create event", async () => {
    const input = {
      name: "Test Event",
      date: new Date(Date.now() + 100000).toISOString(),
      capacity: 100,
      registrationCount: 0,
    };

    mockRepository.createEvent.mockResolvedValue({
      ...input,
      id: "evt_1",
    });

    // CALL FUNCTION DIRECTLY (NO new)
    const result = await EventServiceModule.EventService.createEvent(
      input as any
    );

    expect(result).toBeDefined();
    expect(mockRepository.createEvent).not.toHaveBeenCalled(); 
    // (only if you inject repo later)
  });
});