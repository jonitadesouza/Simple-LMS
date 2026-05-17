# Team Training LMS (Google Sheets & Apps Script)

A lightweight, serverless Learning Management System (LMS) built using Google HTML Service, Google Apps Script, and Google Sheets. Perfect for small teams tracking video training and quiz completions.

## Features
- Minimalist employee onboarding dashboard.
- Video completion checklist tracker.
- Integrates with external tools (like NotebookLM) for assessment.
- Automatically logs all submissions to a secure Google Sheet with a timestamp.

## Deployment Setup Guide

Follow these steps to deploy your own instance:

### 1. Create the Database (Google Sheet)
1. Create a new Google Sheet.
2. Rename the first tab (bottom left) to exactly `Progress`.
3. Set up the following headers in row 1:
   `Timestamp` | `Email` | `Name` | `Team` | `Video 1` | `Video 2` | `Quiz Score`

### 2. Set Up the Backend Script
1. Inside your Google Sheet, click on **Extensions > Apps Script**.
2. Delete any default code in `Code.gs` and paste the contents of `Code.js` from this repository into it.
3. Select the `saveProgress` function from the toolbar dropdown and click **Run**. Grant the necessary permissions when prompted.

### 3. Set Up the Frontend Interface
1. In the Apps Script editor, click the **+** icon next to Files and select **HTML**.
2. Name the file exactly `Index` (Apps Script will automatically add `.html`).
3. Copy the contents of `index.html` from this repository and paste them into your new file.
4. *Optional:* Replace `"YOUR_NOTEBOOK_LM_LINK"` in the code with your actual quiz link.
5. Save all files.

### 4. Deploy the Web App
1. Click the **Deploy** button in the top right > **New deployment**.
2. Click the gear icon (Select type) and choose **Web app**.
3. Set the configurations:
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone (or "Anyone within your organization" if using Google Workspace)
4. Click **Deploy**, authorize the permissions, and copy the **Web app URL**. This URL is your live LMS portal!

## File Structure
- `Code.js`: Handless the Google Sheets connection and appends tracking data.
- `index.html`: The user-facing portal built with HTML, CSS, and client-side JavaScript.