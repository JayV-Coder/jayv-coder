import { describe, expect, it } from "vitest";
import { CONVERSATION_MIN, chatColumns } from "./columns";

describe("chat columns", () => {
  it("keeps progress and code beside the conversation when there is room", () => {
    expect(chatColumns(1600, { progressWidth: 320, progressOpen: true, liveOpen: true })).toEqual({ progress: 320, live: "inline", liveWidth: 520 });
  });

  it("collapses progress so the code panel fits the default window", () => {
    expect(chatColumns(920, { progressWidth: 320, progressOpen: true, liveOpen: true })).toEqual({ progress: null, live: "inline", liveWidth: 350 });
  });

  it("lays the code over the conversation in the smallest window", () => {
    expect(chatColumns(712, { progressWidth: 320, progressOpen: true, liveOpen: true })).toMatchObject({ live: "overlay" });
  });

  it("never lets progress squeeze the conversation", () => {
    for (let width = 712; width <= 1600; width += 8) {
      const { progress } = chatColumns(width, { progressWidth: 640, progressOpen: true, liveOpen: false });
      if (progress !== null) expect(width - progress).toBeGreaterThanOrEqual(CONVERSATION_MIN);
    }
  });
});
