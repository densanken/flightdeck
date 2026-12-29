import * as v from "valibot";
import { describe, expect, it } from "vitest";

import { commitSha, githubId, repositoryFullName } from "./schema.js";

describe("共通スキーマ", () => {
  it("ID は正の安全な整数のみ受け付ける", () => {
    expect(v.safeParse(githubId, 1).success).toBe(true);
    expect(v.safeParse(githubId, 0).success).toBe(false);
    expect(v.safeParse(githubId, Number.MAX_SAFE_INTEGER + 1).success).toBe(false);
  });

  it.each([40, 64])("SHA は %i 桁の 16 進数を受け付ける", (length) => {
    expect(v.safeParse(commitSha, "a".repeat(length)).success).toBe(true);
    expect(v.safeParse(commitSha, "g".repeat(length)).success).toBe(false);
  });

  it.each([39, 41, 63, 65])("%i 桁の SHA を拒否する", (length) => {
    expect(v.safeParse(commitSha, "a".repeat(length)).success).toBe(false);
  });

  it("リポジトリは owner と名前を検証する", () => {
    expect(v.safeParse(repositoryFullName, "owner/repo").success).toBe(true);
    expect(v.safeParse(repositoryFullName, "owner/..").success).toBe(false);
  });
});
