import { Box, TextField, Container, Stack, Typography } from "@mui/material";
import PostCard from "../components/PostCard";
import {type ChangeEvent, useState } from "react";

interface PostCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
};

interface BlogListProps{
  like: (id: number) => void;
  posts: PostCardProps[]
};

export default function BlogList({ posts, like }: BlogListProps) {

  const [query, setQuery] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    /* Search Handler */
    console.log("handle on change value:", e.target.value);
    setQuery(e.target.value);
  };

  const visiblePosts = posts.filter((post) =>
    /* Search Handler function */
    post.title.toLowerCase().includes(query.toLowerCase()),
  );

  console.log("Entering into bloglist ..");
  console.log("visible posts:", visiblePosts);
  console.log("like:", like);
  console.log("query:", query);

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
          visiblePosts.map((post,) => (
            <PostCard key={post.id} {...post} onLike={like} />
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
