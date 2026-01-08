
function OpeningCeremony(score, callback) {
    console.log("Let the games begin!");
    let countdown = 3;
    const timer = setInterval(() => {
        if (countdown > 0) {
            console.log(`Starting in ${countdown}...`);
            countdown--;
        } else {
            clearInterval(timer);
            score = { red: 0, blue: 0, green: 0, yellow: 0 };
            Race100M(score, callback);
        }
    }, 1000);
}


function Race100M(score, callback) {
    setTimeout(() => {
        console.log("Race 100M completed. Previous Score:", score);
        
        const times = {
            red: Math.floor(Math.random() * 6) + 10,
            blue: Math.floor(Math.random() * 6) + 10,
            green: Math.floor(Math.random() * 6) + 10,
            yellow: Math.floor(Math.random() * 6) + 10
        };

        const sortedColors = Object.keys(times).sort((a, b) => times[a] - times[b]);

        score[sortedColors[0]] += 50; 
        score[sortedColors[1]] += 25;

        console.log("New Score after Race:", score);
        callback(score, LongJump); 
    }, 3000);
}


function LongJump(score, callback) {
    setTimeout(() => {
        console.log("Long Jump started. Previous Score:", score);
        const colors = ["red", "yellow", "green", "blue"];
        const winner = colors[Math.floor(Math.random() * colors.length)];

        score[winner] += 150;
        console.log(`${winner} won the Long Jump! Updated Score:`, score);
        callback(score, HighJump);
    }, 2000);
}

function HighJump(score, callback) {
    console.log("High Jump: User input required.");
    let userInput = prompt("Which color secured the highest jump? (red, yellow, green, blue)");

    if (userInput && score.hasOwnProperty(userInput.toLowerCase())) {
        score[userInput.toLowerCase()] += 100;
        console.log(`${userInput} awarded 100 points.`);
    } else {
        console.log("Event was cancelled or invalid input provided.");
    }

    console.log("Final scores before ceremony:", score);
    callback(score);
}


function AwardCeremony(score) {
    console.log("--- FINAL RESULTS ---");
    const sortedResults = Object.entries(score).sort((a, b) => b[1] - a[1]);

    console.log(`Winner: ${sortedResults[0][0]} with ${sortedResults[0][1]} points!`);
    console.log(`Second: ${sortedResults[1][0]} with ${sortedResults[1][1]} points!`);
    console.log(`Third: ${sortedResults[2][0]} with ${sortedResults[2][1]} points!`);
}


OpeningCeremony({}, (score, nextEvent) => {
    if (nextEvent) nextEvent(score, (s, next) => {
        if (next) next(s, (finalScore) => {
            AwardCeremony(finalScore);
        });
    });
});