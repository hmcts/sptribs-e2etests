import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import addCaseNotes_content from "../../../fixtures/content/CaseAPI/addNote/addCaseNotes_content.ts";
import commonHelpers from "../../../helpers/commonHelpers.ts";

type AddCaseNotePage = {
  previous: string;
  continue: string;
  cancel: string;
  checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
    caseNumber: string,
    subjectName: string,
  ): Promise<void>;
  fillInFields(page: Page): Promise<void>;
};

const addCaseNotePage: AddCaseNotePage = {
  previous: ".button-secondary[disabled]",
  continue: ".govuk-button:text-is('Continue')",
  cancel: ".cancel",

  async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
    caseNumber: string,
    subjectName: string,
  ): Promise<void> {
    await page.waitForSelector(
      `.govuk-heading-l:text-is("${addCaseNotes_content.pageTitle}")`,
    );
    await Promise.all([
      expect(page.locator(".govuk-caption-l")).toHaveText(
        addCaseNotes_content.pageHint,
      ),
      expect(page.locator("markdown > h3")).toContainText(`${subjectName}`),
      expect(page.locator("markdown > p")).toContainText(
        addCaseNotes_content.caseReference + caseNumber,
      ),
      commonHelpers.checkVisibleAndPresent(
        page.locator(
          `.govuk-label:text-is("${addCaseNotes_content.textOnPage1}")`,
        ),
        1,
      ),
      commonHelpers.checkVisibleAndPresent(
        page.locator(
          `.form-hint:text-is("${addCaseNotes_content.textOnPage2}")`,
        ),
        1,
      ),
      commonHelpers.checkForButtons(
        page,
        this.continue,
        this.previous,
        this.cancel,
      ),
    ]);

    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  },

  async fillInFields(page: Page): Promise<void> {
    await page.fill(`.govuk-radios__input`, `${addCaseNotes_content.textContent}`);
    await page.click(this.continue);
    await page.waitForSelector(`h2:text-is("History")`);
    await page.waitForSelector(`.mdc-tab__text-label:text-is("Tasks")`);
  },
};

export default addCaseNotePage;
