$(function () {
  // Makes sure the page is ready before jQuery runs
  checkAndUpdatePetInfoInHtml();

  // Button click events
  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.nap-button').click(clickedNapButton);


  $('.pet-image').attr('src', 'images/Lola1.jpg');

});


var pet_info = {
  name: "Lola",
  weight: 50,
  happiness: 16,
  energy: 10
};


// Treat increases both happiness and weight
function clickedTreatButton() {
  pet_info.happiness += 4;
  pet_info.weight += 2;
  $('.pet-image').attr('src', 'images/Lola2.png');
  petTalk("Yum! Do you perhaps have another???");
  checkAndUpdatePetInfoInHtml();
}

/*  */
// Play increases happiness and lowers weight`
function clickedPlayButton() {
  pet_info.happiness += 3;
  pet_info.weight -= 1;
  pet_info.energy -= 1;
  $('.pet-image').attr('src', 'images/Lola1.jpg');
  petTalk("Play with me again! That was fun! Next time bring Snakcs!");
  checkAndUpdatePetInfoInHtml();
}


// Exercise lowers happiness and lowers weight
function clickedExerciseButton() {
  pet_info.happiness -= 1;
  pet_info.weight -= 2;
  pet_info.energy -= 1;
  $('.pet-image').attr('src', 'images/Lola1.jpg');
  petTalk("That was tiring, how about a snack???");
  checkAndUpdatePetInfoInHtml();
}


// Nap increases energy and a little happiness
function clickedNapButton() {
  pet_info.energy += 3;
  pet_info.happiness += 2;
  $('.pet-image').attr('src', 'images/Lola1.jpg');
  petTalk("Zzz... did someone say food?");
  checkAndUpdatePetInfoInHtml();
}

function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

// Prevent values from dropping below zero
function checkWeightAndHappinessBeforeUpdating() {
  if (pet_info.weight < 0)
    pet_info.weight = 0;

  if (pet_info.happiness < 0)
    pet_info.happiness = 0;

  if (pet_info.energy < 0)
    pet_info.energy = 0;
}


// Updates the HTML using the current object values
function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);
  $('.energy').text(pet_info.energy);
}


//used my own jquery methods here

// Function for visual pet comments after each action

// empty() removes old text inside the pet message area
// Add the new text into the message area
// Remove any old reaction line so they do not stack
// after() places a new message directly after the pet message paragraph

function petTalk(message) {
  $('.pet-message').empty();
  $('.pet-message').text(message);
  $('.reaction-note').remove();
  $('.pet-message').after('<p class="reaction-note">Your pet reacted just now.</p>');
}