const input = document.getElementById("commandInput");
const output = document.getElementById("output");

let history = [];
let historyIndex = -1;

const commands = {
    help() {
    print(`
Available Commands:

help
ls
cat <filename>
pwd
whoami
date
hint
login <password>
clear
`);
},

    login(args) {

    if (!args) {
        print("Usage: login <password>");
        return;
    }

    if (args.toUpperCase() === "HACKER") {

    print("ACCESS GRANTED");
    print("LEVEL 1 COMPLETE!");
    print("Loading Level 2...");

    setTimeout(() => {
        window.location.href = "level2.html";
    }, 2000);

} else {

    print("ACCESS DENIED");

}

},

    ls() {
    const folder = fileSystem.home.root;

    for (const file in folder) {
        print(file);
    }
},

    cat(args) {

    if (!args) {
        print("Usage: cat <filename>");
        return;
    }

    const folder = fileSystem.home.root;

    if (folder[args]) {
        print(folder[args]);
    } else {
        print("File not found.");
    }
},

    whoami() {
        print("root");
    },

    date() {
        print(new Date().toString());
    },

    hint() {
        print("Explore every file carefully...");
    },

    clear() {
        output.innerHTML = "";
    }
};

function print(text) {
    output.innerHTML += `<pre>${text}</pre>`;
}

input.addEventListener("keydown", function(e){

    if(e.key==="ArrowUp"){
        if(history.length){
            historyIndex=Math.max(0,historyIndex-1);
            input.value=history[historyIndex];
        }
        return;
    }

    if(e.key==="ArrowDown"){
        if(history.length){
            historyIndex=Math.min(history.length,historyIndex+1);

            if(historyIndex===history.length)
                input.value="";
            else
                input.value=history[historyIndex];
        }
        return;
    }

    if(e.key!=="Enter") return;

    const cmd=input.value.trim();

    if(cmd==="") return;

    history.push(cmd);
    historyIndex=history.length;

    output.innerHTML+=`<p>root@lab:~$ ${cmd}</p>`;

    const parts = cmd.split(" ");
const command = parts[0];
const args = parts.slice(1).join(" ");

if (commands[command]) {
    commands[command](args);
} else {
    print("Command not found.");
}

    input.value="";
    window.scrollTo(0,document.body.scrollHeight);
});
const fileSystem = {
    home: {
        root: {
            "secret.txt": "The password starts with H.",
            "notes.txt": "Welcome to Escape The Hacker Lab.",
            "flag.txt": "FLAG{level1_complete}"
        }
    }
};

let currentPath = ["home", "root"];