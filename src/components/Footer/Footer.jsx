import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { defaultViewport, easeCustom } from "../../utils/animations";
import "./Footer.css";

export default function Footer() {
  return (
    <Box
      component={motion.footer}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.65, ease: easeCustom }}
      className="footer"
    >
      <Container maxWidth="lg" className="footer__inner">
        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
          <Typography className="footer__logo">Ali Haider</Typography>
        </motion.div>
        <Typography className="footer__text">
          Designed & built by <strong>Ali Haider</strong> · Lahore, Pakistan · {new Date().getFullYear()}
        </Typography>
        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
          <Typography className="footer__stack">React.js · Node.js · MongoDB</Typography>
        </motion.div>
      </Container>
    </Box>
  );
}