/**
 * ============================================================
 * VERCEL SERVERLESS FUNCTION ENTRY POINT
 * ============================================================
 * This file is the entry point for Vercel serverless functions.
 * It exports the Express app without starting a server.
 */

const { app } = require("../app");

// Export the app for Vercel
module.exports = app;
