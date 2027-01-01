// Produits : l = [nom, accroche, description, ...détails]
const bag=['Sac 55 × 16 cm : une baguette entière, avec le bout qui dépasse','Toile épaisse de coton et lin, anse longue pour l\'épaule','Manchon ciré 36 × 14 cm compris, pour le soir','Sac lavable à 30 °C ; manchon à l\'eau froide, jamais en machine'],
bagEn=['55 × 16 cm bag: fits a whole baguette, with the end sticking out','Thick cotton and linen canvas, long strap for the shoulder','36 × 14 cm waxed sleeve included, for the evening','Bag washes at 30 °C; rinse the sleeve in cold water, never in the machine'];
const P=[
{id:'rayee',price:39,bag:1,img:['rayee','hero','nuit'],l:{
 fr:['La Pas trop cuite','Le sac rayé bleu.','La phrase la plus dite dans les boulangeries de France, et le sac qui va avec. Des rayures bleues bien droites, pour une baguette blonde.',...bag],
 en:['The Pas trop cuite','The blue striped bag.','"Not too baked, please": the line you hear in every bakery in France, and the bag that goes with it. Crisp blue stripes for a pale baguette.',...bagEn]}},
{id:'torchon',price:39,bag:1,img:['torchon','entree','nuit'],l:{
 fr:['La Tradition','Le sac à bandes rouges.','Les bandes rouges du torchon de cuisine, celui qui a toujours entouré le pain à la maison. Pour ceux qui disent « une tradi » sans regarder la vitrine.',...bag],
 en:['The Tradition','The red banded bag.','The red bands of the French tea towel that has always been wrapped around the bread. For people who order "une tradition" without looking at the window.',...bagEn]}},
{id:'bleue',price:39,bag:1,img:['bleue','cafe','nuit'],l:{
 fr:['La Bien cuite','Le sac bleu de travail.','Le bleu de la veste de travail, surpiqué de blanc. Solide et franc, comme ceux qui demandent la plus dorée du panier.',...bag],
 en:['The Bien cuite','The workwear blue bag.','The blue of the French work jacket, with white topstitching. Sturdy and direct, like people who ask for the darkest one in the basket.',...bagEn]}},
{id:'pochette',price:19,img:['pochette','cafe'],l:{
 fr:['La Pochette à croissants','Pour le dimanche matin.','Quatre croissants, ou quatre pains au chocolat. Ou quatre chocolatines, on ne s\'en mêle pas.','Pochette 26 × 24 cm, rabat à replier','Toile de coton et lin, rayures bleues','Lavable à 30 °C, même avec des miettes de beurre'],
 en:['The Croissant Pouch','For Sunday mornings.','Room for four croissants or four pains au chocolat. In the south-west they say chocolatine, and we stay out of it.','26 × 24 cm pouch with a fold-over top','Cotton and linen canvas, blue stripes','Washes at 30 °C, butter crumbs included']}},
{id:'coffret',price:49,old:58,img:['coffret','rayee','pochette'],l:{
 fr:['Le coffret Bonjour','Le sac, le manchon et la pochette.','Tout le petit-déjeuner parisien dans une boîte longue comme une baguette. À offrir, ou à rapporter dans sa valise.','Un sac Pas trop cuite avec son manchon ciré','Une pochette à croissants','Boîte en carton bleu, prête à offrir'],
 en:['The Bonjour gift box','The bag, the sleeve and the pouch.','The whole Paris breakfast in a box as long as a baguette. Give it, or carry it home in your suitcase.','One Pas trop cuite bag with its waxed sleeve','One croissant pouch','Blue cardboard box, ready to give']}}];

// Commande : [id, phrase française, prononciation]
const BAKE=[['rayee','une baguette pas trop cuite','oon bah-GET pah troh KWEET'],['torchon','une tradition','oon trah-dee-SYOHN'],['bleue','une baguette bien cuite','oon bah-GET byan KWEET']],
EXTRA=[['none','',''],['croissant','un croissant','uhn krwah-SOHN'],['pain','un pain au chocolat','uhn pan oh shoh-koh-LAH'],['choco','une chocolatine','oon shoh-koh-lah-TEEN']];

const M={fr:{title:'Quignon, sacs à baguette',bake:['Pas trop cuite','Tradition','Bien cuite'],extra:['C\'est tout','Un croissant','Un pain au chocolat','Une chocolatine'],
 reply:['« Un euro trente, s\'il vous plaît. Bonne journée ! »','« Au beurre, évidemment. »','« Chaud, il sort du four. »','« Ah, vous êtes du Sud-Ouest. »'],
 take:n=>`Prendre ${n.replace(/^L/,'l')}`,left:n=>`Encore ${n} et la livraison est offerte`,free:'La livraison est offerte',empty:'Ton panier est vide. La boulangerie, elle, est ouverte.',less:'Retirer un',plus:'Ajouter un',prev:'Photo précédente',next:'Photo suivante',also:'Avec ceci ?',up:'Un deuxième pour offrir ?',upp:'Deux sacs à baguette : 65 € au lieu de 78 €. La remise s\'applique dans le panier.',upb:'Voir les trois sacs',pay:'Ceci est une maquette : le paiement n\'est pas encore branché.',ok:'Maquette : l\'adresse n\'est pas enregistrée. L\'inscription sera branchée avec la vraie boutique.',
 faq:[['Ma baguette rentre vraiment en entier ?','Oui, debout, et c\'est voulu : le sac fait 55 cm et une baguette un peu plus. Le bout dépasse, comme dans la vraie vie.'],
 ['Combien de temps le pain reste-t-il bon ?','Ça dépend du pain. Une baguette est au mieux le jour même. Le manchon ciré aide la moitié qui reste à moins sécher pendant la nuit. Une tradition ou un pain au levain tiennent plus longtemps.'],
 ['La croûte va-t-elle ramollir ?','Dans le sac en toile, l\'air circule. Dans le manchon ciré, elle s\'assouplit un peu : trois minutes au four le matin et elle craque de nouveau.'],
 ['Comment le nettoyer ?','Le sac se lave à 30 °C. Le manchon se rince à l\'eau froide et sèche à l\'air : l\'eau chaude ferait fondre la cire.'],
 ['Et pour une miche ou un pain rond ?','Ce n\'est pas le bon sac. Il est fait pour les pains longs : baguette, tradition, ficelle.'],
 ['Je peux changer d\'avis ?','Oui, tu as 30 jours pour nous le renvoyer.']]},
en:{title:'Quignon, baguette bags',bake:['Pas trop cuite (pale)','Tradition','Bien cuite (dark)'],extra:['That\'s all','A croissant','A pain au chocolat','A chocolatine'],
 reply:['"One euro thirty, please. Have a good day!"','"All butter, obviously."','"Still warm, just out of the oven."','"Ah, you\'re from the south-west."'],
 take:n=>`Get ${n.replace(/^T/,'t')}`,left:n=>`${n} to go for free shipping`,free:'Shipping is on us',empty:'Your cart is empty. The bakery is open, though.',less:'Remove one',plus:'Add one',prev:'Previous photo',next:'Next photo',also:'Anything else?',up:'A second one to give?',upp:'Two baguette bags: €65 instead of €78. The discount is applied in the cart.',upb:'See all three bags',pay:'This is a mock-up: payment is not connected yet.',ok:'Mock-up: your address is not saved. Sign-up will be connected with the real shop.',
 faq:[['Does a whole baguette really fit?','Yes, standing up, and on purpose: the bag is 55 cm and a baguette is a little longer. The end sticks out, like in real life.'],
 ['How long does the bread stay good?','It depends on the bread. A baguette is at its best on the day. The waxed sleeve helps the leftover half dry out less overnight. A tradition or a sourdough lasts longer.'],
 ['Will the crust go soft?','In the canvas bag, air moves around it. In the waxed sleeve it softens a little: three minutes in the oven in the morning and it cracks again.'],
 ['How do I clean it?','The bag washes at 30 °C. Rinse the sleeve in cold water and let it air dry: hot water would melt the wax.'],
 ['What about a round loaf?','Wrong bag. This one is made for long breads: baguette, tradition, ficelle.'],
 ['Can I change my mind?','Yes, you have 30 days to send it back.']]}};

const T={en:{skip:'Skip to the bags',bar:'Two baguette bags: €65 instead of €78 · Free shipping from €49',n1:'The bags',n2:'Order in French',n3:'In the evening',n4:'Questions',cart:'Cart',
h1:'The end is for the walk home',hp:'The quignon (say keen-YOHN) is the end of the baguette that everyone in France eats before they get home. We designed the bag that lets it stick out.',hc:'Choose my bag',hc2:'Order like a Parisian',
sh:'How do you like it baked?',sp:'Three bags, three answers to the baker\'s question. Your baguette goes in whole, no cutting it in half.',
oh:'Bonjour, what will it be?',op:'Build your order and get the exact sentence. Always say "bonjour" first. Always.',o1:'The baguette',o2:'Anything else?',listen:'Hear the sentence',
ch:'It breathes by day and covers up at night',c1:'Morning: the canvas bag',c1p:'Air gets through, so the crust softens less quickly. Hang it by the door and help yourself.',c2:'Evening: the waxed sleeve',c2p:'It lives inside the bag. Cotton and beeswax, sized for half a baguette, so the crumb dries out more slowly.',c3:'Next day: three minutes in the oven',c3p:'A little water on the crust, and breakfast is saved.',
vh:'We won\'t promise you seven days of fresh bread',vp:'A baguette is meant to be eaten the same day. That is its charm. Our bag is for carrying it whole, leaving it out beautifully and saving what is left for tomorrow.',
wh:'Where is your bread going?',w1:'To a café',w1p:'On the back of the chair, while you have coffee.',w2:'By the front door',w2p:'Next to the keys, so you never forget it.',w3:'Into a suitcase',w3p:'The Paris souvenir you still use at home.',
th:'Sunday morning, in a box',tp:'A striped bag, its sleeve and the croissant pouch, in a box as long as a baguette. All it needs is a bakery.',add:'Add to cart',see:'See the gift box',
qh:'Before you order',lh:'The next batch',lp:'A new pattern now and then, in small runs. Subscribers see it a day early.',lm:'Your email',lb:'Sign me up',
demo:'Shop mock-up: images made with AI; prices, sizes, materials, returns and delivery times to be confirmed with the supplier.',close:'Close',duo:'Two-bag discount',total:'Total',pay:'Check out'}};
