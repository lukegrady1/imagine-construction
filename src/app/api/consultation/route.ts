import { NextRequest, NextResponse } from "next/server";

interface ConsultationData {
  name: string;
  phone: string;
  email: string;
  city: string;
  projectType: string;
  timeline?: string;
  budget?: string;
  message?: string;
  hidden_company_field?: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: ConsultationData = await request.json();

    // Honeypot check
    if (data.hidden_company_field) {
      return NextResponse.json({ success: true });
    }

    // Validation
    const errors: string[] = [];
    if (!data.name?.trim()) errors.push("Name is required");
    if (!data.phone?.trim()) errors.push("Phone is required");
    if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      errors.push("Valid email is required");
    if (!data.city?.trim()) errors.push("City/town is required");
    if (!data.projectType?.trim()) errors.push("Project type is required");

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // Post to GoHighLevel webhook
    const webhookUrl = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
          city: data.city,
          projectType: data.projectType,
          timeline: data.timeline || "",
          budget: data.budget || "",
          message: data.message || "",
          source: "website",
        }),
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Something went wrong. Please try again."] },
      { status: 500 }
    );
  }
}
