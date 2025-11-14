const characters = [
  {
    title: "Ninja",
    emoji: "🥷",
    powers: ["agility", "stealth", "aggression"],
  },
  {
    title: "Sorcerer",
    emoji: "🧙",
    powers: ["magic", "invisibility", "necromancy"],
  },
  {
    title: "Ogre",
    emoji: "👹",
    powers: ["power", "stamina", "shapeshifting"],
  },
  {
    title: "Unicorn",
    emoji: "🦄",
    powers: ["flight", "power", "purity"],
  },
];

// for (let character of characters){
//     console.log(character)
// }

characters.forEach(function (character) {
  character.powers.forEach(function (power) {
    console.log(power);
  });
});

// characters.forEach(function (character) {
//   console.log(character.title === "Ninja");
// });

// const print = characters.forEach(function (character) {
//   return character.title === "Ninja";
// });

// console.log(print);
// console.log(
//   characters.filter(function (character) {
//     return character.title === "Ninja";
//   })
// );

// characters.filter(function (character) {
//   console.log(character.title === "Ninja");
// });


// function dummy(arr) {
//   let box = "";

//   //   arr.forEach(function (num) {
//   //     return num * 5;
//   //   });
//   arr.forEach(function (num) {
//     box += num;
//   });

//   return box;
// }

// console.log(dummy([1, 2, 3, 4, 5]));