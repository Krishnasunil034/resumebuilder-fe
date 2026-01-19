import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import { MdWork } from "react-icons/md";

const Header = () => {
  return (
    //box-div
    <Box sx={{ flexGrow: 1 }}>
      {/*div with nav styling */}
      {/*without position satatic below content will be under the navbar */}
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MdWork />
          </IconButton>
          {/*it contain the contents paragraph heading etc it should tell in varient */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Resume Builder
          </Typography>

          <Box>
            <Link className="text-light btn btn-secondary" to={"/history"}>
              History
            </Link>
            <Tooltip
              title="Our Resume Builder is designed to help individuals create professional, well-structured resumes with ease. We focus on simplicity, customization, and modern design, ensuring that every user can highlight their skills, experience, and achievements effectively. Whether you’re a student, a fresher, or a working professional, our tool provides an effortless way to craft a resume that stands out."
              placement="bottom-start"
            >
              <Button className="text-light btn btn-secondary" color="white">
                About
              </Button>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
