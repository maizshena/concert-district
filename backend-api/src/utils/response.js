// src/utils/response.js
// format standar response restful

function success(res, message, data = null, code = 200) {
  return res.status(code).json({ status: "success", message, data });
}

function error(res, message, code = 400, data = null) {
  return res.status(code).json({ status: "error", message, data });
}

module.exports = { success, error };
