// 1. Create an enum that would fit as argument for the given function:
enum AnimalType {
  Dog = 0,
  Cat,
  Bird,
  Fish,
}

function makeAnimalSound(type: AnimalType) {
  switch (type) {
    case 0:
      console.log("Woof!");
      break;
    case 1:
      console.log("Meow!");
      break;
    case 2:
      console.log("Chirp!");
      break;
    case 3:
      console.log("Blub!");
      break;
    default:
      console.log("Unknown animal type");
      break;
  }
}

makeAnimalSound(AnimalType.Dog);

// 2. Add a type that would cover the structure of the given object:
interface IPet {
  name: string;
  age: number;
  type: AnimalType;
}

function getPetDescription(pet: IPet) {
  const animal = AnimalType[pet.type];
  return `${pet.name} is a ${animal.toLowerCase()} that is ${
    pet.age
  } years old.`;
}

const myPet = {
  name: "Fluffy",
  age: 5,
  type: AnimalType.Cat,
};

console.log(getPetDescription(myPet));

// 3. Add an interface that would cover the structure of the given object(reuse the type from the previous task):
function getPetOwnerDescription(owner) {
  const pets = owner.pets.map((pet) => {
    const animal = AnimalType[pet.type];
    return `${pet.name} the ${animal.toLowerCase()}`;
  });
  return `${owner.name} is ${owner.age} years old and has ${
    pets.length
  } pets: ${pets.join(", ")}.`;
}

const myPetOwner = {
  name: "John Doe",
  age: 30,
  pets: [
    {
      name: "Fluffy",
      age: 5,
      type: AnimalType.Cat,
    },
    {
      name: "Spot",
      age: 3,
      type: AnimalType.Dog,
    },
  ],
};

console.log(getPetOwnerDescription(myPetOwner));

// 4. Create a generic function that would make the following code compile:
const myPets = [
  { name: "Max", age: 3, type: AnimalType.Dog },
  { name: "Fluffy", age: 1, type: AnimalType.Cat },
  { name: "Tweety", age: 2, type: AnimalType.Bird },
];

const petNames = mapPetNames(myPets);

function mapPetNames<T extends { name: string }>(pets: T[]): string[] {
  return pets.map((pet) => pet.name);
}

console.log(petNames); // ['Max', 'Fluffy', 'Tweety']
/* ******************************************************************************************************************************** */
function print<T>(arg: T) {
  console.log(arg);
}

print("hello");
print(42);
print(true);
/* ******************************************************************************************************************************** */
function firstElement<T>(arr: Array<T>) {
  return arr[0];
}

const numbers = [1, 2, 3, 4, 5];
const firstNumber = firstElement(numbers); // firstNumber is of type number

const strings = ["apple", "banana", "orange"];
const firstString = firstElement(strings); // firstString is of type string
/* ******************************************************************************************************************************** */
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

let pair1 = makePair("one", 1);
let pair2 = makePair(() => {}, []);
let pair3 = makePair(true, { x: 1 });
console.log(pair1);
console.log(pair2);
console.log(pair3);

// 5. Create a decorator '@log' that would print given message:
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with arguments:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`Result:`, result);
    return result;
  };

  return descriptor;
}

class MyClass {
  @log
  myMethod(arg1: number, arg2: number): number {
    return arg1 + arg2;
  }
}

const myObj = new MyClass();
myObj.myMethod(2, 3);
// Result:
// Calling myMethod with arguments: [2, 3]
// Result: 5

// 6. Create a mixin that will add the ability to play, pause, and stop a video, as well as to show its duration and current playback time.
/*
  -Create a TypeScript mixin named Playable that will add the functionality to a video class:
    -duration
    -currentTime
    -play()
    -pause()
    -stop()
    -getDuration()
    -getCurrentTime()
  -Create instances of each video class and test their Playable functionality by calling the methods and displaying their properties.
  */

type Constructor<T = {}> = new (...args: any[]) => T;

interface HasTitle {
  title: string;
}

function Playable<TBase extends Constructor<HasTitle>>(Base: TBase) {
  return class extends Base {
    duration = 0;
    currentTime = 0;

    play() {
      console.log(`${this.title} is playing`);
    }

    pause() {
      console.log(`${this.title} is paused`);
    }

    stop() {
      this.currentTime = 0;
      console.log(`${this.title} is stopped`);
    }

    getDuration() {
      return this.duration;
    }

    getCurrentTime() {
      return this.currentTime;
    }
  };
}

class RegularVideo implements HasTitle {
  constructor(public title: string, public url: string) {}
}
class PremiumVideo implements HasTitle {
  constructor(public title: string, public url: string) {}
}
class LiveVideo implements HasTitle {
  constructor(public title: string, public url: string) {}
}

const PlayableRegularVideo = Playable(RegularVideo);
const PlayablePremiumVideo = Playable(PremiumVideo);
const PlayableLiveVideo = Playable(LiveVideo);

const video1 = new PlayableRegularVideo("Regular Video", "url1");
video1.play();
console.log(video1.getDuration());

const video2 = new PlayablePremiumVideo("Premium Video", "url2");
video2.pause();

const video3 = new PlayableLiveVideo("Live Video", "url3");
video3.stop();

// 7. Apply typescript utility types to the given type:
/*
    -Create a new type from the given one
        -where all the properties are optional
        -where all the properties are required
        -where all the properties are readonly
        -with only properties specified: name, age, isStudent, hobbies
        -with the specified properties omited: job, phoneNumbers, birthday
        -union type where values are given type's keys
    -
  */
type MyType = {
  name: string;
  age: number;
  isStudent: boolean;
  hobbies: string[];
  address: {
    street: string;
    city: string;
    country: string;
  };
  email?: string;
  job?: {
    title: string;
    company: string;
    salary: number;
  };
  phoneNumbers: Map<string, string>;
  birthday: Date;
};

type OptionalMyType = Partial<MyType>;

type RequiredMyType = Required<MyType>;

type ReadonlyMyType = Readonly<MyType>;

type PickedMyType = Pick<MyType, "name" | "age" | "isStudent" | "hobbies">;

type OmittedMyType = Omit<MyType, "job" | "phoneNumbers" | "birthday">;

type MyTypeKeys = keyof MyType;
