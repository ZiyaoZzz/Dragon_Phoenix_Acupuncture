// Every translation namespace for this language, bundled into one chunk that is loaded only
// when the page is shown in this language (see loadLanguage in ../index.ts).
import { collect } from './collect';

export default collect(import.meta.glob('../../**/translations/*.en.json', { eager: true, import: 'default' }));
