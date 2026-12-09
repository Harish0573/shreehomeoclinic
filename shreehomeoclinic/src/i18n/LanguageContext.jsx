import React, {createContext, useContext, useEffect, useState} from 'react';
import translations from './translations.json';
export const languages = [{code:'en',native:'English',name:'English',region:'GB'},{code:'mr',native:'मराठी',name:'Marathi',region:'IN'},{code:'hi',native:'हिन्दी',name:'Hindi',region:'IN'}];
const key = 'shree-homeo-language';
const valid = code => languages.some(item => item.code === code);
const Context = createContext({lang:'en',setLang:()=>{},t:value=>value});
export function LanguageProvider({children}) {
  const [lang,setLanguage] = useState(()=>{try { const saved=localStorage.getItem(key); return valid(saved)?saved:'en'; } catch { return 'en'; }});
  const setLang = code=>{if(valid(code))setLanguage(code)};
  useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem(key,lang)}catch{}},[lang]);
  const t = value => lang!=='en' && typeof value==='string' ? translations[value.trim().replace(/\s+/g,' ')]?.[lang] || value : value;
  return <Context.Provider value={{lang,setLang,t}}>{children}</Context.Provider>;
}
export const useLanguage=()=>useContext(Context);
export function T({children}){const {t}=useLanguage();return <>{t(children)}</>}
