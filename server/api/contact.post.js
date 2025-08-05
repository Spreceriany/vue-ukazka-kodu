import nodemailer from "nodemailer";
import validator from "validator";
import generateUniqueId from "generate-unique-id";

const config = useRuntimeConfig();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  service: "gmail",
  secure: true,
  auth: {
    user: config.MAILUSER,
    pass: config.MAILPASSWORD,
  },
});

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const id = generateUniqueId({
      length: 6,
    });
    await isValid(body)
      .then(async (data) => {
        let attachments = [];

        if (data.filenameOne) {
          attachments.push({
            filename: data.filenameOne,
            content: data.base64One,
            encoding: "base64",
          });
        }

        // Check if base64DataTwo is a valid base64 string
        if (data.filenameTwo) {
          attachments.push({
            filename: data.filenameTwo,
            content: data.base64Two,
            encoding: "base64",
          });
        }
        const message = {
          from: `"${data.name}" <${data.email}>`,
          to: config.CONTACTMAIL,
          subject: "New application for an Erasmus project!" + ` #${id}`,
          text: data.message,
          html: `
          <!DOCTYPE html>
          <html lang="en">
          
          <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Document</title>
          </head>
          
          <body>
              <section style="max-width: 2xl; padding: 6px; padding-top: 8px; margin: auto;">
                  <header>
                     <p> New application for a project! </p>
                  </header>
          
                  <main style="margin-top: 8px;">
                  <div>
                          <span style="font-weight: bold">Project Name: </span> <span>${data.projectName}</span>
                      </div>
                      <div>
                          <span style="font-weight: bold">Applicant Name: </span> <span>${data.name}</span>
                      </div>
                      <div>
                          <span style="font-weight: bold">Email address: </span> <a href="mailto:${data.email}">${data.email}</a>
                      </div>
                  
                  </main>
          
                  <footer style="margin-top: 8px;">
                      <p style="margin-top: 3px; color: #718096; color: #a0aec0;">© {{ new Date().getFullYear() }} Meraki UI. All Rights Reserved.</p>
                  </footer>
              </section>
          </body>
          
          </html>
          
          `,
          attachments: attachments,
        };
        const mail = await transporter.sendMail(message);

        console.log("Message sent: %s", mail.messageId);
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(mail));
        return Promise.resolve();
      })
      .catch((errors) => {
        return Promise.reject(errors);
      });

    return "Gesendet!";
  } catch (error) {
    sendError(event, createError({ statusCode: 400, statusMessage: error }));
  }
});

async function isValid(body) {
  const errors = [];

  if (validator.isEmpty(body.email || ""))
    errors.push({
      field: "email",
      error: "Field is required.",
    });
  if (validator.isEmpty(body.name || ""))
    errors.push({ field: "name", error: "Field is required." });
  if (validator.isEmpty(body.subject || ""))
    errors.push({ field: "subject", error: "Field is required." });
  if (validator.isEmpty(body.message || ""))
    errors.push({ field: "message", error: "Field is required." });
  if (!validator.isEmail(body.email || ""))
    errors.push({ field: "email", error: "Field should be a valid email." });

  if (errors.length > 0) {
    return Promise.reject(errors);
  } else {
    return Promise.resolve({
      email: validator.normalizeEmail(body.email),
      subject: validator.escape(body.subject),
      name: validator.escape(body.name),
      message: validator.escape(body.message),
      projectName: validator.escape(body.projectName),
      base64One: body.base64One, // Make sure to include the base64One property
      filenameOne: body.filenameOne, // M
      base64Two: body.base64Two, // Make sure to include the base64One property
      filenameTwo: body.filenameTwo, // M
    });
  }
}
