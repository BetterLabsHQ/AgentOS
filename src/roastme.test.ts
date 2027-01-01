import { describe, expect, it } from "vitest";
import { approveCurrentProposal, approveProposal, canHandOff, createRevision, mockRoastMe, type Proposal } from "./roastme";

const proposal: Proposal = {
  objective: "Objective", scope: "Scope", deliverables: "Deliverables",
  exclusions: "Exclusions", assumptions: "Assumptions",
  dependencies: "Dependencies", acceptanceCriteria: "Criteria"
};

describe("proposal approval gate", () => {
  it("does not allow hand-off before explicit approval", () => {
    expect(canHandOff([{ version: 1, proposal, approved: false }])).toBe(false);
  });

  it("approves only the explicitly selected version", () => {
    const versions = [{ version: 1, proposal, approved: false }, { version: 2, proposal, approved: false }];
    const result = approveProposal(versions, 2);
    expect(result[0].approved).toBe(false);
    expect(result[1].approved).toBe(true);
    expect(canHandOff(result)).toBe(true);
  });

  it("creates a new unapproved version and clears earlier approvals", () => {
    const result = createRevision([{ version: 1, proposal, approved: true }], proposal);
    expect(result).toHaveLength(2);
    expect(result[0].approved).toBe(false);
    expect(result[1]).toMatchObject({ version: 2, approved: false });
    expect(canHandOff(result)).toBe(false);
  });

  it("rejects approval of an unknown version", () => {
    expect(() => approveProposal([], 9)).toThrow("Proposal version not found.");
  });

  it("creates and approves a new version when the editor has unsaved changes", () => {
    const edited = { ...proposal, objective: "Edited objective" };
    const result = approveCurrentProposal([{ version: 1, proposal, approved: false }], edited);
    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({ version: 1, proposal, approved: false });
    expect(result[1]).toMatchObject({ version: 2, proposal: edited, approved: true });
    expect(canHandOff(result)).toBe(true);
  });

  it("approves the latest saved version without creating a duplicate when unchanged", () => {
    const result = approveCurrentProposal([{ version: 1, proposal, approved: false }], { ...proposal });
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ version: 1, proposal, approved: true });
  });

  it("does not mutate the previously saved proposal object", () => {
    const saved = { ...proposal };
    const edited = { ...proposal, scope: "Expanded scope" };
    const result = approveCurrentProposal([{ version: 1, proposal: saved, approved: false }], edited);
    expect(result[0].proposal).toEqual(proposal);
    expect(result[0].proposal).not.toBe(edited);
  });

});

describe("mock RoastMe intake", () => {
  it("does not mistake the phrase 'small business' for a specified business type", () => {
    const result = mockRoastMe.analyse("Create a modern, responsive website for a small business.");
    expect(result.questions.map(question => question.id)).toContain("business");
  });

  it("does not ask for details that are explicitly supplied", () => {
    const result = mockRoastMe.analyse(
      "Business type: bakery. Target audience: local families. Primary goal: generate leads. Pages: Home, About us, Contact. Brand direction: existing logo and colours."
    );
    expect(result.questions).toHaveLength(0);
    expect(result.gaps).toHaveLength(0);
  });

  it("asks only for details not detected in the request", () => {
    const result = mockRoastMe.analyse("Business type: bakery. Primary goal: online sales.");
    expect(result.questions.map(question => question.id)).toEqual(["audience", "pages", "brand"]);
  });
});
