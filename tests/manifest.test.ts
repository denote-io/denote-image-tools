import { describe, expect, it } from "vitest";
import { parsePluginManifest } from "@denote/plugin-sdk";
import manifest from "../plugin.json";

describe("Image tools", () => {
  it("declares a valid manifest", () => {
    expect(parsePluginManifest(manifest).id).toBe("denote.image-tools");
  });
});
