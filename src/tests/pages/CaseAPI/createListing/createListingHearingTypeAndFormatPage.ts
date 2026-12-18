import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import createListingHearingTypeAndFormatContent from "../../../fixtures/content/CaseAPI/createListing/createListingHearingTypeAndFormat_content.ts";
import commonHelpers, {
  hearingFormat,
  hearingType,
} from "../../../helpers/commonHelpers.ts";

type CreateListingHearingTypeAndFormatPage = {
  previous: string;
  continue: string;
  cancel: string;
  checkPageLoads(
    page: Page,
    caseNumber: string,
    accessibilityTest: boolean,
    subjectName: string,
  ): Promise<void>;
  fillInFields(
    page: Page,
    hearingType: hearingType,
    hearingFormat: hearingFormat,
  ): Promise<void>;
  triggerErrorMessage(page: Page): Promise<void>;
  continueOn(page: Page): Promise<void>;
};

const createListingHearingTypeAndFormatPage: CreateListingHearingTypeAndFormatPage =
  {
    previous: ".button-secondary[disabled]",
    continue: ".govuk-button:text-is('Continue')",
    cancel: ".cancel",

    async checkPageLoads(
      page: Page,
      caseNumber: string,
      accessibilityTest: boolean,
      subjectName: string,
    ): Promise<void> {
      await page.waitForSelector(
        `.govuk-heading-l:text-is("${createListingHearingTypeAndFormatContent.pageTitle}")`,
      );
      await Promise.all([
        expect(page.locator(".govuk-caption-l")).toHaveText(
          createListingHearingTypeAndFormatContent.pageHint,
        ),
        expect(page.locator("markdown > h3")).toContainText(subjectName),
        expect(page.locator("markdown > p").nth(0)).toContainText(
          createListingHearingTypeAndFormatContent.caseReference + caseNumber,
        ),
        expect(page.locator(".govuk-fieldset__legend").nth(0)).toContainText(
          createListingHearingTypeAndFormatContent.typeHint,
        ),
        expect(page.locator(".govuk-fieldset__legend").nth(1)).toContainText(
          createListingHearingTypeAndFormatContent.formatHint,
        ),
        ...Array.from({ length: 8 }, (_, index) => {
          const textOnPage = (createListingHearingTypeAndFormatContent as any)[
            `textOnPage${index + 1}`
          ];
          return commonHelpers.checkVisibleAndPresent(
            page.locator(`.govuk-label:text-is("${textOnPage}")`),
            1,
          );
        }),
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

    async fillInFields(
      page: Page,
      hearingType: hearingType,
      hearingFormat: hearingFormat,
    ): Promise<void> {
      await page.getByLabel(hearingType).check();
      await page.getByLabel(hearingFormat).check();
    },

    async triggerErrorMessage(page: Page): Promise<void> {
      await page.click(this.continue);
      await Promise.all([
        expect(page.locator(".govuk-error-summary__title")).toHaveText(
          createListingHearingTypeAndFormatContent.errorBanner,
        ),
        expect(page.locator(".error-message").nth(0)).toHaveText(
          createListingHearingTypeAndFormatContent.hearingTypeError,
        ),
        expect(page.locator(".error-message").nth(1)).toHaveText(
          createListingHearingTypeAndFormatContent.hearingFormatError,
        ),
      ]);
    },

    async continueOn(page: Page): Promise<void> {
      await page.click(this.continue);
    },
  };

export default createListingHearingTypeAndFormatPage;
