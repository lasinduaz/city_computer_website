import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
export function useCustomer(){const [user,setUser]=useState<User|null>(null);const [loading,setLoading]=useState(true);useEffect(()=>{let active=true;const verify=()=>{supabase.auth.getUser().then(({data})=>{if(active){setUser(data.user);setLoading(false);}}).catch(()=>{if(active){setUser(null);setLoading(false);}});};const {data:{subscription}}=supabase.auth.onAuthStateChange(()=>{queueMicrotask(verify);});verify();return()=>{active=false;subscription.unsubscribe();};},[]);return {user,loading};}
