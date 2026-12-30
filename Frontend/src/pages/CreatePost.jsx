import React from 'react'
// import '../CreatePost.css'
import axios from "axios"; 
const CreatePost = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);  

    axios.post("http://localhost:3000/create-post", formData)
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <section className='create-post-section'>
        <h1>Create Post</h1>

        <form onSubmit={handleSubmit} encType="multipart/form-data" className='create-post-form'>

            <input type="file" name='image' accept='image/*' />
            <input type="text" placeholder="Enter Caption" name='caption' required />
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost