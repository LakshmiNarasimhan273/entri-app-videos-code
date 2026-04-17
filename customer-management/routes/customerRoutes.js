const express = require("express");
const router = express.Router();
const { getallCustomers, getcustomerByID, createCustomer, updateCustomer, deleteCustomer } = require("../controller/customerController");

router.get("/", getallCustomers);
router.get("/:id", getcustomerByID);
router.post("/create", createCustomer);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;