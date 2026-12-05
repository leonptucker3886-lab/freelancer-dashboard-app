const L=require('./_lib');
// Stripe customer portal: cancel or update card.
module.exports=L.handler(async(req,res)=>{const u=await L.user(req);const subs=await L.stripe(`subscriptions/search?query=${encodeURIComponent(`metadata['uid']:'${u.id}'`)}`);
 const cur=subs.data.find(x=>['active','trialing','past_due'].includes(x.status))||subs.data[0];if(!cur)throw new Error('No paid subscription on this account');const s=await L.stripe('billing_portal/sessions',{customer:cur.customer,return_url:L.SITE+'/'});res.json({url:s.url})});
