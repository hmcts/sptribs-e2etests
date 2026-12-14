import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import partiesToContact_content from "../../../fixtures/content/CaseAPI/contactParties/partiesToContact_content.ts";
import submit_content from "../../../fixtures/content/CaseAPI/contactParties/submit_content.ts";
import commonHelpers from "../../../helpers/commonHelpers.ts";

type SubmitPage = {
  saveAndContinue: string;
  previous: string;
  cancel: string;
  change: string;
  checkPageLoads(
    page: Page,
    caseNumber: string,
    accessibilityTest: boolean,
    subjectName: string,
  ): Promise<void>;
  checkValidInfo(page: Page, user: string): Promise<void>;
  continueOn(page: Page): Promise<void>;
};

const submitPage: SubmitPage = {
  saveAndContinue: ".govuk-button:text-is('Save and continue')",
  previous: ".button-secondary",
  cancel: ".cancel",
  change: 'span.text-16[aria-label^="Change"]',

  async checkPageLoads(
    page: Page,
    caseNumber: string,
    accessibilityTest: boolean,
    subjectName: string,
  ): Promise<void> {
    await page.waitForSelector(
      `.govuk-caption-l:text-is("${submit_content.title}")`,
    );
    const selectedParties = page.locator(
      'ccd-field-read[field_id="contactPartiesDocumentsReviewSelectedParties"]',
    );
    const messageField = page.locator(
      'ccd-field-read[field_id="contactPartiesDocumentsReviewMessage"]',
    );
    await Promise.all([
      expect(page.locator(".govuk-heading-l")).toHaveText(submit_content.subTitle),
      expect(page.locator("markdown > h3")).toHaveText(`${subjectName}`),
      expect(page.locator("markdown > p").nth(0)).toHaveText(
        partiesToContact_content.caseReference + caseNumber,
      ),
      expect(selectedParties.locator(".case-field__label")).toHaveText(
        submit_content.textOnPage1,
      ),
      expect(messageField.locator(".case-field__label")).toHaveText(
        submit_content.textOnPage2,
      ),
      commonHelpers.checkForButtons(
        page,
        this.saveAndContinue,
        this.previous,
        this.cancel,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  },

  async checkValidInfo(page: Page, user: string): Promise<void> {
    await commonHelpers.checkVisibleAndPresent(
      page.locator(
        'td ccd-read-fixed-list-field > span:text-is("A - Application Form")',
      ),
      1,
    );
    const recipientsField = page.locator(
      'ccd-field-read[field_id="contactPartiesDocumentsReviewSelectedParties"] .case-field__value span',
    );
    await Promise.all([
      expect(recipientsField).toContainText(submit_content.textOnPage3),

      expect(recipientsField).toContainText(submit_content.textOnPage4),

      expect(recipientsField).toContainText(submit_content.textOnPage5),

      expect(recipientsField).toContainText(submit_content.textOnPage6),
    ]);
  },

  async continueOn(page: Page): Promise<void> {
    await page.click(this.saveAndContinue);
  },
};

export default submitPage;
