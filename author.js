export class Author {
  #name;
  #birthYear;
  #nationality;
  #isActive;

  constructor(name = "", birthYear = 0, nationality = "") {
    this.#name = name;
    this.#birthYear = birthYear;
    this.#nationality = nationality;
    this.#isActive = true;
  }

  
  get name() { return this.#name; }
  get birthYear() { return this.#birthYear; }
  get nationality() { return this.#nationality; }
  get isActive() { return this.#isActive; }

  
  set name(value) { this.#name = value; }
  set birthYear(value) { this.#birthYear = value; }
  set nationality(value) { this.#nationality = value; }
  set isActive(value) { this.#isActive = value; }

  show() {
    console.log(`Name: ${this.#name}`);
    console.log(`Birth Year: ${this.#birthYear}`);
    console.log(`Nationality: ${this.#nationality}`);
    console.log(`Active: ${this.#isActive}`);
  }

  delete() {
    this.#name = null;
    this.#birthYear = null;
    this.#nationality = null;
    this.#isActive = null;
  }

  copy() {
    return this;
  }

  
  #generatePseudonym() {
    const pseudonyms = ["Star Writer", "Word Master", "Literary Genius"];
    const randomIndex = Math.floor(Math.random() * pseudonyms.length);
    return pseudonyms[randomIndex];
  }

  static clone(instance) {
    return new Author(
      instance.#name,
      instance.#birthYear,
      instance.#nationality
    );
  }
}