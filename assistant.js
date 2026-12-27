(()=>{
const questions=[
'What professional experience does Emmanuel have?',
'What are his strongest technical skills?',
'What projects has he worked on?',
'How does he approach troubleshooting?',
'What does he do at Winland Electronics?',
'What certifications is he pursuing?',
'When is he available for full-time employment?',
'Is he open to relocation?',
'What does he enjoy outside of technology?',
'Why should we hire Emmanuel?',
'What makes him a strong engineering candidate?',
'Can you give an example of a technical problem he solved?',
'What experience does he have with enterprise systems?',
'What is his experience working with engineering teams?',
'How can I contact him for an interview?']
const topics=['experience','skills','projects','diagnostics','winland','cert','available','move','music','hire','candidate','problem','enterprise','team','interview']
const info={
experience:['Emmanuel works as a Technical Support Intern at Winland Electronics in Mankato. He helps resolve connectivity issues with monitoring devices and wireless sensors, tests firmware, and documents findings for the support and engineering teams.','winland diagnostics','LinkedIn'],
winland:['At Winland Electronics, Emmanuel investigates device-to-cloud communication issues, checks wireless sensors, and writes and runs firmware regression tests. He compares device events with cloud readings and notification logs.','testing diagnostics','LinkedIn'],
testing:['For an alarm test, he triggers a wired or wireless sensor, checks the device event, and compares it with the cloud reading and notification log. He records any differences from the expected behavior for engineering.','diagnostics skills','LinkedIn'],
skills:["Emmanuel’s strongest areas are network infrastructure, technical troubleshooting, and automation.\n\nAt Winland Electronics, he uses Linux, Wireshark, and device logs to investigate connectivity issues between IoT devices, gateways, and cloud services.\n\nHe’s also configured IPsec VPNs, automated log checks with Python, and designed relational databases in Azure SQL.",'problem python sql','Skills Experience'],
hire:['Emmanuel brings hands-on technical support experience and a habit of checking his work. At Winland, he compares device events with cloud readings and notification logs to isolate problems. He also writes Python scripts to automate repetitive log checks.','problem team python','Skills Contact'],
candidate:['He tests whether a solution actually works. In his Cisco VPN lab, successful pings showed that the two sites could communicate. He then checked IPsec counters separately to confirm that the traffic was encrypted.','evidence testing','Cisco Evidence'],
problem:['In his Cisco VPN lab, early ping requests timed out. Emmanuel troubleshot the connection and retested it from both offices. All 16 final requests received replies, eight in each direction. He also verified encryption using the firewall counters.','evidence diagnostics','Cisco Evidence'],
enterprise:['His experience includes Azure SQL database design and business workflows. He linked equipment returns to individual devices so service history could be retrieved by device. In the Federated team project, he modeled data relationships for performance reviews and salary approvals.','sql fed','Federated Skills'],
team:['At Winland, Emmanuel works with support and engineering on device and firmware issues. He writes test cases, follows regression plans, and documents expected and actual behavior so engineers can see where a test failed.','testing winland','Experience LinkedIn'],
interview:['Email Emmanuel at emmanueldimuka2@gmail.com to arrange an interview. Including the role and a few possible times will help him respond. You can also reach him on LinkedIn.','available move','Email Contact LinkedIn'],
projects:['For network security, start with the Cisco VPN lab. For systems design and teamwork, explore Federated. Emmanuel also built a device monitoring prototype and an Azure SQL database for equipment returns.','vpn fed python sql','Cisco Federated GitHub'],
vpn:['Emmanuel connected two simulated offices through Cisco ASA firewalls using IPsec. After troubleshooting timeouts, he received replies to all 16 final ping requests. He separately checked the firewall counters to verify encryption and decryption.','evidence routing','Cisco Evidence'],
evidence:['The final ping tests returned eight replies in each direction. Across the troubleshooting session, ASA0 recorded 20 additional encrypted packets and 20 additional decrypted packets. The counters cover more than the final tests.','routing fed','Evidence'],
fed:['His team designed the Federated Salary & Performance Management System for performance reviews, salary recommendations and approvals. Emmanuel mapped the functions, designed the entity relationship diagram, and organized tasks and milestones.','design sql','Federated Demo'],
design:['Emmanuel broke the system into smaller functions and modeled the relationships between data entities. He also helped plan the work by identifying tasks and milestones.','sql projects','Federated'],
routing:['He configured EIGRP between two Cisco 2911 routers in Packet Tracer. Both routers learned the remote network, and a three-hop trace confirmed the forwarding path.','vpn skills','Skills'],
diagnostics:['He breaks the problem into smaller steps and tests each assumption. For connectivity issues, he uses Linux commands, Wireshark and device logs to narrow down where communication fails, then retests after a change.','testing vpn','Skills'],
python:['Emmanuel wrote Python scripts to automate device log checks. He also built a Flask dashboard prototype showing temperature, humidity and device status.','sql diagnostics','GitHub'],
sql:['He designed an Azure SQL database for equipment returns. Each return links to one device, making it possible to retrieve that device’s service history. He used SQL Server Management Studio to work with the database.','fed python','Skills'],
cert:['Emmanuel is preparing for the Cisco Certified Network Associate (CCNA) certification. His practice includes IP addressing, subnetting and routing in Cisco Packet Tracer.','routing skills','Skills'],
available:['Emmanuel is open to full-time opportunities starting in May 2027, when he expects to graduate.','move roles','Contact'],
move:['Yes. Emmanuel is based in Mankato, Minnesota, and is open to relocating for full-time work.','available roles','Contact'],
roles:['He is interested in network engineering, infrastructure and technical support roles where he can troubleshoot connectivity and improve system reliability.','experience available','LinkedIn'],
education:['Emmanuel is a Computer Information Technology senior at Minnesota State University, Mankato. He expects to earn his bachelor’s degree in May 2027.','available cert','Skills'],
music:['Outside of technology, Emmanuel enjoys playing keyboard, exploring chord progressions and recording music in his home studio with Logic Pro.','projects skills','Life'],
contact:['You can email Emmanuel at emmanueldimuka2@gmail.com or use the links below.','experience projects','Contact LinkedIn GitHub'],
unknown:["I don't have that information yet, but you can reach out to Emmanuel directly through his contact page.",'skills projects','Contact']}
const labels={...Object.fromEntries(topics.map((t,i)=>[t,questions[i]])),vpn:'How did he test the VPN?',fed:'What was his role on Federated?',sql:'What did he build with Azure SQL?',python:'How has he used Python?',routing:'Tell me about EIGRP',evidence:'Show the test results',testing:'Give a Winland testing example',design:'How did he model the system?',roles:'What roles interest him?'}
function resolve(q,last){
const s=q.toLowerCase().trim().replace(/[?.!]+$/,'')
const exact=Object.keys(labels).find(k=>labels[k].toLowerCase().replace(/[?.!]+$/,'')===s)
if(exact)return exact
if(/(?:contact|reach|schedule|arrange|invite|book).*interview/.test(s))return 'interview'
if(/manager|supervisor|reference letter|contract|how long|interview|company size|certification date|when did|cost|budget|password|strengths and weaknesses|rating|rank|grade|award|language[s]? (does|can) he speak/.test(s))return 'unknown'
if(/what tools did he use/.test(s)&&last)return ['fed','design'].includes(last)?'design':'skills'
if(/what about the other one/.test(s)&&last==='vpn')return 'fed'
if(/\b(gpa|age|visa|sponsor\w*|pay|birth\w*|phone|address|married|citizenship|references|compensation|how much|how many|years|favorite|passed|earned|certified|certifications? (does he have|has he earned)|security clearance)\b/.test(s)||/salary/.test(s)&&!/federated|performance|system/.test(s))return 'unknown'
if(/^(tell me more about (it|that)|can you give an example|tell me more|more( details)?|go on|what else|can you elaborate|give me an example|example|how|why|how did he do that|what was his role|what did he contribute|what did he do|how did he test it|what tools did he use|what about the other one)$/.test(s))return info[last]?.[1].split(' ')[0]||'unknown'
const rules=[
[/why .*hire|why hire|good fit/,'hire'],[/engineering candidate|strong candidate|stand out/,'candidate'],[/problem .*solved|problem .*fixed|technical challenge|issue .*resolved/,'problem'],[/enterprise systems?|enterprise experience/,'enterprise'],[/engineering teams?|collaborat|work with engineers/,'team'],[/résumé|resume|\bcv\b/,'contact'],
[/outside|hobb|music|keyboard|logic pro|free time/,'music'],[/relocat|where.*based|location|willing to move/,'move'],[/availab|full.time|start date|when can/,'available'],[/ccna|certification/,'cert'],[/graduat|education|school|college|university|degree|major|stud(y|ies)/,'education'],[/federated|performance management|team project|systems analysis/,'fed'],[/vpn|ipsec|firewall|network security|cisco asa/,'vpn'],[/routing|eigrp/,'routing'],[/python|flask|automation|script|dashboard/,'python'],[/sql|azure|database|cloud project/,'sql'],[/firmware|alarm|regression/,'testing'],[/troubleshoot|diagnos|debug/,'diagnostics'],[/winland/,'winland'],[/contact|reach him|linkedin|github|résumé|resume|email/,'contact'],[/career|looking for|jobs?|roles?\b/,'roles'],[/projects?|built|portfolio|recommend a lab/,'projects'],[/skills?|networking|wireshark|linux|tools/,'skills'],[/professional experience|his experience|experience does|work experience|internship|work history|where does he work|^experience$/,'experience'],[/who is emmanuel|about emmanuel|background|introduce/,'education']]
return rules.find(([re])=>re.test(s))?.[1]||'unknown'
}
const el=id=>document.getElementById(id),log=el('thread'),chips=el('chips'),form=el('ask'),input=form.querySelector('input'),voice=el('voice')
const urls={Cisco:'#cisco',Federated:'#federated',Demo:'https://federated-system.vercel.app/login',Evidence:document.querySelector('#cisco .actions a').href,Skills:'#skills',Contact:'#contact',Life:'#life',LinkedIn:document.querySelector('.social a[aria-label="LinkedIn"]').href,GitHub:document.querySelector('.social a[aria-label="GitHub"]').href,Email:'mailto:emmanueldimuka2@gmail.com'}
let last='',timer=null,sound=false
function links(node,list){
for(const name of list.split(' ')){
const exp=name==='Experience',a=document.createElement(exp?'button':'a')
a.textContent=(name==='Skills'?'Technical Skills':name)+(exp?' →':' ↗')
if(exp)a.onclick=()=>ask(questions[0]);else a.href=urls[name]
node.append(a)
}}
function formatReply(box,text){
box.textContent=''
text.split(/(network infrastructure|technical troubleshooting|automation|Linux|Wireshark|device logs|IoT devices|IPsec(?: VPNs)?|Python|Azure SQL|16 final (?:ping )?requests|firmware regression tests|regression plans|Cisco VPN|EIGRP|CCNA|May 2027|Winland Electronics|Federated|Logic Pro)/gi).forEach((part,i)=>{
if(part){const item=document.createElement(i%2?'strong':'span');item.textContent=part;box.append(item)}
})
}
function copyControl(row,text){
const btn=document.createElement('button');btn.className='copy';btn.textContent='Copy';btn.setAttribute('aria-label','Copy response')
btn.onclick=async()=>{
try{await navigator.clipboard.writeText(text);btn.textContent='Copied'}
catch{
const field=document.createElement('textarea');field.value=text;field.style.cssText='position:fixed;top:0;opacity:0';document.body.append(field);field.select()
try{btn.textContent=document.execCommand('copy')?'Copied':'Copy failed'}catch{btn.textContent='Copy failed'}finally{field.remove();btn.focus({preventScroll:true})}
}
setTimeout(()=>btn.textContent='Copy',2000)
}
row.append(btn)
}
function suggest(keys){
chips.replaceChildren();chips.scrollTop=0
for(const key of keys){let b=document.createElement('button');b.textContent=labels[key];b.onclick=()=>ask(labels[key]);chips.append(b)}
el('allTopics').hidden=keys===topics
}
function bubble(text,type){
const box=document.createElement('div');box.className=type;box.textContent=text;log.append(box);log.scrollTop=log.scrollHeight;return box
}
function read(){if(sound&&last){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(info[last][0]))}}
if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)voice.hidden=true
voice.onclick=()=>{sound=!sound;voice.textContent=sound?'Voice on':'Voice off';voice.setAttribute('aria-pressed',String(sound));if(sound)read();else speechSynthesis.cancel()}
function ask(q){
if(timer!==null||!q.trim())return
const key=resolve(q,last)
input.value='';log.hidden=false;bubble(q,'mine')
const wait=bubble('•••','typing');wait.setAttribute('aria-label','Assistant typing')
chips.replaceChildren();el('allTopics').hidden=true;form.querySelector('button').disabled=true
timer=setTimeout(()=>{
timer=null;wait.remove();last=key
const [text,next,refs]=info[key],box=bubble(text,'reply'),row=document.createElement('div')
formatReply(box,text);links(row,refs);copyControl(row,text);box.append(row);log.scrollTop=log.scrollHeight;requestAnimationFrame(()=>{if(box.isConnected)log.scrollTop=log.scrollHeight})
suggest(next.split(' '));form.querySelector('button').disabled=false;read()
},400)
}
form.onsubmit=e=>{e.preventDefault();ask(input.value)}
el('allTopics').onclick=()=>suggest(topics)
el('clearChat').onclick=()=>{clearTimeout(timer);timer=null;last='';window.speechSynthesis?.cancel();log.replaceChildren();log.hidden=true;form.reset();form.querySelector('button').disabled=false;suggest(topics);input.focus({preventScroll:true})}
links(el('quick'),'LinkedIn GitHub')
suggest(topics)
})()
