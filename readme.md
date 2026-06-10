# JavaScript Classes: Getters & Setters

This repository showcases how to use **getters and setters** in JavaScript classes to manage data encapsulation, validation, and computed properties.

## 🚀 Features
- **Rectangle Class**
  - Validates width and height to ensure positive values.
  - Provides getters for width, height, and area.
  - Demonstrates encapsulation using private properties (`_width`, `_height`).

- **Person Class**
  - Validates first name, last name, and age.
  - Ensures names are non-empty strings and age is a non-negative number.
  - Includes a computed property `fullName` combining first and last names.

## 📂 Example Code

```javascript
const rectangle = new Rectangle(3, 4);
rectangle.width = 5;
rectangle.height = 6;

console.log(rectangle.width);   // 5
console.log(rectangle.height);  // 6
console.log(rectangle.area);    // 30

const person = new Person("Tauhidul", "Islam", 23);
console.log(person.fName);      // Tauhidul
console.log(person.lName);      // Islam
console.log(person.age);        // 23
console.log(person.fullName);   // Tauhidul Islam
