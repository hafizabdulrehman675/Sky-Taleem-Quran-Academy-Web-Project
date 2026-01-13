import { NextResponse } from "next/server";

export async function POST(request) {
  console.log("API route hit: /api/contact");

  try {
    // Parse request body
    const body = await request.json();
    console.log("Request body:", body);

    const { name, email, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      console.log("Missing required fields:", { name, email, message });
      return NextResponse.json(
        {
          success: false,
          error: "Name, email and message are required",
        },
        { status: 400 }
      );
    }

    // Log the submission
    console.log("Contact Form Submission:", {
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    });

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully. We'll get back to you soon!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in contact API:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
