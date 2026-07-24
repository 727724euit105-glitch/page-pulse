const request = require("supertest");
const app = require("../app");

describe("Audit API", () => {

    test("POST /api/audit with invalid URL", async () => {

        const res = await request(app)
            .post("/api/audit")
            .send({
                url: "abc123"
            });

        expect(res.statusCode).toBe(400);

        expect(res.body.success).toBe(false);

    });

});