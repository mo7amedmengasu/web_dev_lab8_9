import express from 'express';

const app = express();
const PORT = 3000;
app.use(express.json());


const data = [
    {
        "postid": 1,
        "post_content": "This is a sample post",
        "comments": [
            {
                "commentid": 1,
                "comment_content": "This is a sample comment"
            },
            {
                "commentid": 2,
                "comment_content": "This is another sample comment",
            }

        ]
    },
    {
        "postid": 2,
        "post_content": "This is another post",
        "comments": [
            {
                "commentid": 1,
                "comment_content": "This is a comment on another post"
            },
            {
                "commentid": 2,
                "comment_content": "This is yet another comment on another post",
            }
        ]
    }
]

//api get all posts
app.get('/posts', (req, res) => {
    res.json(data);
});

//api add post
app.post('/posts', (req, res) => {
    const newPost = {
        postid: data.length + 1,
        post_content: req.body.post_content,
        comments: []
    };
    data.push(newPost);
    res.status(201).json(newPost);
});

//api get post by id
app.get('/posts/:postid', (req, res) => {
    const postid = parseInt(req.params.postid);
    const post = data.find(p => p.postid === postid);
    if (post) {
        res.json(post);
    }
    else {
        res.status(404).json({ message: 'Post not found' });
    }
});
//api add comment to post
app.post('/posts/:postid/comments', (req, res) => {
    const postid = parseInt(req.params.postid);
    const post = data.find(p => p.postid === postid);
    if (post) {
        const newComment = {
            commentid: post.comments.length + 1,
            comment_content: req.body.comment_content
        };
        post.comments.push(newComment);
        res.status(201).json(newComment);
    }
    else {
        res.status(404).json({ message: 'Post not found' });
    }
});

//api get comments of post
app.get('/posts/:postid/comments', (req, res) => {
    const postid = parseInt(req.params.postid);
    const post = data.find(p => p.postid === postid);
    if (post) {
        res.json(post.comments);
    }
    else {
        res.status(404).json({ message: 'Post not found' });
    }
});




app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
