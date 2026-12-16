import { AxeUtils } from "@hmcts/playwright-common";
import { expect, Page } from "@playwright/test";
import createSummaryHearingOutcomeContent from "../../../fixtures/content/CaseAPI/createSummary/createSummaryHearingOutcome_content.ts";
import commonHelpers, {
  hearingAdjournedReasons,
  hearingOutcome,
} from "../../../helpers/commonHelpers.ts";

type CreateSummaryHearingOutcomePage = {
  previous: string;
  continue: string;
  cancel: string;
  checkPageLoads(
    page: Page,
    caseNumber: string,
    accessibilityTest: boolean,
    errorMessaging: boolean,
    subjectName: string,
  ): Promise<void>;
  fillFields(
    page: Page,
    hearingOutcome: hearingOutcome,
    hearingAdjournedReason: hearingAdjournedReasons | null,
  ): Promise<void>;
  triggerErrorMessages(page: Page): Promise<void>;
  continueOn(page: Page): Promise<void>;
};

const createSummaryHearingOutcomePage: CreateSummaryHearingOutcomePage = {
  previous: "button[name='Previous']",
  continue: ".govuk-button:text-is('Continue')",
  cancel: ".cancel",

  async checkPageLoads(
    page: Page,
    caseNumber: string,
    accessibilityTest: boolean,
    errorMessaging: boolean,
    subjectName: string,
  ): Promise<void> {
    await page.waitForSelector(
      `.govuk-heading-l:text-is("${createSummaryHearingOutcomeContent.pageTitle}")`,
    );
    await Promise.all([
      expect(page.locator(".govuk-caption-l")).toHaveText(
        createSummaryHearingOutcomeContent.pageHint,
      ),
      expect(page.locator("markdown > h3")).toContainText(subjectName),
      expect(page.locator("markdown > p").nth(0)).toContainText(
        createSummaryHearingOutcomeContent.caseReference + caseNumber,
      ),
      expect(page.locator(".govuk-fieldset__legend").nth(0)).toContainText(
        createSummaryHearingOutcomeContent.hintText,
      ),
      ...Array.from({ length: 4 }, (_, index) => {
        const textOnPage = (createSummaryHearingOutcomeContent as any)[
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
    if (!errorMessaging) {
      await page
        .getByLabel(createSummaryHearingOutcomeContent.textOnPage2, {
          exact: true,
        })
        .click();
      await page
        .getByLabel(createSummaryHearingOutcomeContent.textOnPage33, {
          exact: true,
        })
        .click();
      await Promise.all([
        expect(page.locator(".govuk-fieldset__legend",)).toHaveText(createSummaryHearingOutcomeContent.textOnPage5),
        ...Array.from({ length: 26 }, (_, index) => {
          const textOnPage = (createSummaryHearingOutcomeContent as any)[
            `textOnPage${index + 6}`
          ];
          return commonHelpers.checkVisibleAndPresent(
            page.locator(
              `#adjournmentReasons > fieldset > div > label:text-is("${textOnPage}")`,
            ),
            1,
          );
        }),
        expect(
          page.locator(
            "#caseEditForm > div > ccd-field-write > div > ccd-write-text-area-field > div > label > span",
          ),
        ).toHaveText(createSummaryHearingOutcomeContent.textOnPage33),
      ]);
    }

    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  },

  async fillFields(
    page: Page,
    hearingOutcome: hearingOutcome,
    hearingAdjournedReason: hearingAdjournedReasons | null,
  ): Promise<void> {
    await page.getByLabel(hearingOutcome, { exact: true }).click();
    if (hearingAdjournedReason !== null) {
      await page.getByLabel(hearingAdjournedReason, { exact: true }).click();
      if (hearingAdjournedReason === "Other") {
        await page
          .locator("#otherDetailsOfAdjournment")
          .fill(createSummaryHearingOutcomeContent.otherAdjournedReason);
      }
    }
  },

  async triggerErrorMessages(page: Page): Promise<void> {
    await page.click(this.continue);
    await Promise.all([
      expect(page.locator("#error-summary-title")).toHaveText(
        createSummaryHearingOutcomeContent.errorBanner,
      ),
      expect(page.locator(".error-message")).toHaveText(
        createSummaryHearingOutcomeContent.decisionError,
      ),
    ]);
    await page
      .getByLabel(createSummaryHearingOutcomeContent.textOnPage2, {
        exact: true,
      })
      .click();
    await page.waitForTimeout(1000);
    await page.click(this.continue);
    await Promise.all([
      expect(page.locator("#error-summary-title")).toHaveText(
        createSummaryHearingOutcomeContent.errorBanner,
      ),
      expect(page.locator(".error-message")).toHaveText(
        createSummaryHearingOutcomeContent.adjournedError,
      ),
    ]);
  },

  async continueOn(page: Page): Promise<void> {
    await page.click(this.continue);
  },
};

export default createSummaryHearingOutcomePage;
