import React, { useState, useRef } from "react";
import styled from "styled-components";
import { Snackbar, Alert } from "@mui/material";
import {
  FaPaperPlane,
  FaLinkedin,
  FaGithub,
  FaFileAlt,
  FaCheckCircle,
  FaWhatsapp,
} from "react-icons/fa";
import { Bio } from "../../data/constants";
import ScrollReveal from "../common/ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 60px 24px 72px;

  @media (max-width: 768px) {
    padding: 56px 20px 72px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1180px;
  gap: 12px;
`;

const Eyebrow = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.primaryLight};
`;

const Title = styled.h2`
  font-size: clamp(1.9rem, 3.5vw, 2.6rem);
  text-align: center;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

const Desc = styled.p`
  font-size: 1.02rem;
  text-align: center;
  max-width: 640px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 24px;
`;

const Grid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 0.9fr 1.35fr;
  gap: 28px;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 18px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  box-shadow: ${({ theme }) => theme.shadow};

  @media (max-width: 640px) {
    padding: 24px;
  }
`;

const InfoHeading = styled.h3`
  font-size: 1.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 10px;
`;

const InfoText = styled.p`
  font-size: 0.95rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.text_secondary};
`;

const QuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const QuickLink = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.bgLight};
  color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 600;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primaryLight};
    transform: translateX(3px);
  }
`;

const ContactForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  padding: 32px;
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadow};
  gap: 16px;

  @media (max-width: 640px) {
    padding: 22px;
  }
`;

const FormTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 0.84rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const Input = styled.input`
  width: 100%;
  background-color: ${({ theme }) => theme.bgLight};
  border: 1px solid
    ${({ theme, $error }) => ($error ? theme.error : theme.card_border)};
  outline: none;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 11px;
  padding: 12px 14px;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${({ theme, $error }) =>
      $error ? theme.error : theme.primary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  background-color: ${({ theme }) => theme.bgLight};
  border: 1px solid
    ${({ theme, $error }) => ($error ? theme.error : theme.card_border)};
  outline: none;
  font-size: 0.95rem;
  font-family: inherit;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 11px;
  padding: 12px 14px;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${({ theme, $error }) =>
      $error ? theme.error : theme.primary};
  }
`;

const FieldError = styled.span`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.error};
`;

const HoneypotField = styled.div`
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
`;

const StatusBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 11px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme, $type }) =>
    $type === "success" ? theme.success : theme.error};
  background: ${({ theme, $type }) =>
    $type === "success" ? `${theme.success}18` : `${theme.error}18`};
  border: 1px solid
    ${({ theme, $type }) =>
      $type === "success" ? `${theme.success}45` : `${theme.error}45`};
`;

const SubmitButton = styled.button`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 55%, #06b6d4 100%);
  padding: 14px 18px;
  border-radius: 12px;
  border: none;
  color: #ffffff;
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    filter: brightness(1.06);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: "",
  });
  const lastSubmittedRef = useRef({ hash: "", time: 0 });

  const validate = (data) => {
    const nextErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    const currentHash = `${formData.email.trim().toLowerCase()}|${formData.subject.trim()}|${formData.message.trim()}`;
    const now = Date.now();
    if (
      lastSubmittedRef.current.hash === currentHash &&
      now - lastSubmittedRef.current.time < 60000
    ) {
      setStatus({
        type: "error",
        message: "You just sent this message. Please wait a minute before resending.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const apiUrl = process.env.REACT_APP_CONTACT_API_URL || "/api/contact";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          website: formData.website,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        }
        throw new Error(
          result.message || "Failed to send message. Please try again later."
        );
      }

      lastSubmittedRef.current = { hash: currentHash, time: Date.now() };
      setFormData(initialForm);
      setErrors({});
      const successMsg =
        result.message || "Thank you! Your message has been delivered.";
      setStatus({ type: "success", message: successMsg });
      setSnackbar({ open: true, severity: "success", message: successMsg });
    } catch (err) {
      const errorMsg =
        err.message || "Unable to reach the contact server. Please try again.";
      setStatus({ type: "error", message: errorMsg });
      setSnackbar({ open: true, severity: "error", message: errorMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container id="contact">
      <Wrapper>
        <Eyebrow>Get In Touch</Eyebrow>
        <Title>Contact Me</Title>
        <Desc>
          Interested in Java Full Stack roles, backend projects, or collaborations?
          Send a message and it will be delivered directly to my inbox.
        </Desc>

        <Grid>
          <ScrollReveal direction="left" delay={60} fullHeight>
            <InfoCard>
            <div>
              <InfoHeading>Let&apos;s Build Something Reliable</InfoHeading>
              <InfoText>
                I&apos;m actively open to Java Full Stack Developer opportunities,
                Spring Boot backend roles, and full-stack web projects. Feel free to
                reach out using the form or connect on LinkedIn and GitHub.
              </InfoText>
            </div>

            <QuickLinks>
              <QuickLink
                href={Bio.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={19} style={{ color: "#25D366" }} />
                Chat on WhatsApp (+91 9691259048)
              </QuickLink>
              <QuickLink
                href={Bio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={18} />
                Connect on LinkedIn
              </QuickLink>
              <QuickLink
                href={Bio.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={18} />
                Explore GitHub Repositories
              </QuickLink>
              <QuickLink
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFileAlt size={17} />
                View / Download Resume
              </QuickLink>
            </QuickLinks>
          </InfoCard>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={140} fullHeight>
          <ContactForm onSubmit={handleSubmit} noValidate>
            <FormTitle>Send a Direct Message</FormTitle>

            {/* Honeypot anti-spam field */}
            <HoneypotField aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </HoneypotField>

            <Row>
              <FieldGroup>
                <Label htmlFor="contact-name">Your Name</Label>
                <Input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  $error={Boolean(errors.name)}
                  disabled={isSubmitting}
                  required
                />
                {errors.name && <FieldError>{errors.name}</FieldError>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="contact-email">Your Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  $error={Boolean(errors.email)}
                  disabled={isSubmitting}
                  required
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </FieldGroup>
            </Row>

            <FieldGroup>
              <Label htmlFor="contact-subject">Subject</Label>
              <Input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Java Full Stack Opportunity / Project Inquiry"
                value={formData.subject}
                onChange={handleChange}
                $error={Boolean(errors.subject)}
                disabled={isSubmitting}
                required
              />
              {errors.subject && <FieldError>{errors.subject}</FieldError>}
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="contact-message">Message</Label>
              <TextArea
                id="contact-message"
                name="message"
                placeholder="Tell me about the role, project, or question..."
                value={formData.message}
                onChange={handleChange}
                $error={Boolean(errors.message)}
                disabled={isSubmitting}
                required
              />
              {errors.message && <FieldError>{errors.message}</FieldError>}
            </FieldGroup>

            {status.message && (
              <StatusBanner $type={status.type} role="status">
                {status.type === "success" && <FaCheckCircle />}
                <span>{status.message}</span>
              </StatusBanner>
            )}

            <SubmitButton type="submit" disabled={isSubmitting}>
              <FaPaperPlane size={14} />
              {isSubmitting ? "Sending Message..." : "Send Message"}
            </SubmitButton>
          </ContactForm>
          </ScrollReveal>
        </Grid>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            severity={snackbar.severity}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Wrapper>
    </Container>
  );
};

export default Contact;
