const prompt = require("prompt-sync")()
const fs = require("fs")

function loadQuestions() {
    try {
       const data = fs.readFileSync("9/questions.json","utf8")
       const questions = JSON.parse(data).questions
       return questions  
    }
    catch (e) {
        console.log("Error occurred loading file", e)
        return []
    }
}

function getRandomQuestions(questions,numQuestions){
    if (numQuestions > questions.length) {
        numQuestions = questions.length
    }
    const shuffled = questions.sort((a,b) => {
        return 0.5 - Math.random()
    })
}
const questions = loadQuestions()
console.log(questions)