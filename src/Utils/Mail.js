const nodemailer = require('nodemailer');
require('dotenv').config();

const pass = process.env.MAIL_PASS;
const user_mail = process.env.USER_MAIL;

const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: user_mail,
        pass: pass
    }
});

const mailwithotp = async (useremail, otp) => {
    const mailOptions = {
        from: user_mail,
        to: useremail,
        subject: "OTP verification",
        text: `Your OTP to reset password is: ${otp}. It is valid for 10 minutes.`
    };

    await transport.sendMail(mailOptions, (err, info) => {
        if (err) {
            console.log('Error sending mail:', err);
        } else {
            console.log("Email sent:", info.response);
        }
    });
};

module.exports = mailwithotp;







// const mailOptions = {
//     from:"ksnaveen503@gmail.com",
//     to:"sherrilkumar2003@gmail.com",
//     subject:"testing",
//     text:"testing message from naveen"
// }

// const mail = () => transaport.sendMail(mailOptions,(err, info) =>{
//     if(err){
//         // console.log("err", err)
//     }
//     // console.log("info", info)
// })

// module.exports = mail;