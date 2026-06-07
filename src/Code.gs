var API_URL = PropertiesService.getScriptProperties().getProperty("PAE_API_URL");
var API_KEY = PropertiesService.getScriptProperties().getProperty("PAE_API_KEY");

function callApi(endpoint, body) {
  var options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(body),
    headers: { "x-api-key": API_KEY },
    muteHttpExceptions: true,
  };
  var response = UrlFetchApp.fetch(API_URL + endpoint, options);
  var data = JSON.parse(response.getContentText());
  if (data.error) throw new Error(data.error);
  return data.result;
}

/**
 * Solves an equation. Supports linear, quadratic, exponential, and logarithmic equations.
 * @param {string} equation The equation to solve, e.g. "x^2 - 5x + 6 = 0"
 * @return The solution(s)
 * @customfunction
 */
function PAE_SOLVE(equation) {
  return callApi("/solve", { expression: equation });
}

/**
 * Expands a polynomial expression.
 * @param {string} expression The expression to expand, e.g. "(x+3)^2"
 * @return The expanded expression
 * @customfunction
 */
function PAE_EXPAND(expression) {
  return callApi("/expand", { expression: expression });
}

/**
 * Factors a polynomial expression.
 * @param {string} expression The expression to factor, e.g. "x^2 - 9"
 * @return The factored form
 * @customfunction
 */
function PAE_FACTOR(expression) {
  return callApi("/factor", { expression: expression });
}

/**
 * Differentiates an expression with respect to a variable.
 * @param {string} expression The expression to differentiate, e.g. "x^3 + 2x"
 * @param {string} variable The variable to differentiate with respect to (default: "x")
 * @return The derivative
 * @customfunction
 */
function PAE_DIFFERENTIATE(expression, variable) {
  return callApi("/differentiate", { expression: expression, variable: variable || "x" });
}

/**
 * Integrates an expression with respect to a variable.
 * @param {string} expression The expression to integrate, e.g. "3x^2"
 * @param {string} variable The variable to integrate with respect to (default: "x")
 * @return The integral
 * @customfunction
 */
function PAE_INTEGRATE(expression, variable) {
  return callApi("/integrate", { expression: expression, variable: variable || "x" });
}
