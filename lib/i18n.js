// Textos en español (clave) y sus traducciones: [inglés, francés, portugués, chino simplificado].
// {0}, {1}... son las cifras que calcula la página.
(() => {
const D = {
'E70: rendimiento de la alianza en R2':['E70: alliance performance in R2','E70 : performance de l’alliance en R2','E70: desempenho da aliança no R2','E70：联盟 R2 表现'],
'Alianza en R2':['Alliance in R2','L’alliance en R2','Aliança no R2','联盟 R2 表现'],
'En R2.3 la alianza ganó {0} millones de mérito, {1} que en R2.2. Los cinco mayores aportadores sumaron {2}% del total.':['In R2.3 the alliance gained {0} million merit, {1} than in R2.2. The top five contributors made up {2}% of the total.','En R2.3, l’alliance a gagné {0} millions de mérite, soit {1} qu’en R2.2. Les cinq premiers contributeurs représentent {2} % du total.','No R2.3 a aliança ganhou {0} milhões de mérito, {1} que no R2.2. Os cinco maiores contribuidores somaram {2}% do total.','R2.3 期间联盟共获得 {0}M 功勋，比 R2.2 {1}。贡献最高的五名玩家占总量的 {2}%。'],
'{0}% menos':['{0}% less','{0} % de moins','{0}% menos','减少 {0}%'],
'{0}% más':['{0}% more','{0} % de plus','{0}% mais','增加 {0}%'],
'Mérito ganado':['Merit gained','Mérite gagné','Mérito ganho','获得功勋'],
'Poder ganado':['Power gained','Puissance gagnée','Poder ganho','增长战力'],
'Participación promedio':['Average participation','Participation moyenne','Participação média','平均参与率'],
'Rating promedio':['Average rating','Note moyenne','Rating médio','平均评分'],
'R2.3, suma de la alianza':['R2.3, alliance total','R2.3, total de l’alliance','R2.3, total da aliança','R2.3，联盟合计'],
'R2.3, vacíos contados como 0':['R2.3, blanks counted as 0','R2.3, cases vides comptées 0','R2.3, vazios contados como 0','R2.3，空白按 0 计'],
'R2.3, solo con poder final registrado':['R2.3, only with final power recorded','R2.3, avec puissance finale connue','R2.3, só com poder final registrado','R2.3，仅含有最终战力者'],
'Trayectoria de un jugador':['Player history','Parcours d’un joueur','Trajetória de um jogador','玩家历程'],
'Jugador':['Player','Joueur','Jogador','玩家'],
'Lugar en la alianza: {0}':['Alliance rank: {0}','Rang dans l’alliance : {0}','Posição na aliança: {0}','联盟排名：{0}'],
'{0} de {1}':['{0} of {1}','{0} sur {1}','{0} de {1}','{0}/{1}'],
'no aparece':['not listed','absent','não aparece','无记录'],
's/d':['n/a','n.d.','s/d','无'],
'Rating':['Rating','Note','Rating','评分'],
'Contribución (CI)':['Contribution (CI)','Contribution (CI)','Contribuição (CI)','贡献 (CI)'],
'Crecimiento (GI)':['Growth (GI)','Croissance (GI)','Crescimento (GI)','成长 (GI)'],
'Participación (%)':['Participation (%)','Participation (%)','Participação (%)','参与率 (%)'],
'Contribución':['Contribution','Contribution','Contribuição','贡献'],
'Crecimiento':['Growth','Croissance','Crescimento','成长'],
'Participación':['Participation','Participation','Participação','参与'],
'Poder final':['Final power','Puissance finale','Poder final','最终战力'],
'Poder inicial':['Starting power','Puissance initiale','Poder inicial','初始战力'],
'Los diez mejores y de dónde salen sus puntos':['Top ten and where their points come from','Le top 10 et l’origine de ses points','Os dez melhores e de onde vêm seus pontos','前十名及其得分来源'],
'El rating suma contribución (peso 65), participación (20) y crecimiento (15).':['Rating adds contribution (weight 65), participation (20) and growth (15).','La note additionne contribution (poids 65), participation (20) et croissance (15).','O rating soma contribuição (peso 65), participação (20) e crescimento (15).','评分由贡献（权重 65）、参与（20）和成长（15）相加得出。'],
'Quién subió y quién bajó de R2.2 a R2.3':['Who rose and who fell from R2.2 to R2.3','Qui a monté et qui a baissé de R2.2 à R2.3','Quem subiu e quem caiu do R2.2 ao R2.3','R2.2 到 R2.3 谁升谁降'],
'Cambio en puntos de rating. Solo jugadores presentes en ambos periodos con poder final registrado.':['Change in rating points. Only players present in both periods with final power recorded.','Variation en points de note. Seulement les joueurs présents aux deux périodes avec une puissance finale connue.','Mudança em pontos de rating. Só jogadores presentes nos dois períodos com poder final registrado.','评分变化。仅含两期均在且有最终战力记录的玩家。'],
'Poder inicial contra mérito ganado':['Starting power vs merit gained','Puissance initiale et mérite gagné','Poder inicial x mérito ganho','初始战力与获得功勋'],
'Cada punto es un jugador. El círculo grande es el jugador elegido arriba. La escala vertical está comprimida (raíz cuadrada) para que se distingan los valores bajos.':['Each dot is a player. The large circle is the player chosen above. The vertical scale is compressed (square root) so low values stand apart.','Chaque point est un joueur. Le grand cercle est le joueur choisi plus haut. L’échelle verticale est comprimée (racine carrée) pour distinguer les petites valeurs.','Cada ponto é um jogador. O círculo grande é o jogador escolhido acima. A escala vertical está comprimida (raiz quadrada) para distinguir os valores baixos.','每个点代表一名玩家，大圆点是上方所选玩家。纵轴经平方根压缩，便于区分较低数值。'],
'Reparto por tier':['Players by tier','Répartition par tier','Distribuição por tier','段位分布'],
'Porcentaje de jugadores de cada periodo. «S o más» incluye S+ y Legend.':['Share of players in each period. “S or higher” includes S+ and Legend.','Part des joueurs de chaque période. « S ou plus » inclut S+ et Legend.','Porcentagem de jogadores de cada período. “S ou mais” inclui S+ e Legend.','各期玩家占比。“S 及以上”包含 S+ 和 Legend。'],
'S o más':['S or higher','S ou plus','S ou mais','S 及以上'],
'Participación en Wonders/BoD':['Wonders/BoD participation','Participation aux Wonders/BoD','Participação em Wonders/BoD','Wonders/BoD 参与情况'],
'Porcentaje de jugadores según los eventos en que participaron.':['Share of players by how many events they joined.','Part des joueurs selon le nombre d’événements joués.','Porcentagem de jogadores segundo os eventos em que participaram.','按参加活动数量划分的玩家占比。'],
'Vacío':['Blank','Vide','Vazio','空白'],
'Ninguno':['None','Aucun','Nenhum','未参加'],
'Menos de la mitad':['Under half','Moins de la moitié','Menos da metade','不足一半'],
'Mitad o más':['Half or more','La moitié ou plus','Metade ou mais','一半以上'],
'Todos':['All','Tous','Todos','全部'],
'Cuánto mérito aportan los primeros lugares':['How much merit the top players bring','Le poids des premiers dans le mérite','Quanto mérito vem dos primeiros','头部玩家贡献了多少功勋'],
'Porcentaje del mérito ganado por toda la alianza en cada periodo.':['Share of all merit gained by the alliance in each period.','Part du mérite total gagné par l’alliance à chaque période.','Porcentagem do mérito ganho por toda a aliança em cada período.','占各期联盟获得功勋总量的百分比。'],
'Primeros 5':['Top 5','Top 5','Top 5','前 5'],'Primeros 10':['Top 10','Top 10','Top 10','前 10'],'Primeros 20':['Top 20','Top 20','Top 20','前 20'],
'Qué suma puntos en la práctica':['What earns points in practice','Ce qui rapporte vraiment des points','O que soma pontos na prática','实际得分来自哪里'],
'Puntos promedio por jugador que da cada componente. La contribución pesa más en la fórmula, pero para el jugador promedio cuenta más la participación.':['Average points per player from each component. Contribution weighs most in the formula, but for the average player participation counts more.','Points moyens par joueur pour chaque composante. La contribution pèse le plus dans la formule, mais pour le joueur moyen c’est la participation qui compte le plus.','Pontos médios por jogador de cada componente. A contribuição pesa mais na fórmula, mas para o jogador médio a participação conta mais.','每名玩家从各项获得的平均分。公式中贡献权重最高，但对普通玩家而言，参与得分更多。'],
'Revisión de cada variable':['A look at each variable','Examen de chaque variable','Revisão de cada variável','逐项变量检查'],
'Cada raya es un jugador; el punto y la cifra marcan la mediana. Las escalas de poder, mérito y contribución están comprimidas.':['Each tick is a player; the dot and the figure mark the median. Power, merit and contribution scales are compressed.','Chaque trait est un joueur ; le point et le chiffre indiquent la médiane. Les échelles de puissance, mérite et contribution sont comprimées.','Cada traço é um jogador; o ponto e o número marcam a mediana. As escalas de poder, mérito e contribuição estão comprimidas.','每条竖线代表一名玩家，圆点和数字为中位数。战力、功勋和贡献的刻度经过压缩。'],
'Poder del jugador al abrir el periodo.':['Player power at the start of the period.','Puissance du joueur au début de la période.','Poder do jogador no início do período.','本期开始时的玩家战力。'],
'En R2.2 entraron {0} jugadores y salieron {1}. En R2.3 no entró nadie y salieron {2}.':['{0} players joined in R2.2 and {1} left. In R2.3 nobody joined and {2} left.','En R2.2, {0} joueurs sont arrivés et {1} sont partis. En R2.3, personne n’est arrivé et {2} sont partis.','No R2.2 entraram {0} jogadores e saíram {1}. No R2.3 ninguém entrou e saíram {2}.','R2.2 有 {0} 名玩家加入、{1} 名离开；R2.3 无人加入，{2} 名离开。'],
'Poder al cierre.':['Power at the end.','Puissance à la fin.','Poder no encerramento.','本期结束时的战力。'],
'Falta en {0} jugadores de R2.2 y {1} de R2.3. En R2.1 hay {2} valores en millones cerrados, posiblemente estimados.':['Missing for {0} players in R2.2 and {1} in R2.3. R2.1 has {2} values in round millions, possibly estimates.','Absente pour {0} joueurs en R2.2 et {1} en R2.3. En R2.1, {2} valeurs sont en millions ronds, peut-être estimées.','Falta em {0} jogadores do R2.2 e {1} do R2.3. No R2.1 há {2} valores em milhões redondos, possivelmente estimados.','R2.2 有 {0} 名、R2.3 有 {1} 名玩家缺失。R2.1 有 {2} 个整百万数值，可能是估算。'],
'Poder final menos poder inicial.':['Final power minus starting power.','Puissance finale moins puissance initiale.','Poder final menos poder inicial.','最终战力减初始战力。'],
'Queda vacío cuando falta el poder final.':['Left blank when final power is missing.','Vide quand la puissance finale manque.','Fica vazio quando falta o poder final.','缺少最终战力时为空白。'],
'Poder ganado como porcentaje del poder inicial.':['Power gained as a percentage of starting power.','Puissance gagnée en pourcentage de la puissance initiale.','Poder ganho como porcentagem do poder inicial.','增长战力占初始战力的百分比。'],
'Si falta el poder final, la hoja anota −100 y hunde el rating del jugador. Aquí esos casos se omiten.':['If final power is missing, the sheet records −100 and sinks the player’s rating. Those cases are left out here.','Si la puissance finale manque, la feuille inscrit −100 et fait chuter la note du joueur. Ces cas sont exclus ici.','Se falta o poder final, a planilha registra −100 e derruba o rating do jogador. Aqui esses casos são omitidos.','缺少最终战力时，表格记为 −100，会大幅拉低评分。此处已排除这些情况。'],
'Mérito inicial':['Starting merit','Mérite initial','Mérito inicial','初始功勋'],
'Mérito acumulado al abrir el periodo.':['Total merit at the start of the period.','Mérite cumulé au début de la période.','Mérito acumulado no início do período.','本期开始时的累计功勋。'],
'{0} jugadores en R2.2 y {1} en R2.3 tienen exactamente 1,000,000. Parece un valor de relleno, no una lectura.':['{0} players in R2.2 and {1} in R2.3 have exactly 1,000,000. It looks like a placeholder, not a reading.','{0} joueurs en R2.2 et {1} en R2.3 ont exactement 1,000,000. Cela ressemble à une valeur par défaut, pas à un relevé.','{0} jogadores no R2.2 e {1} no R2.3 têm exatamente 1,000,000. Parece um valor de preenchimento, não uma leitura.','R2.2 有 {0} 名、R2.3 有 {1} 名玩家恰好为 1,000,000，像是占位值而非真实读数。'],
'Mérito final':['Final merit','Mérite final','Mérito final','最终功勋'],
'Mérito acumulado al cierre.':['Total merit at the end.','Mérite cumulé à la fin.','Mérito acumulado no encerramento.','本期结束时的累计功勋。'],
'De los {0} jugadores que siguieron de R2.1 a R2.2, {1} abren con un mérito distinto al de su cierre, y en {2} es menor. De R2.2 a R2.3 solo difiere {3}.':['Of the {0} players who carried on from R2.1 to R2.2, {1} start with a different merit than they ended with, and for {2} it is lower. From R2.2 to R2.3 only {3} differs.','Sur les {0} joueurs restés de R2.1 à R2.2, {1} commencent avec un mérite différent de leur mérite final, plus bas pour {2}. De R2.2 à R2.3, seul {3} diffère.','Dos {0} jogadores que seguiram do R2.1 ao R2.2, {1} começam com um mérito diferente do final anterior, e em {2} é menor. Do R2.2 ao R2.3 só {3} difere.','从 R2.1 留到 R2.2 的 {0} 名玩家中，{1} 名的初始功勋与上期结束值不同，其中 {2} 名更低。R2.2 到 R2.3 仅 {3} 名不同。'],
'Mérito final menos mérito inicial.':['Final merit minus starting merit.','Mérite final moins mérite initial.','Mérito final menos mérito inicial.','最终功勋减初始功勋。'],
'No ganaron mérito {0}, {1} y {2} jugadores en R2.1, R2.2 y R2.3. En R2.3 hay además {3} valor negativo, posible error de captura.':['{0}, {1} and {2} players gained no merit in R2.1, R2.2 and R2.3. R2.3 also has {3} negative value, possibly a typing error.','{0}, {1} et {2} joueurs n’ont gagné aucun mérite en R2.1, R2.2 et R2.3. R2.3 contient aussi {3} valeur négative, peut-être une erreur de saisie.','{0}, {1} e {2} jogadores não ganharam mérito no R2.1, R2.2 e R2.3. No R2.3 há ainda {3} valor negativo, possível erro de digitação.','R2.1、R2.2、R2.3 分别有 {0}、{1}、{2} 名玩家未获得功勋。R2.3 另有 {3} 个负值，可能是录入错误。'],
'Mérito ganado como porcentaje del poder inicial.':['Merit gained as a percentage of starting power.','Mérite gagné en pourcentage de la puissance initiale.','Mérito ganho como porcentagem do poder inicial.','获得功勋占初始战力的百分比。'],
'Se redondea a entero: {0}, {1} y {2} jugadores ganaron mérito y aun así aparecen con 0 (R2.1, R2.2 y R2.3).':['Rounded to a whole number: {0}, {1} and {2} players gained merit yet show 0 (R2.1, R2.2 and R2.3).','Arrondi à l’entier : {0}, {1} et {2} joueurs ont gagné du mérite mais affichent 0 (R2.1, R2.2 et R2.3).','Arredonda-se para inteiro: {0}, {1} e {2} jogadores ganharam mérito e mesmo assim aparecem com 0 (R2.1, R2.2 e R2.3).','取整后，R2.1、R2.2、R2.3 分别有 {0}、{1}、{2} 名玩家获得了功勋却显示为 0。'],
'Eventos y participación (PaI)':['Events and participation (PaI)','Événements et participation (PaI)','Eventos e participação (PaI)','活动与参与率 (PaI)'],
'Wonders/BoD en que participó, como porcentaje de los posibles.':['Wonders/BoD joined, as a percentage of those available.','Wonders/BoD joués, en pourcentage du total possible.','Wonders/BoD em que participou, como porcentagem dos possíveis.','参加的 Wonders/BoD 占可参加总数的百分比。'],
'La hoja promedia 67.3 en R2.3 porque omite {0} celdas vacías; el rating las cuenta como 0. En R2.2, {1} jugadores se miden sobre 5 eventos y el resto sobre 4.':['The sheet averages 67.3 in R2.3 because it skips {0} blank cells; the rating counts them as 0. In R2.2, {1} players are measured out of 5 events and the rest out of 4.','La feuille affiche 67.3 en moyenne en R2.3 car elle ignore {0} cases vides ; la note les compte 0. En R2.2, {1} joueurs sont évalués sur 5 événements et les autres sur 4.','A planilha dá média 67.3 no R2.3 porque ignora {0} células vazias; o rating as conta como 0. No R2.2, {1} jogadores são medidos sobre 5 eventos e o resto sobre 4.','表格中 R2.3 平均为 67.3，因为忽略了 {0} 个空白格，而评分将其按 0 计。R2.2 有 {1} 名玩家按 5 场活动计算，其余按 4 场。'],
'Contribución (65), participación (20) y crecimiento (15).':['Contribution (65), participation (20) and growth (15).','Contribution (65), participation (20) et croissance (15).','Contribuição (65), participação (20) e crescimento (15).','贡献（65）、参与（20）、成长（15）。'],
'Los tres periodos se califican contra los máximos de R2.1, así que son comparables entre sí.':['All three periods are scored against the R2.1 maximums, so they can be compared.','Les trois périodes sont notées par rapport aux maximums de R2.1 ; elles sont donc comparables.','Os três períodos são avaliados contra os máximos do R2.1, então são comparáveis entre si.','三期均以 R2.1 的最高值为基准评分，因此可以相互比较。'],
'Razón P/M':['P/M ratio','Ratio P/M','Razão P/M','P/M 比率'],
'Mérito inicial entre poder inicial.':['Starting merit divided by starting power.','Mérite initial divisé par puissance initiale.','Mérito inicial dividido pelo poder inicial.','初始功勋除以初始战力。'],
'No entra en el rating. Pese a su nombre, divide mérito entre poder, y usa los valores iniciales.':['Not part of the rating. Despite its name, it divides merit by power, using starting values.','N’entre pas dans la note. Malgré son nom, il divise le mérite par la puissance, avec les valeurs initiales.','Não entra no rating. Apesar do nome, divide mérito por poder e usa os valores iniciais.','不计入评分。虽名为 P/M，实际是功勋除以战力，且使用初始值。'],
'Tier y lugar':['Tier and rank','Tier et rang','Tier e posição','段位与排名'],
'Etiqueta y posición que salen del rating.':['Label and position based on the rating.','Étiquette et position issues de la note.','Rótulo e posição que saem do rating.','由评分得出的段位和名次。'],
'Los cortes están escritos en la fórmula: Legend 95, S+ 75, S 55, A 35, B 20, C 10. La tabla de tiers de la pestaña oculta Settings pone otros valores y no se usa. En el lugar, los empates comparten posición.':['The cut-offs are written in the formula: Legend 95, S+ 75, S 55, A 35, B 20, C 10. The tier table in the hidden Settings tab lists other values and is not used. Tied players share a rank.','Les seuils sont écrits dans la formule : Legend 95, S+ 75, S 55, A 35, B 20, C 10. Le tableau de l’onglet masqué Settings donne d’autres valeurs et n’est pas utilisé. Les ex æquo partagent le même rang.','Os cortes estão escritos na fórmula: Legend 95, S+ 75, S 55, A 35, B 20, C 10. A tabela de tiers da aba oculta Settings traz outros valores e não é usada. Empates dividem a posição.','分界线写在公式中：Legend 95、S+ 75、S 55、A 35、B 20、C 10。隐藏的 Settings 表中列有其他数值，但未被使用。同分者名次相同。'],
'Cada jugador se siguió entre periodos por su nombre o, si lo cambió, por cifras idénticas de poder o mérito.':['Players were tracked between periods by name or, if they changed it, by identical power or merit figures.','Chaque joueur a été suivi par son nom ou, s’il l’a changé, par des chiffres identiques de puissance ou de mérite.','Cada jogador foi acompanhado entre períodos pelo nome ou, se mudou, por números idênticos de poder ou mérito.','跨期追踪玩家时以名称为准；若已改名，则以相同的战力或功勋数值匹配。'],
'{0} jugadores ({1}%)':['{0} players ({1}%)','{0} joueurs ({1} %)','{0} jogadores ({1}%)','{0} 名玩家（{1}%）'],
'{0}% del mérito':['{0}% of merit','{0} % du mérite','{0}% do mérito','占功勋 {0}%'],
'{0} puntos en promedio':['{0} points on average','{0} points en moyenne','{0} pontos em média','平均 {0} 分'],
'{0} en R2.2, {1} en R2.3':['{0} in R2.2, {1} in R2.3','{0} en R2.2, {1} en R2.3','{0} no R2.2, {1} no R2.3','R2.2：{0}，R2.3：{1}'],
'Rating: {0} (lugar {1})':['Rating: {0} (rank {1})','Note : {0} (rang {1})','Rating: {0} (posição {1})','评分：{0}（第 {1} 名）'],
'mín. {0}':['min. {0}','min. {0}','mín. {0}','最低 {0}'],'máx. {0}':['max. {0}','max. {0}','máx. {0}','最高 {0}'],
'No se pudieron cargar los datos.':['The data could not be loaded.','Impossible de charger les données.','Não foi possível carregar os dados.','无法加载数据。'],
'Periodo del top 10':['Top 10 period','Période du top 10','Período do top 10','前十名的时期'],
'Periodo de la dispersión':['Scatter plot period','Période du nuage de points','Período da dispersão','散点图的时期'],
'Mayores cambios de rating':['Largest rating changes','Plus fortes variations de note','Maiores mudanças de rating','评分变化最大的玩家'],
};
const L = ['en', 'fr', 'pt', 'zh'], TODOS = ['es', ...L], HTML = {es: 'es', en: 'en', fr: 'fr', pt: 'pt-BR', zh: 'zh-Hans'};
const guardado = () => { try { return localStorage.getItem('idioma'); } catch { return null; } };
const pedido = [new URLSearchParams(location.search).get('lang'), guardado(), ...(navigator.languages || [])].map((x) => (x || '').slice(0, 2).toLowerCase());
let idioma = pedido.find((x) => TODOS.includes(x)) || 'en';
const plantilla = (s) => {
  if (idioma === 'es') return s;
  const t = D[s]?.[L.indexOf(idioma)];
  if (t == null) { (window.SIN_TRADUCIR ??= new Set()).add(s); return s; }
  return t;
};
window.T = (s, ...a) => plantilla(s).replace(/\{(\d)\}/g, (_, i) => a[i]);

// Textos fijos: se guarda el original y se rearma en cada idioma sin tocar las cifras.
let fijos = [];
const reunir = () => {
  document.querySelectorAll('.er h1,.er h2,.er h3,.er p:not([data-draw]),.er .lg li,.er .pl label').forEach((el) => {
    const hijos = [...el.childNodes].filter((n) => n.nodeType === 1);
    if (el.matches('label, .lg li')) {
      const t = [...el.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
      if (t && !/^R2\.\d$/.test(t.data.trim())) fijos.push({t, k: t.data.trim()});
      return;
    }
    let i = 0;
    const k = [...el.childNodes].map((n) => n.nodeType === 3 ? n.data : `{${i++}}`).join('').trim();
    if (k) fijos.push({el, hijos, k});
  });
  document.querySelectorAll('.er .sg').forEach((g) => fijos.push({g, k: g.getAttribute('aria-label')}));
};
const aplicar = () => {
  document.documentElement.lang = HTML[idioma];
  document.title = T('E70: rendimiento de la alianza en R2');
  fijos.forEach(({t, el, g, hijos, k}) => {
    const s = plantilla(k);
    if (t) t.data = s;
    else if (g) g.setAttribute('aria-label', s);
    else el.replaceChildren(...s.split(/(\{\d\})/).filter(Boolean).map((p) => /^\{\d\}$/.test(p) ? hijos[+p[1]] : p));
  });
};
addEventListener('DOMContentLoaded', () => {
  reunir();
  if (idioma !== 'es') aplicar(); // el HTML ya viene en español
  document.documentElement.classList.remove('espera');
  const sel = document.getElementById('idioma');
  sel.value = idioma;
  sel.addEventListener('change', () => {
    idioma = sel.value;
    try { localStorage.setItem('idioma', idioma); } catch {}
    const u = new URL(location.href); u.searchParams.set('lang', idioma); history.replaceState(null, '', u);
    aplicar(); dash.redibujar();
  });
});
})();
