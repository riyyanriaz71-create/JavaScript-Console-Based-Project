// Assignment 9: My Task Manager (Simple System)
function meraSystemChalao() {
    alert("Welcome! Ye mera chota sa Task Manager hai.");
    
    var meriTasks = []; // Tasks save karne ke liye khali list
    var chalao = true;

    // Menu-based system
    while (chalao) {
        var choice = prompt("--- Task Manager Menu ---\n1. Naya kaam add karein\n2. Saari list dekhein\n3. System band karein");

        if (choice == "1") {
            // Task add karna
            var kaam = prompt("Kya kaam add karna hai?");
            if (kaam != "" && kaam != null) {
                meriTasks.push(kaam);
                console.log("Noted: '" + kaam + "' list mein daal diya gaya.");
            }
        } 
        else if (choice == "2") {
            // List dikhana console mein
            console.log("--- Meri Aaj Ki List ---");
            if (meriTasks.length == 0) {
                console.log("Abhi koi kaam add nahi kiya.");
            } else {
                // Loop ka istemal
                for (var i = 0; i < meriTasks.length; i++) {
                    console.log((i + 1) + ". " + meriTasks[i]);
                }
            }
        } 
        else if (choice == "3") {
            // Band karna
            alert("Shukriya! System band ho raha hai.");
            console.log("System Status: Closed");
            chalao = false;
        } 
        else {
            alert("Ghalat button! Sirf 1, 2 ya 3 likhen.");
        }
    }
}

// System ko start karne ke liye call karein
meraSystemChalao();