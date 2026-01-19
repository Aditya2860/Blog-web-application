import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;


const Title = [];
const Content = [];

app.use(bodyParser.urlencoded({ extended: true }));


app.use(express.static("public"));


app.get("/" , (req , res)=>{
    res.render("index.ejs");
});

app.get("/compose", (req, res) => {
    res.render("addPost.ejs");
});

app.get("/about", (req, res) => {
    res.render("about.ejs");
});

app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});

app.post("/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log("Contact form submission:", { name, email, subject, message });
    res.redirect("/contact");
});

app.get("/posts" , (req , res) =>{
    res.render("posts.ejs" , { Title , Content} );
});

app.get("/search", (req, res) => {
    const query = req.query.q || "";
    const searchQuery = query.toLowerCase().trim();
    
    // Search through posts
    const searchResults = [];
    for (let i = 0; i < Title.length; i++) {
        const titleMatch = Title[i].toLowerCase().includes(searchQuery);
        const contentMatch = Content[i].toLowerCase().includes(searchQuery);
        
        if (titleMatch || contentMatch) {
            searchResults.push({
                index: i,
                title: Title[i],
                content: Content[i]
            });
        }
    }
    
    res.render("search.ejs", {
        query: query,
        results: searchResults,
        Title: Title,
        Content: Content
    });
});

app.post("/compose", (req, res) => {
    const { title, content } = req.body;
    Title.push(title);
    Content.push(content);

    console.log("New post:", { title, content });
    console.log(Title);
    console.log(Content);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
  });


