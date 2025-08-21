import { square, cube, PI } from "./mathUtils.js";
import greet from "./greet.js";
import getUser, { role } from "./user.js";
import animals from "./animals.js";

console.log("Square of 4 =", square(4));
console.log("Cube of 3 =", cube(3));
console.log("PI =", PI);

console.log(greet("Alice"));

console.log(getUser());
console.log(role);

animals.map(animal => console.log(`I love ${animal}`));
