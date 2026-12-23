import "./App.css";
import {
  Box,
  IconButton,
  Button,
  Typography,
  AppBar,
  Toolbar,
} from "@mui/material";
import { useState } from "react";

import BugReportIcon from "@mui/icons-material/BugReport";

import { Route, Routes, Link } from "react-router-dom";
// import { BlogList as BlogListComp } from "./components/BlogList";

import { posts as initialPosts } from "./data/post";

import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFound";
import BlogList from "./pages/BlogList";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {

  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (id: number) => {
    console.log("received likes for post id:", id);
    /*
      if p.id matches with input id
        then
        it creates a shallow copy of that post object {...p} it sets it to the old value plus 1
        else
        it return the original post object p completely unchanged
    */
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, likedCount: p.likedCount + 1 } : p,
      ),
    );
  };


  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" component={Link} to="/" aria-label="home">
            <BugReportIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }} component="div">
            HungryBug
          </Typography>
          <Button color="inherit" component={Link} to="/blogs">Blogs</Button>
          <Button color="inherit" component={Link} to="/contact">Contact</Button>
          <Button color="inherit" component={Link} to="/about">About</Button>
        </Toolbar>
      </AppBar>

      {/* Route Definitions */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<BlogList posts={posts} like={handleLike} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About/>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Box>
  );
}

export default App;
