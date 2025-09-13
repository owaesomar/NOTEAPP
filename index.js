const express = require ("express")
const app = express()
const PORT = 3000;
const path = require("path")
const fs = require("fs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, "public")))
app.set("view engine","ejs");



app.get("/",(req,res)=>{
    fs.readdir(`./files`,(err,files)=>{
        //console.log(files)
        res.render("index",{files:files})
    })
})
app.get("/file/:filename",(req,res)=>{
    console.log(req.params.filename)
    fs.readFile(`./files/${req.params.filename}`,"utf-8",(err,filedata)=>{
        console.log(filedata)
        res.render("display",{title:req.params.filename,filedata:filedata})
        
    })

})
app.get("/edit/:filename",(req,res)=>{
    console.log(req.params.filename)
    res.render("edit",{title:req.params.filename})
})

app.post("/create",(req,res)=>{
    //console.log(req.body)
    fs.writeFile(`files/${req.body.title.split(' ').join('')}.txt`,req.body.details,(err)=>{
        console.log(err)
        res.redirect('/')
    })
})
app.post("/editPost",(req,res)=>{
    const oldFilename = req.body.title; // e.g., "somenote.txt"
    const newTitle = req.body.newTitle; // e.g., "somenote" or "new note"
    const newNoteContent = req.body.newNote;

    // Check if the title has actually changed.
    // We compare the new title with the old filename (without its .txt extension).
    if (newTitle.trim() !== oldFilename.replace(/\.txt$/, '')) {
        // Title has changed: Rename the file, then write content.
        const newFilename = newTitle.split(' ').join('') + '.txt';
        fs.rename(`files/${oldFilename}`, `files/${newFilename}`, (renameErr) => {
            if (renameErr) {
                console.log(renameErr);
                return res.status(500).send("Error renaming file.");
            }
            // Now write the new content to the newly named file.
            fs.writeFile(`files/${newFilename}`, newNoteContent, (writeErr) => {
                if (writeErr) {
                    console.log(writeErr);
                    return res.status(500).send("Error writing to new file.");
                }
                res.redirect('/');
            });
        });
    } else {
        // Title is the same: Just update the content of the original file.
        fs.writeFile(`files/${oldFilename}`, newNoteContent, (writeErr) => {
            if (writeErr) {
                console.log(writeErr);
                return res.status(500).send("Error updating note.");
            }
            res.redirect('/');
        });
    }
})

app.get("/delete/:filename", (req, res) => {
    const filenameToDelete = req.params.filename; // Get filename from the URL parameter
    fs.unlink(`files/${filenameToDelete}`, (err) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error deleting file.");
        }
        res.redirect('/');
    });
});

app.listen(PORT,()=>{
    console.log("server is running");
})