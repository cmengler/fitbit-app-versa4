import * as document from "document";

let tumblerLeft = document.getElementById("tumbler-left");
let tumblerRight = document.getElementById("tumbler-right");

function wrapAroundSequence(data) {
  const rangeLower = data.range[0];
  const rangeUpper = data.range[1];
  const rangeSteps = rangeUpper - rangeLower + 1;

  const sequence = [];
  for (let i = 0; i < rangeSteps; i++) {
    const value = (data.value + i) % (rangeUpper + 1);
    sequence.push(value < rangeLower ? value + rangeLower : value);
  }

  return {
    steps: rangeSteps,
    sequences: sequence,
  };
}

function resequence(data) {
  const sequences = wrapAroundSequence(data.left);
  for (let i = 0; i < sequences.steps; i++) {
    tumblerLeft
      .getElementById(`left-item${i}`)
      .getElementById("text").text = `${sequences.sequences[i]}`;
  }

  const sequencesRight = wrapAroundSequence(data.right);
  for (let i = 0; i < sequencesRight.steps; i++) {
    tumblerRight
      .getElementById(`right-item${i}`)
      .getElementById("text").text = `${sequencesRight.sequences[i]}`;
  }
}

resequence({
  left: {
    range: [100, 120],
    value: 114,
  },
  right: {
    range: [0, 9],
    value: 2,
  },
});

tumblerLeft.addEventListener("select", (evt) => {
  let selectedIndex = parseInt(tumblerLeft.value);
  let selectedItem = tumblerLeft.getElementById(`left-item${selectedIndex}`);
  let selectedValue = selectedItem.getElementById("text").text;
  console.log(`LEFT: index: ${selectedIndex} :: value: ${selectedValue}`);
});

tumblerRight.addEventListener("select", (evt) => {
  let selectedIndex = tumblerRight.value;
  let selectedItem = tumblerRight.getElementById(`right-item${selectedIndex}`);
  let selectedValue = selectedItem.getElementById("text").text;
  console.log(`RIGHT: index: ${selectedIndex} :: value: ${selectedValue}`);
});
