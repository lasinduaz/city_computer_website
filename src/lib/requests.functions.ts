import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { notifyOwner } from '@lovable.dev/email-js';
import { repairSchema, quoteSchema } from './request-schema';
export const bookRepair=createServerFn({method:'POST'}).inputValidator(repairSchema).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {trap,...values}=data; const id=crypto.randomUUID();const reference=`CC-R-${id.slice(0,8).toUpperCase()}`;
 const token=getRequest().headers.get('authorization')?.replace(/^Bearer /,'');
 const user=token?(await supabaseAdmin.auth.getUser(token)).data.user:null;
 const {error}=await supabaseAdmin.from('repair_bookings').insert({...values,id,reference,user_id:user?.id??null});
 if(error)return {ok:false,reference:'',message:'Your request could not be saved. Please try again or call us.'};
 if(!trap){const result=await notifyOwner({subject:'New City Computers repair request',text:`Reference: ${reference}\nName: ${data.name}\nPhone: ${data.phone}\nDevice: ${data.device_type} ${data.brand} ${data.model}\nService: ${data.service_option}\n\n${data.problem}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`repair-${id}`});console.log('owner notification',JSON.stringify(result));}
 return {ok:true,reference,message:'Your repair request has been saved. The store will confirm service availability and arrangements.'};
});
export const requestQuote=createServerFn({method:'POST'}).inputValidator(quoteSchema).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {trap,...values}=data;const id=crypto.randomUUID();const reference=`CC-N-${id.slice(0,8).toUpperCase()}`;
 const token=getRequest().headers.get('authorization')?.replace(/^Bearer /,'');
 const user=token?(await supabaseAdmin.auth.getUser(token)).data.user:null;
 const {error}=await supabaseAdmin.from('network_quotes').insert({...values,id,reference,user_id:user?.id??null});
 if(error)return {ok:false,reference:'',message:'Your request could not be saved. Please try again or call us.'};
 if(!trap){const result=await notifyOwner({subject:'New City Computers networking quote request',text:`Reference: ${reference}\nCompany: ${data.company_name}\nContact: ${data.name}\nPhone: ${data.phone}\nUsers: ${data.users}\nLocation: ${data.location}\n\n${data.requirements}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`quote-${id}`});console.log('owner notification',JSON.stringify(result));}
 return {ok:true,reference,message:'Your quote request has been saved. The store will confirm availability, scope, and pricing.'};
});
