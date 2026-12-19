import { Box, TextField, Container, Stack, Typography } from "@mui/material";
import PostCard from "../components/PostCard";
import { useState, type ChangeEvent } from "react";
import { posts as initialPosts } from "../data/post";


export default function BlogList() {
  console.log("I am called..");
  const [query, setQuery] = useState("");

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

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    /* Search Handler */
    console.log("e:", e.target.value);
    setQuery(e.target.value);
  };

  const visiblePosts = posts.filter((post) =>
    /* Search Handler function */
    post.title.toLowerCase().includes(query.toLowerCase()),
  );
  console.log("visible Posts: ", visiblePosts.length);

  return (
    <Container maxWidth="sm" sx={{ mt: 3, boxShadow: 3, p: 4, border: 2 }}>
      <Box>
        <TextField
          fullWidth
          label="search"
          variant="filled"
          value={query}
          placeholder="Article name"
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
      </Box>
      <Stack spacing={2}>
        {visiblePosts.length > 0 ? (
          visiblePosts.map((post, index) => (
            <PostCard key={post.id} {...post} onLike={handleLike} />
          ))
        ) : (
          <Typography variant="body1" color="text.secondary">
            No posts found
          </Typography>
        )}
      </Stack>
    </Container>
  );
}
