
import React, { useState } from 'react';
import '../Feed.css';
import axios from "axios";
import { useEffect } from 'react';

const Feed = () => {

  const [posts, setPosts] = useState([
    {
      id: 1,
      image: 'https://picsum.photos/id/1015/600/400',
      caption: 'Enjoying the beautiful nature! 🌿'
    },
    {
      id: 2,
      image: 'https://picsum.photos/id/1018/600/400',
      caption: 'Beautiful mountains and peaceful vibes ❤️'
    },
    {
      id: 3,
      image: 'https://picsum.photos/id/1019/600/400',
      caption: 'A perfect day for travelling! ✨'
    },
    {
      id: 4,
      image: 'https://picsum.photos/id/1020/600/400',
      caption: 'Exploring new places and making memories.'
    },
    {
      id: 5,
      image: 'https://picsum.photos/id/1024/600/400',
      caption: 'Nature always makes me happy! 🥰'
    }
  ]);

  useEffect(()=>{

    axios.get("http://localhost:3000/posts")
    .then((res)=>{
        setPosts(res.data.post)                             
    })
  })

  return (
    <section className="feed-section">

      <h1>Latest Posts</h1>

      <div className="feed-container">

        {posts.map((post) => (

          <div className="feed-card" key={post.id}>

            <img
              src={post.image}
              alt="Post"
            />

            <p>{post.caption}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Feed;
