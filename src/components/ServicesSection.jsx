import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";

function ServicesSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const services = [
    {
      title: "Noorani Qaida: Basics of Quran Recitation & Tajweed",
      description:
        "Our online Noorani Qaida course is designed for beginners, both children and adults, who want to learn to read the Quran. Taught by experienced tutors using the Noorani Qaida syllabus, it starts with the Arabic alphabet. This course is highly recommended for those new to Arabic who aim to read the Quran with the rules of Tajweed.",
      image: "/images/norani-qaida.webp",
    },
    {
      title: "Online Quran Memorization (Hifz)",
      description:
        "Our online Hifz program welcomes kids and adults (both males and females) who want to memorize the Quran. Our dedicated online Hifz tutors cater to all ages and genders. Although memorizing over six thousand verses with Tajweed requires dedication, our expert Quran teachers provide the support needed to make it a manageable and progressive journey for your child. Regular focus on their lessons is key to reaching their Hifz goals.",
      image: "/images/hifz-e-quran.webp",
    },
    {
      title: "Learn Islamic Basics: The 2-Year Dars-e-Nizami",
      description:
        "Our 2-year Dars-e-Nizami course teaches the basics of Islamic studies. You'll start by learning Arabic grammar to understand religious texts. We'll teach you to read the Quran correctly (Tajweed). You'll also learn about Islamic beliefs, basic Islamic rules (Fiqh, mainly Hanafi), stories about the Prophet Muhammad (peace be upon him) from Hadith and his life story (Seerah), and the meaning of parts of the Quran (Tafsir). You might also learn about how Islamic rules are made and some Islamic history. This course helps you understand and practice Islam.",
      image: "/images/Dars-e-Nizami.jpg",
    },
    {
      title: "The Prophet's Biography: Seerat-un-Nabi (ﷺ) Course",
      description:
        "The Seerat-un-Nabi course explores the life of Prophet Muhammad (peace be upon him). It begins with his early days in Mecca and the start of his prophethood. You'll learn about the challenges he faced and the migration to Medina. The course covers his leadership in Medina, his noble character, and his teachings from the Quran and Sunnah. Key events and his interactions with others are also studied. Ultimately, it aims to provide a comprehensive understanding of his life as a guide for Muslims.",
      image: "/images/seerat-nabi.jpg",
    },
    {
      title:
        "Hikayat-e-Sahaba (رضي الله عنهم): Learning from the Sahaba's Lives",
      description:
        "This course shares the inspiring lives of the Prophet Muhammad's companions. You'll learn about their strong faith, the sacrifices they made, and their admirable qualities like bravery and humility. Each session will focus on the stories of different companions and what we can learn from them for our own lives. The aim is to help you grow personally and feel a stronger connection to these important figures in Islam. This course is great for anyone wanting to understand Islamic values better through real examples.",
      image: "/images/sahaba.webp",
    },
    {
      title: "Building Faith: Islamic Studies for Children",
      description:
        "Our Islamic Studies for Kids course introduces children to the core teachings of Islam. They'll learn about right and wrong, the main beliefs, and good manners. Through fun, one-on-one online lessons with experienced teachers, kids will understand the five pillars and other important aspects of their faith. This tailored approach helps children develop a love for Islam and build a strong foundation from the comfort of their homes, no matter where they live.",
      image: "/images/Islamic-Studies-for-Kids.jpg",
    },
  ];

  return (
    <Box
      id="services"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#f8f8f8",
        backgroundImage:
          "url(https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)",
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
          backgroundColor: "rgba(0, 0, 0, 0.75)",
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
              color: "#4db6ac",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              mb: 2,
            }}
          >
            Our Services
          </Typography>

          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontFamily: '"Scheherazade New", serif',
              fontWeight: 700,
              color: "white",
              mb: 3,
            }}
          >
            Quranic Education Programs
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#e0e0e0",
              maxWidth: "800px",
              mx: "auto",
              lineHeight: 1.8,
              fontSize: "1.1rem",
            }}
          >
            Discover our comprehensive range of Quranic learning programs
            designed to cater to students of all ages and proficiency levels.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 16px 32px rgba(0, 0, 0, 0.2)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={service.image}
                  alt={service.title}
                />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 600,
                      color: "#006064",
                      mb: 2,
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 3,
                      lineHeight: 1.7,
                    }}
                  >
                    {service.description}
                  </Typography>
                  <Button
                    size="small"
                    sx={{
                      color: "#006064",
                      fontWeight: 600,
                      "&:hover": {
                        backgroundColor: "rgba(0, 96, 100, 0.08)",
                      },
                    }}
                    onClick={() =>
                      window.open(
                        "https://wa.me/12345678901?text=I%20am%20interested%20in%20your%20" +
                          encodeURIComponent(service.title) +
                          "%20service",
                        "_blank"
                      )
                    }
                  >
                    Inquire via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default ServicesSection;
