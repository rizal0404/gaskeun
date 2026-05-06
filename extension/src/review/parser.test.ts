import assert from "node:assert/strict";
import { parsePatchProposal } from "./parser";

const proposal = parsePatchProposal(`Here is the patch:\n\n\`\`\`json\n{"title":"Update doGet","risk":"low","files":[{"path":"Code.gs","before":"function doGet() {}","after":"function doGet() { return HtmlService.createHtmlOutput('ok'); }"}]}\n\`\`\``);

assert.equal(proposal?.title, "Update doGet");
assert.equal(proposal?.risk, "low");
assert.equal(proposal?.files[0]?.path, "Code.gs");
assert.match(proposal?.files[0]?.after ?? "", /HtmlService/);

assert.equal(parsePatchProposal("plain assistant answer"), undefined);
