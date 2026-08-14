import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import GitHubIcon from "@mui/icons-material/GitHub";
import { motion } from "framer-motion";
import { projects } from "../../data/portfolio";
import healthcareProject from "../../assets/images/healcareProject.webp";
import aluraReset from "../../assets/images/aluraReset.webp";
import { defaultViewport, easeCustom } from "../../utils/animations";
import "./Projects.css";

const projectImages = {
  1: healthcareProject,
  2: aluraReset,
};

export default function Projects() {
  return (
    <Box component="section" id="projects" className="projects-section">
      {/* Background */}
      <Box className="projects-section__bg" aria-hidden="true">
        <Box className="projects-section__grid" />
        <Box className="projects-section__glow projects-section__glow--1" />
        <Box className="projects-section__glow projects-section__glow--2" />
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7, ease: easeCustom }}
        >
          <Box className="projects-header">
            <Typography component="span" className="section-eyebrow">
              Selected Work
            </Typography>

            <Typography variant="h2" className="section-title">
              Featured <span className="section-title-accent">Projects</span>
            </Typography>

            <Typography component="p" className="section-desc">
              Real-world applications built with full-stack technologies.
            </Typography>
          </Box>
        </motion.div>

        {/* IMPORTANT: ONE COLUMN ONLY */}
        <Stack spacing={4} className="projects-stack">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

function ProjectCard({ project, index }) {
  const projectImage = projectImages[project.id];
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.8, ease: easeCustom }}
      whileHover={{ y: -6 }}
    >
      <Card className="project-card" elevation={0}>
        <Box className="project-card__frame">

          {/* IMAGE SIDE */}
          <Box className="project-card__media">
            <span className="project-card__frame-id">
              {/* {projectNum} / PROJECT */}
            </span>

            {project.featured && (
              <span className="project-card__featured">Featured</span>
            )}

            {projectImage && (
              <img
                src={projectImage}
                alt={project.title}
                className="project-card__image"
              />
            )}
          </Box>

          {/* CONTENT SIDE */}
          <CardContent className="project-card__body">

            <Stack direction="row" justifyContent="space-between">
              <span className="project-card__badge">
                {project.badge}
              </span>

              {project.live && (
                <span className="project-card__live">Live</span>
              )}
            </Stack>

            <Typography variant="h4" className="project-card__title">
              {project.title}
            </Typography>

            <Typography className="project-card__desc">
              {project.description}
            </Typography>

            {/* STACK */}
            <Box className="project-card__stack">
              {project.stack.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  className="project-tag"
                  style={{ display: "inline-block" }}
                >
                  {tech}
                </motion.span>
              ))}
            </Box>

            {/* BUTTONS */}
            <Stack direction="row" spacing={2}>
              {project.live && (
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    href={project.live}
                    target="_blank"
                    className="project-btn primary"
                    endIcon={<ArrowOutwardIcon />}
                  >
                    Live
                  </Button>
                </motion.div>
              )}

              {project.github && (
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    href={project.github}
                    target="_blank"
                    className="project-btn secondary"
                    startIcon={<GitHubIcon />}
                  >
                    Code
                  </Button>
                </motion.div>
              )}
            </Stack>
          </CardContent>
        </Box>
      </Card>
    </motion.div>
  );
}