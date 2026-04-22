import request from "supertest";
import app from "../app.js";

describe("GET /", () => {
  it("Debe retornar Hola Mundo", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hola Mundo CI/CD 🚀");
  });
});
