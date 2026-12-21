const { GraftConfig, CustomerService } = require("@graft/npm-customer-service");

GraftConfig.host = process.env.CUSTOMER_SERVICE_HOST || "ws://127.0.0.1:30043/ws";
GraftConfig.stateless = true;

module.exports = CustomerService;
