const mongoose = require("mongoose");

// --- Person Schema ---
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,   // الاسم مطلوب
  },
  age: {
    type: Number,
  },
  favoriteFoods: {
    type: [String],   // مصفوفة من سلاسل نصية
  },
});

// --- Person Model ---
const Person = mongoose.model("Person", personSchema);

module.exports = Person;