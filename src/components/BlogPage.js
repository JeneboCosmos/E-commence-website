import React, { useState } from 'react';
import './BlogPage.css'; // Import the CSS file

const BlogPage = () => {
  const [blogs, setBlogs] = useState([
    { title: 'First Blog Post', content: 'This is the content of the first blog post.' },
    { title: 'Second Blog Post', content: 'This is the content of the second blog post.' },
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const addNewBlog = (e) => {
    e.preventDefault();
    const newBlog = { title: newTitle, content: newContent };
    setBlogs([...blogs, newBlog]);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="container">
      <h1>Blogs</h1>
      <div className="blogList">
        {blogs.map((blog, index) => (
          <div key={index} className="blogItem">
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
          </div>
        ))}
      </div>
      <div className="formContainer">
        <h2>Add New Blog Post</h2>
        <form onSubmit={addNewBlog} className="form">
          <input
            type="text"
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="input"
          />
          <textarea
            placeholder="Content"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="textarea"
          />
          <button type="submit" className="button">Add Blog Post</button>
        </form>
      </div>
    </div>
  );
};

export default BlogPage;
