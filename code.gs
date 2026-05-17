function doGet() {
  // 1. Create and evaluate the template
  var output = HtmlService.createTemplateFromFile('Index').evaluate();
  
  // 2. Set properties individually on the output object
  output.setTitle('Team Training LMS');
  output.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  
  // 3. Return the modified object
  return output;
}
/*function doGet() {
  return HtmlService.createHtmlOutput("<b>Hello World</b>");
}*/

// Function to save progress to the sheet
function saveProgress(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Progress");
  
  sheet.appendRow([
    new Date(),
    data.email,
    data.name,
    data.team,
    data.video1 ? "Completed" : "Pending",
    data.video2 ? "Completed" : "Pending",
    data.quizScore
  ]);
  
  return "Success! Your progress has been logged.";
}