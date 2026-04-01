import { Settings } from './Settings';
const settings1 = Settings.getInstance();
const settings2 = Settings.getInstance();


settings1.language = 'en';
console.log(settings2.language); 
console.log(settings1 === settings2); 

