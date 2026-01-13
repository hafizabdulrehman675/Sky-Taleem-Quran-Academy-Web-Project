import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Card,
  CardContent,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import TranslateIcon from "@mui/icons-material/Translate";
import FemaleIcon from "@mui/icons-material/Female";
import SecurityIcon from "@mui/icons-material/Security";
import GroupsIcon from "@mui/icons-material/Groups";

function AboutSection() {
  const features = [
    {
      icon: <MenuBookIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Quranic Studies",
      description:
        "Comprehensive Quran learning programs including Tajweed, memorization, and interpretation.",
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Qualified Instructors",
      description:
        "Learn from certified scholars with ijazah in Quran recitation and Islamic studies.",
    },
    {
      icon: <TranslateIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Arabic Language",
      description:
        "Master Quranic Arabic with specialized courses focusing on vocabulary and grammar.",
    },
  ];

  const femaleFeatures = [
    {
      icon: <FemaleIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Female-Only Classes",
      description:
        "Dedicated learning environment exclusively for female students.",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Privacy & Comfort",
      description:
        "Secure and comfortable learning space with female instructors.",
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 40, color: "#006064" }} />,
      title: "Women Scholars",
      description:
        "Learn from qualified female scholars with extensive experience.",
    },
  ];

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundImage:
          "url(https://images.pexels.com/photos/6044267/pexels-photo-6044267.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          zIndex: 1,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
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
            About Us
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
            Our Journey of Knowledge
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#555",
              maxWidth: "800px",
              mx: "auto",
              lineHeight: 1.8,
              fontSize: "1.1rem",
            }}
          >
            Established with a vision to spread Quranic knowledge globally, Sky
            Taleem Quran Academy has been a trusted institution for Islamic
            education since 2010. Our mission is to make authentic Quranic
            learning accessible to everyone regardless of age, background, or
            location.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  borderRadius: "16px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 12px 20px rgba(0, 96, 100, 0.1)",
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 600,
                    color: "#333",
                    mb: 2,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "#666",
                    lineHeight: 1.7,
                  }}
                >
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        {/* Female-Specific Highlight Card */}
        <Card
          sx={{
            mb: 6,
            borderRadius: "16px",
            background: "#ffffff",
            color: "white",
            mt: "50px",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-10px)",
              boxShadow: "0 12px 20px rgba(0, 96, 100, 0.1)",
            },
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: "center" }}>
                  <FemaleIcon sx={{ fontSize: 80, color: "#006064", mb: 2 }} />
                  <Typography
                    variant="h4"
                    sx={{
                      mb: 1,
                      fontWeight: 600,
                      color: "#333",
                    }}
                  >
                    Female-Only Classes
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ opacity: 0.9, color: "#555" }}
                  >
                    Specialized learning environment for sisters
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Typography
                  variant="body1"
                  sx={{ mb: 2, fontSize: "1.1rem", color: "#555" }}
                >
                  We understand the importance of a comfortable and private
                  learning environment for our female students. Our female-only
                  classes are:
                </Typography>
                <Grid container spacing={2}>
                  {femaleFeatures.map((feature, index) => (
                    <Grid item xs={12} sm={4} key={index}>
                      <Box sx={{ textAlign: "center", p: 2 }}>
                        {feature.icon}
                        <Typography
                          variant="h6"
                          sx={{
                            mt: 1,
                            fontWeight: 600,
                            color: "#333",
                          }}
                        >
                          {feature.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ opacity: 0.9, color: "#555" }}
                        >
                          {feature.description}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default AboutSection;
