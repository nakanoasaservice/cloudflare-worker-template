import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";

describe("Hello World worker", () => {
  it("responds with Hello World!", async () => {
    const response = await exports.default.fetch("https://example.com");
    expect(await response.json()).toEqual({ message: "Hello World!" });
  });
});
