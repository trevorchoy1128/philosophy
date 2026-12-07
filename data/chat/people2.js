/* 哲學家對話室新增人物 */
window.PEOPLE.push(
{id:'diogenes',n:'第歐根尼',en:'Diogenes of Sinope',y:-412,yr:'約前412–323',r:'w',short:'犬儒、住在大缸',idea:'犬儒學派代表，鄙棄財富與習俗，住在大缸中，提燈白天尋找「真正的人」。'},
{id:'seneca',n:'塞內卡',en:'Seneca',y:-4,yr:'約前4–公元65',r:'w',short:'斯多葛、論生命之短暫',idea:'羅馬斯多葛哲學家、政治家，寫下大量書信論如何面對憤怒、死亡與時間。',work:'《道德書簡》《論生命之短暫》'},
{id:'marcus',n:'馬可·奧理略',en:'Marcus Aurelius',y:121,yr:'121–180',r:'w',short:'哲學家皇帝',idea:'羅馬皇帝，斯多葛哲學家，在戰陣中寫下給自己的筆記。',work:'《沉思錄》'},
{id:'boethius',n:'波愛修斯',en:'Boethius',y:477,yr:'約477–524',r:'w',short:'哲學的慰藉',idea:'羅馬政治家，蒙冤入獄等待處決時寫下《哲學的慰藉》，討論命運、幸福與神的預知。',work:'《哲學的慰藉》'},
{id:'pascal',n:'帕斯卡',en:'Blaise Pascal',y:1623,yr:'1623–1662',r:'w',short:'會思想的蘆葦',idea:'法國數學家、物理學家與宗教思想家，提出帕斯卡賭注，說人是一根會思想的蘆葦。',work:'《思想錄》'},
{id:'leibniz',n:'萊布尼茲',en:'Gottfried Wilhelm Leibniz',y:1646,yr:'1646–1716',r:'w',short:'最好的可能世界',idea:'德國哲學家與數學家，與牛頓各自發明微積分，提出單子論與「最好的可能世界」。',work:'《單子論》《神義論》'},
{id:'schopenhauer',n:'叔本華',en:'Arthur Schopenhauer',y:1788,yr:'1788–1860',r:'w',short:'意志與悲觀主義',idea:'德國哲學家，認為世界是盲目意志的表現，人生在痛苦與無聊之間擺盪，藝術與同情可以暫時解脫。',work:'《作為意志和表象的世界》'},
{id:'james',n:'威廉·詹姆斯',en:'William James',y:1842,yr:'1842–1910',r:'w',short:'實用主義',idea:'美國哲學家與心理學之父之一，提出實用主義真理觀與「相信的意志」。',work:'《實用主義》《心理學原理》'},
{id:'weil',n:'西蒙娜·韋伊',en:'Simone Weil',y:1909,yr:'1909–1943',r:'w',short:'專注與重負',idea:'法國哲學家與社會運動者，曾親身到工廠勞動，思考苦難、專注與對他人的關注。',work:'《重負與神恩》'},
{id:'xuanzang',n:'玄奘',en:'Xuanzang',y:602,yr:'602–664',r:'e',short:'西行求法、唯識',idea:'唐代高僧，西行印度十七年求取佛經，回國翻譯大量經論，傳入唯識學。',work:'《大唐西域記》（口述）、譯《心經》等'}
);
window.EDGES.push(['diogenes','epictetus'],['seneca','marcus'],['epictetus','marcus'],['plato','boethius'],['descartes','pascal'],['leibniz','kant'],['kant','schopenhauer'],['buddha','schopenhauer'],['nagarjuna','xuanzang']);
window.AV_EXTRA=Object.assign(window.AV_EXTRA||{},{diogenes:['bald','full','grey','plain'],seneca:['bald','short','grey','toga'],marcus:['curly','full','brown','toga'],boethius:['short','short','grey','toga'],pascal:['long','none','dark','coat'],leibniz:['wig','none','dark','coat'],schopenhauer:['bald','none','white','coat','broad'],james:['bald','full','grey','coat'],xuanzang:['monk','none','dark','monk']});
