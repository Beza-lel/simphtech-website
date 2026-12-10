import { render } from "@react-email/render";
import { ContactEmail } from "@/emails/contact-email";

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

export async function renderContactEmail(props: ContactEmailProps) {
  return await render(<ContactEmail {...props} />);
}
