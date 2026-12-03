### State
>state inside a component lives only as long as that component is on screen. Anything that needs to outlive the card's visibility has to live in a >parent that stays mounted.

- <Strong>Props are data passed in from a parent, and they're re-supplied on every mount.</Strong>
- State belongs to a mounted instance and dies with it.

1. Scenario:

I have added the one state at parent level for the search query, whenever user searches for the key it will do the filter on the posts data and render those
suppose 3 posts are there
in the initial state is empty "" strings
so it will give entire posts
```jsx
const [query, setQuery] = useState("");
const visiblePosts = posts.filter(post =>
  post.title.toLowerCase().includes(query.toLowerCase())
);

<Stack spacing={2}>
  {visiblePosts.length>0 ?(visiblePosts.map((post) => (
    <PostCard key={post.id} {...post} />
  ))) : (
      <Typography variant="body1" color="textSecondary">No posts found</Typography>
  )}

</Stack>
```

For the each post user may like multiple times suppose
1 post (rust loops) use liked 10 times then it show like count 10
<br>
then i search for the rust variable it will show you the rust variable post only. in this instance it will re render the posts. whatever previously attached likes are dropped

```jsx
const [liked, setLiked] = useState(0);

  const likedUpdater = () => {
    setLiked((prev) => prev+1);
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack>
          <Typography variant="h5">{title}</Typography>
          <Typography variant="body1">{excerpt}</Typography>
          <Typography variant="caption" color="text.secondary">
            {date}
          </Typography>
          <IconButton size="small" onClick={likedUpdater}>
            <ThumbUpIcon></ThumbUpIcon>
            <Typography variant="caption" sx={{ml:1}}>{liked}</Typography>
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}
```

[images/state_conf.png](images/state_conf.png)

## Things to remember
1. State belongs to a mounted instance, and unmounting destroys it.
2. A key decides which old instance a new element is matched to: id keys match by identity, index keys match by position.
3. State that must outlive visibility (likes) belongs in a parent that stays mounted. State that is fine to lose (a card's expand toggle) can stay local.
