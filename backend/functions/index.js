const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

setGlobalOptions({maxInstances: 10});

// API ejemplo solo para que no se rompa :D
exports.api = onRequest((req, res) => {
  logger.info("ALTAIR active");
  res.json({
    status: "ok",
    message: "Backend ALTAIR funcionando correctamente",
  });
});
