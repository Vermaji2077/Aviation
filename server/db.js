var express = require("express");
var  mysql=require("mysql");
var app = express();
var cors= require("cors");
const multer = require('multer');
const path = require("path");
const nodemailer = require('nodemailer');
const router = express.Router();
app.use(express.json());
app.use(cors());
app.use("/public",express.static("public"));
var con=mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"",
        database:"aviation",
    }
);
con.connect(function()
{
    console.log("Hello Cap!");
});
app.listen(6557, () =>
  console.log("Serve running at http://localhost:6557")
);
const storage = multer.diskStorage({
  destination: path.join(__dirname, './public/'),
  filename: function (req, file, callback) {
    callback(null, Date.now() + path.extname(file.originalname));
  }
});
//1
app.post("/api/add", (req, resp) => {
  let upload = multer({ storage: storage }).single('npimg');
  upload(req, resp, function (err) {
    if (err) {
      console.error("Upload Error:", err);
      return resp.status(500).json({ msg: "Image upload failed" });
    }
    if (!req.file) {
      console.log("File not found");
      return resp.status(400).json({ msg: "No image selected" });
    }
    const imgsrc = req.file.filename;
    const { name, city, price, desc } = req.body;
    const query = "INSERT INTO service (name, city, price, description, image) VALUES (?, ?, ?, ?, ?)";
    con.query(query, [name, city, price, desc, imgsrc], (error) => {
      if (error) {
        console.error("DB Insert Error:", error);
        return resp.status(500).json({ msg: "Database error" });
      }
      return resp.json({ msg: "Service added successfully" });
    });
  });
});
//2
app.post("/api/insert", (req, resp) => {
  const { name, email, mobile, password } = req.body;
  const checkQuery = "SELECT * FROM user WHERE email = ?";
  con.query(checkQuery, [email], (err, result) => {
    if (err) {
      console.error("Error checking email:", err);
      return resp.status(500).json({ error: "Database error" });
    }
    if (result.length > 0) {
      return resp.status(400).json({ error: "Email already registered" });
      reset();
    }
    const insertQuery = "INSERT INTO user (name, email, mobile, password) VALUES (?, ?, ?, ?)";
    con.query(insertQuery, [name, email, mobile, password], (insertErr) => {
      if (insertErr) {
        console.error("Error inserting user:", insertErr);
        return resp.status(500).json({ error: "Failed to register user" });
      }

      return resp.status(200).json({ success: true });
    });
  });
});
//3
app.post("/api/verify", (req, resp) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM user WHERE email = ?";
  con.query(query, [email], function (err, result) {
    if (err) {
      return resp.status(500).json({ message: "Server error" });
    } else if (result.length === 0) {
      return resp.status(400).json({ message: "Email not registered!" });
    } else {
      if (result[0].password === password) {
        const user = {
          Id: result[0].uid,   
          name: result[0].name,
          email: result[0].email
        };
        return resp.json([user]);   
      } else {
        return resp.status(401).json({ message: "Incorrect password" });
      }
    }
  });
});

//4
app.post("/api/forgotpass", (req, resp) => {
  var email = req.body.email;
  console.log(email);

  const query = "SELECT * FROM user WHERE email=?";
  con.query(query, [email], (err, result) => {
    if (err) {
      console.error(err);
      return resp.status(500).json({ success: false, message: "Server error" });
    }

    if (result.length > 0) {
      var email = result[0].email;
      var password = result[0].password;

      const Smtp = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: "mycity01012024@gmail.com",
          pass: "sywnhxhhcezzlmvj",
        },
      });

      const message = {
        from: "ITM SLS",
        to: email,
        subject: "Account Password",
        html: `<p>Hello ${email},</p>
               <p>Your password is: <h2>${password}</h2></p>
               <p>Don't share this email for security purposes.</p>
               <i>Contact support if you have any concerns.</i>
               <p>Thank you!</p>`,
      };

      Smtp.sendMail(message, (err, info) => {
        if (err) {
          console.error(err);
          return resp.status(500).json({ success: false, message: "Failed to send email" });
        } else {
          return resp.json({ success: true, message: "Email sent to your registered email ID" });
        }
      });
    } else {
      return resp.json({ success: false, message: "This email is not registered." });
    }
  });
});
//5
app.get("/api/services", (req, res) => {
  const query = "SELECT * FROM service";
  con.query(query, (err, results) => {
    if (err) return res.status(500).send("DB Error");
    res.json(results);
  });
});
//6
app.post('/api/savebook', (req, res) => {
  const { did, price, email } = req.body;

  const sql = "INSERT INTO bookings (did, price, email, booking_date) VALUES (?, ?, ?, NOW())";
  con.query(sql, [did, price, email], (err, result) => {
    if (err) {
      console.error("❌ Booking error:", err);
      return res.status(500).send({ error: "Booking failed" });
    }

    const insertedBid = result.insertId;
    res.send({
      status: "success",
      message: "Booking saved successfully",
      Bid: insertedBid,
      email,
    });
  });
});
//7
app.post("/api/confirm", (req, res) => {
  const { Bid, email } = req.body;
  if (!email || !Bid) {
    return res.status(400).json({ message: "Missing email or Bid" });
  }

  const sql = `
    SELECT b.*, s.name AS service_name ,s.city AS service_city
    FROM bookings b 
    JOIN service s ON b.did = s.did 
    WHERE b.bid = ?
  `;

  con.query(sql, [Bid], (err, results) => {
    if (err) {
      console.error("Error fetching booking:", err);
      return res.status(500).json({ message: "Error fetching booking details" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const booking = results[0];

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "mycity01012024@gmail.com",
        pass: "sywnhxhhcezzlmvj",
      },
    });

    const mailOptions = {
      from: "mycity01012024@gmail.com",
      to: email,
      subject: "Booking Confirmation",
      html: `
        <h3>Thank you for your booking!</h3>
        <p><strong>Destination:</strong> ${booking.service_city}</p>
        <p><strong>Service:</strong> ${booking.service_name}</p>
        <p><strong>Price:</strong> ₹${booking.price}</p>
        <p><strong>Date:</strong> ${new Date(booking.booking_date).toLocaleString()}</p>
        <p>Your booking ID is <strong>${Bid}</strong>.</p>
      `,
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.error("Email send error:", err);
        res.status(500).json({ message: "Failed to send confirmation email" });
      } else {
        res.json({ message: "Confirmation email sent successfully" });
      }
    });
  });
});

//8
app.post('/api/changepw', (req, res) => {
  const { uid, currentpass, newpass } = req.body;
  console.log("Incoming data:", req.body);
  if (!uid || !currentpass || !newpass) {
    return res.status(400).json({
      success: false,
      msg: "All fields are required."
    });
  }
  const checkQuery = "SELECT password FROM user WHERE uid = ?";
  con.query(checkQuery, [uid], (err, result) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({
        success: false,
        msg: "Something went wrong. Try again later."
      });
    }
    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        msg: "User not found."
      });
    }
    if (result[0].password !== currentpass) {
      console.log("Password mismatch for UID:", uid);
      return res.status(401).json({
        success: false,
        msg: "Current password is incorrect."
      });
    }
    const updateQuery = "UPDATE user SET password = ? WHERE uid = ?";
    con.query(updateQuery, [newpass, uid], (err) => {
      if (err) {
        console.error("Update error:", err);
        return res.status(500).json({
          success: false,
          msg: "Failed to update password."
        });
      }
      return res.json({
        success: true,
        msg: "Password updated successfully."
      });
    });
  });
});
