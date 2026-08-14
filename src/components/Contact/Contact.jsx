import { Box, Button, Container, Stack, Typography } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { useState } from "react";
import { motion } from "framer-motion";
import { personal } from "../../data/portfolio";
import {
  defaultViewport,
  easeCustom,
  itemFadeUp,
  staggerContainer,
} from "../../utils/animations";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    await navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const time = new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <Box component="section" id="contact" className="ct-section">

      <Container maxWidth="lg">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7, ease: easeCustom }}
        >
          <Box className="ct-header">
            <Typography className="ct-eyebrow">CONTACT</Typography>

            <Typography className="ct-title">
              Let’s build something
              <span> meaningful together</span>
            </Typography>

            <Typography className="ct-subtitle">
              Available for freelance, full-time & collaborations.
              Let’s discuss your idea.
            </Typography>
          </Box>
        </motion.div>

        {/* MAIN GRID */}
        <Box className="ct-grid">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.75, ease: easeCustom }}
            whileHover={{ y: -3 }}
            style={{ height: "100%" }}
          >
            <Box className="ct-card">

              <Box className="ct-status">
                <span className="ct-dot" />
                Available for work
              </Box>

              <Box className="ct-info">
                <div>
                  <span>Location</span>
                  <p>
                    <LocationOnOutlinedIcon /> Lahore, Pakistan
                  </p>
                </div>

                <div>
                  <span>Local Time</span>
                  <p>{time} PKT</p>
                </div>
              </Box>

              <Box className="ct-tags">
                <span>Remote</span>
                <span>Freelance</span>
                <span>Full-time</span>
              </Box>

            </Box>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.75, ease: easeCustom }}
          >
            <Box className="ct-main">

              {/* EMAIL CARD */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <Box className="ct-emailCard">

                  <div className="ct-emailTop">
                    <span>Primary Email</span>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <>
                          <CheckIcon /> Copied
                        </>
                      ) : (
                        <>
                          <ContentCopyOutlinedIcon /> Copy
                        </>
                      )}
                    </motion.button>
                  </div>

                  <a href={`mailto:${personal.email}`} className="ct-email">
                    <EmailOutlinedIcon />
                    {personal.email}
                    <ArrowOutwardIcon />
                  </a>

                </Box>
              </motion.div>

              {/* SOCIALS */}
              <motion.div
                variants={staggerContainer(0.06, 0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                className="ct-socials"
              >

                <motion.a
                  variants={itemFadeUp}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={personal.links.linkedin}
                >
                  <LinkedInIcon /> LinkedIn
                </motion.a>

                <motion.a
                  variants={itemFadeUp}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={personal.links.github}
                >
                  <GitHubIcon /> GitHub
                </motion.a>

                <motion.a
                  variants={itemFadeUp}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={personal.links.portfolio}
                >
                  <LanguageIcon /> Portfolio
                </motion.a>

                <motion.a
                  variants={itemFadeUp}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`tel:${personal.phone}`}
                >
                  <CallOutlinedIcon /> Call
                </motion.a>

              </motion.div>

            </Box>
          </motion.div>

        </Box>

      </Container>
    </Box>
  );
}