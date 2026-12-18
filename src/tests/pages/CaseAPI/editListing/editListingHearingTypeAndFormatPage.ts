import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import editListingHearingTypeAndFormatContent from "../../../fixtures/content/CaseAPI/editListing/editListingHearingTypeAndFormat_content.ts";
import commonHelpers, {
  hearingFormat,
  hearingType,
} from "../../../helpers/commonHelpers.ts";

type EditListingHearingTypeAndFormatPage = {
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
  continueOn(page: Page): Promise<void>;
};

const editListingHearingTypeAndFormatPage: EditListingHearingTypeAndFormatPage =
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
        `.govuk-heading-l:text-is("${editListingHearingTypeAndFormatContent.pageTitle}")`,
      );
      await Promise.all([
        expect(page.locator(".govuk-caption-l")).toHaveText(
          editListingHearingTypeAndFormatContent.pageHint,
        ),
        expect(page.locator("markdown > h3")).toContainText(subjectName),
        expect(page.locator("markdown > p").nth(0)).toContainText(
          editListingHearingTypeAndFormatContent.caseReference + caseNumber,
        ),
        expect(page.locator(".govuk-fieldset__legend").nth(0)).toContainText(
          editListingHearingTypeAndFormatContent.typeHint,
        ),
        expect(page.locator(".govuk-fieldset__legend").nth(1)).toContainText(
          editListingHearingTypeAndFormatContent.formatHint,
        ),
        ...Array.from({ length: 8 }, (_, index) => {
          const textOnPage = (editListingHearingTypeAndFormatContent as any)[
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
      await expect(page.getByLabel("Final")).toBeChecked();
      await expect(page.getByLabel("Paper")).toBeChecked();
      await page.getByLabel(hearingType).check();
      await page.getByLabel(hearingFormat).check();
    },

    async continueOn(page: Page): Promise<void> {
      await page.click(this.continue);
    },
  };

export default editListingHearingTypeAndFormatPage;
