const TOTAL = 20;
let session = JSON.parse(localStorage.getItem('corpQuizSession') || 'null');
let answers = JSON.parse(localStorage.getItem('corpQuizAnswers') || '[]');
let index = answers.length;
function shuffle(arr){return [...arr].sort(()=>Math.random()-0.5)}
function prepareQuestion(q){const opts=q.options.map((text,i)=>({text,correct:i===q.answer}));return {...q, options:shuffle(opts)}}
function newSession(){const selected=shuffle(QUESTION_BANK).slice(0,TOTAL).map(prepareQuestion);session={questions:selected, created:Date.now()};answers=[];index=0;localStorage.setItem('corpQuizSession',JSON.stringify(session));localStorage.setItem('corpQuizAnswers',JSON.stringify(answers));}
if(!session || !session.questions || session.questions.length!==TOTAL || index>=TOTAL){newSession();}
const progress=document.getElementById('progress'), typeLabel=document.getElementById('typeLabel'), answeredCount=document.getElementById('answeredCount'), barFill=document.getElementById('barFill'), questionText=document.getElementById('questionText'), optionsEl=document.getElementById('options'), nextBtn=document.getElementById('nextBtn'), restartBtn=document.getElementById('restartBtn');
let selectedIndex=null;
function render(){const q=session.questions[index];selectedIndex=null;nextBtn.disabled=true;nextBtn.textContent=index===TOTAL-1?'Завершить тест':'Следующий вопрос';progress.textContent=`Вопрос ${index+1} из ${TOTAL}`;typeLabel.textContent=q.type;answeredCount.textContent=`${index}/${TOTAL}`;barFill.style.width=`${(index/TOTAL)*100}%`;questionText.textContent=q.q;optionsEl.innerHTML='';q.options.forEach((o,i)=>{const btn=document.createElement('button');btn.className='option';btn.textContent=o.text;btn.onclick=()=>{selectedIndex=i;document.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');nextBtn.disabled=false;};optionsEl.appendChild(btn);});}
nextBtn.onclick=()=>{if(selectedIndex===null)return;answers.push({questionIndex:index, selectedIndex, isCorrect:session.questions[index].options[selectedIndex].correct});localStorage.setItem('corpQuizAnswers',JSON.stringify(answers));if(index===TOTAL-1){barFill.style.width='100%';location.href='results.html';return;}index++;render();};
restartBtn.onclick=()=>{localStorage.removeItem('corpQuizSession');localStorage.removeItem('corpQuizAnswers');newSession();render();};
render();
