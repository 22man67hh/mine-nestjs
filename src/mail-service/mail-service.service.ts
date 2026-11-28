import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { env } from 'prisma/config';
@Injectable()
export class MailServiceService {
    private readonly logger = new Logger(MailServiceService.name);
    private transporter: nodemailer.Transporter;
    constructor() {
        this.transporter=nodemailer.createTransport({
            host:process.env.GMAIL_HOST,
            port:process.env.GMAIL_PORT,
            secure:false,
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASSWORD
            }
        });
    }

    generateOtp():string{
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    async sendOtpEmail(email:string,otp:string){
        const mailOptions={
            from:process.env.GMAIL_USER,
            to:email,
            subject:'OTP',
            text:`Your OTP is ${otp}`
        }
        this.transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                this.logger.error(error);
            }else{
                this.logger.log(info);
            }
        })
    }
}
