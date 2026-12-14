import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import path from "path";
import config from "../../../config.ts";
import submit_content from "../../../fixtures/content/CaseAPI/issueToRespondent/submit_content.ts";
import commonHelpers, { parties } from "../../../helpers/commonHelpers.ts";

type SubmitPage = {
  checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
    caseNumber: string,
    recipients: parties[],
    subjectName: string,
  ): Promise<void>;
  continueOn(page: Page, recipients: string[]): Promise<void>;
};

const submitPage: SubmitPage = {
  async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
    caseNumber: string,
    recipients: parties[],
    subjectName: string,
  ): Promise<void> {
    await page.waitForSelector(
      `.govuk-caption-l:text-is("${submit_content.pageTitle}")`,
    );
    const selectedParties = page.locator(
      'ccd-field-read[field_id="issueCaseReviewSelectedParties"]',
    );
    await Promise.all([
      expect(page.locator(".govuk-heading-l")).toHaveText(
        submit_content.pageSubtitle,
      ),
      expect(page.locator("markdown > h3")).toContainText(`${subjectName}`),
      expect(page.locator("markdown > p").nth(0)).toContainText(
        submit_content.caseReference + caseNumber,
      ),
      expect(selectedParties.locator(".case-field__label")).toHaveText(
        submit_content.textOnPage1,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  },

  async continueOn(page: Page, recipients: parties[]): Promise<void> {
    await commonHelpers.checkVisibleAndPresent(
      page.locator(
        'td ccd-read-fixed-list-field > span:text-is("A - Application Form")',
      ),
      1,
    );
    const recipientsField = page.locator(
      'ccd-field-read[field_id="issueCaseReviewSelectedParties"] .case-field__value span',
    )
    if (recipients.includes("Subject")) {
      await expect(recipientsField).toContainText(submit_content.textOnPage2);
    }
    if (recipients.includes("Representative")) {
      await expect(recipientsField).toContainText(submit_content.textOnPage3);
    }
    if (recipients.includes("Respondent")) {
      await expect(recipientsField).toContainText(submit_content.textOnPage4);
    }
    if (recipients.includes("Applicant")) {
      await expect(recipientsField).toContainText(submit_content.textOnPage5);
    }
    await page.getByRole("button", { name: "Confirm and send" }).click();
  },
};

export default submitPage;
