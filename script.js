const quizData = [

{
question: "1. Which of the following is an example of a network?",
answers: [
"A computer attached to a printer and a scanner to input and output information",
"Computer systems sharing a common communication medium for the purpose of sharing information or devices",
"Several printers connected to a switch box going to a single terminal",
"Several diskettes holding information for one workstation"
],
correct: 1
},

{
question: "2. In which type of network is there no dedicated server, with each node on the network being an equal resource for sharing and receiving information?",
answers: [
"Client/server",
"Peer-to-peer",
"Windows Server 2003",
"Novell NetWare 6.x"
],
correct: 1
},

{
question: "3. What is the Microsoft term for a peer-to-peer network?",
answers: [
"Client/server",
"Domain",
"Workgroup",
"Active Directory"
],
correct: 2
},

{
question: "4. A company has offices in Halifax and Toronto. Both networks are connected to allow the two locations to communicate. This is considered what type of network?",
answers: ["LAN","JAN","MAN","WAN"],
correct: 3
},

{
question: "5. Which type of server is responsible for storing files for users on the network?",
answers: [
"File and print server",
"Web server",
"Directory server",
"Application server"
],
correct: 0
},

{
question: "6. You wish to extend your intranet to certain business partners. What type of network are you building?",
answers: ["Intranet","Internet","Extranet","LAN"],
correct: 2
},

{
question: "7. The physical layout of computers, cables, and other components on a network is known as which of the following?",
answers: ["Segment","Backbone","Topology","Protocol"],
correct: 2
},

{
question: "8. Which topology has a central hub?",
answers: ["Star","Bus","Ring","Mesh"],
correct: 0
},

{
question: "9. What is a network?",
answers: [
"A single computer working alone",
"A group of connected devices that share resources and data",
"A type of software only",
"A storage device"
],
correct: 1
},

{
question: "10. Which of the following is an example of resource sharing?",
answers: ["Playing games","Sharing a printer","Watching videos","Writing documents"],
correct: 1
},

{
question: "11. What are the main goals of computer networks?",
answers: ["Communication","Data exchange","Resource sharing","All of the above"],
correct: 3
},

{
question: "12. Networks can be classified into:",
answers: ["Wired and Wireless","Wireless only","Wi-Fi only","Satellite only"],
correct: 0
},

{
question: "13. Twisted Pair cable is considered:",
answers: ["Guided media","Unguided media","Both"],
correct: 0
},

{
question: "14. Which topology uses a single main cable to connect all devices?",
answers: ["Star","Mesh","Bus","Ring"],
correct: 2
},

{
question: "15. Which topology has a central device?",
answers: ["Bus","Star","Ring","Mesh"],
correct: 1
},

{
question: "16. Which topology is used in emergency and military systems?",
answers: ["Star","Bus","Ring","Mesh"],
correct: 3
},

{
question: "17. OSI stands for?",
answers: [
"Open System Interface",
"Operating System Internet",
"Open Systems Interconnection",
"Optical System Interface"
],
correct: 2
},

{
question: "18. OSI model has how many layers?",
answers: ["5","6","7","8"],
correct: 2
},

{
question: "19. TCP stands for?",
answers: [
"Transmission Control Protocol",
"Transfer Communication Process",
"Transport Channel Protocol",
"Technical Control Program"
],
correct: 0
},

{
question: "20. Switch operates on which layer?",
answers: ["Physical","Network","Data Link","Transport"],
correct: 2
},

{
question: "21. Router connects:",
answers: ["Same network devices","Different networks","Printers","Storage only"],
correct: 1
},

{
question: "22. Hub works on:",
answers: ["Physical Layer","Data Link Layer","Network Layer","Transport Layer"],
correct: 0
},

{
question: "23. Which protocol is used to send email?",
answers: ["SNMP","SMTP","HTTP","FTP"],
correct: 1
},

{
question: "24. Token Ring works by:",
answers: [
"Devices send data randomly",
"A token circulates and only the device holding it can transmit",
"All devices transmit at the same time",
"Uses central server"
],
correct: 1
},

{
question: "25. CSMA/CD stands for:",
answers: [
"Carrier Sense Multiple Access / Collision Detection",
"Central System Media Access",
"Collision System Media Access",
"Carrier Signal Multiple Access / Data"
],
correct: 0
},

{
question: "26. CSMA/CA stands for:",
answers: [
"Carrier Signal Multiple Access / Collision Avoidance",
"Carrier Sense Multiple Access / Collision Avoidance",
"Computer System Multiple Access",
"Central Signal Management Access"
],
correct: 1
},

{
question: "27. A peer-to-peer network has:",
answers: ["False","True"],
correct: 1
},

{
question: "28. WAN covers a small area:",
answers: ["False","True"],
correct: 0
},

{
question: "29. UDP requires connection setup:",
answers: ["True","False"],
correct: 1
},

{
question: "30. All internet communication uses protocols:",
answers: ["False","True"],
correct: 1
},

{
question: "31. Which topology uses radio frequencies?",
answers: ["Bus","Star","Ring","Wireless"],
correct: 3
},

{
question: "32. Which layer handles actual request?",
answers: ["Transport","Data Link","Application","Network"],
correct: 2
}

];

let currentQuestion = 0;

let score = 0;

const questionEl = document.getElementById("question");

const answersEl = document.getElementById("answers");

function loadQuestion(){

  document.body.classList.remove("love-mode");

  const current = quizData[currentQuestion];

  questionEl.innerText = current.question;

  answersEl.innerHTML = "";

  current.answers.forEach((answer,index)=>{

    const div = document.createElement("div");

    div.classList.add("answer");

    div.innerText = answer;

    div.onclick = ()=>{

      if(index === current.correct){

        div.classList.add("correct");

        score++;

        document.body.classList.add("love-mode");

        createLotsOfHearts();

        showLoveCard();

        document.querySelectorAll(".answer").forEach(a=>{
          a.style.pointerEvents="none";
        });

      }else{

        div.classList.add("wrong");

        showPopup();

        setTimeout(()=>{
          div.classList.remove("wrong");
        },700);

      }

    };

    answersEl.appendChild(div);

  });

}

function nextQuestion(){

  currentQuestion++;

  if(currentQuestion < quizData.length){

    loadQuestion();

  }else{

    document.getElementById("quiz").style.display="none";

    document.getElementById("result").style.display="block";

    document.getElementById("finalScore").innerHTML =
      score + " / " + quizData.length;

  }

}

loadQuestion();

/* القلوب */

function createHeart(){

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  heart.style.animationDuration = Math.random() * 4 + 4 + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },8000);

}

function createLotsOfHearts(){

  for(let i=0;i<25;i++){

    setTimeout(()=>{
      createHeart();
    },i * 100);

  }

}

/* رسالة الغلط */

function showPopup(){

  const popup = document.createElement("div");

  popup.classList.add("popup");

  popup.innerHTML = "حبيبتي تغلط عادي 🥺❤️";

  document.body.appendChild(popup);

  setTimeout(()=>{
    popup.remove();
  },1800);

}

/* رسالة الصح */

function showLoveCard(){

  const card = document.createElement("div");

  card.classList.add("popup");

  card.innerHTML = `
  
 🌸👩🏻‍💻✨<br><br>

أشطر بشمهندسة في الدنيا 💖<br>

ذكاء + شطارة + قمر = حياتي 🌸❤️<br><br>

كملي تكسير في الامتحان يا وحش الشبكات 🫡🌍
  
  `;

  document.body.appendChild(card);

  /* تختفي أول ما تلمس الشاشة */

  card.addEventListener("click", ()=>{

    card.remove();

  });

  document.addEventListener("touchstart", ()=>{

    card.remove();

  }, { once:true });

}