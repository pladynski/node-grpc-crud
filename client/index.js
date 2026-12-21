const client = require("./client");

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", async (req, res, next) => {
	try {
		const customers = await client.getAll();
		res.render("customers", {
			results: customers
		});
	} catch (err) {
		next(err);
	}
});

app.post("/save", async (req, res, next) => {
	try {
		const data = await client.insert(
			req.body.name,
			Number(req.body.age),
			req.body.address
		);
		console.log("Customer created successfully", data);
		res.redirect("/");
	} catch (err) {
		next(err);
	}
});

app.post("/update", async (req, res, next) => {
	try {
		const data = await client.update(
			req.body.id,
			req.body.name,
			Number(req.body.age),
			req.body.address
		);
		console.log("Customer updated successfully", data);
		res.redirect("/");
	} catch (err) {
		next(err);
	}
});

app.post("/remove", async (req, res, next) => {
	try {
		await client.remove(req.body.customer_id);
		console.log("Customer removed successfully");
		res.redirect("/");
	} catch (err) {
		next(err);
	}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log("Server running at port %d", PORT);
});
