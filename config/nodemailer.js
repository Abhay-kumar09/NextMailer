import nodemailer from "nodemailer"

const email = "abhaydec48@gmail.com"
const password = "xymqdvdfzenzfzef"

export const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: email,
    pass: password
  }
})

export const mailOptions = {
  from: email,
  to: email,
  subject: "New Contact Form Submission",
  text: ""
}