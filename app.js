const os=require("os");
const path=require("path");
const fs = require("fs");
console.log("Platform Name :",os.platform());
console.log("CPU architecture:",os.arch());
console.log("Home Directory:",os.homedir());
console.log("Current Working Directory:",process.cwd());
const filepath=path.join(__dirname,"notes.txt");//__dirname gives the current folder path of your app.js file.
// path.join=> (current folder path) + "notes.txt"
fs.readFile(filepath,"utf8",(err,data)=>{
    //fs => allws node to read,delete,write,create files
    if(err){
        console.log("Error:",err);
        return;
    }
    console.log("\n---file content---\n");
    console.log(data);
    //fun for count words
    function countWords(text){
        return text.trim().split(/\s+/).length;
    }
    const wordCount=countWords(data);
    const result=(`word count : ${wordCount}`);
    fs.writeFile("word-count.txt",result,(err)=>{
        if(err){
            console.log("error writing file:",err);
            return;
        }
        console.log("\nword-count.txt created!");
    });
});