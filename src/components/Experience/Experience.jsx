import { Box, Chip, Container, Grid, Stack, Typography } from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { motion } from "framer-motion";
import { education, experience } from "../../data/portfolio";
import {
  defaultViewport,
  easeCustom,
  itemFadeUp,
  staggerContainer,
} from "../../utils/animations";
import "./Experience.css";

export default function Experience() {
  const roleCount = experience?.length ?? 0;
  const eduCount = education?.length ?? 0;
  const remoteCount =
    experience?.filter((item) => item.type === "Remote").length ?? 0;

  return (
    <Box component="section" id="experience" className="experience-section">
      <Box className="experience-bg" aria-hidden="true">
        <Box className="experience-bg__grid" />
        <Box className="experience-bg__glow experience-bg__glow--one" />
        <Box className="experience-bg__glow experience-bg__glow--two" />
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7, ease: easeCustom }}
        >
          <Box className="experience-header">
            <Typography component="span" className="section-eyebrow">
              Experience
            </Typography>

            <Typography variant="h2" className="section-title">
              Career timeline &
              <span className="section-title-accent"> education</span>
            </Typography>

            <Typography component="p" className="section-desc">
              Hands-on experience across real-world projects, paired with academic
              milestones and continuous learning.
            </Typography>
          </Box>
        </motion.div>

        {/* STATS */}
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="experience-stats"
        >
          <motion.div
            variants={itemFadeUp}
            whileHover={{ y: -3 }}
            className="experience-stat"
          >
            <span className="experience-stat__value">{roleCount}</span>
            <span className="experience-stat__label">Roles</span>
          </motion.div>

          <motion.div
            variants={itemFadeUp}
            whileHover={{ y: -3 }}
            className="experience-stat"
          >
            <span className="experience-stat__value">{eduCount}</span>
            <span className="experience-stat__label">Education</span>
          </motion.div>

          <motion.div
            variants={itemFadeUp}
            whileHover={{ y: -3 }}
            className="experience-stat"
          >
            <span className="experience-stat__value">{remoteCount}</span>
            <span className="experience-stat__label">Remote</span>
          </motion.div>
        </motion.div>

        <Grid container spacing={{ xs: 3, md: 4 }} className="experience-grid">
          {/* EXPERIENCE */}
          <Grid item xs={12} md={7} className="experience-column">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={defaultViewport}
              transition={{ duration: 0.8, ease: easeCustom }}
            >
              <Box className="experience-column__header">
                <WorkOutlineIcon className="experience-column__icon" />
                <Typography className="experience-column__title">
                  Professional Experience
                </Typography>
              </Box>

              <Stack spacing={2} className="experience-list">
                {experience.map((item, index) => (
                  <motion.div
                    key={`${item.role}-${item.company}-${item.period}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={defaultViewport}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: easeCustom,
                    }}
                    whileHover={{ y: -4 }}
                  >
                    <Box className="experience-card">
                      <Box className="experience-card__top">
                        <Box>
                          <Typography className="experience-card__role">
                            {item.role}
                          </Typography>

                          <Typography className="experience-card__company">
                            {item.company}
                          </Typography>
                        </Box>

                        <Chip
                          label={item.type}
                          size="small"
                          className={`experience-card__chip experience-card__chip--${
                            item.type === "Remote" ? "remote" : "onsite"
                          }`}
                        />
                      </Box>

                      <Box className="experience-card__meta">
                        <span>
                          <LocationOnOutlinedIcon />
                          {item.location}
                        </span>

                        <span>
                          <CalendarMonthOutlinedIcon />
                          {item.period}
                        </span>
                      </Box>

                      <ul className="experience-card__bullets">
                        {item.bullets.map((bullet, idx) => (
                          <li key={`${item.role}-${idx}`}>{bullet}</li>
                        ))}
                      </ul>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* EDUCATION */}
          <Grid item xs={12} md={5} className="experience-column">
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={defaultViewport}
              transition={{ duration: 0.8, ease: easeCustom }}
            >
              <Box className="experience-column__header">
                <SchoolOutlinedIcon className="experience-column__icon" />
                <Typography className="experience-column__title">
                  Education
                </Typography>
              </Box>

              <Stack spacing={2} className="education-list">
                {education.map((item, index) => (
                  <motion.div
                    key={`${item.degree}-${item.institution}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={defaultViewport}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: easeCustom,
                    }}
                    whileHover={{ y: -4 }}
                  >
                    <Box className="education-card">
                      <span className="education-card__year">{item.year}</span>

                      <Typography className="education-card__degree">
                        {item.degree}
                      </Typography>

                      <Typography className="education-card__school">
                        {item.institution}
                      </Typography>
                    </Box>
                  </motion.div>
                ))}
              </Stack>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={defaultViewport}
                transition={{ duration: 0.6, delay: 0.25, ease: easeCustom }}
              >
                <Box className="experience-note">
                  <span className="experience-note__label">Focus</span>
                  <p>
                    Building React-driven user interfaces with strong full-stack
                    fundamentals and modern tooling.
                  </p>
                </Box>
              </motion.div>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}