import mongoose from 'mongoose';
const schema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},
 fullName:{type:String,required:true,trim:true,maxlength:80},
 bloodGroup:{type:String,required:true,enum:['A+','A-','B+','B-','AB+','AB-','O+','O-']},
 city:{type:String,required:true,trim:true,maxlength:80}, area:{type:String,trim:true,default:''},
 phone:{type:String,required:true,trim:true,maxlength:25}, email:{type:String,lowercase:true,trim:true,default:''},
 available:{type:Boolean,default:true}, status:{type:String,enum:['pending','approved','rejected'],default:'pending'},
 lastDonationDate:{type:Date,default:null}, consentToContact:{type:Boolean,required:true}
},{timestamps:true});
schema.index({bloodGroup:1,city:1,available:1,status:1});
export default mongoose.model('Donor',schema);
