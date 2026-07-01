import express from "express";
import { expect } from "chai";
import path from "path";
import { chromium } from "playwright";

const app = express();
app.use(express.static(path.join(process.cwd(), "dist")));
app.use(express.static(path.join(process.cwd(), "public")));
const url = "http://localhost:3000";

describe("End to End Tests", function () {
  this.timeout(10000);
  let httpServer = null;
  let browser = null;
  let page = null;

  before(async () => {
    httpServer = app.listen(3000);
    browser = await chromium.launch();
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto(url);
  });

  afterEach(async () => {
    await page.close();
  });

  after(async () => {
    await browser.close();
    httpServer.close();
  });

  it("should contain a <h1> element for the page title", async () => {
    await page.waitForSelector("h1", { timeout: 2000 });
    const header = await page.locator("h1").textContent();
    expect(header).to.not.be.null;
    expect(header.trim()).to.equal("Mortgage Calculator");
  });

  it("should contain an input element for the principal amount", async () => {
    const input = await page.locator("input[name=principal]");
    await expect(input).to.not.be.null;
  });

  it("should contain an input element for the interest rate", async () => {
    const input = await page.locator("input[name=interestRate]");
    await expect(input).to.not.be.null;
  });

  it("should contain an input element for the loan term", async () => {
    const input = await page.locator("input[name=loanTerm]");
    await expect(input).to.not.be.null;
  });

  it("should contain a select element for the payment period", async () => {
    const select = await page.locator("select[name=period]");
    await expect(select).to.not.be.null;
  });

  it("should contain a calculate button with the correct text", async () => {
    await page.waitForSelector("button#calculate", { timeout: 2000 });
    const buttonText = await page.locator("button#calculate").textContent();
    expect(buttonText.trim()).to.equal("Calculate");
  });

  it("should have 2 options in the period dropdown menu", async () => {
    const optionsCount = await page.locator("select[name=period] option").count();
    expect(optionsCount).to.equal(2);
  });

  it("should correctly calculate mortgage", async () => {
    await page.fill("input[name=principal]", "300000");
    await page.fill("input[name=interestRate]", "3.75");
    await page.fill("input[name=loanTerm]", "30");
    await page.selectOption("select[name=period]", "12");
    await page.click("button#calculate");
    await page.waitForSelector("#output", { timeout: 4000 });
    const outputText = await page.locator("#output").textContent();
    expect(outputText.trim()).to.equal("$1389.35");
  }).timeout(6500);
});