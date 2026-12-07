import jwt from 'jsonwebtoken';
export function auth(req,res,next){
 const h=req.headers.authorization||'';
 try{req.user=jwt.verify(h.replace(/^Bearer /,''),process.env.JWT_SECRET);next()}
 catch{return res.status(401).json({message:'Please login first.'})}
}
export function adminOnly(req,res,next){
 if(req.user?.role!=='admin') return res.status(403).json({message:'Admin access required.'});
 next();
}
