import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
// app.set("views", "./views");

const posts = [
    { id: 3, title: 'Third Post', 
        content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit minima ex maxime. Aliquam explicabo omnis cumque quasi sint deleniti repudiandae.', 
        userId: 'user3', 
        date: new Date("2026-07-24").toDateString() 
    },
    { 
        id: 2, 
        title: 'Second Post', 
        content: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequatur unde sint quae culpa, nesciunt porro facere impedit dolorum iusto ducimus, qui optio molestias hic excepturi. Magni maxime deserunt magnam perferendis, ipsam iusto voluptatum a, veniam ad id quos iste reprehenderit veritatis blanditiis cupiditate labore explicabo. Quaerat, repellat odit cupiditate nesciunt totam debitis eius eligendi ducimus pariatur aliquid voluptatum, quia sed commodi minus itaque architecto ratione aspernatur qui sapiente ea hic tenetur in? Reiciendis molestias ad laborum ipsa! Natus mollitia magnam provident dolorum autem perspiciatis, incidunt quae voluptate accusamus? Hic voluptates doloremque cum odio quaerat repudiandae odit consectetur ullam sint voluptatum.', 
        userId: 'user2' ,
        date: new Date("2021-10-07").toDateString()
    },
    { id: 1, 
        title: 'First Post', 
        content: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus corrupti inventore fugiat minus tempore suscipit tempora accusamus ullam. Accusantium, aliquam.', 
        userId: 'user1',
        date: new Date("2020-09-10").toDateString()
    }
];
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.get('/feeds', (req, res) => {
    res.render('blogs.ejs', { posts: posts });
});

app.get('/feeds/:id', (req, res) => {
    const postid = Number(req.params.id);
    const post = posts.find(post => post.id === postid);
    // console.log(post);
    res.render('useridpost.ejs', { post: post});
})

app.get('/createpost', (req, res) => {
    res.render('createpost.ejs');
});

app.post('/post', (req, res) => {
    const { title, content } = req.body;
    const newPost = {
        id: posts.length + 1,
        title: title,
        content: content,
        date: new Date().toDateString()
    };
    posts.unshift(newPost);
    console.log(req.body);
    res.redirect('/feeds');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})