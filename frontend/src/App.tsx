import "./App.css";
import {
  Box,
  IconButton,
  Button,
  Typography,
  AppBar,
  Toolbar,
} from "@mui/material";

import BugReportIcon from "@mui/icons-material/BugReport";

import { Route, Routes, Link } from "react-router-dom";
// import { BlogList as BlogListComp } from "./components/BlogList";

import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFound";
import BlogList from "./pages/BlogList";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {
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
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About/>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Box>
  );
}

export default App;
