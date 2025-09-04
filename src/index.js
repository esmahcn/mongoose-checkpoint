require("dotenv").config();
const connectDB = require("./db/connect");
const Person = require("./models/person.model");

// --- Connect to DB ---
connectDB()
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongo connection error:", err));

/* ==========================================================
   CHECKPOINT FUNCTIONS — all use async/Promises (done)
   ========================================================== */

// 1) Create and Save a Record of a Model
const createAndSavePerson = async (done) => {
  try {
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["Pizza", "Pasta"],
    });
    const savedPerson = await person.save(); // Mongoose 7.x no callback
    done(null, savedPerson);
  } catch (err) {
    done(err);
  }
};

// 2) Create Many Records with Model.create()
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople)
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

// 3) Use model.find() to Search by name
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName })
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

// 4) Use model.findOne() to find a person by favorite food
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food })
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

// 5) Use model.findById() to find by _id
const findPersonById = (personId, done) => {
  Person.findById(personId)
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

// 6) Classic Update: Find, Edit, then Save
const findEditThenSave = async (personId, done) => {
  const foodToAdd = "hamburger";
  try {
    const person = await Person.findById(personId);
    if (!person) return done(new Error("Person not found"));

    person.favoriteFoods.push(foodToAdd);
    const updatedPerson = await person.save();
    done(null, updatedPerson);
  } catch (err) {
    done(err);
  }
};

// 7) New Update: findOneAndUpdate (set age = 20, return updated doc)
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }
  )
    .then((updatedDoc) => done(null, updatedDoc))
    .catch((err) => done(err));
};

// 8) Delete One by _id
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId)
    .then((removedDoc) => done(null, removedDoc))
    .catch((err) => done(err));
};

// 9) Delete Many (all people named "Mary")
const removeManyPeople = (done) => {
  Person.deleteMany({ name: "Mary" })
    .then((result) => done(null, result))
    .catch((err) => done(err));
};

// 10) Chain helpers: find burrito lovers, sort by name, limit 2, hide age
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name")
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

/* ==========================================================
   QUICK TEST DATA TO SHOW IN COMPASS
   ========================================================== */
createManyPeople(
  [
    { name: "Mary", age: 18, favoriteFoods: ["burritos", "sushi"] },
    { name: "Alice", age: 30, favoriteFoods: ["tacos"] },
    { name: "John", age: 40, favoriteFoods: ["burritos", "steak"] },
  ],
  (err, data) => {
    if (err) return console.error(err);
    console.log("✅ People created:", data);
  }
);

/* ==========================================================
   EXPORT FUNCTIONS FOR TESTING PLATFORM
   ========================================================== */
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};