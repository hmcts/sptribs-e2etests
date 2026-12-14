import { AxeUtils } from "@hmcts/playwright-common";
import { Page } from "@playwright/test";
import cicaLookupContent from "../../fixtures/content/DSSCreateCase/cicaLookup_content.ts";
import commonHelpers from "../../helpers/commonHelpers.ts";

type CICALookupPage = {
  ccdReference: string;
  continueButton: string;
  newAppealButton: string;
  rejectCookiesButton: string;
  checkPageLoads(
    page: Page,
    cy: boolean,
    accessibilityTest: boolean,
  ): Promise<void>;
  createNewAppeal(page: Page): Promise<void>;
  fillInFields(
    page: Page,
    caseNumber: string
  ): Promise<void>;
};

const cicaLookupPage: CICALookupPage = {
  ccdReference: "#ccdReference",
  continueButton: "#main-form-submit",
  newAppealButton: "#main-form-cancel",
  rejectCookiesButton: ".cookie-banner-reject-button",

  async checkPageLoads(page: Page, cy: boolean, accessibilityTest: boolean) {
    switch (cy) {
      case true:
        await page.waitForSelector(
          `.govuk-heading-l:text-is("${cicaLookupContent.pageTitle}")`,
        );
        await page.locator(".govuk-link.language").click();
        await page.waitForSelector(
          `.govuk-heading-l:text-is("${cicaLookupContent.pageTitleCy}")`,
        );
        await Promise.all([
          commonHelpers.checkVisibleAndPresent(
            page.locator(`.govuk-link.language:text-is("English")`),
            1,
          ),
          commonHelpers.checkVisibleAndPresent(
            page.locator(
              `.govuk-heading-l:text-is("${cicaLookupContent.pageTitleCy}")`,
            ),
            1,
          ),
          commonHelpers.checkVisibleAndPresent(
            page.locator(
              `.govuk-hint:text-is("${cicaLookupContent.hintTextCy1}")`,
            ),
            1,
          ),
          commonHelpers.checkVisibleAndPresent(
            page.locator(
              `.govuk-body:text-is("${cicaLookupContent.hintTextCy2}")`,
            ),
            1,
          ),
        ]);
        break;
      default:
        await page.waitForSelector(
          `.govuk-heading-l:text-is("${cicaLookupContent.pageTitle}")`,
        );
        await Promise.all([
          commonHelpers.checkVisibleAndPresent(
            page.locator(
              `.govuk-heading-l:text-is("${cicaLookupContent.pageTitle}")`,
            ),
            1,
          ),
          commonHelpers.checkVisibleAndPresent(
            page.locator(
              `.govuk-label:text-is("${cicaLookupContent.subHeading1}")`,
            ),
            1,
          ),
        ]);
        break;
    }
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  },

  async createNewAppeal(page: Page) {
    await page.waitForSelector("#main-form-cancel");
    await page.click(this.newAppealButton);
  },

  async fillInFields(page: Page, caseNumber: String) {
    await page.waitForSelector("#ccdReference");
    await page.fill(this.ccdReference, caseNumber.replace(/\D/g, ""));
    await page.click(this.continueButton);
  }
};

export default cicaLookupPage;
