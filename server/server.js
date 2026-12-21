const { v4: uuidv4 } = require("uuid");

class Customer {
	/** @type {string} */
	id = "";
	/** @type {string} */
	name = "";
	/** @type {number} */
	age = 0;
	/** @type {string} */
	address = "";

	/**
	 * @param {string} id
	 * @param {string} name
	 * @param {number} age
	 * @param {string} address
	 */
	constructor(id, name, age, address) {
		this.id = id;
		this.name = name;
		this.age = age;
		this.address = address;
	}
}

const customers = [
	new Customer(
		"a68b823c-7ca6-44bc-b721-fb4d5312cafc",
		"John Bolton",
		23,
		"Address 1"
	),
	new Customer(
		"34415c7c-f82d-4e44-88ca-ae2a1aaa92b7",
		"Mary Anne",
		45,
		"Address 2"
	)
];

class CustomerService {
	/**
	 * @returns {Customer[]}
	 */
	static getAll() {
		return customers;
	}

	/**
	 * @param {string} id
	 * @returns {Customer}
	 */
	static get(id) {
		const customer = customers.find(n => n.id == id);

		if (customer) {
			return customer;
		} else {
			throw new Error("Not found");
		}
	}

	/**
	 * @param {string} name
	 * @param {number} age
	 * @param {string} address
	 * @returns {Customer}
	 */
	static insert(name, age, address) {
		const customer = new Customer(uuidv4(), name, Number(age), address);

		customers.push(customer);
		return customer;
	}

	/**
	 * @param {string} id
	 * @param {string} name
	 * @param {number} age
	 * @param {string} address
	 * @returns {Customer}
	 */
	static update(id, name, age, address) {
		const existingCustomer = customers.find(n => n.id == id);

		if (existingCustomer) {
			existingCustomer.name = name;
			existingCustomer.age = Number(age);
			existingCustomer.address = address;
			return existingCustomer;
		} else {
			throw new Error("Not found");
		}
	}

	/**
	 * @param {string} id
	 */
	static remove(id) {
		const existingCustomerIndex = customers.findIndex(
			n => n.id == id
		);

		if (existingCustomerIndex != -1) {
			customers.splice(existingCustomerIndex, 1);
		} else {
			throw new Error("Not found");
		}
	}
}

module.exports = { Customer, CustomerService };
