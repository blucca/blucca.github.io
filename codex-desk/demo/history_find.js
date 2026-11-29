/* Literal Unicode-normalized original text search, with sparse original offsets.
 * Casefold deltas from identity are generated from Python unicodedata 16.0.0.
 * No native requests, DOM text rewriting, or per-character object offset maps.
 */
(function(root) {
  'use strict';
  const extra={"µ":"μ","À":"à","Á":"á","Â":"â","Ã":"ã","Ä":"ä","Å":"å","Æ":"æ","Ç":"ç","È":"è","É":"é","Ê":"ê","Ë":"ë","Ì":"ì","Í":"í","Î":"î","Ï":"ï","Ð":"ð","Ñ":"ñ","Ò":"ò","Ó":"ó","Ô":"ô","Õ":"õ","Ö":"ö","Ø":"ø","Ù":"ù","Ú":"ú","Û":"û","Ü":"ü","Ý":"ý","Þ":"þ","ß":"ss","Ā":"ā","Ă":"ă","Ą":"ą","Ć":"ć","Ĉ":"ĉ","Ċ":"ċ","Č":"č","Ď":"ď","Đ":"đ","Ē":"ē","Ĕ":"ĕ","Ė":"ė","Ę":"ę","Ě":"ě","Ĝ":"ĝ","Ğ":"ğ","Ġ":"ġ","Ģ":"ģ","Ĥ":"ĥ","Ħ":"ħ","Ĩ":"ĩ","Ī":"ī","Ĭ":"ĭ","Į":"į","İ":"i̇","Ĳ":"ĳ","Ĵ":"ĵ","Ķ":"ķ","Ĺ":"ĺ","Ļ":"ļ","Ľ":"ľ","Ŀ":"ŀ","Ł":"ł","Ń":"ń","Ņ":"ņ","Ň":"ň","ŉ":"ʼn","Ŋ":"ŋ","Ō":"ō","Ŏ":"ŏ","Ő":"ő","Œ":"œ","Ŕ":"ŕ","Ŗ":"ŗ","Ř":"ř","Ś":"ś","Ŝ":"ŝ","Ş":"ş","Š":"š","Ţ":"ţ","Ť":"ť","Ŧ":"ŧ","Ũ":"ũ","Ū":"ū","Ŭ":"ŭ","Ů":"ů","Ű":"ű","Ų":"ų","Ŵ":"ŵ","Ŷ":"ŷ","Ÿ":"ÿ","Ź":"ź","Ż":"ż","Ž":"ž","ſ":"s","Ɓ":"ɓ","Ƃ":"ƃ","Ƅ":"ƅ","Ɔ":"ɔ","Ƈ":"ƈ","Ɖ":"ɖ","Ɗ":"ɗ","Ƌ":"ƌ","Ǝ":"ǝ","Ə":"ə","Ɛ":"ɛ","Ƒ":"ƒ","Ɠ":"ɠ","Ɣ":"ɣ","Ɩ":"ɩ","Ɨ":"ɨ","Ƙ":"ƙ","Ɯ":"ɯ","Ɲ":"ɲ","Ɵ":"ɵ","Ơ":"ơ","Ƣ":"ƣ","Ƥ":"ƥ","Ʀ":"ʀ","Ƨ":"ƨ","Ʃ":"ʃ","Ƭ":"ƭ","Ʈ":"ʈ","Ư":"ư","Ʊ":"ʊ","Ʋ":"ʋ","Ƴ":"ƴ","Ƶ":"ƶ","Ʒ":"ʒ","Ƹ":"ƹ","Ƽ":"ƽ","Ǆ":"ǆ","ǅ":"ǆ","Ǉ":"ǉ","ǈ":"ǉ","Ǌ":"ǌ","ǋ":"ǌ","Ǎ":"ǎ","Ǐ":"ǐ","Ǒ":"ǒ","Ǔ":"ǔ","Ǖ":"ǖ","Ǘ":"ǘ","Ǚ":"ǚ","Ǜ":"ǜ","Ǟ":"ǟ","Ǡ":"ǡ","Ǣ":"ǣ","Ǥ":"ǥ","Ǧ":"ǧ","Ǩ":"ǩ","Ǫ":"ǫ","Ǭ":"ǭ","Ǯ":"ǯ","ǰ":"ǰ","Ǳ":"ǳ","ǲ":"ǳ","Ǵ":"ǵ","Ƕ":"ƕ","Ƿ":"ƿ","Ǹ":"ǹ","Ǻ":"ǻ","Ǽ":"ǽ","Ǿ":"ǿ","Ȁ":"ȁ","Ȃ":"ȃ","Ȅ":"ȅ","Ȇ":"ȇ","Ȉ":"ȉ","Ȋ":"ȋ","Ȍ":"ȍ","Ȏ":"ȏ","Ȑ":"ȑ","Ȓ":"ȓ","Ȕ":"ȕ","Ȗ":"ȗ","Ș":"ș","Ț":"ț","Ȝ":"ȝ","Ȟ":"ȟ","Ƞ":"ƞ","Ȣ":"ȣ","Ȥ":"ȥ","Ȧ":"ȧ","Ȩ":"ȩ","Ȫ":"ȫ","Ȭ":"ȭ","Ȯ":"ȯ","Ȱ":"ȱ","Ȳ":"ȳ","Ⱥ":"ⱥ","Ȼ":"ȼ","Ƚ":"ƚ","Ⱦ":"ⱦ","Ɂ":"ɂ","Ƀ":"ƀ","Ʉ":"ʉ","Ʌ":"ʌ","Ɇ":"ɇ","Ɉ":"ɉ","Ɋ":"ɋ","Ɍ":"ɍ","Ɏ":"ɏ","ͅ":"ι","Ͱ":"ͱ","Ͳ":"ͳ","Ͷ":"ͷ","Ϳ":"ϳ","Ά":"ά","Έ":"έ","Ή":"ή","Ί":"ί","Ό":"ό","Ύ":"ύ","Ώ":"ώ","ΐ":"ΐ","Α":"α","Β":"β","Γ":"γ","Δ":"δ","Ε":"ε","Ζ":"ζ","Η":"η","Θ":"θ","Ι":"ι","Κ":"κ","Λ":"λ","Μ":"μ","Ν":"ν","Ξ":"ξ","Ο":"ο","Π":"π","Ρ":"ρ","Σ":"σ","Τ":"τ","Υ":"υ","Φ":"φ","Χ":"χ","Ψ":"ψ","Ω":"ω","Ϊ":"ϊ","Ϋ":"ϋ","ΰ":"ΰ","ς":"σ","Ϗ":"ϗ","ϐ":"β","ϑ":"θ","ϕ":"φ","ϖ":"π","Ϙ":"ϙ","Ϛ":"ϛ","Ϝ":"ϝ","Ϟ":"ϟ","Ϡ":"ϡ","Ϣ":"ϣ","Ϥ":"ϥ","Ϧ":"ϧ","Ϩ":"ϩ","Ϫ":"ϫ","Ϭ":"ϭ","Ϯ":"ϯ","ϰ":"κ","ϱ":"ρ","ϴ":"θ","ϵ":"ε","Ϸ":"ϸ","Ϲ":"ϲ","Ϻ":"ϻ","Ͻ":"ͻ","Ͼ":"ͼ","Ͽ":"ͽ","Ѐ":"ѐ","Ё":"ё","Ђ":"ђ","Ѓ":"ѓ","Є":"є","Ѕ":"ѕ","І":"і","Ї":"ї","Ј":"ј","Љ":"љ","Њ":"њ","Ћ":"ћ","Ќ":"ќ","Ѝ":"ѝ","Ў":"ў","Џ":"џ","А":"а","Б":"б","В":"в","Г":"г","Д":"д","Е":"е","Ж":"ж","З":"з","И":"и","Й":"й","К":"к","Л":"л","М":"м","Н":"н","О":"о","П":"п","Р":"р","С":"с","Т":"т","У":"у","Ф":"ф","Х":"х","Ц":"ц","Ч":"ч","Ш":"ш","Щ":"щ","Ъ":"ъ","Ы":"ы","Ь":"ь","Э":"э","Ю":"ю","Я":"я","Ѡ":"ѡ","Ѣ":"ѣ","Ѥ":"ѥ","Ѧ":"ѧ","Ѩ":"ѩ","Ѫ":"ѫ","Ѭ":"ѭ","Ѯ":"ѯ","Ѱ":"ѱ","Ѳ":"ѳ","Ѵ":"ѵ","Ѷ":"ѷ","Ѹ":"ѹ","Ѻ":"ѻ","Ѽ":"ѽ","Ѿ":"ѿ","Ҁ":"ҁ","Ҋ":"ҋ","Ҍ":"ҍ","Ҏ":"ҏ","Ґ":"ґ","Ғ":"ғ","Ҕ":"ҕ","Җ":"җ","Ҙ":"ҙ","Қ":"қ","Ҝ":"ҝ","Ҟ":"ҟ","Ҡ":"ҡ","Ң":"ң","Ҥ":"ҥ","Ҧ":"ҧ","Ҩ":"ҩ","Ҫ":"ҫ","Ҭ":"ҭ","Ү":"ү","Ұ":"ұ","Ҳ":"ҳ","Ҵ":"ҵ","Ҷ":"ҷ","Ҹ":"ҹ","Һ":"һ","Ҽ":"ҽ","Ҿ":"ҿ","Ӏ":"ӏ","Ӂ":"ӂ","Ӄ":"ӄ","Ӆ":"ӆ","Ӈ":"ӈ","Ӊ":"ӊ","Ӌ":"ӌ","Ӎ":"ӎ","Ӑ":"ӑ","Ӓ":"ӓ","Ӕ":"ӕ","Ӗ":"ӗ","Ә":"ә","Ӛ":"ӛ","Ӝ":"ӝ","Ӟ":"ӟ","Ӡ":"ӡ","Ӣ":"ӣ","Ӥ":"ӥ","Ӧ":"ӧ","Ө":"ө","Ӫ":"ӫ","Ӭ":"ӭ","Ӯ":"ӯ","Ӱ":"ӱ","Ӳ":"ӳ","Ӵ":"ӵ","Ӷ":"ӷ","Ӹ":"ӹ","Ӻ":"ӻ","Ӽ":"ӽ","Ӿ":"ӿ","Ԁ":"ԁ","Ԃ":"ԃ","Ԅ":"ԅ","Ԇ":"ԇ","Ԉ":"ԉ","Ԋ":"ԋ","Ԍ":"ԍ","Ԏ":"ԏ","Ԑ":"ԑ","Ԓ":"ԓ","Ԕ":"ԕ","Ԗ":"ԗ","Ԙ":"ԙ","Ԛ":"ԛ","Ԝ":"ԝ","Ԟ":"ԟ","Ԡ":"ԡ","Ԣ":"ԣ","Ԥ":"ԥ","Ԧ":"ԧ","Ԩ":"ԩ","Ԫ":"ԫ","Ԭ":"ԭ","Ԯ":"ԯ","Ա":"ա","Բ":"բ","Գ":"գ","Դ":"դ","Ե":"ե","Զ":"զ","Է":"է","Ը":"ը","Թ":"թ","Ժ":"ժ","Ի":"ի","Լ":"լ","Խ":"խ","Ծ":"ծ","Կ":"կ","Հ":"հ","Ձ":"ձ","Ղ":"ղ","Ճ":"ճ","Մ":"մ","Յ":"յ","Ն":"ն","Շ":"շ","Ո":"ո","Չ":"չ","Պ":"պ","Ջ":"ջ","Ռ":"ռ","Ս":"ս","Վ":"վ","Տ":"տ","Ր":"ր","Ց":"ց","Ւ":"ւ","Փ":"փ","Ք":"ք","Օ":"օ","Ֆ":"ֆ","և":"եւ","Ⴀ":"ⴀ","Ⴁ":"ⴁ","Ⴂ":"ⴂ","Ⴃ":"ⴃ","Ⴄ":"ⴄ","Ⴅ":"ⴅ","Ⴆ":"ⴆ","Ⴇ":"ⴇ","Ⴈ":"ⴈ","Ⴉ":"ⴉ","Ⴊ":"ⴊ","Ⴋ":"ⴋ","Ⴌ":"ⴌ","Ⴍ":"ⴍ","Ⴎ":"ⴎ","Ⴏ":"ⴏ","Ⴐ":"ⴐ","Ⴑ":"ⴑ","Ⴒ":"ⴒ","Ⴓ":"ⴓ","Ⴔ":"ⴔ","Ⴕ":"ⴕ","Ⴖ":"ⴖ","Ⴗ":"ⴗ","Ⴘ":"ⴘ","Ⴙ":"ⴙ","Ⴚ":"ⴚ","Ⴛ":"ⴛ","Ⴜ":"ⴜ","Ⴝ":"ⴝ","Ⴞ":"ⴞ","Ⴟ":"ⴟ","Ⴠ":"ⴠ","Ⴡ":"ⴡ","Ⴢ":"ⴢ","Ⴣ":"ⴣ","Ⴤ":"ⴤ","Ⴥ":"ⴥ","Ⴧ":"ⴧ","Ⴭ":"ⴭ","ᏸ":"Ᏸ","ᏹ":"Ᏹ","ᏺ":"Ᏺ","ᏻ":"Ᏻ","ᏼ":"Ᏼ","ᏽ":"Ᏽ","ᲀ":"в","ᲁ":"д","ᲂ":"о","ᲃ":"с","ᲄ":"т","ᲅ":"т","ᲆ":"ъ","ᲇ":"ѣ","ᲈ":"ꙋ","Ᲊ":"ᲊ","Ა":"ა","Ბ":"ბ","Გ":"გ","Დ":"დ","Ე":"ე","Ვ":"ვ","Ზ":"ზ","Თ":"თ","Ი":"ი","Კ":"კ","Ლ":"ლ","Მ":"მ","Ნ":"ნ","Ო":"ო","Პ":"პ","Ჟ":"ჟ","Რ":"რ","Ს":"ს","Ტ":"ტ","Უ":"უ","Ფ":"ფ","Ქ":"ქ","Ღ":"ღ","Ყ":"ყ","Შ":"შ","Ჩ":"ჩ","Ც":"ც","Ძ":"ძ","Წ":"წ","Ჭ":"ჭ","Ხ":"ხ","Ჯ":"ჯ","Ჰ":"ჰ","Ჱ":"ჱ","Ჲ":"ჲ","Ჳ":"ჳ","Ჴ":"ჴ","Ჵ":"ჵ","Ჶ":"ჶ","Ჷ":"ჷ","Ჸ":"ჸ","Ჹ":"ჹ","Ჺ":"ჺ","Ჽ":"ჽ","Ჾ":"ჾ","Ჿ":"ჿ","Ḁ":"ḁ","Ḃ":"ḃ","Ḅ":"ḅ","Ḇ":"ḇ","Ḉ":"ḉ","Ḋ":"ḋ","Ḍ":"ḍ","Ḏ":"ḏ","Ḑ":"ḑ","Ḓ":"ḓ","Ḕ":"ḕ","Ḗ":"ḗ","Ḙ":"ḙ","Ḛ":"ḛ","Ḝ":"ḝ","Ḟ":"ḟ","Ḡ":"ḡ","Ḣ":"ḣ","Ḥ":"ḥ","Ḧ":"ḧ","Ḩ":"ḩ","Ḫ":"ḫ","Ḭ":"ḭ","Ḯ":"ḯ","Ḱ":"ḱ","Ḳ":"ḳ","Ḵ":"ḵ","Ḷ":"ḷ","Ḹ":"ḹ","Ḻ":"ḻ","Ḽ":"ḽ","Ḿ":"ḿ","Ṁ":"ṁ","Ṃ":"ṃ","Ṅ":"ṅ","Ṇ":"ṇ","Ṉ":"ṉ","Ṋ":"ṋ","Ṍ":"ṍ","Ṏ":"ṏ","Ṑ":"ṑ","Ṓ":"ṓ","Ṕ":"ṕ","Ṗ":"ṗ","Ṙ":"ṙ","Ṛ":"ṛ","Ṝ":"ṝ","Ṟ":"ṟ","Ṡ":"ṡ","Ṣ":"ṣ","Ṥ":"ṥ","Ṧ":"ṧ","Ṩ":"ṩ","Ṫ":"ṫ","Ṭ":"ṭ","Ṯ":"ṯ","Ṱ":"ṱ","Ṳ":"ṳ","Ṵ":"ṵ","Ṷ":"ṷ","Ṹ":"ṹ","Ṻ":"ṻ","Ṽ":"ṽ","Ṿ":"ṿ","Ẁ":"ẁ","Ẃ":"ẃ","Ẅ":"ẅ","Ẇ":"ẇ","Ẉ":"ẉ","Ẋ":"ẋ","Ẍ":"ẍ","Ẏ":"ẏ","Ẑ":"ẑ","Ẓ":"ẓ","Ẕ":"ẕ","ẖ":"ẖ","ẗ":"ẗ","ẘ":"ẘ","ẙ":"ẙ","ẚ":"aʾ","ẛ":"ṡ","ẞ":"ss","Ạ":"ạ","Ả":"ả","Ấ":"ấ","Ầ":"ầ","Ẩ":"ẩ","Ẫ":"ẫ","Ậ":"ậ","Ắ":"ắ","Ằ":"ằ","Ẳ":"ẳ","Ẵ":"ẵ","Ặ":"ặ","Ẹ":"ẹ","Ẻ":"ẻ","Ẽ":"ẽ","Ế":"ế","Ề":"ề","Ể":"ể","Ễ":"ễ","Ệ":"ệ","Ỉ":"ỉ","Ị":"ị","Ọ":"ọ","Ỏ":"ỏ","Ố":"ố","Ồ":"ồ","Ổ":"ổ","Ỗ":"ỗ","Ộ":"ộ","Ớ":"ớ","Ờ":"ờ","Ở":"ở","Ỡ":"ỡ","Ợ":"ợ","Ụ":"ụ","Ủ":"ủ","Ứ":"ứ","Ừ":"ừ","Ử":"ử","Ữ":"ữ","Ự":"ự","Ỳ":"ỳ","Ỵ":"ỵ","Ỷ":"ỷ","Ỹ":"ỹ","Ỻ":"ỻ","Ỽ":"ỽ","Ỿ":"ỿ","Ἀ":"ἀ","Ἁ":"ἁ","Ἂ":"ἂ","Ἃ":"ἃ","Ἄ":"ἄ","Ἅ":"ἅ","Ἆ":"ἆ","Ἇ":"ἇ","Ἐ":"ἐ","Ἑ":"ἑ","Ἒ":"ἒ","Ἓ":"ἓ","Ἔ":"ἔ","Ἕ":"ἕ","Ἠ":"ἠ","Ἡ":"ἡ","Ἢ":"ἢ","Ἣ":"ἣ","Ἤ":"ἤ","Ἥ":"ἥ","Ἦ":"ἦ","Ἧ":"ἧ","Ἰ":"ἰ","Ἱ":"ἱ","Ἲ":"ἲ","Ἳ":"ἳ","Ἴ":"ἴ","Ἵ":"ἵ","Ἶ":"ἶ","Ἷ":"ἷ","Ὀ":"ὀ","Ὁ":"ὁ","Ὂ":"ὂ","Ὃ":"ὃ","Ὄ":"ὄ","Ὅ":"ὅ","ὐ":"ὐ","ὒ":"ὒ","ὔ":"ὔ","ὖ":"ὖ","Ὑ":"ὑ","Ὓ":"ὓ","Ὕ":"ὕ","Ὗ":"ὗ","Ὠ":"ὠ","Ὡ":"ὡ","Ὢ":"ὢ","Ὣ":"ὣ","Ὤ":"ὤ","Ὥ":"ὥ","Ὦ":"ὦ","Ὧ":"ὧ","ᾀ":"ἀι","ᾁ":"ἁι","ᾂ":"ἂι","ᾃ":"ἃι","ᾄ":"ἄι","ᾅ":"ἅι","ᾆ":"ἆι","ᾇ":"ἇι","ᾈ":"ἀι","ᾉ":"ἁι","ᾊ":"ἂι","ᾋ":"ἃι","ᾌ":"ἄι","ᾍ":"ἅι","ᾎ":"ἆι","ᾏ":"ἇι","ᾐ":"ἠι","ᾑ":"ἡι","ᾒ":"ἢι","ᾓ":"ἣι","ᾔ":"ἤι","ᾕ":"ἥι","ᾖ":"ἦι","ᾗ":"ἧι","ᾘ":"ἠι","ᾙ":"ἡι","ᾚ":"ἢι","ᾛ":"ἣι","ᾜ":"ἤι","ᾝ":"ἥι","ᾞ":"ἦι","ᾟ":"ἧι","ᾠ":"ὠι","ᾡ":"ὡι","ᾢ":"ὢι","ᾣ":"ὣι","ᾤ":"ὤι","ᾥ":"ὥι","ᾦ":"ὦι","ᾧ":"ὧι","ᾨ":"ὠι","ᾩ":"ὡι","ᾪ":"ὢι","ᾫ":"ὣι","ᾬ":"ὤι","ᾭ":"ὥι","ᾮ":"ὦι","ᾯ":"ὧι","ᾲ":"ὰι","ᾳ":"αι","ᾴ":"άι","ᾶ":"ᾶ","ᾷ":"ᾶι","Ᾰ":"ᾰ","Ᾱ":"ᾱ","Ὰ":"ὰ","Ά":"ά","ᾼ":"αι","ι":"ι","ῂ":"ὴι","ῃ":"ηι","ῄ":"ήι","ῆ":"ῆ","ῇ":"ῆι","Ὲ":"ὲ","Έ":"έ","Ὴ":"ὴ","Ή":"ή","ῌ":"ηι","ῒ":"ῒ","ΐ":"ΐ","ῖ":"ῖ","ῗ":"ῗ","Ῐ":"ῐ","Ῑ":"ῑ","Ὶ":"ὶ","Ί":"ί","ῢ":"ῢ","ΰ":"ΰ","ῤ":"ῤ","ῦ":"ῦ","ῧ":"ῧ","Ῠ":"ῠ","Ῡ":"ῡ","Ὺ":"ὺ","Ύ":"ύ","Ῥ":"ῥ","ῲ":"ὼι","ῳ":"ωι","ῴ":"ώι","ῶ":"ῶ","ῷ":"ῶι","Ὸ":"ὸ","Ό":"ό","Ὼ":"ὼ","Ώ":"ώ","ῼ":"ωι","Ω":"ω","K":"k","Å":"å","Ⅎ":"ⅎ","Ⅰ":"ⅰ","Ⅱ":"ⅱ","Ⅲ":"ⅲ","Ⅳ":"ⅳ","Ⅴ":"ⅴ","Ⅵ":"ⅵ","Ⅶ":"ⅶ","Ⅷ":"ⅷ","Ⅸ":"ⅸ","Ⅹ":"ⅹ","Ⅺ":"ⅺ","Ⅻ":"ⅻ","Ⅼ":"ⅼ","Ⅽ":"ⅽ","Ⅾ":"ⅾ","Ⅿ":"ⅿ","Ↄ":"ↄ","Ⓐ":"ⓐ","Ⓑ":"ⓑ","Ⓒ":"ⓒ","Ⓓ":"ⓓ","Ⓔ":"ⓔ","Ⓕ":"ⓕ","Ⓖ":"ⓖ","Ⓗ":"ⓗ","Ⓘ":"ⓘ","Ⓙ":"ⓙ","Ⓚ":"ⓚ","Ⓛ":"ⓛ","Ⓜ":"ⓜ","Ⓝ":"ⓝ","Ⓞ":"ⓞ","Ⓟ":"ⓟ","Ⓠ":"ⓠ","Ⓡ":"ⓡ","Ⓢ":"ⓢ","Ⓣ":"ⓣ","Ⓤ":"ⓤ","Ⓥ":"ⓥ","Ⓦ":"ⓦ","Ⓧ":"ⓧ","Ⓨ":"ⓨ","Ⓩ":"ⓩ","Ⰰ":"ⰰ","Ⰱ":"ⰱ","Ⰲ":"ⰲ","Ⰳ":"ⰳ","Ⰴ":"ⰴ","Ⰵ":"ⰵ","Ⰶ":"ⰶ","Ⰷ":"ⰷ","Ⰸ":"ⰸ","Ⰹ":"ⰹ","Ⰺ":"ⰺ","Ⰻ":"ⰻ","Ⰼ":"ⰼ","Ⰽ":"ⰽ","Ⰾ":"ⰾ","Ⰿ":"ⰿ","Ⱀ":"ⱀ","Ⱁ":"ⱁ","Ⱂ":"ⱂ","Ⱃ":"ⱃ","Ⱄ":"ⱄ","Ⱅ":"ⱅ","Ⱆ":"ⱆ","Ⱇ":"ⱇ","Ⱈ":"ⱈ","Ⱉ":"ⱉ","Ⱊ":"ⱊ","Ⱋ":"ⱋ","Ⱌ":"ⱌ","Ⱍ":"ⱍ","Ⱎ":"ⱎ","Ⱏ":"ⱏ","Ⱐ":"ⱐ","Ⱑ":"ⱑ","Ⱒ":"ⱒ","Ⱓ":"ⱓ","Ⱔ":"ⱔ","Ⱕ":"ⱕ","Ⱖ":"ⱖ","Ⱗ":"ⱗ","Ⱘ":"ⱘ","Ⱙ":"ⱙ","Ⱚ":"ⱚ","Ⱛ":"ⱛ","Ⱜ":"ⱜ","Ⱝ":"ⱝ","Ⱞ":"ⱞ","Ⱟ":"ⱟ","Ⱡ":"ⱡ","Ɫ":"ɫ","Ᵽ":"ᵽ","Ɽ":"ɽ","Ⱨ":"ⱨ","Ⱪ":"ⱪ","Ⱬ":"ⱬ","Ɑ":"ɑ","Ɱ":"ɱ","Ɐ":"ɐ","Ɒ":"ɒ","Ⱳ":"ⱳ","Ⱶ":"ⱶ","Ȿ":"ȿ","Ɀ":"ɀ","Ⲁ":"ⲁ","Ⲃ":"ⲃ","Ⲅ":"ⲅ","Ⲇ":"ⲇ","Ⲉ":"ⲉ","Ⲋ":"ⲋ","Ⲍ":"ⲍ","Ⲏ":"ⲏ","Ⲑ":"ⲑ","Ⲓ":"ⲓ","Ⲕ":"ⲕ","Ⲗ":"ⲗ","Ⲙ":"ⲙ","Ⲛ":"ⲛ","Ⲝ":"ⲝ","Ⲟ":"ⲟ","Ⲡ":"ⲡ","Ⲣ":"ⲣ","Ⲥ":"ⲥ","Ⲧ":"ⲧ","Ⲩ":"ⲩ","Ⲫ":"ⲫ","Ⲭ":"ⲭ","Ⲯ":"ⲯ","Ⲱ":"ⲱ","Ⲳ":"ⲳ","Ⲵ":"ⲵ","Ⲷ":"ⲷ","Ⲹ":"ⲹ","Ⲻ":"ⲻ","Ⲽ":"ⲽ","Ⲿ":"ⲿ","Ⳁ":"ⳁ","Ⳃ":"ⳃ","Ⳅ":"ⳅ","Ⳇ":"ⳇ","Ⳉ":"ⳉ","Ⳋ":"ⳋ","Ⳍ":"ⳍ","Ⳏ":"ⳏ","Ⳑ":"ⳑ","Ⳓ":"ⳓ","Ⳕ":"ⳕ","Ⳗ":"ⳗ","Ⳙ":"ⳙ","Ⳛ":"ⳛ","Ⳝ":"ⳝ","Ⳟ":"ⳟ","Ⳡ":"ⳡ","Ⳣ":"ⳣ","Ⳬ":"ⳬ","Ⳮ":"ⳮ","Ⳳ":"ⳳ","Ꙁ":"ꙁ","Ꙃ":"ꙃ","Ꙅ":"ꙅ","Ꙇ":"ꙇ","Ꙉ":"ꙉ","Ꙋ":"ꙋ","Ꙍ":"ꙍ","Ꙏ":"ꙏ","Ꙑ":"ꙑ","Ꙓ":"ꙓ","Ꙕ":"ꙕ","Ꙗ":"ꙗ","Ꙙ":"ꙙ","Ꙛ":"ꙛ","Ꙝ":"ꙝ","Ꙟ":"ꙟ","Ꙡ":"ꙡ","Ꙣ":"ꙣ","Ꙥ":"ꙥ","Ꙧ":"ꙧ","Ꙩ":"ꙩ","Ꙫ":"ꙫ","Ꙭ":"ꙭ","Ꚁ":"ꚁ","Ꚃ":"ꚃ","Ꚅ":"ꚅ","Ꚇ":"ꚇ","Ꚉ":"ꚉ","Ꚋ":"ꚋ","Ꚍ":"ꚍ","Ꚏ":"ꚏ","Ꚑ":"ꚑ","Ꚓ":"ꚓ","Ꚕ":"ꚕ","Ꚗ":"ꚗ","Ꚙ":"ꚙ","Ꚛ":"ꚛ","Ꜣ":"ꜣ","Ꜥ":"ꜥ","Ꜧ":"ꜧ","Ꜩ":"ꜩ","Ꜫ":"ꜫ","Ꜭ":"ꜭ","Ꜯ":"ꜯ","Ꜳ":"ꜳ","Ꜵ":"ꜵ","Ꜷ":"ꜷ","Ꜹ":"ꜹ","Ꜻ":"ꜻ","Ꜽ":"ꜽ","Ꜿ":"ꜿ","Ꝁ":"ꝁ","Ꝃ":"ꝃ","Ꝅ":"ꝅ","Ꝇ":"ꝇ","Ꝉ":"ꝉ","Ꝋ":"ꝋ","Ꝍ":"ꝍ","Ꝏ":"ꝏ","Ꝑ":"ꝑ","Ꝓ":"ꝓ","Ꝕ":"ꝕ","Ꝗ":"ꝗ","Ꝙ":"ꝙ","Ꝛ":"ꝛ","Ꝝ":"ꝝ","Ꝟ":"ꝟ","Ꝡ":"ꝡ","Ꝣ":"ꝣ","Ꝥ":"ꝥ","Ꝧ":"ꝧ","Ꝩ":"ꝩ","Ꝫ":"ꝫ","Ꝭ":"ꝭ","Ꝯ":"ꝯ","Ꝺ":"ꝺ","Ꝼ":"ꝼ","Ᵹ":"ᵹ","Ꝿ":"ꝿ","Ꞁ":"ꞁ","Ꞃ":"ꞃ","Ꞅ":"ꞅ","Ꞇ":"ꞇ","Ꞌ":"ꞌ","Ɥ":"ɥ","Ꞑ":"ꞑ","Ꞓ":"ꞓ","Ꞗ":"ꞗ","Ꞙ":"ꞙ","Ꞛ":"ꞛ","Ꞝ":"ꞝ","Ꞟ":"ꞟ","Ꞡ":"ꞡ","Ꞣ":"ꞣ","Ꞥ":"ꞥ","Ꞧ":"ꞧ","Ꞩ":"ꞩ","Ɦ":"ɦ","Ɜ":"ɜ","Ɡ":"ɡ","Ɬ":"ɬ","Ɪ":"ɪ","Ʞ":"ʞ","Ʇ":"ʇ","Ʝ":"ʝ","Ꭓ":"ꭓ","Ꞵ":"ꞵ","Ꞷ":"ꞷ","Ꞹ":"ꞹ","Ꞻ":"ꞻ","Ꞽ":"ꞽ","Ꞿ":"ꞿ","Ꟁ":"ꟁ","Ꟃ":"ꟃ","Ꞔ":"ꞔ","Ʂ":"ʂ","Ᶎ":"ᶎ","Ꟈ":"ꟈ","Ꟊ":"ꟊ","Ɤ":"ɤ","Ꟍ":"ꟍ","Ꟑ":"ꟑ","Ꟗ":"ꟗ","Ꟙ":"ꟙ","Ꟛ":"ꟛ","Ƛ":"ƛ","Ꟶ":"ꟶ","ꭰ":"Ꭰ","ꭱ":"Ꭱ","ꭲ":"Ꭲ","ꭳ":"Ꭳ","ꭴ":"Ꭴ","ꭵ":"Ꭵ","ꭶ":"Ꭶ","ꭷ":"Ꭷ","ꭸ":"Ꭸ","ꭹ":"Ꭹ","ꭺ":"Ꭺ","ꭻ":"Ꭻ","ꭼ":"Ꭼ","ꭽ":"Ꭽ","ꭾ":"Ꭾ","ꭿ":"Ꭿ","ꮀ":"Ꮀ","ꮁ":"Ꮁ","ꮂ":"Ꮂ","ꮃ":"Ꮃ","ꮄ":"Ꮄ","ꮅ":"Ꮅ","ꮆ":"Ꮆ","ꮇ":"Ꮇ","ꮈ":"Ꮈ","ꮉ":"Ꮉ","ꮊ":"Ꮊ","ꮋ":"Ꮋ","ꮌ":"Ꮌ","ꮍ":"Ꮍ","ꮎ":"Ꮎ","ꮏ":"Ꮏ","ꮐ":"Ꮐ","ꮑ":"Ꮑ","ꮒ":"Ꮒ","ꮓ":"Ꮓ","ꮔ":"Ꮔ","ꮕ":"Ꮕ","ꮖ":"Ꮖ","ꮗ":"Ꮗ","ꮘ":"Ꮘ","ꮙ":"Ꮙ","ꮚ":"Ꮚ","ꮛ":"Ꮛ","ꮜ":"Ꮜ","ꮝ":"Ꮝ","ꮞ":"Ꮞ","ꮟ":"Ꮟ","ꮠ":"Ꮠ","ꮡ":"Ꮡ","ꮢ":"Ꮢ","ꮣ":"Ꮣ","ꮤ":"Ꮤ","ꮥ":"Ꮥ","ꮦ":"Ꮦ","ꮧ":"Ꮧ","ꮨ":"Ꮨ","ꮩ":"Ꮩ","ꮪ":"Ꮪ","ꮫ":"Ꮫ","ꮬ":"Ꮬ","ꮭ":"Ꮭ","ꮮ":"Ꮮ","ꮯ":"Ꮯ","ꮰ":"Ꮰ","ꮱ":"Ꮱ","ꮲ":"Ꮲ","ꮳ":"Ꮳ","ꮴ":"Ꮴ","ꮵ":"Ꮵ","ꮶ":"Ꮶ","ꮷ":"Ꮷ","ꮸ":"Ꮸ","ꮹ":"Ꮹ","ꮺ":"Ꮺ","ꮻ":"Ꮻ","ꮼ":"Ꮼ","ꮽ":"Ꮽ","ꮾ":"Ꮾ","ꮿ":"Ꮿ","ﬀ":"ff","ﬁ":"fi","ﬂ":"fl","ﬃ":"ffi","ﬄ":"ffl","ﬅ":"st","ﬆ":"st","ﬓ":"մն","ﬔ":"մե","ﬕ":"մի","ﬖ":"վն","ﬗ":"մխ","Ａ":"ａ","Ｂ":"ｂ","Ｃ":"ｃ","Ｄ":"ｄ","Ｅ":"ｅ","Ｆ":"ｆ","Ｇ":"ｇ","Ｈ":"ｈ","Ｉ":"ｉ","Ｊ":"ｊ","Ｋ":"ｋ","Ｌ":"ｌ","Ｍ":"ｍ","Ｎ":"ｎ","Ｏ":"ｏ","Ｐ":"ｐ","Ｑ":"ｑ","Ｒ":"ｒ","Ｓ":"ｓ","Ｔ":"ｔ","Ｕ":"ｕ","Ｖ":"ｖ","Ｗ":"ｗ","Ｘ":"ｘ","Ｙ":"ｙ","Ｚ":"ｚ","𐐀":"𐐨","𐐁":"𐐩","𐐂":"𐐪","𐐃":"𐐫","𐐄":"𐐬","𐐅":"𐐭","𐐆":"𐐮","𐐇":"𐐯","𐐈":"𐐰","𐐉":"𐐱","𐐊":"𐐲","𐐋":"𐐳","𐐌":"𐐴","𐐍":"𐐵","𐐎":"𐐶","𐐏":"𐐷","𐐐":"𐐸","𐐑":"𐐹","𐐒":"𐐺","𐐓":"𐐻","𐐔":"𐐼","𐐕":"𐐽","𐐖":"𐐾","𐐗":"𐐿","𐐘":"𐑀","𐐙":"𐑁","𐐚":"𐑂","𐐛":"𐑃","𐐜":"𐑄","𐐝":"𐑅","𐐞":"𐑆","𐐟":"𐑇","𐐠":"𐑈","𐐡":"𐑉","𐐢":"𐑊","𐐣":"𐑋","𐐤":"𐑌","𐐥":"𐑍","𐐦":"𐑎","𐐧":"𐑏","𐒰":"𐓘","𐒱":"𐓙","𐒲":"𐓚","𐒳":"𐓛","𐒴":"𐓜","𐒵":"𐓝","𐒶":"𐓞","𐒷":"𐓟","𐒸":"𐓠","𐒹":"𐓡","𐒺":"𐓢","𐒻":"𐓣","𐒼":"𐓤","𐒽":"𐓥","𐒾":"𐓦","𐒿":"𐓧","𐓀":"𐓨","𐓁":"𐓩","𐓂":"𐓪","𐓃":"𐓫","𐓄":"𐓬","𐓅":"𐓭","𐓆":"𐓮","𐓇":"𐓯","𐓈":"𐓰","𐓉":"𐓱","𐓊":"𐓲","𐓋":"𐓳","𐓌":"𐓴","𐓍":"𐓵","𐓎":"𐓶","𐓏":"𐓷","𐓐":"𐓸","𐓑":"𐓹","𐓒":"𐓺","𐓓":"𐓻","𐕰":"𐖗","𐕱":"𐖘","𐕲":"𐖙","𐕳":"𐖚","𐕴":"𐖛","𐕵":"𐖜","𐕶":"𐖝","𐕷":"𐖞","𐕸":"𐖟","𐕹":"𐖠","𐕺":"𐖡","𐕼":"𐖣","𐕽":"𐖤","𐕾":"𐖥","𐕿":"𐖦","𐖀":"𐖧","𐖁":"𐖨","𐖂":"𐖩","𐖃":"𐖪","𐖄":"𐖫","𐖅":"𐖬","𐖆":"𐖭","𐖇":"𐖮","𐖈":"𐖯","𐖉":"𐖰","𐖊":"𐖱","𐖌":"𐖳","𐖍":"𐖴","𐖎":"𐖵","𐖏":"𐖶","𐖐":"𐖷","𐖑":"𐖸","𐖒":"𐖹","𐖔":"𐖻","𐖕":"𐖼","𐲀":"𐳀","𐲁":"𐳁","𐲂":"𐳂","𐲃":"𐳃","𐲄":"𐳄","𐲅":"𐳅","𐲆":"𐳆","𐲇":"𐳇","𐲈":"𐳈","𐲉":"𐳉","𐲊":"𐳊","𐲋":"𐳋","𐲌":"𐳌","𐲍":"𐳍","𐲎":"𐳎","𐲏":"𐳏","𐲐":"𐳐","𐲑":"𐳑","𐲒":"𐳒","𐲓":"𐳓","𐲔":"𐳔","𐲕":"𐳕","𐲖":"𐳖","𐲗":"𐳗","𐲘":"𐳘","𐲙":"𐳙","𐲚":"𐳚","𐲛":"𐳛","𐲜":"𐳜","𐲝":"𐳝","𐲞":"𐳞","𐲟":"𐳟","𐲠":"𐳠","𐲡":"𐳡","𐲢":"𐳢","𐲣":"𐳣","𐲤":"𐳤","𐲥":"𐳥","𐲦":"𐳦","𐲧":"𐳧","𐲨":"𐳨","𐲩":"𐳩","𐲪":"𐳪","𐲫":"𐳫","𐲬":"𐳬","𐲭":"𐳭","𐲮":"𐳮","𐲯":"𐳯","𐲰":"𐳰","𐲱":"𐳱","𐲲":"𐳲","𐵐":"𐵰","𐵑":"𐵱","𐵒":"𐵲","𐵓":"𐵳","𐵔":"𐵴","𐵕":"𐵵","𐵖":"𐵶","𐵗":"𐵷","𐵘":"𐵸","𐵙":"𐵹","𐵚":"𐵺","𐵛":"𐵻","𐵜":"𐵼","𐵝":"𐵽","𐵞":"𐵾","𐵟":"𐵿","𐵠":"𐶀","𐵡":"𐶁","𐵢":"𐶂","𐵣":"𐶃","𐵤":"𐶄","𐵥":"𐶅","𑢠":"𑣀","𑢡":"𑣁","𑢢":"𑣂","𑢣":"𑣃","𑢤":"𑣄","𑢥":"𑣅","𑢦":"𑣆","𑢧":"𑣇","𑢨":"𑣈","𑢩":"𑣉","𑢪":"𑣊","𑢫":"𑣋","𑢬":"𑣌","𑢭":"𑣍","𑢮":"𑣎","𑢯":"𑣏","𑢰":"𑣐","𑢱":"𑣑","𑢲":"𑣒","𑢳":"𑣓","𑢴":"𑣔","𑢵":"𑣕","𑢶":"𑣖","𑢷":"𑣗","𑢸":"𑣘","𑢹":"𑣙","𑢺":"𑣚","𑢻":"𑣛","𑢼":"𑣜","𑢽":"𑣝","𑢾":"𑣞","𑢿":"𑣟","𖹀":"𖹠","𖹁":"𖹡","𖹂":"𖹢","𖹃":"𖹣","𖹄":"𖹤","𖹅":"𖹥","𖹆":"𖹦","𖹇":"𖹧","𖹈":"𖹨","𖹉":"𖹩","𖹊":"𖹪","𖹋":"𖹫","𖹌":"𖹬","𖹍":"𖹭","𖹎":"𖹮","𖹏":"𖹯","𖹐":"𖹰","𖹑":"𖹱","𖹒":"𖹲","𖹓":"𖹳","𖹔":"𖹴","𖹕":"𖹵","𖹖":"𖹶","𖹗":"𖹷","𖹘":"𖹸","𖹙":"𖹹","𖹚":"𖹺","𖹛":"𖹻","𖹜":"𖹼","𖹝":"𖹽","𖹞":"𖹾","𖹟":"𖹿","𞤀":"𞤢","𞤁":"𞤣","𞤂":"𞤤","𞤃":"𞤥","𞤄":"𞤦","𞤅":"𞤧","𞤆":"𞤨","𞤇":"𞤩","𞤈":"𞤪","𞤉":"𞤫","𞤊":"𞤬","𞤋":"𞤭","𞤌":"𞤮","𞤍":"𞤯","𞤎":"𞤰","𞤏":"𞤱","𞤐":"𞤲","𞤑":"𞤳","𞤒":"𞤴","𞤓":"𞤵","𞤔":"𞤶","𞤕":"𞤷","𞤖":"𞤸","𞤗":"𞤹","𞤘":"𞤺","𞤙":"𞤻","𞤚":"𞤼","𞤛":"𞤽","𞤜":"𞤾","𞤝":"𞤿","𞤞":"𞥀","𞤟":"𞥁","𞤠":"𞥂","𞤡":"𞥃"};
  const foldWidth=new Set("ßİŉǰΐΰևẖẗẘẙẚẞὐὒὔὖᾀᾁᾂᾃᾄᾅᾆᾇᾈᾉᾊᾋᾌᾍᾎᾏᾐᾑᾒᾓᾔᾕᾖᾗᾘᾙᾚᾛᾜᾝᾞᾟᾠᾡᾢᾣᾤᾥᾦᾧᾨᾩᾪᾫᾬᾭᾮᾯᾲᾳᾴᾶᾷᾼῂῃῄῆῇῌῒΐῖῗῢΰῤῦῧῲῳῴῶῷῼﬀﬁﬂﬃﬄﬅﬆﬓﬔﬕﬖﬗ");

  const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
  const ascii=/^[\x00-\x7f]*$/;
  const runs=/[\x00-\x7f]+|[^\x00-\x7f]+/gu;
  const parts=/[\x00-\x7f]+|[^\x00-\x7f]/gu;
  const markStart=/^[\p{M}\u1160-\u11ff\ua960-\ua97f\ud7b0-\ud7ff]/u;
  const tail=/[^\p{M}]\p{M}*$/u;
  const pause=()=>new Promise(resolve=>setTimeout(resolve,0));
  const clock=()=>typeof performance==='object'?performance.now():Date.now();

  function folded(value) {
    return value.replace(parts,part=>ascii.test(part)?part.toLowerCase():(extra[part] || part));
  }
  function normalize(text) {
    if(typeof text!=='string')throw new TypeError('Find text must be a string');
    text=text.replace(/\r\n/g,'\n');
    if(ascii.test(text))return text.toLowerCase();
    return folded(text.normalize('NFKC')).normalize('NFKC');
  }
  class Numbers {
    constructor(width){this.width=width;this.used=0;this.data=new Uint32Array(64);}
    push(...values) {
      if(this.used+values.length>this.data.length){const next=new Uint32Array(this.data.length*2);next.set(this.data);this.data=next;}
      this.data.set(values,this.used);this.used+=values.length;
    }
    get length(){return this.used/this.width;}
    get(index,field){return this.data[index*this.width+field];}
  }
  class Spans {
    constructor(values){this.values=values;this.length=values.length;}
    at(index) {
      if(index<0)index+=this.length;
      if(index<0 || index>=this.length)return undefined;
      return {start:this.values.get(index,0),end:this.values.get(index,1)};
    }
    *[Symbol.iterator](){for(let i=0;i<this.length;i++)yield this.at(i);}
  }
  function unit(text,start,normalized,direct=false) {
    if(normalized===undefined)normalized=normalize(text);
    const single=value=>value.length>0 && value.length===(value.codePointAt(0)>0xffff?2:1);
    return {text,start,end:start+text.length,normalized,
      direct:direct || text===normalized || (single(text) && single(normalized) && text.length===normalized.length)};
  }
  function* chunks(text) {
    // Large unchanged Unicode runs (e.g. CJK output) stay runs, not millions of
    // Intl.Segmenter results. Changed chunks are segmented in bounded slices.
    for(const match of text.matchAll(runs)) {
      const run=match[0],base=match.index;
      if(ascii.test(run)) {
        let start=0;
        for(let at=run.indexOf('\r\n');at>=0;at=run.indexOf('\r\n',start)) {
          if(at>start)yield unit(run.slice(start,at),base+start,run.slice(start,at).toLowerCase(),true);
          yield unit('\r\n',base+at,'\n');start=at+2;
        }
        const rest=run.slice(start);
        if(rest.length>1)yield unit(rest.slice(0,-1),base+start,rest.slice(0,-1).toLowerCase(),true);
        if(rest.length)yield unit(rest.slice(-1),base+run.length-1,rest.slice(-1).toLowerCase(),true);
        continue;
      }
      for(let start=0;start<run.length;) {
        let end=Math.min(run.length,start+4096);
        if(end<run.length && /[\uD800-\uDBFF]/.test(run[end-1]))--end;
        const value=run.slice(start,end),nfkc=value.normalize('NFKC'),lower=folded(nfkc),normal=lower.normalize('NFKC');
        const direct=normal===value || (nfkc===value && lower===normal &&
          !/[\p{M}]/u.test(value) && !Array.from(value).some(char=>foldWidth.has(char)));
        if(direct) {
          // Keep the final normalization cluster available for a following mark
          // or compatibility Hangul jamo across a source/chunk boundary.
          const last=tail.exec(value),cut=last?last.index:0;
          if(cut)yield unit(value.slice(0,cut),base+start,normal.slice(0,cut),true);
          yield unit(value.slice(cut),base+start+cut,normal.slice(cut),true);
        } else {
          for(const piece of segmenter.segment(value))yield unit(piece.segment,base+start+piece.index);
        }
        start=end;
      }
    }
  }
  function* mappedUnits(text) {
    let pending=null;
    for(const next of chunks(text)) {
      if(pending && markStart.test(next.normalized)) {
        const combined=normalize(pending.text+next.text);
        if(combined!==pending.normalized+next.normalized) {
          pending=unit(pending.text+next.text,pending.start,combined);continue;
        }
      }
      if(pending)yield pending;
      pending=next;
    }
    if(pending)yield pending;
  }
  class Mapping {
    constructor(){this.special=new Numbers(4);this.chunks=[];this.pending=[];this.pendingChars=0;this.length=0;}
    append(piece) {
      if(!piece.direct)this.special.push(this.length,this.length+piece.normalized.length,piece.start,piece.end);
      this.length+=piece.normalized.length;this.pending.push(piece.normalized);this.pendingChars+=piece.normalized.length;
      if(this.pendingChars>=16384)this.flush();
    }
    flush(){if(this.pending.length)this.chunks.push(this.pending.join(''));this.pending=[];this.pendingChars=0;}
    finish(){this.flush();this.text=this.chunks.join('');this.chunks=[];return this;}
    offset(position,end=false) {
      let left=0,right=this.special.length;
      while(left<right){const mid=(left+right)>>>1;
        if(this.special.get(mid,0)<position || (!end && this.special.get(mid,0)===position))left=mid+1;else right=mid;}
      const index=left-1;
      if(index<0)return position;
      const normalizedEnd=this.special.get(index,1);
      if(position<normalizedEnd || (end && position===normalizedEnd))return this.special.get(index,end?3:2);
      return position+this.special.get(index,3)-normalizedEnd;
    }
  }
  function mapping(text) {
    const result=new Mapping();for(const piece of mappedUnits(text))result.append(piece);return result.finish();
  }
  async function mappingAsync(text,valid) {
    const result=new Mapping();let since=clock(),seen=0;
    for(const piece of mappedUnits(text)) {
      if(!valid())return null;
      result.append(piece);seen+=piece.text.length;
      if(seen>=16384 && clock()-since>=12){await pause();if(!valid())return null;since=clock();seen=0;}
    }
    return result.finish();
  }
  function* occurrences(mapped,needle) {
    let from=0,previousStart=-1,previousEnd=-1;
    while(from<=mapped.text.length-needle.length) {
      const at=mapped.text.indexOf(needle,from);if(at<0)return;
      const start=mapped.offset(at),end=mapped.offset(at+needle.length,true);
      if(start!==previousStart || end!==previousEnd){yield {start,end};previousStart=start;previousEnd=end;}
      from=at+needle.length;
    }
  }
  function sgrProjection(text) {
    const parts=[],positions=[],removed=[];let start=0,size=0,total=0;
    // Match exact lower-case SGR on the supplied original, never on folded text.
    for(const token of text.matchAll(/\x1b\[[0-9;]*m/g)) {
      const part=text.slice(start,token.index);parts.push(part);size+=part.length;
      total+=token[0].length;positions.push(size);removed.push(total);start=token.index+token[0].length;
    }
    if(!positions.length)return null;
    parts.push(text.slice(start));
    function offset(position,end=false) {
      let left=0,right=positions.length;
      while(left<right){const mid=(left+right)>>>1;
        if(positions[mid]<position || (!end && positions[mid]===position))left=mid+1;else right=mid;}
      return position+(left?removed[left-1]:0);
    }
    return {text:parts.join(''),offset};
  }
  const mergeMarkupSpans=spans=>{const result=[];
      for(const span of spans.sort((a,b)=>a[0]-b[0] || a[1]-b[1])){
        const previous=result.at(-1);
        if(previous && span[0]<=previous[1])previous[1]=Math.max(previous[1],span[1]);
        else result.push([...span]);
      }return result;
    };
  function markupRegions(text) {
    let blocked=[],fence=null,base=0;
    for(const line of text.match(/[^\n]*(?:\n|$)/g) || []){
      let body=line,container;
      while((container=/^ {0,3}(?:>[ \t]?|(?:[-+*]|[0-9]+[.)])[ \t])/.exec(body)))body=body.slice(container[0].length);
      const token=/^[ \t]*(`{3,}|~{3,})([^\r\n]*)/.exec(body);
      if(fence!==null){
        blocked.push([base,base+line.length]);
        if(token && token[1][0]===fence[0] && token[1].length>=fence.length && !token[2].trim())fence=null;
      }else if(token){blocked.push([base,base+line.length]);fence=token[1];}
      else{
        let indent=0;
        for(const char of body){if(char===' ')++indent;else if(char==='\t')indent+=4-indent%4;else break;}
        if(indent>=4)blocked.push([base,base+line.length]);
      }
      base+=line.length;
    }
    const inside=position=>{let left=0,right=blocked.length;
      while(left<right){const mid=(left+right)>>>1;if(blocked[mid][0]<=position)left=mid+1;else right=mid;}
      return left>0 && position<blocked[left-1][1];
    };
    // Equal backtick runs can span lines; unfinished runs keep their line literal.
    const nonInline=blocked.slice(),inline=[];
    const ticks=Array.from(text.matchAll(/`+/g)).filter(token=>!inside(token.index));
    const following=new Map(),latest=new Map();
    for(let index=ticks.length-1;index>=0;--index){const size=ticks[index][0].length;
      if(latest.has(size))following.set(index,latest.get(size));latest.set(size,index);}
    for(let index=0;index<ticks.length;){const token=ticks[index];
      if(following.has(index)){const end=following.get(index),right=ticks[end].index+ticks[end][0].length;
        blocked.push([token.index,right]);inline.push([token.index,right,token[0].length]);index=end+1;}
      else{const end=text.indexOf('\n',token.index+token[0].length),span=[token.index,end<0?text.length:end];
        blocked.push(span);nonInline.push(span);++index;}
    }
    blocked=mergeMarkupSpans(blocked);
    const voidTags=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
    const html=[];let htmlUntil=0;
    for(const token of text.matchAll(/<!--|<!|<\?|<\/?[A-Za-z][\w:-]*(?=[\s/>])/g)){
      if(token.index<htmlUntil || inside(token.index))continue;
      const marker=token[0];let end=token.index+marker.length;
      if(marker==='<!--'){const close=text.indexOf('-->',end);end=close<0?text.length:close+3;}
      else{
        let quote=null;
        while(end<text.length){const char=text[end];
          if(quote){if(char===quote)quote=null;}
          else if(char==='"' || char==="'")quote=char;
          else if(char==='>'){++end;break;}
          ++end;
        }
        if(/^<[A-Za-z]/.test(marker)){
          const name=marker.slice(1).toLowerCase();
          if(!voidTags.has(name) && text.slice(end-2,end)!=='/>'){
            const close=new RegExp('<\\/?'+name+'(?=[\\s/>])[^>]*>','gi');close.lastIndex=end;
            let depth=1,tag,finished=false;
            while((tag=close.exec(text))){depth+=tag[0].startsWith('</')?-1:tag[0].endsWith('/>')?0:1;
              if(depth===0){end=close.lastIndex;finished=true;break;}}
            if(!finished)end=text.length;
          }
        }
      }
      let prefix=text.slice(text.lastIndexOf('\n',token.index-1)+1,token.index),container;
      while((container=/^ {0,3}(?:>[ \t]?|(?:[-+*]|[0-9]+[.)])[ \t])/.exec(prefix)))prefix=prefix.slice(container[0].length);
      if(!prefix.trim()){
        const blank=/\n[ \t\r]*\n/.exec(text.slice(token.index));
        end=Math.max(end,blank?token.index+blank.index+blank[0].length:text.length);
      }
      html.push([token.index,end]);htmlUntil=end;
    }
    blocked=mergeMarkupSpans([...blocked,...html]);
    return {blocked,inside,inline,hard:mergeMarkupSpans([...nonInline,...html])};
  }
  function strongDeletions(text,inside) {
    const deletions=[],word=char=>/[\p{L}\p{N}_]/u.test(char);
    for(const token of text.matchAll(/(?<![\\*])\*\*([^*`<>\\\r\n]+?)\*\*(?!\*)/g)){
      const left=token.index,right=left+token[0].length,payload=token[1];
      const before=left?Array.from(text.slice(Math.max(0,left-2),left)).at(-1):'';
      const after=right<text.length?String.fromCodePoint(text.codePointAt(right)):'';
      if(inside(left) || payload.trim()!==payload || (left && word(before)) || (right<text.length && word(after)))continue;
      deletions.push([left,left+2],[right-2,right]);
    }
    return deletions;
  }
  function balancedInlineEnd(text,start,opening,closing) {
    let depth=1,at=start+1;
    while(at<text.length && text[at]!=='\n') {
      const char=text[at];
      if(char==='\\'){at+=2;continue;}
      if(char===opening)++depth;
      else if(char===closing && --depth===0)return at+1;
      ++at;
    }
    return null;
  }
  function* linkCandidates(text,blocked,groups=false) {
    const scannerBlocks=mergeMarkupSpans([...blocked,...Array.from(text.matchAll(/\x1b\[[0-9;]*m/g),token=>[token.index,token.index+token[0].length])]);
    let cursor=0,begin;
    while((begin=text.indexOf('[',cursor))>=0) {
      let left=0,right=scannerBlocks.length;
      while(left<right){const mid=(left+right)>>>1;if(scannerBlocks[mid][0]<=begin)left=mid+1;else right=mid;}
      if(left && begin<scannerBlocks[left-1][1]){cursor=scannerBlocks[left-1][1];continue;}
      const labelEnd=balancedInlineEnd(text,begin,'[',']');
      let end=labelEnd!==null && text[labelEnd]==='('?balancedInlineEnd(text,labelEnd,'(',')'):labelEnd;
      if(groups && labelEnd!==null && text[labelEnd]===':'){
        const newline=text.indexOf('\n',labelEnd);end=newline<0?text.length:newline+1;
      }
      if(end===null){const newline=text.indexOf('\n',begin);cursor=newline<0?text.length:newline+1;
        if(groups)yield [begin,cursor];continue;}
      cursor=end;
      if(groups || (labelEnd!==null && end!==labelEnd))yield [begin,end];
    }
  }
  function linkDeletions(text,blocked) {
    const deletions=[];
    const pattern=/^\[([^\[\]\\`*_~<>&\x00-\x1f\x7f-\x9f\ufeff]{1,512})\]\(([Hh][Tt][Tt][Pp][Ss]:\/\/([A-Za-z0-9.-]{1,253})(?::([0-9]{1,5}))?(?:[/?#][^\s\\()\[\]<>`"'\x00-\x1f\x7f-\x9f\ufeff]{0,2048})?)\)$/u;
    const hostLabel=/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
    for(const [begin,end] of linkCandidates(text,blocked)) {
      if(begin && /[\\!\[]/.test(text[begin-1]))continue;
      const token=pattern.exec(text.slice(begin,end));
      if(!token)continue;
      const label=token[1],destination=token[2],host=token[3],port=token[4];
      let left=0,right=blocked.length;
      while(left<right){const mid=(left+right)>>>1;if(blocked[mid][0]<end)left=mid+1;else right=mid;}
      if((left && blocked[left-1][1]>begin) || label.trim()!==label || Array.from(destination).length>2048 || host.endsWith('.') || !/^[A-Za-z]/.test(host.split('.').at(-1)) ||
          host.split('.').some(part=>!hostLabel.test(part)) || (port!==undefined && Number(port)>65535))continue;
      const labelEnd=begin+1+label.length;
      deletions.push([begin,begin+1],[labelEnd,end]);
    }
    return deletions;
  }
  function codeDeletions(text,inline,hard) {
    // Labels/destinations, even unsupported links/images/references, stay raw.
    // Original inline pairs are not inferred from merged protection intervals.
    const excluded=mergeMarkupSpans([...hard,...linkCandidates(text,hard,true)]),deletions=[];
    for(const [begin,end,ticks] of inline) {
      let left=0,right=excluded.length;
      while(left<right){const mid=(left+right)>>>1;if(excluded[mid][0]<end)left=mid+1;else right=mid;}
      if(ticks!==1 || !/^(?:[A-Za-z][A-Za-z0-9_]*|[A-Za-z0-9]+(?: [A-Za-z0-9]+)+)(?![\s\S])/.test(text.slice(begin+1,end-1)) ||
          (begin && !/[ \t\r\n]/.test(text[begin-1])) || (end<text.length && !/[ \t\r\n]/.test(text[end])) ||
          (left && excluded[left-1][1]>begin))continue;
      deletions.push([begin,begin+1],[end-1,end]);
    }
    return deletions;
  }
  function inlineProjection(text,links=false,code=false) {
    if(code?!text.includes('`'):links?!text.includes(']('):!text.includes('**'))return null;
    const {blocked,inside,inline,hard}=markupRegions(text);
    const deletions=code?codeDeletions(text,inline,hard):[];
    if(code && !deletions.length)return null;
    if(links || code)for(const deletion of linkDeletions(text,blocked))deletions.push(deletion);
    if(links && !deletions.length)return null;
    for(const deletion of strongDeletions(text,inside))deletions.push(deletion);
    if(!deletions.length)return null;
    // Compose supported SGR removal before normalization, in raw coordinates.
    for(const token of text.matchAll(/\x1b\[[0-9;]*m/g))deletions.push([token.index,token.index+token[0].length]);
    const parts=[],positions=[],removed=[];let start=0,size=0,total=0;
    for(const [begin,end] of mergeMarkupSpans(deletions)){const part=text.slice(start,begin);parts.push(part);size+=part.length;
      total+=end-begin;positions.push(size);removed.push(total);start=end;}
    parts.push(text.slice(start));
    const offset=(position,end=false)=>{let left=0,right=positions.length;
      while(left<right){const mid=(left+right)>>>1;
        if(positions[mid]<position || (!end && positions[mid]===position))left=mid+1;else right=mid;}
      return position+(left?removed[left-1]:0);
    };
    return {text:parts.join(''),offset};
  }
  function strongProjection(text) {return inlineProjection(text);}
  function linkProjection(text) {return inlineProjection(text,true);}
  function codeProjection(text) {return inlineProjection(text,false,true);}
  function paragraphProjection(text) {
    const prefix=text.startsWith('Codex\n')?'Codex\n':'',body=text.slice(prefix.length);
    if(!/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*(?:\n[A-Za-z0-9]+(?: [A-Za-z0-9]+)*)+(?![\s\S])/.test(body))return null;
    // Same-length soft-LF substitution, without crossing the reader prelude.
    return {text:prefix+body.replace(/\n/g,' '),offset:position=>position};
  }
  function* projectedOccurrences(mapped,needle,projection) {
    if(!mapped || !projection)return;
    for(const hit of occurrences(mapped,needle))yield {
      start:projection.offset(hit.start),end:projection.offset(hit.end,true)};
  }
  function* unionOccurrences(raw,styled) {
    const before=(a,b)=>a.start<b.start || (a.start===b.start && a.end<=b.end);
    let first=raw.next(),second=styled.next(),previous=null;
    while(!first.done || !second.done) {
      const useFirst=second.done || (!first.done && before(first.value,second.value));
      const hit=useFirst?first.value:second.value;
      if(!previous || hit.start!==previous.start || hit.end!==previous.end){yield hit;previous=hit;}
      if(useFirst)first=raw.next();else second=styled.next();
    }
  }
  function spans(text,query,itemType=null) {
    const needle=normalize(query),values=new Numbers(2);
    if(needle) {
      const raw=mapping(text),projection=needle.includes('\x1b')?null:sgrProjection(text);
      const styled=projection?mapping(projection.text):null;
      const strong=itemType==='agentMessage' && !needle.includes('\x1b')?strongProjection(text):null;
      const plain=strong?mapping(strong.text):null;
      const links=itemType==='agentMessage' && !needle.includes('\x1b')?linkProjection(text):null;
      const labels=links?mapping(links.text):null;
      const code=itemType==='agentMessage' && !needle.includes('\x1b')?codeProjection(text):null;
      const identifiers=code?mapping(code.text):null;
      const paragraph=itemType==='agentMessage' && !needle.includes('\x1b')?paragraphProjection(text):null;
      const prose=paragraph?mapping(paragraph.text):null;
      const existing=unionOccurrences(occurrences(raw,needle),projectedOccurrences(styled,needle,projection));
      const emphasized=unionOccurrences(existing,projectedOccurrences(plain,needle,strong));
      const linked=unionOccurrences(emphasized,projectedOccurrences(labels,needle,links));
      const coded=unionOccurrences(linked,projectedOccurrences(identifiers,needle,code));
      for(const hit of unionOccurrences(coded,projectedOccurrences(prose,needle,paragraph)))values.push(hit.start,hit.end);
    }
    return new Spans(values);
  }
  async function spansAsync(text,query,valid=()=>true,itemType=null) {
    const needle=normalize(query),values=new Numbers(2);
    if(!needle)return new Spans(values);
    const mapped=await mappingAsync(text,valid);if(!mapped)return null;
    const projection=needle.includes('\x1b')?null:sgrProjection(text);
    const styled=projection?await mappingAsync(projection.text,valid):null;
    if(!valid() || (projection && !styled))return null;
    const strong=itemType==='agentMessage' && !needle.includes('\x1b')?strongProjection(text):null;
    const plain=strong?await mappingAsync(strong.text,valid):null;
    if(!valid() || (strong && !plain))return null;
    const links=itemType==='agentMessage' && !needle.includes('\x1b')?linkProjection(text):null;
    const labels=links?await mappingAsync(links.text,valid):null;
    if(!valid() || (links && !labels))return null;
    const code=itemType==='agentMessage' && !needle.includes('\x1b')?codeProjection(text):null;
    const identifiers=code?await mappingAsync(code.text,valid):null;
    if(!valid() || (code && !identifiers))return null;
    const paragraph=itemType==='agentMessage' && !needle.includes('\x1b')?paragraphProjection(text):null;
    const prose=paragraph?await mappingAsync(paragraph.text,valid):null;
    if(!valid() || (paragraph && !prose))return null;
    let since=clock(),count=0;
    const existing=unionOccurrences(occurrences(mapped,needle),projectedOccurrences(styled,needle,projection));
    const emphasized=unionOccurrences(existing,projectedOccurrences(plain,needle,strong));
    const linked=unionOccurrences(emphasized,projectedOccurrences(labels,needle,links));
    const coded=unionOccurrences(linked,projectedOccurrences(identifiers,needle,code));
    for(const hit of unionOccurrences(coded,projectedOccurrences(prose,needle,paragraph))) {
      values.push(hit.start,hit.end);
      if(++count%4096===0 && clock()-since>=12){await pause();if(!valid())return null;since=clock();}
    }
    return valid()?new Spans(values):null;
  }
  function occurrence(groups,cursor) {
    if(!Array.isArray(groups) || !Number.isSafeInteger(cursor) || cursor<0)return null;
    let left=0,right=groups.length;
    while(left<right){const mid=(left+right)>>>1;if(groups[mid].first<=cursor)left=mid+1;else right=mid;}
    const group=groups[left-1],local=cursor-(group?.first ?? 0),span=group?.spans?.at(local);
    return span?{index:group.index,cursor,occurrence:local+1,item_total:group.spans.length,...span}:null;
  }
  const api={normalize,spans,spansAsync,occurrence};
  root.DeskHistoryFind=api;
  if(typeof module!=='undefined' && module.exports)module.exports=api;
})(typeof globalThis==='undefined'?this:globalThis);
