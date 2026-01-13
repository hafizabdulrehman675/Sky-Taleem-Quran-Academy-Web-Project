import {
  Box,
  Container,
  Typography,
  Paper,
  Avatar,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Carousel from "react-material-ui-carousel";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

function TestimonialsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const testimonials = [
    {
      name: "Ahmed Hassan",
      location: "United States",
      text: "Alhamdulillah, joining Sky Taleem Quran Academy was one of the best decisions I've made. The tajweed course significantly improved my recitation, and the teachers are incredibly patient and knowledgeable.",
      avatar:
        "https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    {
      name: "Fatima Khan",
      location: "United Kingdom",
      text: "The flexible schedule allowed me to continue my Quran memorization journey despite my busy work life. The instructors provide excellent guidance and motivation throughout the process.",
      avatar:
        "https://images.pexels.com/photos/6044267/pexels-photo-6044267.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    {
      name: "Yusuf Ali",
      location: "Canada",
      text: "My children have been enrolled in the Kids' Quran program for a year now, and the progress they've made is remarkable. The teachers make learning fun while maintaining the sacredness of Quranic education.",
      avatar:
        "https://images.pexels.com/photos/6044269/pexels-photo-6044269.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    {
      name: "Aisha Rahman",
      location: "Australia",
      text: "The Quranic Arabic course has transformed my understanding of the Quran. I can now connect with the verses at a deeper level. The step-by-step approach makes learning accessible for everyone.",
      avatar:
        "https://images.pexels.com/photos/6044272/pexels-photo-6044272.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
  ];

  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#f9f9f9",
        backgroundImage:
          "url(https://images.pexels.com/photos/6044280/pexels-photo-6044280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          zIndex: 1,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h6"
            component="p"
            sx={{
              color: "#006064",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              mb: 2,
            }}
          >
            Testimonials
          </Typography>

          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontFamily: '"Scheherazade New", serif',
              fontWeight: 700,
              color: "#333",
              mb: 3,
            }}
          >
            What Our Students Say
          </Typography>
        </Box>

        <Carousel
          animation="slide"
          navButtonsAlwaysVisible={!isMobile}
          autoPlay={true}
          interval={6000}
          indicators={true}
          navButtonsProps={{
            style: {
              backgroundColor: "#006064",
              opacity: 0.7,
              "&:hover": {
                opacity: 0.9,
              },
            },
          }}
          indicatorContainerProps={{
            style: {
              marginTop: "32px",
            },
          }}
          sx={{
            width: "100%",
          }}
        >
          {testimonials.map((testimonial, index) => (
            <Paper
              key={index}
              elevation={3}
              sx={{
                py: 5,
                px: { xs: 3, md: 6 },
                borderRadius: "16px",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                mx: "auto",
                maxWidth: "900px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <FormatQuoteIcon
                  sx={{
                    fontSize: 60,
                    color: "#006064",
                    opacity: 0.3,
                    mb: 2,
                  }}
                />

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "1.1rem", md: "1.25rem" },
                    color: "#333",
                    lineHeight: 1.8,
                    mb: 4,
                    fontStyle: "italic",
                    maxWidth: "800px",
                  }}
                >
                  "{testimonial.text}"
                </Typography>

                <Avatar
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  sx={{
                    width: 70,
                    height: 70,
                    mb: 2,
                    border: "3px solid #e0f2f1",
                  }}
                />

                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    fontWeight: 600,
                    color: "#006064",
                  }}
                >
                  {testimonial.name}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                  }}
                >
                  {testimonial.location}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Carousel>
      </Container>
    </Box>
  );
}

export default TestimonialsSection;
