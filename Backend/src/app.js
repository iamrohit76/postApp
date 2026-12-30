const express = require("express");
const postModel = require("./models/post.model");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const app = express();
const cors = require("cors");



app.use(express.json());

app.use(cors())

const upload = multer({storage: multer.memoryStorage() })

//Create the Post
app.post("/create-post", upload.single("image"),async (req, res)=>{
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer);
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message:"Post created successfully",
        post:post
    })
})

//Get all the post
app.get("/posts", async(req, res)=>{

    const posts = await postModel.find();

    if(posts.length === 0){
        return res.status(404).json({
            message: "Post not found",
            post:posts
        })
    }

    return res.status(200).json({
        message: "All the posts present here only",
        post: posts
    })
})

module.exports = app;