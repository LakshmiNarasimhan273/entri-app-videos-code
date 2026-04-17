const customerModel = require("../model/customerModel");

// API Creation

// GET ALL CUSTOMERS
const getallCustomers = (req, res) => {
    res.status(200).json(customerModel);
}

// GET CUSTOMER BY ID
const getcustomerByID = (req, res) => {
    const id = parseInt(req.params.id);

    const customer = customerModel.find(search => search.id === id);

    if(customer){
        res.status(200).json(customer);
    }else{
        res.status(404).json({message: "Customer Not Found"});
    }
}

// CREATE A NEW CUSTOMER
const createCustomer = (req, res) => {
    const {name, location, number} = req.body;

    if(!name || !location || !number){
        return res.status(400).json({message: "All fields are required"});
    }

    const newCustomer = {
        id: customerModel.length ? customerModel[customerModel.length - 1].id + 1 : 1,
        name,
        location,
        number
    };
    customerModel.push(newCustomer);
    res.status(201).json(newCustomer);
}

// UPDATE A CUSTOMER
const updateCustomer = (req, res) => {
    const id = parseInt(req.params.id);
    const {name, location, number} = req.body;
    const customer = customerModel.find(search => search.id === id);

    if(customer){
        customer.name = name ?? customer.name
        customer.location = location ?? customer.location
        customer.number = number ?? customer.number
        res.status(200).json(customer);
    }else{
        res.status(404).json({message: "Customer Not Found"});
    }
}

// DELETE A CUSTOMER
const deleteCustomer = (req, res) => {
    const id = parseInt(req.params.id);
    const index = customerModel.findIndex(search => search.id === id);

    if(index !== -1){
        const deletedCustomer = customerModel.splice(index, 1);
        res.status(200).json(deletedCustomer[0]);
    }else{
        res.status(404).json({message: "Customer Not Found"});
    }
}

module.exports = {getallCustomers, getcustomerByID, createCustomer, updateCustomer, deleteCustomer};