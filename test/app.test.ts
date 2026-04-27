import request from "supertest";
import app from "../src/app";

describe("Health Check API", () => {
  it("should return status OK", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("OK");
  });
});