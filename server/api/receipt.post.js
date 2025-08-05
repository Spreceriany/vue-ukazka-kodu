import nodemailer from "nodemailer";
import fs from "fs"; // Add this line to import the fs module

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

    const logoImage = await fs.promises.readFile("./assets/img/logo-text.png");
    const logoCid = "logo" + Date.now(); // generate a unique Content-ID for the image

    const message = {
      from: "Pangea Youth Network" + config.CONTACTMAIL,
      to: body.email,
      subject: `Thank you ${body.name}!`,
      text: "much thanks!",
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
                  <a href="#">
                      <img style="width: auto; height: 7px; height: 8px;" src="cid:${logoCid}" alt="">
                  </a>
              </header>
      
              <main style="margin-top: 8px;">
                <h1>Hello ${body.name}!
                <p> You just applied for the project: ${body.projectName}  </p>
              </main>
      
              <footer style="margin-top: 8px;">
                  <p style="color: #718096; color: #a0aec0;">
                      This email was sent to <a href="#" style="color: #4299e1; text-decoration: underline;">contact@merakiui.com</a>.
                      If you'd rather not receive this kind of email, you can <a href="#" style="color: #4299e1; text-decoration: underline;">unsubscribe</a> or <a href="#" style="color: #4299e1; text-decoration: underline;">manage your email preferences</a>.
                  </p>
      
                  <p style="margin-top: 3px; color: #718096; color: #a0aec0;">© {{ new Date().getFullYear() }} Meraki UI. All Rights Reserved.</p>
              </footer>
          </section>
      </body>
      
      </html>
      
      `,

      attachments: [
        {
          filename: "pangea.png",
          content: logoImage,
          encoding: "base64",
          cid: logoCid,
        },
      ],
    };

    const mail = await transporter.sendMail(message);

    console.log("Message sent: %s", mail.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(mail));
    return Promise.resolve();
  } catch (error) {
    console.log(error);
    return Promise.reject(error);
  }
});
