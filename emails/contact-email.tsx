import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ContactEmailProps {
  budget?: string;
  companyName?: string;
  dialCode?: string;
  email: string;
  fullName: string;
  phone?: string;
  projectDetails: string;
  service?: string;
}

export const ContactEmail = ({
  fullName,
  companyName,
  phone,
  dialCode,
  email,
  service,
  budget,
  projectDetails,
}: ContactEmailProps) => {
  const serviceNames: { [key: string]: string } = {
    consulting: "Consulting",
    "mobile-app": "Mobile App",
    "ui-ux-design": "UI/UX Design",
    "web-development": "Web Development",
  };

  const budgetRanges: { [key: string]: string } = {
    "1m+": "₦1m+",
    "150k-350k": "₦150k - ₦350k",
    "350k-600k": "₦350k - ₦600k",
    "600k-1m": "₦600k - ₦1m",
  };

  return (
    <Html>
      <Head />
      <Preview>New Contact Form Submission from {fullName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>New Contact Form Submission</Heading>
          <Section style={section}>
            <Heading as="h2" style={h2}>
              Contact Information
            </Heading>
            <Text style={text}>
              <strong>Name:</strong> {fullName}
            </Text>
            <Text style={text}>
              <strong>Company:</strong> {companyName || "Not provided"}
            </Text>
            <Text style={text}>
              <strong>Email:</strong> {email}
            </Text>
            <Text style={text}>
              <strong>Phone:</strong>{" "}
              {phone ? `${dialCode ?? ""} ${phone}`.trim() : "Not provided"}
            </Text>
          </Section>
          <Hr style={hr} />
          <Section style={section}>
            <Heading as="h2" style={h2}>
              Project Details
            </Heading>
            <Text style={text}>
              <strong>Service Needed:</strong>{" "}
              {service ? serviceNames[service] || service : "Not specified"}
            </Text>
            <Text style={text}>
              <strong>Budget Range:</strong>{" "}
              {budget ? budgetRanges[budget] || budget : "Not specified"}
            </Text>
          </Section>
          <Hr style={hr} />
          <Section style={section}>
            <Heading as="h2" style={h2}>
              Project Description
            </Heading>
            <Text style={descriptionText}>{projectDetails}</Text>
          </Section>
          <Hr style={hr} />
          <Text style={footer}>
            This message was sent from the SimphTech contact form.
            <br />
            Submitted on: {new Date().toLocaleString()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  margin: "0 auto",
  maxWidth: "600px",
  padding: "40px 20px",
};

const h1 = {
  color: "#5e0fba",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "30px 0",
  textAlign: "center" as const,
};

const h2 = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "20px 0 10px",
};

const section = {
  padding: "0 20px",
};

const text = {
  color: "#444",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "5px 0",
};

const descriptionText = {
  ...text,
  backgroundColor: "#f9f9f9",
  border: "1px solid #eee",
  borderRadius: "4px",
  padding: "15px",
  whiteSpace: "pre-wrap" as const,
};

const hr = {
  borderColor: "#eee",
  margin: "30px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
  margin: "30px 0",
  textAlign: "center" as const,
};
