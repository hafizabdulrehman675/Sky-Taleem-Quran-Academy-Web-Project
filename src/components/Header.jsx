import { useState } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-scroll";

const navItems = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Contact", id: "contact" },
];

function Header({ isScrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ textAlign: "center" }}>
      <Typography
        variant="h6"
        sx={{
          my: 2,
          fontFamily: '"Scheherazade New", serif',
          fontWeight: 600,
        }}
      >
        Sky Taleem Quran Academy
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.name} disablePadding>
            <Link
              to={item.id}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              onClick={handleDrawerToggle}
              style={{ width: "100%" }}
            >
              <ListItemText
                primary={item.name}
                sx={{
                  textAlign: "center",
                  padding: "12px 0",
                  "&:hover": { color: "#006064" },
                  cursor: "pointer",
                }}
              />
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        component="nav"
        elevation={isScrolled ? 4 : 0}
        sx={{
          bgcolor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
          // transition: 'all 0.3s ease',
          boxShadow: isScrolled ? "0px 2px 4px rgba(0, 0, 0, 0.1)" : "none",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              display: "flex",
              alignItems: "center",
              fontFamily: '"Scheherazade New", serif',
              fontWeight: 700,
              fontSize: { xs: "1.2rem", md: "1.5rem" },
              color: isScrolled ? "#006064" : "#fff",
              textShadow: isScrolled
                ? "none"
                : "1px 1px 3px rgba(0, 0, 0, 0.7)",
            }}
          >
            Sky Taleem Quran Academy
          </Typography>

          <Box sx={{ display: { xs: "none", md: "block" } }}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.id}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                <Button
                  sx={{
                    color: isScrolled ? "#333" : "#fff",
                    mx: 1,
                    fontWeight: 500,
                    "&:hover": {
                      color: "#006064",
                      bgcolor: "transparent",
                    },
                    textShadow: isScrolled
                      ? "none"
                      : "1px 1px 2px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </Box>

          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 2,
              display: { md: "none" },
              color: isScrolled ? "#333" : "#fff",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Toolbar />
    </>
  );
}

export default Header;
