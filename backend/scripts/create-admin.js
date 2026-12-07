import 'dotenv/config'; import mongoose from 'mongoose'; import bcrypt from 'bcryptjs'; import User from '../models/User.js';
const {MONGODB_URI,ADMIN_NAME='BloodBridge Admin',ADMIN_EMAIL,ADMIN_PASSWORD}=process.env;
if(!MONGODB_URI||!ADMIN_EMAIL||!ADMIN_PASSWORD||ADMIN_PASSWORD.length<8){console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD (8+ chars) in .env');process.exit(1)}
await mongoose.connect(MONGODB_URI);
const email=ADMIN_EMAIL.toLowerCase().trim();
const existing=await User.findOne({email});
if(existing){existing.role='admin';existing.name=ADMIN_NAME;existing.password=await bcrypt.hash(ADMIN_PASSWORD,12);await existing.save();console.log('Existing account promoted to admin and password reset.')}
else{await User.create({name:ADMIN_NAME,email,password:await bcrypt.hash(ADMIN_PASSWORD,12),role:'admin'});console.log('Admin account created.')}
await mongoose.disconnect();
