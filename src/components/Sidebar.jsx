import {
  Box,
  IconButton,
  Paper,
  Tooltip,
  useMediaQuery,
  Zoom,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

function Sidebar() {
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  if (isMobile) return null;

  return (
    <Paper
      elevation={3}
      sx={{
        position: "fixed",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        padding: "12px 8px",
        zIndex: 1000,
        borderRadius: "8px 0 0 8px",
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(5px)",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          background: "rgba(255, 255, 255, 0.95)",
        },
      }}
    >
      <Tooltip
        title="WhatsApp: +923338473839"
        placement="left"
        TransitionComponent={Zoom}
        arrow
      >
        <IconButton
          aria-label="WhatsApp contact"
          sx={{
            color: "#25D366",
            "&:hover": {
              backgroundColor: "rgba(37, 211, 102, 0.1)",
              transform: "scale(1.1)",
            },
            transition: "all 0.2s ease",
            mb: 1,
          }}
          onClick={() => window.open("https://wa.me/+923338473839", "_blank")}
        >
          <WhatsAppIcon />
        </IconButton>
      </Tooltip>

      <Tooltip
        title="Email: ahmed.bilal.mughal321@gmail.com"
        placement="left"
        TransitionComponent={Zoom}
        arrow
      >
        <IconButton
          aria-label="Email contact"
          sx={{
            color: "#DB4437",
            "&:hover": {
              backgroundColor: "rgba(219, 68, 55, 0.1)",
              transform: "scale(1.1)",
            },
            transition: "all 0.2s ease",
            mb: 1,
          }}
          onClick={() =>
            (window.location.href = "mailto:ahmed.bilal.mughal321@gmail.com")
          }
        >
          <EmailIcon />
        </IconButton>
      </Tooltip>

      <Tooltip
        title="Call: 03338473839"
        placement="left"
        TransitionComponent={Zoom}
        arrow
      >
        <IconButton
          aria-label="Phone contact"
          sx={{
            color: "#4285F4",
            "&:hover": {
              backgroundColor: "rgba(66, 133, 244, 0.1)",
              transform: "scale(1.1)",
            },
            transition: "all 0.2s ease",
          }}
          onClick={() => (window.location.href = "tel:03338473839")}
        >
          <PhoneIcon />
        </IconButton>
      </Tooltip>
    </Paper>
  );
}

export default Sidebar;
