import "./App.css";
import {
  Box,
  Container,
  IconButton,
  Button,
  Stack,
  Typography,
  AppBar,
  Toolbar,
  TextField,
} from "@mui/material";
import PostCard from "./components/PostCard";
import { posts as initialPosts } from "./data/post";
import BugReportIcon from "@mui/icons-material/BugReport";
import { useState, type ChangeEvent } from "react";

function App() {
  const [query, setQuery] = useState("");

  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (id: number) => {
    console.log("received likes for post id:", id);
    /*
      if p.id matches with input id
        then
        it creates a shallow copy of that post object {...p} and overwrites its likedCount property by 1
        else
        it return the original post object p completely unchanged
    */
    setPosts((prev) => prev.map((p=> p.id === id ? {...p, likedCount: p.likedCount+1}:p))
    );
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    /* Search Handler */
    console.log("e:", e.target.value);
    setQuery(e.target.value);
  };

  const visiblePosts = posts.filter(post =>
    /* Search Handler function */
    post.title.toLowerCase().includes(query.toLowerCase())
  );
  console.log("visible Posts: ", visiblePosts.length);
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit">
            <BugReportIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }} component="div">
            HungryBug
          </Typography>
          <Button color="inherit">Blogs</Button>
          <Button color="inherit">Contact</Button>
          <Button color="inherit">About</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 3, boxShadow: 3, p: 4, border: 2 }}>
        <Box>
          <TextField
            fullWidth
            label="search"
            variant="filled"
            value={query}
            placeholder="Article name"
            onChange={handleChange}
            sx={{mb:2}}
          />
        </Box>
        <Stack spacing={2}>
          {visiblePosts.length>0 ?(visiblePosts.map((post) => (
            <PostCard key={post.id} {...post} onLike={handleLike} />
          ))) : (
              <Typography variant="body1" color="textSecondary">No posts found</Typography>
          )}

        </Stack>
      </Container>
    </Box>
  );
}

export default App;
