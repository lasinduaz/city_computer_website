import { describe, it, expect } from 'vitest';
import { filterProducts, cartTotal, products } from '@/lib/catalog';
import { repairSchema, quoteSchema } from '@/lib/request-schema';
describe('City Computers store rules',()=>{
 it('filters by category, brand, price and specifications',()=>{expect(filterProducts('8GB','Laptops','ASUS',200000).map(p=>p.id)).toEqual(['asus-vivobook']);expect(filterProducts('8GB','Laptops','ASUS',100000)).toEqual([]);});
 it('allows used computers to be filtered separately',()=>{expect(filterProducts('','','',500000,'Used').map(p=>p.id)).toEqual(['used-office-laptop']);});
 it('totals all cart quantities',()=>{expect(cartTotal({'asus-vivobook':2,'canon-pixma':1})).toBe(448300);expect(cartTotal({})).toBe(0);});
 it('requires repair device, contact details, problem and service option',()=>{const input={name:'Test Customer',email:'test@example.com',phone:'0719125132',device_type:'Laptop',brand:'ASUS',model:'Vivobook',problem:'Laptop does not start',service_option:'Drop-off'};expect(repairSchema.safeParse(input).success).toBe(true);expect(repairSchema.safeParse({...input,problem:'Bad'}).success).toBe(false);expect(repairSchema.safeParse({...input,email:'invalid'}).success).toBe(false);});
 it('requires a company, positive user count, location and requirements',()=>{const input={name:'Test Customer',email:'test@example.com',phone:'0719125132',company_name:'Test Company',users:15,location:'Maharagama',requirements:'Need Wi-Fi for a new office'};expect(quoteSchema.safeParse(input).success).toBe(true);expect(quoteSchema.safeParse({...input,users:0}).success).toBe(false);expect(quoteSchema.safeParse({...input,company_name:''}).success).toBe(false);});
});
