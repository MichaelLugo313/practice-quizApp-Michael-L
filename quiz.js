// Set up the questions
const questions = [
  {
    question: "What is the capital of Missouri?",
    answers: ["Independence", "Jefferson City", "St. Louis", "Kansas City"],
    correctAnswer: 1
  },
  {
    question: `What is the value of the expression "4!"?`,
    answers: ["4", "400", "10", "24"],
    correctAnswer: 3
  },
  {
    question: "What number on the Periodic Table is Carbon?",
    answers: ["4", "5", "6", "7"],
    correctAnswer: 2
  },
  {
    question: "The three primary colors are Red, Blue, and:",
    answers: ["Green", "Orange", "Grey", "Purple"],
    correctAnswer: 0
  }
];

// Set initial index of questions

let currentQuestionIndex = 0;

// Set up the element display
function displayQuestion() {
  const questionElement = document.getElementById('question');
  const answerButtons = [
    document.getElementById('answer1'),
    document.getElementById('answer2'),
    document.getElementById('answer3'),
    document.getElementById('answer4')
  ];
  const feedbackElement = document.getElementById('feedback');
  const nextButton = document.getElementById('nextQuestion');

  // Display the current question
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  
  // Display the answer buttons
  answerButtons.forEach((button, index) => {
    button.textContent = currentQuestion.answers[index];
    button.disabled = false; // Re-enable buttons
  });
  // Clear and disable the feedback field and next button
  feedbackElement.textContent = ''; // Clear feedback
  nextButton.disabled = true; // Disable Next Question button
}

// Set up answer buttons
function selectAnswer(selectedIndex) {
  const feedbackElement = document.getElementById('feedback');
  const answerButtons = [
    document.getElementById('answer1'),
    document.getElementById('answer2'),
    document.getElementById('answer3'),
    document.getElementById('answer4')
  ];
  const nextButton = document.getElementById('nextQuestion');

  const currentQuestion = questions[currentQuestionIndex];
  
  // Check the answer against the correctAnswer index
  if (selectedIndex === currentQuestion.correctAnswer) {
    feedbackElement.textContent = 'Correct!';
  } else {
    feedbackElement.textContent = `Incorrect. The correct answer is ${currentQuestion.answers[currentQuestion.correctAnswer]}.`;
  }

  // Disable all answer buttons
  answerButtons.forEach(button => button.disabled = true);
  // Enable Next Question button
  nextButton.disabled = false;
}

// Set up the next question/

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
  } else {
    const questionElement = document.getElementById('question');
    const feedbackElement = document.getElementById('feedback');
    const answerButtons = [
      document.getElementById('answer1'),
      document.getElementById('answer2'),
      document.getElementById('answer3'),
      document.getElementById('answer4')
    ];
    const nextButton = document.getElementById('nextQuestion');

    questionElement.textContent = 'Quiz Complete!';
    answerButtons.forEach(button => button.disabled = true);
    feedbackElement.textContent = 'No more questions.';
    nextButton.disabled = true;
  }
}

// Initialize the first question
document.addEventListener('DOMContentLoaded', displayQuestion);