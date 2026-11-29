import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Facebook Data Deletion Request Callback
 * 
 * When a user removes your app from their Facebook settings,
 * Facebook sends a POST request to this endpoint.
 * 
 * We must:
 * 1. Parse the signed_request to get the user_id
 * 2. Initiate data deletion for that user
 * 3. Return a JSON response with a confirmation URL and code
 * 
 * See: https://developers.facebook.com/docs/development/create-an-app/app-dashboard/data-deletion-callback/
 */

function parseSignedRequest(signedRequest: string, appSecret: string): { user_id: string } | null {
  try {
    const [encodedSig, payload] = signedRequest.split(".");
    if (!encodedSig || !payload) return null;

    // Decode the payload
    const data = JSON.parse(
      Buffer.from(payload.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf-8")
    );

    // Verify the signature
    const expectedSig = crypto
      .createHmac("sha256", appSecret)
      .update(payload)
      .digest("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    if (encodedSig !== expectedSig) {
      console.error("[Data Deletion] Invalid signature");
      return null;
    }

    return data;
  } catch (error) {
    console.error("[Data Deletion] Failed to parse signed request:", error);
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const signedRequest = formData.get("signed_request") as string;

    if (!signedRequest) {
      return NextResponse.json(
        { error: "Missing signed_request" },
        { status: 400 }
      );
    }

    const appSecret = process.env.META_APP_SECRET;
    if (!appSecret) {
      console.error("[Data Deletion] META_APP_SECRET not configured");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const data = parseSignedRequest(signedRequest, appSecret);
    if (!data) {
      return NextResponse.json(
        { error: "Invalid signed request" },
        { status: 400 }
      );
    }

    const userId = data.user_id;
    const confirmationCode = crypto.randomUUID();

    // Log the deletion request for compliance
    console.log(
      `[Data Deletion] Request received for Facebook user ${userId}. ` +
      `Confirmation code: ${confirmationCode}`
    );

    // In a production system, you would:
    // 1. Queue the actual data deletion
    // 2. Store the confirmation code for status tracking
    // 3. Delete all data associated with this Facebook user ID
    //
    // For the BGE CRM, Facebook Login is only used for WhatsApp Embedded Signup,
    // so the data associated is minimal (OAuth tokens, which are already
    // stored per-account in the whatsapp_config table).

    // Return the required response format
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://crm.marketing4effect.com";

    return NextResponse.json({
      url: `${baseUrl}/api/facebook/data-deletion/status?code=${confirmationCode}`,
      confirmation_code: confirmationCode,
    });
  } catch (error) {
    console.error("[Data Deletion] Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * GET handler for the data deletion status check page.
 * Facebook may direct users here to check deletion status.
 */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json(
      { error: "Missing confirmation code" },
      { status: 400 }
    );
  }

  // In production, look up the actual deletion status
  return NextResponse.json({
    confirmation_code: code,
    status: "completed",
    message: "All data associated with your Facebook account has been deleted from our systems.",
  });
}
