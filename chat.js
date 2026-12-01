(function(){
var box=document.getElementById('chatbox'),inp=document.getElementById('textInput');
var replies=["Thanks for your question! This is a demo reply.","Registration opens in July and closes at the end of August.","You need a high school certificate with a science or math major, and passing the English placement test.","Our team will be happy to help. Could you share more details?","Great question! In the full version, the assistant answers from the college knowledge base."];
var n=0;
function add(cls,t){var p=document.createElement('p');p.className=cls;var s=document.createElement('span');s.textContent=t;p.appendChild(s);box.appendChild(p);p.scrollIntoView({block:'nearest'});}
function pick(t){t=t.toLowerCase();if(/\b(hi|hello|hey)\b/.test(t))return "Hello! I am Delta's assistant. Ask me anything.";if(/regist|apply|deadline/.test(t))return replies[1];if(/admiss|requir|certificate/.test(t))return replies[2];n++;return replies[[0,3,4][n%3]];}
function send(){var t=inp.value.trim();if(!t)return;add('userText',t);inp.value='';setTimeout(function(){add('botText',pick(t));},600);}
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send();}});
var b=document.createElement('button');b.textContent='Send';b.type='button';b.style.cssText='margin-top:10px;float:right;background:#4169e1;color:#fff;border:0;border-radius:20px;padding:8px 22px;font:16px monospace;cursor:pointer';
document.getElementById('userInput').appendChild(b);b.addEventListener('click',send);
})();
