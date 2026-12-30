/* =========================================================
   Settings – this is the only file you normally edit.
   ========================================================= */
window.APP_CONFIG = {
  // Paste your Apps Script Web App URL here (ends with /exec).
  // Leave it empty ("") to run in DEMO mode: data is saved only in this browser.
  API_URL: "https://script.google.com/macros/s/AKfycbzLcqQ_ggm1XFqOzoyNbCufU5U5_FK1o61owDIZxhTB0A_yW-dbU53gyqBxThjG_iEc0w/exec",

  // Texts shown on the login screen
  SCHOOL_NAME: "Andalus Schools – Taif",
  DEPARTMENT: "Mathematics Department",
  APP_TITLE: "Nafes Math Quest",
  APP_SUBTITLE: "Grade 3",

  // Classes the student chooses from when creating an account
  CLASSES: ["3A", "3B", "3C", "3D"],

  // true  = a level opens after the student gets at least 1 star in the level before it
  // false = all levels are open from the start
  LOCK_LEVELS: true,

  // Teacher password used ONLY in demo mode (the real one is set in Code.gs)
  DEMO_TEACHER_PASSWORD: "1234"
};
