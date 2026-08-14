import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion } from "framer-motion";
import { personal } from "../../data/portfolio";
import aliphoto from "../../assets/images/aliphoto.webp";
import { handleAnchorScroll } from "../../utils/scroll";
import { easeCustom, itemFadeUp, itemScaleIn, staggerContainer } from "../../utils/animations";
import "./Hero.css";

const TECH_STACK = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "JWT",
];

const STATS = [
  { value: "4+", label: "Months Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "2+", label: "Internships" },
];

export default function Hero() {
  return (
    <Box component="section" className="hero" id="hero">
      {/* Background Layer */}
      <Box className="hero__bg" aria-hidden="true">
        <Box className="hero__grid" />
        <Box className="hero__glow hero__glow--1" />
        <Box className="hero__glow hero__glow--2" />
        <Box className="hero__noise" />
      </Box>

      <Container maxWidth="lg" className="hero__inner">
        {/* ============ LEFT — CONTENT ============ */}
        <Box className="hero__content">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easeCustom }}
          >
            <Box className="hero__status" role="status">
              <span className="hero__status-pulse" aria-hidden="true">
                <span className="hero__status-dot" />
              </span>
              <span className="hero__status-text">
                Available for new opportunities
              </span>
            </Box>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: easeCustom }}
          >
            <Typography variant="h1" className="hero__title">
              <span className="hero__title-eyebrow">Hi, I'm Ali Haider —</span>
              <span className="hero__title-main">
                MERN&nbsp;Stack
                <br />
                <span className="hero__title-accent">Developer</span>
              </span>
            </Typography>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: easeCustom }}
          >
            <Typography component="p" className="hero__desc">
              I design and build <strong>fast, scalable, and accessible</strong>{" "}
              web applications with clean architecture and maintainable code —
              transforming complex requirements into seamless user experiences.
            </Typography>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: easeCustom }}
          >
            <Box className="hero__meta">
              <LocationOnOutlinedIcon className="hero__meta-icon" />
              <span>Lahore, Pakistan</span>
              <span className="hero__meta-divider" />
              <span className="hero__meta-status">Open to remote work</span>
            </Box>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Box className="hero__stack-wrap">
              <span className="hero__stack-label">TECH STACK</span>
              <motion.div
                variants={staggerContainer(0.06, 0.55)}
                initial="hidden"
                animate="visible"
              >
                <Stack
                  direction="row"
                  flexWrap="wrap"
                  className="hero__stack"
                  spacing={0}
                >
                  {TECH_STACK.map((tech) => (
                    <motion.div key={tech} variants={itemScaleIn}>
                      <Chip label={tech} className="hero__chip" />
                    </motion.div>
                  ))}
                </Stack>
              </motion.div>
            </Box>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={staggerContainer(0.08, 0.7)}
            initial="hidden"
            animate="visible"
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              className="hero__actions"
            >
              <motion.div variants={itemFadeUp} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  component="a"
                  href="#projects"
                  onClick={(event) => handleAnchorScroll(event, "projects")}
                  variant="contained"
                  className="hero__btn hero__btn--primary"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 18 }} />}
                >
                  View My Work
                </Button>
              </motion.div>

              <motion.div variants={itemFadeUp} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  component="a"
                  href="#contact"
                  onClick={(event) => handleAnchorScroll(event, "contact")}
                  variant="outlined"
                  className="hero__btn hero__btn--secondary"
                >
                  Get in Touch
                </Button>
              </motion.div>

              {personal?.resumeUrl && (
                <motion.div variants={itemFadeUp} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    component="a"
                    href={personal.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="text"
                    className="hero__btn hero__btn--ghost"
                    startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}
                  >
                    Resume
                  </Button>
                </motion.div>
              )}
            </Stack>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerContainer(0.1, 0.85)}
            initial="hidden"
            animate="visible"
          >
            <Box className="hero__stats" role="list">
              {STATS.map((stat, i) => (
                <motion.div key={stat.label} variants={itemFadeUp} className="hero__stats-row">
                  <Box className="hero__stat" role="listitem">
                    <span className="hero__stat-value">{stat.value}</span>
                    <span className="hero__stat-label">{stat.label}</span>
                  </Box>
                  {i < STATS.length - 1 && (
                    <span className="hero__stat-divider" aria-hidden="true" />
                  )}
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Box>

        {/* ============ RIGHT — VISUAL ============ */}
        <Box className="hero__visual">
          <motion.div
            className="hero__visual-inner"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: easeCustom }}
          >
            {/* Frame Number */}
            <Box className="hero__frame-meta" aria-hidden="true">
              <span className="hero__frame-line" />
            </Box>

            {/* Image Card */}
            <Box className="hero__card">
              <Box className="hero__card-corners" aria-hidden="true">
                <span className="corner corner--tl" />
                <span className="corner corner--tr" />
                <span className="corner corner--bl" />
                <span className="corner corner--br" />
              </Box>

              <Box className="hero__image-wrap">
                <motion.img
                  src={aliphoto}
                  alt="Ali Haider, MERN Stack Developer"
                  className="hero__image"
                  loading="eager"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <Box className="hero__image-overlay" aria-hidden="true" />
              </Box>

              {/* Card Footer */}
              <Box className="hero__card-footer">
                <Box>
                  <Typography className="hero__card-name">
                    Ali Haider
                  </Typography>
                  <Typography className="hero__card-role">
                    Full-Stack Developer
                  </Typography>
                </Box>
                <Box className="hero__card-sig" aria-hidden="true">
                  <span>AH</span>
                </Box>
              </Box>
            </Box>

            {/* Floating Badge — Verified */}
            <motion.div
              className="hero__chip-float hero__chip-float--top"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <VerifiedOutlinedIcon className="hero__chip-float-icon" />
              <Box>
                <span className="hero__chip-float-title">React Focused</span>
                <span className="hero__chip-float-sub">Modern UI engineering</span>
              </Box>
            </motion.div>

            {/* Floating Badge — Production */}
            <motion.div
              className="hero__chip-float hero__chip-float--bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
            >
              <BoltOutlinedIcon className="hero__chip-float-icon" />
              <Box>
                <span className="hero__chip-float-title">Production-Ready</span>
                <span className="hero__chip-float-sub">Scalable & tested</span>
              </Box>
            </motion.div>

            {/* Decorative code snippet */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: easeCustom }}
            >
              <Box className="hero__code" aria-hidden="true">
                <span className="hero__code-line">
                  <span className="hero__code-token--keyword">const</span>{" "}
                  <span className="hero__code-token--var">developer</span>{" "}
                  <span className="hero__code-token--punct">=</span>{" "}
                  <span className="hero__code-token--string">'Ali'</span>
                  <span className="hero__code-token--punct">;</span>
                </span>
              </Box>
            </motion.div>
          </motion.div>
        </Box>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <Box
          component="a"
          href="#skills"
          onClick={(event) => handleAnchorScroll(event, "skills")}
          className="hero__scroll"
          aria-label="Scroll to next section"
          sx={{ position: "static", transform: "none" }}
        >
          <span className="hero__scroll-text">Scroll</span>
          <KeyboardArrowDownIcon className="hero__scroll-icon" />
        </Box>
      </motion.div>
    </Box>
  );
}