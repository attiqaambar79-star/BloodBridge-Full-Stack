import {Router} from 'express'; import Donor from '../models/Donor.js'; import {auth} from '../middleware/auth.js';
const router=Router(), groups=['A+','A-','B+','B-','AB+','AB-','O+','O-'];
router.get('/',async(req,res)=>{try{
 const f={available:true,status:'approved'};
 if(groups.includes(req.query.bloodGroup))f.bloodGroup=req.query.bloodGroup;
 if(req.query.city)f.city={$regex:String(req.query.city).replace(/[.*+?^${}()|[\\]\\\\]/g,'\\$&'),$options:'i'};
 const donors=await Donor.find(f).select('-__v').sort({createdAt:-1}).limit(100).lean();
 res.json({count:donors.length,donors});
 }catch(e){res.status(500).json({message:'Donors load nahi ho sake.'})}});
router.post('/',auth,async(req,res)=>{try{
 const {fullName,bloodGroup,city,area='',phone,email='',lastDonationDate=null}=req.body;
 const consentToContact=req.body.consentToContact===true||req.body.consentToContact==='true'||req.body.consentToContact==='on';
 if(!fullName?.trim()||!groups.includes(bloodGroup)||!city?.trim()||!phone?.trim()||!consentToContact)
 return res.status(400).json({message:'Name, valid blood group, city, phone aur contact consent zaroori hain.'});
 const donor=await Donor.create({user:req.user.id,fullName:fullName.trim(),bloodGroup,city:city.trim(),area,phone,email,lastDonationDate:lastDonationDate||null,consentToContact,status:'pending',available:true});
 res.status(201).json({message:'Registration submitted! Admin approval ke baad profile public hogi.',donor});
 }catch(e){res.status(500).json({message:'Registration nahi ho saki.'})}});
router.get('/mine',auth,async(req,res)=>{const donors=await Donor.find({user:req.user.id}).sort({createdAt:-1});res.json({donors})});
router.patch('/:id/availability',auth,async(req,res)=>{if(typeof req.body.available!=='boolean')return res.status(400).json({message:'Availability select karein.'});const donor=await Donor.findOneAndUpdate({_id:req.params.id,user:req.user.id},{available:req.body.available},{new:true});if(!donor)return res.status(404).json({message:'Aapka donor record nahi mila.'});res.json({message:'Availability update ho gayi.',donor})});
router.delete('/:id',auth,async(req,res)=>{const d=await Donor.findOneAndDelete({_id:req.params.id,user:req.user.id});if(!d)return res.status(404).json({message:'Record nahi mila.'});res.json({message:'Donor profile delete ho gayi.'})});
export default router;
