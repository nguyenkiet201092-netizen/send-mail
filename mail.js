require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post("/approve", async (req, res) => {
  const { artistName, songName } = req.body;

  try {
    await transporter.sendMail({
      from: `"Kinh chào, Artist" <${process.env.SMTP_USER}>`,
      to: "kaizcontactvr@gmail.com",
      subject: `Bài nhạc ${songName || ""} đã được phê duyệt`,
      html: `
<div style="font-family: Arial, Helvetica, sans-serif; background:#f4f6f8; padding:20px;">
  <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 5px 15px rgba(0,0,0,0.08);">

    <div style="text-align:center; padding-top:24px;">
      <img src="https://i.ibb.co/MyD8qwQm/114539-removebg-preview.png" 
           alt="Planet Music Limited Logo" 
           style="max-width:160px; height:auto;">
    </div>

    <div style="background:#1f56d9; color:white; padding:18px 24px; font-size:20px; font-weight:bold; text-align:center;">
      Kinh chào, Artist
    </div>

    <div style="padding:24px; color:#333; line-height:1.6;">
      <p style="font-size:16px; margin-top:0;">
        Xin chào <b>${artistName || "Artist"}</b>,
      </p>

      <p style="font-size:16px;">
        Bài nhạc <b style="color:#1f56d9;">${songName || "của bạn"}</b> của bạn đã được phê duyệt.
      </p>

      <p style="font-size:16px;">
        Vui lòng chờ đợi nhạc xuất hiện trên các nền tảng số.
      </p>

      <div style="margin:24px 0; text-align:center;">
        <a href="#" style="background:#1f56d9; color:#fff; text-decoration:none; padding:12px 22px; border-radius:6px; font-size:15px;">
          Theo dõi tiến trình phát hành
        </a>
      </div>

      <p style="font-size:14px; color:#777;">
        Nếu đây không phải là thao tác của bạn, vui lòng bỏ qua email này.
      </p>

      <p style="margin-top:28px;">
        Trân trọng,<br/>
        <b>Planet Music Limited</b>
      </p>
    </div>

    <div style="background:#f1f3f5; padding:14px 24px; text-align:center; font-size:12px; color:#777;">
      ©2025 Planet Music Limited Team
    </div>

  </div>
</div>
      `,
    });

    res.json({ success: true, message: "Đã gửi email HTML thành công" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Gửi mail thất bại" });
  }
});

app.listen(3000, () => console.log("Server chạy port 3000 🚀"));
