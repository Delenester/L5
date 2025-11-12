import { FamousAuthor } from './famousAuthor.js';

const authors = [
  new FamousAuthor("Stephen King", 1947, "American", 78),
  new FamousAuthor("J.K. Rowling", 1965, "British", 45)
];

authors.forEach(author => {
  console.log("--- Author Info ---");
  author.show();
  console.log("-------------------");
});


const original = authors[0];
const cloned = FamousAuthor.clone(original);
console.log("Cloned author:");
cloned.show();
console.log("Are they the same?", original === cloned);