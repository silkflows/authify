import env from "../config/env.js";
import resend from "../config/resend.js";

export const sendVerificationEmail = async ({
  email,
  token,
}: {
  email: string;
  token: string;
}): Promise<boolean> => {
  try {
    await resend.emails.send({
      from: `Authify <${env.RESEND_FROM_EMAIL}>`,

      to: email,
      subject: "Verify Your Email Address",
      html: `
      <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify your email</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f4f5; font-family:Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" style="padding:40px 20px;">

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            max-width:520px;
            background:#ffffff;
            border-radius:12px;
            padding:40px;
          "
        >
          <tr>
            <td>

              <h1 style="
                margin:0 0 20px;
                font-size:24px;
                color:#111827;
              ">
                Verify your email
              </h1>

              <p style="
                margin:0 0 16px;
                font-size:16px;
                line-height:1.6;
                color:#4b5563;
              ">
                Thanks for creating an Authify account.
                Please verify your email address to continue.
              </p>

              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td
                    style="
                      background:#111827;
                      border-radius:8px;
                    "
                  >
                    <a
                      href="${env.BASE_URL}/api/auth/verify-email?token=${token}"
                      style="
                        display:inline-block;
                        padding:14px 24px;
                        color:#ffffff;
                        text-decoration:none;
                        font-size:15px;
                        font-weight:bold;
                      "
                    >
                      Verify email
                    </a>
                  </td>
                </tr>
              </table>

              <p style="
                margin:24px 0 8px;
                font-size:14px;
                line-height:1.5;
                color:#6b7280;
              ">
                This verification link will expire in 15 minutes.
              </p>

              <p style="
                margin:0;
                font-size:13px;
                line-height:1.5;
                color:#9ca3af;
              ">
                If you didn't create an Authify account, you can safely
                ignore this email.
              </p>

              <hr style="
                margin:30px 0;
                border:0;
                border-top:1px solid #e5e7eb;
              " />

              <p style="
                margin:0;
                font-size:12px;
                color:#9ca3af;
              ">
                © 2026 Authify. All rights reserved.
              </p>

            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

</body>
</html>
      
      
      
      
      
      `,
    });

    return true;
  } catch (error) {
    throw error;
  }
};
