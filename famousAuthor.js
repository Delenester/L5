import { Author } from './author.js';

export class FamousAuthor extends Author {
  #awardsCount;

  constructor(name = "", birthYear = 0, nationality = "", awardsCount = 0) {
    super(name, birthYear, nationality);
    this.#awardsCount = awardsCount;
  }

  
  get awardsCount() { return this.#awardsCount; }
  set awardsCount(value) { this.#awardsCount = value; }

  show() {
    super.show();
    console.log(`Awards Count: ${this.#awardsCount}`);
  }



  static clone(instance) {
    return new FamousAuthor(
      instance.name,
      instance.birthYear,
      instance.nationality,
      instance.#awardsCount
    );
  }
}