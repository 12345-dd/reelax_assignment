import React from "react";

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Avatar,
  IconButton,
  InputBase,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "#F9FAFB",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px",
          px: "28px !important",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            width: "585px",
            height: "56px",
            border: "1px solid #2563EB",
            borderRadius: "10px",
            background: "#FFFFFF",
            px: 2,
            display: "flex",
            alignItems: "center",
          }}
        >
          <InputBase
            placeholder="Find influencers to collaborate with"
            sx={{
              flex: 1,

              "& input::placeholder": {
                color: "#9CA3AF",
                opacity: 1,
                fontSize: "15px",
              },
            }}
          />

          <SearchIcon
            sx={{
              color: "#4B5563",
              fontSize: 28,
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Button
            variant="contained"
            sx={{
              height: "36px",
              borderRadius: "8px",
              background: "#F59E0B",
              px: 2.2,
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                background: "#D97706",
                boxShadow: "none",
              },
            }}
          >
            Upgrade
          </Button>

          <Button
            variant="contained"
            sx={{
              height: "40px",
              borderRadius: "8px",
              background: "#2563EB",
              px: 2.5,
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                background: "#1D4ED8",
                boxShadow: "none",
              },
            }}
          >
            + Create Campaign
          </Button>

          <Box
            sx={{
              height: "44px",
              background: "#FFFFFF",
              borderRadius: "999px",
              px: 1,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
              }}
            />

            <IconButton
              sx={{
                p: 0.5,
              }}
            >
              <MenuIcon
                sx={{
                  color: "#4B5563",
                }}
              />
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;