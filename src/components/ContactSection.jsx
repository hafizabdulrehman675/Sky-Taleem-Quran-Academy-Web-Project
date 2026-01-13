import { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Card,
  CardContent,
  Snackbar,
  Alert,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent multiple submissions

    setIsSubmitting(true);
    setSnackbar({
      open: true,
      message: "Sending your message...",
      severity: "info",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      const data = await response.json();

      setSnackbar({
        open: true,
        message: data.message || "Your message has been sent successfully!",
        severity: "success",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Error:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to send message. Please try again.",
        severity: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const contactInfo = [
    {
      icon: <WhatsAppIcon sx={{ fontSize: 28, color: "#25D366" }} />,
      title: "WhatsApp",
      value: "+92 333 8473839",
      action: () => window.open("https://wa.me/+923338473839", "_blank"),
      textAlign: "center",
    },
    {
      icon: <EmailIcon sx={{ fontSize: 28, color: "#DB4437" }} />,
      title: "Email",
      value: "ahmed.bilal.mughal321@gmail.com",
      action: () =>
        (window.location.href = "mailto:ahmed.bilal.mughal321@gmail.com"),
      textAlign: "start",
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 28, color: "#4285F4" }} />,
      title: "Phone",
      value: "+92 333 8473839",
      action: () => (window.location.href = "tel:+923338473839"),
      textAlign: "center",
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 28, color: "#F4B400" }} />,
      title: "Location",
      value: "Virtual Academy",
      action: null,
      textAlign: "center",
    },
  ];

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        // backgroundImage: 'url(https://images.pexels.com/photos/6044277/pexels-photo-6044277.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
        backgroundImage: "url(/images/learn-quran-online-bg.png)",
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
          backgroundColor: "rgba(0, 25, 50, 0.85)",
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
            Get In Touch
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
            Contact Us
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
            Have questions about our programs or ready to begin your Quranic
            journey? Reach out to us through any of our contact channels.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: "16px",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
              }}
            >
              <Typography
                variant="h5"
                component="h3"
                sx={{
                  fontWeight: 600,
                  color: "#006064",
                  mb: 3,
                }}
              >
                Send Us a Message
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      name="name"
                      variant="outlined"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      sx={{
                        mb: 2,
                        "& .MuiOutlinedInput-root": {
                          "&:hover fieldset": {
                            borderColor: "#006064",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Email"
                      name="email"
                      type="email"
                      variant="outlined"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      sx={{
                        mb: 2,
                        "& .MuiOutlinedInput-root": {
                          "&:hover fieldset": {
                            borderColor: "#006064",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Message"
                      name="message"
                      variant="outlined"
                      multiline
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      sx={{
                        mb: 3,
                        "& .MuiOutlinedInput-root": {
                          "&:hover fieldset": {
                            borderColor: "#006064",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        bgcolor: "#006064",
                        color: "white",
                        py: 1.5,
                        fontWeight: 600,
                        borderRadius: "8px",
                        "&:hover": {
                          bgcolor: "#00796b",
                        },
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {contactInfo.map((contact, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      cursor: contact.action ? "pointer" : "default",
                      transition: "all 0.3s ease",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                      "&:hover": contact.action
                        ? {
                            transform: "translateY(-5px)",
                            boxShadow: "0 12px 20px rgba(0, 0, 0, 0.15)",
                          }
                        : {},
                    }}
                    onClick={contact.action}
                  >
                    <CardContent sx={{ p: 3, px: "1px", textAlign: "center" }}>
                      <Box sx={{ mb: 2 }}>{contact.icon}</Box>
                      <Typography
                        variant="h6"
                        component="h4"
                        sx={{
                          fontWeight: 600,
                          color: "#333",
                          mb: 1,
                        }}
                      >
                        {contact.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#666",
                        }}
                      >
                        {contact.value}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}

              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    mt: 2,
                    p: 3,
                    bgcolor: "#006064",
                    color: "white",
                    boxShadow: "0 4px 20px rgba(0, 96, 100, 0.3)",
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h4"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    Our Schedule
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      mb: 1,
                    }}
                  >
                    <strong>Monday - Friday:</strong> 9:00 AM - 9:00 PM
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      mb: 1,
                    }}
                  >
                    <strong>Saturday:</strong> 10:00 AM - 6:00 PM
                  </Typography>
                  <Typography variant="body1">
                    <strong>Sunday:</strong> 12:00 PM - 6:00 PM
                  </Typography>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ContactSection;
