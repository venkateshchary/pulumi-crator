import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
} from "@mui/material";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';

interface PostCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  likedCount: number;
  onLike: (id: number) => void;
}
export default function PostCard({ id, title, excerpt, date, likedCount, onLike }: PostCardProps) {

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack>
          <Typography variant="h5">{title}</Typography>
          <Typography variant="body1">{excerpt}</Typography>
          <Typography variant="caption" color="text.secondary">
            {date}
          </Typography>
          <IconButton size="small" onClick={()=>onLike(id)}>
            <ThumbUpIcon></ThumbUpIcon>
            <Typography variant="caption" sx={{ml:1}}>{likedCount}</Typography>
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}
