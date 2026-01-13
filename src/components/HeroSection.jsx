import { Box, Typography, Button, Container } from "@mui/material";
import { Link } from "react-scroll";

function HeroSection() {
  return (
    <Box
      id="hero"
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        backgroundImage:
          "url(https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)",
        // backgroundImage: "url(/images/learn-quran-online-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 2, textAlign: "center" }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: '"Scheherazade New", serif',
            fontWeight: 700,
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            color: "white",
            textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
            mb: 2,
            animation: "fadeInDown 1s ease-out",
            "@keyframes fadeInDown": {
              "0%": {
                opacity: 0,
                transform: "translateY(-20px)",
              },
              "100%": {
                opacity: 1,
                transform: "translateY(0)",
              },
            },
          }}
        >
          Sky Taleem Quran Academy
        </Typography>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 400,
            color: "white",
            textShadow: "1px 1px 2px rgba(0, 0, 0, 0.7)",
            mb: 4,
            maxWidth: "800px",
            mx: "auto",
            lineHeight: 1.6,
            animation: "fadeIn 1.5s ease-out",
            "@keyframes fadeIn": {
              "0%": {
                opacity: 0,
              },
              "100%": {
                opacity: 1,
              },
            },
          }}
        >
          Enlightening minds and hearts with the sacred teachings of the Quran
          through personalized, expert guidance.
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "center",
            gap: 2,
            animation: "fadeInUp 1.5s ease-out",
            "@keyframes fadeInUp": {
              "0%": {
                opacity: 0,
                transform: "translateY(20px)",
              },
              "100%": {
                opacity: 1,
                transform: "translateY(0)",
              },
            },
          }}
        >
          <Link
            to="services"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
          >
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: "#006064",
                color: "white",
                px: 4,
                py: 1.5,
                fontSize: "1rem",
                fontWeight: 500,
                borderRadius: "30px",
                boxShadow: "0 4px 14px rgba(0, 96, 100, 0.4)",
                "&:hover": {
                  bgcolor: "#00796b",
                  boxShadow: "0 6px 20px rgba(0, 96, 100, 0.6)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Explore Our Courses
            </Button>
          </Link>

          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
          >
            <Button
              variant="outlined"
              size="large"
              sx={{
                color: "white",
                borderColor: "white",
                px: 4,
                py: 1.5,
                fontSize: "1rem",
                fontWeight: 500,
                borderRadius: "30px",
                "&:hover": {
                  borderColor: "#e0f2f1",
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Contact Us
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
