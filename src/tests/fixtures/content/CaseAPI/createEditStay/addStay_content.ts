const addStay_content = {
  pageHint: "Stays: Create/edit stay",
  pageTitle: "Add a Stay to this case",
  hintText: "Why is a stay being added to this case?",
  textOnPage1: "Awaiting outcome of civil case",
  textOnPage2: "Awaiting outcome of criminal proceedings",
  textOnPage3: "Awaiting a court judgement",
  textOnPage4: "Unable to progress due to subject’s age",
  textOnPage5: "Unable to progress as subject undergoing or awaiting treatment",
  textOnPage6: "Awaiting outcome of linked case",
  textOnPage7: "Other",
  textOnPage8: "Provide additional details (Optional)",
  dateHint: "Expiration Date",
  textOnPage9: "Day",
  textOnPage10: "Month",
  textOnPage11: "Year",
  textOnPage12: "Enter reason for stay",

  day: "1",
  month: "1",
  year: "2027",

  otherText: "Lorem ipsum other flag type",
  optionalText: "Lorem ipsum additional detail",

  errorBanner: "There is a problem",
  errorReasonMissing: "Why is a stay being added to this case? is required",
  errorDateMissing: "Expiration Date is required",
  errorOtherMissing: "Enter reason for stay is required",
} as const;

export default addStay_content;
