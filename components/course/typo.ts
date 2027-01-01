/** Espaces insécables du français : « : », « ? », « 480 € », « 12 480 » ne se séparent pas en fin de ligne. */
export const nb = (s: string) => s.replace(/ (?=[:;?!»€%])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0');
