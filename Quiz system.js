// / Mere Assignment 9 ka code - Quiz System
function shuruKaroQuiz() {
    alert("Welcome to my Quiz! Total 8 sawal hain.");
    
    var marks = 0; // Score store karne ke liye
    
    // Sawalon ki list (Array) - Requirement: Use of arrays and loops
    var sawalat = [
        { sawal: "HTML ka matlab kya hai?\n1. HyperText Markup Language\n2. HighText Language", jawab: "1" },
        { sawal: "CSS kis kaam aati hai?\n1. Design ke liye\n2. Data save karne ke liye", jawab: "1" },
        { sawal: "JS mein variable kaise banate hain?\n1. let\n2. create", jawab: "1" },
        { sawal: "Heading h1 badi hoti hai ya h6?\n1. h6\n2. h1", jawab: "2" },
        { sawal: "F12 key se kya hota hai?\n1. Inspect/Console khulta hai\n2. Computer band hota hai", jawab: "1" },
        { sawal: "External CSS file ka end kya hota hai?\n1. .css\n2. .html", jawab: "1" },
        { sawal: "Alert box dikhane ke liye kya likhte hain?\n1. alert()\n2. print()", jawab: "1" },
        { sawal: "Website ko responsive banana chahiye?\n1. Haan\n2. Nahi", jawab: "1" }
    ];

    console.log("--- Quiz Result Neeche Dekhein ---");

    // Loop chalana taaki 8 sawal bari bari aayein
    for (var i = 0; i < sawalat.length; i++) {
        var userKaJawab = prompt("Sawal Number " + (i + 1) + ":\n" + sawalat[i].sawal);

        // Agar user cancel kar de
        if (userKaJawab == null) {
            console.log("User ne quiz chor di.");
            return;
        }

        // Check karna ke jawab sahi hai ya nahi
        if (userKaJawab.trim() == sawalat[i].jawab) {
            console.log("Sawal " + (i + 1) + ": Sahi hai! ✅");
            marks = marks + 1;
        } else {
            console.log("Sawal " + (i + 1) + ": Galat hai! ❌");
        }
    }

    // Aakhir mein total marks dikhana
    console.log("---------------------------------------");
    console.log("Quiz Khatam! Aapke Total Marks hain: " + marks + " out of 8");
}

// Function ko chalane ke liye
shuruKaroQuiz();