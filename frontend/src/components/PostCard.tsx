import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
} from "@mui/material";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useState } from "react";


interface PostCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  likedCount: number;
  onLike: (id: number) => void;
}


export default function PostCard({ id, title, excerpt, date, likedCount, onLike }: PostCardProps) {
  console.log("postcard ..");
  const [expanded, setExpanded] = useState(false);

  const expandCard = (id: number) => {
    console.log("id:", id);
    setExpanded((prev) => !prev);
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
          <IconButton size="small" aria-label="like post" onClick={()=>onLike(id)}>
            <ThumbUpIcon/>
            <Typography variant="caption" sx={{ml:1}}>{likedCount}</Typography>
          </IconButton>
          <IconButton aria-label="expand post" onClick={()=>expandCard(id)}>
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}
