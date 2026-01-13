import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Link as ScrollLink } from "react-scroll";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", id: "hero" },
    { name: "About Us", id: "about" },
    { name: "Services", id: "services" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
  ];

  const serviceLinks = [
    "Quran Recitation",
    "Tajweed Rules",
    "Quran Memorization",
    "Quranic Arabic",
    "Tafsir Studies",
    "Islamic Studies",
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#00363a",
        color: "white",
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontFamily: '"Scheherazade New", serif',
                fontWeight: 700,
                fontSize: "1.5rem",
                mb: 3,
              }}
            >
              Sky Taleem Quran Academy
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mb: 3,
                color: "#b0bec5",
                lineHeight: 1.7,
              }}
            >
              Dedicated to spreading the light of Quranic knowledge and
              understanding through quality education and guidance.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                aria-label="Facebook"
                sx={{
                  color: "#e0e0e0",
                  "&:hover": { color: "#4db6ac" },
                }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                aria-label="Twitter"
                sx={{
                  color: "#e0e0e0",
                  "&:hover": { color: "#4db6ac" },
                }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                aria-label="Instagram"
                sx={{
                  color: "#e0e0e0",
                  "&:hover": { color: "#4db6ac" },
                }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                aria-label="YouTube"
                sx={{
                  color: "#e0e0e0",
                  "&:hover": { color: "#4db6ac" },
                }}
              >
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              component="h3"
              sx={{
                fontWeight: 600,
                mb: 3,
              }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ p: 0, m: 0, listStyle: "none" }}>
              {quickLinks.map((link) => (
                <Box component="li" key={link.name} sx={{ mb: 1.5 }}>
                  <ScrollLink
                    to={link.id}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    style={{
                      color: "#b0bec5",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      display: "inline-block",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#4db6ac")}
                    onMouseLeave={(e) => (e.target.style.color = "#b0bec5")}
                  >
                    {link.name}
                  </ScrollLink>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              component="h3"
              sx={{
                fontWeight: 600,
                mb: 3,
              }}
            >
              Our Services
            </Typography>
            <Box component="ul" sx={{ p: 0, m: 0, listStyle: "none" }}>
              {serviceLinks.map((service) => (
                <Box component="li" key={service} sx={{ mb: 1.5 }}>
                  <Link
                    href="#"
                    sx={{
                      color: "#b0bec5",
                      textDecoration: "none",
                      "&:hover": {
                        color: "#4db6ac",
                      },
                      transition: "all 0.2s ease",
                    }}
                  >
                    {service}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              component="h3"
              sx={{
                fontWeight: 600,
                mb: 3,
              }}
            >
              Contact Info
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mb: 2,
                color: "#b0bec5",
                lineHeight: 1.7,
              }}
            >
              <strong>Email:</strong> ahmed.bilal.mughal321@gmail.com
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mb: 2,
                color: "#b0bec5",
                lineHeight: 1.7,
              }}
            >
              <strong>WhatsApp:</strong> +92 333 8473839
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mb: 2,
                color: "#b0bec5",
                lineHeight: 1.7,
              }}
            >
              <strong>Hours:</strong> Mon-Fri 9am-9pm, Sat 10am-6pm, Sun
              12pm-6pm
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: "rgba(255, 255, 255, 0.1)" }} />

        <Box
          sx={{
            textAlign: "center",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "#b0bec5",
            }}
          >
            &copy; {currentYear} Sky Taleem Quran Academy. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
