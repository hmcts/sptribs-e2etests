const createSummaryHearingAttendees_content = {
  pageHint: "Hearings: Create summary",
  pageTitle: "Hearing attendees",
  caseReference: "Case number: ",
  textOnPage1: "Which judge heard the case? (Optional)",
  hintText: "Was it a full panel hearing?",
  textOnPage2: "No. It was a 'sit alone' hearing",
  textOnPage3: "Yes",
  subTitle1: "Panel member and Role",
  errorBanner: "There is a problem",
  fullPanelError: "Was it a full panel hearing? is required",
  panelMemberError: "Panel member and Role is required",
  textOnPage4: "Name of the panel member",
  panelHint: "What was their role on panel?",
  textOnPage5: "Full member",
  textOnPage6: "Observer",
  textOnPage7: "Appraiser",
  nameError: "Name of the panel member is required",
  roleError: "What was their role on panel? is required",
} as const;

export default createSummaryHearingAttendees_content;
