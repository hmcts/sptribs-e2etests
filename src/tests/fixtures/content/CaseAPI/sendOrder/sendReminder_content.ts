const sendReminder_content = {
  pageHint: "Orders: Send order",
  pageTitle: "Upload an order",
  caseReference: "Case number: ",
  hintText1:
    "Should a reminder notification be sent? You can only send a reminder for the earliest due date stated on this order",
  textOnPage1: "Yes",
  textOnPage2: "No",
  hintText2:
    "How many days before the earliest due date should a reminder be sent?",
  textOnPage3: "1 day",
  textOnPage4: "3 days",
  textOnPage5: "5 days",
  textOnPage6: "7 days",

  errorBanner: "There is a problem",
  errorNoInput:
    "Should a reminder notification be sent? You can only send a reminder for the earliest due date stated on this order is required",
  errorNoDay:
    "How many days before the earliest due date should a reminder be sent? is required",
} as const;

export default sendReminder_content;
