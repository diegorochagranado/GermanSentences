const sentences = [
    // Example 1
    {correct:[
        ['morgen','gehe','ich','ins','Kino'],
        ['ich','gehe','morgen','ins','Kino'],
        ['ins','Kino','gehe','ich','morgen']
    ]},

    // Example 2
    {correct:[
        ['heute','muss','ich','lernen'],
        ['ich','muss','heute','lernen'],
        ['lernen','muss','ich','heute']
    ]},

    // Example 3
    {correct:[
        ['am','Wochenende','besuchen','wir','unsere','Großeltern'],
        ['wir','besuchen','am','Wochenende','unsere','Großeltern'],
        ['unsere','Großeltern','besuchen','wir','am','Wochenende']
    ]},

    // Example 4
    {correct:[
        ['nach','der','Arbeit','trinke','ich','einen','Kaffee'],
        ['ich','trinke','nach','der','Arbeit','einen','Kaffee'],
        ['einen','Kaffee','trinke','ich','nach','der','Arbeit']
    ]},

    // Example 5
    {correct:[
        ['obwohl','es','regnet',',','gehen','wir','spazieren'],
        ['wir','gehen','spazieren','obwohl','es','regnet'],
        ['spazieren','gehen','wir','obwohl','es','regnet']
    ]},

    // Example 6
    {correct:[
        ['wenn','ich','Zeit','habe',',','besuche','ich','dich'],
        ['ich','besuche','dich','wenn','ich','Zeit','habe'],
        ['besuche','ich','dich','wenn','ich','Zeit','habe']
    ]},

    // Example 7
    {correct:[
        ['nachdem','er','gegessen','hatte',',','ging','er','ins','Bett'],
        ['er','ging','ins','Bett','nachdem','er','gegessen','hatte'],
        ['ins','Bett','ging','er','nachdem','er','gegessen','hatte']
    ]},

    // Example 8
    {correct:[
        ['ich','würde','dir','helfen',',','wenn','ich','könnte'],
        ['wenn','ich','könnte',',','würde','ich','dir','helfen'],
        ['dir','würde','ich','helfen',',','wenn','ich','könnte']
    ]},

    // Example 9
    {correct:[
        ['sie','fragt','sich',',','ob','das','eine','gute','Idee','ist'],
        ['ob','das','eine','gute','Idee','ist',',','fragt','sie','sich'],
        ['fragt','sie','sich',',','ob','das','eine','gute','Idee','ist']
    ]},

    // Example 10
    {correct:[
        ['wir','sind','ins','Kino','gegangen',',','weil','wir','den','Film','sehen','wollten'],
        ['weil','wir','den','Film','sehen','wollten',',','sind','wir','ins','Kino','gegangen'],
        ['ins','Kino','sind','wir','gegangen',',','weil','wir','den','Film','sehen','wollten']
    ]}
];


let correctSentence = [];
const sentenceContainer = document.getElementById('sentenceContainer');
const checkButton = document.getElementById('checkButton');
const resultMessage = document.getElementById('resultMessage');
const resetButton = document.getElementById('resetButton');

new Sortable(sentenceContainer, {
    animation: 150,
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag'
});

function checkAnswer(){
    const currentWords = Array.from(sentenceContainer.children).map(block=>block.textContent);
    const isCorrect = correctSentence.some(variant => JSON.stringify(variant) === JSON.stringify(currentWords));
    
    resultMessage.className = 'result-message';
    resultMessage.textContent = '';
    
    setTimeout(()=>{
        if(isCorrect){
            resultMessage.textContent = '✅ Richtig!';
            resultMessage.className = 'result-message correct show';
            resetButton.style.display = 'inline-block';
        }else{
            resultMessage.textContent = '❌ Versuch es noch einmal.';
            resultMessage.className = 'result-message incorrect show';
        }
    },100);
}

function resetGame(){
    const sentenceObj = sentences[Math.floor(Math.random()*sentences.length)];
    correctSentence = sentenceObj.correct;

    // Pick one variant to shuffle
    const chosenVariant = correctSentence[Math.floor(Math.random()*correctSentence.length)];
    const shuffledWords = [...chosenVariant].sort(()=>Math.random()-0.5);

    sentenceContainer.innerHTML = '';
    shuffledWords.forEach(word=>{
        const block = document.createElement('div');
        block.className='word-block';
        block.textContent = word;
        sentenceContainer.appendChild(block);
    });

    resultMessage.className='result-message';
    resultMessage.textContent='';
    resetButton.style.display='inline-block';;
}

checkButton.addEventListener('click', checkAnswer);
resetButton.addEventListener('click', resetGame);

resetGame();