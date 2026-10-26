import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
// app.set("views", "./views");

const posts = [
    { id: 1, title: 'First Post', content: 'This is the first post.', userId: 'user1' },
    { id: 2, title: 'Second Post', content: 'This is the second post.', userId: 'user2' },
    { id: 3, title: 'Third Post', content: 'This is the third post.', userId: 'user3' }
];
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.get('/feeds', (req, res) => {
    res.render('blogs.ejs', { posts: posts });
});

app.get('/createpost', (req, res) => {
    res.render('createpost.ejs');
});

app.post('/post', (req, res) => {
    const { title, content } = req.body;
    const newPost = {
        id: posts.length + 1,
        title: title,
        content: content
    };
    posts.unshift(newPost);
    console.log(req.body);
    res.redirect('/feeds');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})