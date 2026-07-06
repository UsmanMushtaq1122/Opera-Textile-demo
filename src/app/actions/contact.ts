"use server";

import { siteConfig } from "@/lib/utils";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData) {
  const { name, email, phone, message } = data;

  if (!name || !email || !message) {
    return { success: false, error: "Name, email, and message are required." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please provide a valid email address." };
  }

  try {
    const emailBody = [
      `New Contact Form Submission - Opera Textile`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      ``,
      `Message:`,
      `${message}`,
      ``,
      `---`,
      `Sent from ${siteConfig.url}`,
    ].join("\n");

    console.log("=== Contact Form Submission ===");
    console.log(emailBody);
    console.log("================================");

    return { success: true };
  } catch {
    return { success: false, error: "Failed to send message. Please try again." };
  }
}
