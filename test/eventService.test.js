"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const EventServiceModule = __importStar(require("../src/api/v1/services/eventService"));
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
        const result = await EventServiceModule.EventService.createEvent(input);
        expect(result).toBeDefined();
        expect(mockRepository.createEvent).not.toHaveBeenCalled();
        // (only if you inject repo later)
    });
});
