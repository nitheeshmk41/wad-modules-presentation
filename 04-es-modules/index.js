import { add,subtract } from "./math.js";
import isEven from 'is-even';
import {randomSuperhero} from 'superheroes';

console.log(randomSuperhero());

console.log(isEven(4));

//this gives error
console.log(add(5, 7));
console.log(subtract(20, 8));