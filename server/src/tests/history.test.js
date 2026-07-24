const request = require("supertest");
const app = require("../app");
const Audit = require("../models/Audit");

// Mock the Audit model
jest.mock("../models/Audit");

describe("History API", () => {

    test("GET /api/history returns audit history", async () => {

        Audit.find.mockReturnValue({
            sort: jest.fn().mockReturnValue({
                limit: jest.fn().mockResolvedValue([
                    {
                        url: "https://google.com",
                        status: 200
                    }
                ])
            })
        });

        const res = await request(app).get("/api/history");

        expect(res.statusCode).toBe(200);

        expect(res.body.success).toBe(true);

        expect(Array.isArray(res.body.data)).toBe(true);

    });

});