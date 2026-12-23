import {telephone} from './types';

const countries:[string,string][]=[['+852','🇭🇰'],['+886','🇹🇼'],['+60','🇲🇾'],['+65','🇸🇬'],['+86','🇨🇳'],['+62','🇮🇩'],['+44','🇬🇧'],['+1','🇺🇸']];
export function formatPhoneDisplay(value:string){
 const digits=telephone(value);
 const found=countries.find(([prefix])=>digits.startsWith(prefix));
 if(!found)return digits.startsWith('0')?formatPhoneDisplay('+60'+digits.slice(1)):value;
 const [prefix,flag]=found,local=digits.slice(prefix.length);
 const spaced=prefix==='+60'&&local.length===9?local.replace(/^(\d{2})(\d{3})(\d{4})$/,'$1 $2 $3'):prefix==='+60'&&local.length===10?local.replace(/^(\d{3})(\d{3})(\d{4})$/,'$1 $2 $3'):local;
 return `${flag} ${prefix} ${spaced}`;
}
