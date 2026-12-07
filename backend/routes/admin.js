import {Router} from 'express'; import Donor from '../models/Donor.js'; import User from '../models/User.js'; import {auth,adminOnly} from '../middleware/auth.js';
const router=Router(); router.use(auth,adminOnly);
router.get('/stats',async(req,res)=>{try{
 const [total,approved,pending,rejected,users,groups]=await Promise.all([
 Donor.countDocuments(),Donor.countDocuments({status:'approved'}),Donor.countDocuments({status:'pending'}),Donor.countDocuments({status:'rejected'}),User.countDocuments(),
 Donor.aggregate([{$match:{status:'approved'}},{$group:{_id:'$bloodGroup',count:{$sum:1}}},{$sort:{_id:1}}])
 ]);res.json({total,approved,pending,rejected,users,groups});
 }catch(e){res.status(500).json({message:'Stats load nahi huay.'})}});
router.get('/donors',async(req,res)=>{const filter={};if(['pending','approved','rejected'].includes(req.query.status))filter.status=req.query.status;const donors=await Donor.find(filter).populate('user','name email').sort({createdAt:-1}).limit(300);res.json({donors})});
router.patch('/donors/:id/status',async(req,res)=>{if(!['pending','approved','rejected'].includes(req.body.status))return res.status(400).json({message:'Invalid status'});const donor=await Donor.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});if(!donor)return res.status(404).json({message:'Donor not found'});res.json({message:'Donor status updated.',donor})});
router.delete('/donors/:id',async(req,res)=>{const d=await Donor.findByIdAndDelete(req.params.id);if(!d)return res.status(404).json({message:'Donor not found'});res.json({message:'Donor deleted.'})});
router.get('/users',async(req,res)=>{const users=await User.find().select('name email role createdAt').sort({createdAt:-1}).limit(300);res.json({users})});
export default router;
