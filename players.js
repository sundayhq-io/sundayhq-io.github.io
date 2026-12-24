// name|NFL team (or "R:College" for 2027 rookies)|projected 2027 PPR points per game|2026 PPR points per game|note
const NFL={ARI:'Cardinals',ATL:'Falcons',BAL:'Ravens',BUF:'Bills',CAR:'Panthers',CHI:'Bears',CIN:'Bengals',CLE:'Browns',DAL:'Cowboys',DEN:'Broncos',DET:'Lions',GB:'Packers',HOU:'Texans',IND:'Colts',JAX:'Jaguars',KC:'Chiefs',LAC:'Chargers',LAR:'Rams',LV:'Raiders',MIA:'Dolphins',MIN:'Vikings',NE:'Patriots',NO:'Saints',NYG:'Giants',NYJ:'Jets',PHI:'Eagles',PIT:'Steelers',SEA:'Seahawks',SF:'49ers',TB:'Buccaneers',TEN:'Titans',WAS:'Commanders'};
const RAW={
QB:`Josh Allen|BUF|23.6|24.4|QB1 of 2026 through 14 games.
Joe Burrow|CIN|21.6|22.9|Healthy again and right behind Allen.
Brock Purdy|SF|21|23.3|Second-best points per game among passers.
Caleb Williams|CHI|20.8|20.7|Missed time but scored like a top-five QB.
Lamar Jackson|BAL|20.3||Ankle and thumb injuries wrecked 2026.
Jayden Daniels|WAS|20.1|16.2|Rushing keeps the ceiling high.
Dak Prescott|DAL|20|22|Top-three finish pace with Lamb and Pickens.
Drake Maye|NE|19.8||Fractured fibula in November; expected back for 2027.
Jordan Love|GB|19.6|21.1|Watson and Golden both broke out.
Patrick Mahomes|KC|18.8|17.9|
Jalen Hurts|PHI|18.6||Blood clots ended his 2026; watch his offseason.
Trevor Lawrence|JAX|18.5|17.8|
Bryce Young|CAR|18.1|19.8|Breakout year with McMillan and Hubbard.
Cam Ward|TEN|18|17.1|Year-two leap with Carnell Tate.
C.J. Stroud|HOU|17.9|19.4|
Justin Herbert|LAC|17.8||
Jared Goff|DET|17.7|18.3|
Jaxson Dart|NYG|17.5||Left knee surgery ended his 2026.
Bo Nix|DEN|16.9|15.3|
Baker Mayfield|TB|16.2||
Fernando Mendoza|LV|16.1|12.3|First overall pick of 2026, now the starter.
Tyler Shough|NO|15.8||
Kirk Cousins|MIN|15.6|17.7|Quietly a top-ten QB in 2026.
Daniel Jones|IND|15.4||
Kyler Murray|MIN|14.9||
Anthony Richardson|IND|14.8||
Sam Darnold|SEA|14.7||
Michael Penix Jr.|ATL|14.5||Shoulder injury in 2026.
Matthew Stafford|LAR|14.4|15|Turns 39 before the 2027 season ends.
Malik Willis|MIA|14||
Shedeur Sanders|CLE|13.7||
Geno Smith|NYJ|13.4|14.2|
Spencer Rattler|NO|13.2||
Ty Simpson|LAR|12.6||Next in line behind Stafford.
J.J. McCarthy|NYG|12.5||
Jacoby Brissett|BAL|12.4||
Carson Beck|ARI|12.3||
Mason Rudolph|PIT|12||
Joe Milton III|PHI|11.8||
Kedon Slovis|ARI|10.4||
Andy Dalton|ATL|10.2||
Kyle McCord|MIA|10||
Tommy DeVito|NE|9.8||
Drew Mestemaker|R:Oklahoma State|15.3||Rated the top QB of the class on several fantasy boards.
Arch Manning|R:Texas|15||Still QB1 on some consensus NFL boards.
Dante Moore|R:Oregon|14.6||
CJ Carr|R:Notre Dame|14.4||
Darian Mensah|R:Miami|13.8||
LaNorris Sellers|R:South Carolina|13.6||
Austin Simmons|R:Missouri|12.8||
Trinidad Chambliss|R:Ole Miss|12.4||`,
RB:`Jahmyr Gibbs|DET|24.2|29.5|The best points per game of anyone in 2026.
Bijan Robinson|ATL|20.4|18.9|
Christian McCaffrey|SF|19.2|22.4|Still elite, but he will be 31.
Kenneth Walker III|KC|19.4|22.8|Huge in his first Chiefs season.
Chuba Hubbard|CAR|18.8|23.5|RB2 overall in 2026.
James Cook III|BUF|18.5|18.5|
Ashton Jeanty|LV|17.9|16.2|
Jonathan Taylor|IND|17|17|
De'Von Achane|MIA|16.8||Tore his left ACL in September 2026.
Bucky Irving|TB|16.7|18.3|
Chase Brown|CIN|16.4||
Javonte Williams|DAL|16|17.3|
Omarion Hampton|LAC|15.7||
D'Andre Swift|CHI|14.9|16.5|
Blake Corum|LAR|14.5||Took over the Rams backfield late in 2026.
Tony Pollard|TEN|13.9|15.7|
Quinshon Judkins|CLE|13.8||
Jeremiyah Love|ARI|13.8|8.9|Third overall pick; ankle injuries sank his rookie year.
Josh Jacobs|GB|13.8||
Jonah Coleman|DEN|13.7||Top rookie back down the stretch in 2026.
Breece Hall|NYJ|13.5||
Bhayshul Tuten|JAX|13.3||
Kyren Williams|LAR|13.2|14.3|
Cam Skattebo|NYG|13||
Derrick Henry|BAL|12.8|15.1|He will be 33. Still producing in 2026.
Zach Charbonnet|SEA|12.7||
Rhamondre Stevenson|NE|12.6|14.1|
TreVeyon Henderson|NE|12.4||Spent the end of 2026 on injured reserve.
Travis Etienne Jr.|NO|12.2||
Jaylen Warren|PIT|12.1||
Saquon Barkley|PHI|11.9||
Emmett Johnson|KC|10.9|10.4|
Jadarian Price|SEA|10.6||
Jacory Croskey-Merritt|WAS|10.6||
RJ Harvey|DEN|10.3||
Kyle Monangai|CHI|10.1||
David Montgomery|HOU|10||
Tyler Allgeier|ARI|9.8||
Braelon Allen|NYJ|9.7||
Woody Marks|HOU|9.6||
Jonathon Brooks|CAR|8.9||
Aaron Jones Sr.|MIN|8.8||
Rico Dowdle|PIT|8.7||
Jordan Mason|MIN|8.7||
Dylan Sampson|CLE|8.6||
Kenneth Gainwell|TB|8.4||
Kaytron Allen|MIA|8.3||
Sean Tucker|TB|8.1||
Tyrone Tracy Jr.|NYG|8||
Tyjae Spears|TEN|7.8||
J.K. Dobbins|JAX|7.6||
Mike Washington Jr.|LV|7.6||
Rachaad White|WAS|7.5||
Raheim Sanders|CLE|7.4||
Ollie Gordon II|MIA|7.3||
Jawhar Jordan|HOU|7.1||
Kaelon Black|SF|7.1||
Justice Hill|BAL|7||
Keaton Mitchell|LAC|6.9||
Nicholas Singleton|TEN|6.9||
Emanuel Wilson|SEA|6.8||
Alvin Kamara|NO|6.6||
Jaylen Wright|MIA|6.5||
Isiah Pacheco|DET|6.4||
Jaydon Blue|DAL|6.4||
Chris Rodriguez Jr.|JAX|6.2||
MarShawn Lloyd|GB|6.1||
Tank Bigsby|PHI|6||
Demond Claiborne|MIN|6||
Audric Estime|NO|5.8||
Samaje Perine|CIN|5.8||
Adam Randall|BAL|5.7||
Kaleb Johnson|PIT|5.7||
Ray Davis|BUF|5.6||
Jordan James|SF|5.6||
Seth McGowan|IND|5.4||
Brian Robinson Jr.|ATL|5.3||
Will Shipley|PHI|5.2||
Trey Benson|ARI|5.2||
Ty Johnson|BUF|5||
Kimani Vidal|LAC|5||
Josh Williams|TB|4.8||
Tahj Brooks|CIN|4.7||
Chris Brooks|GB|4.6||
Jarquez Hunter|LAR|4.6||
DJ Giddens|IND|4.6||
Trevor Etienne|CAR|4.5||
Sione Vaki|DET|4.4||
Devin Neal|NO|4.4||
LeQuint Allen Jr.|JAX|4.3||
Bam Knight|ARI|4.2||
Jadan Baugh|R:Florida|12.9||The consensus RB1 of the 2027 class.
Kewan Lacy|R:Ole Miss|11||
Jamal Roberts|R:Missouri|9.4||
Ahmad Hardy|R:Missouri|9.2||
Isaac Brown|R:Louisville|8.6||
Dylan Riley|R:Boise State|8.4||
Wayshawn Parker|R:Utah|8.2||
Nate Frazier|R:Georgia|8.2||
LJ Martin|R:BYU|7.6||
DeSean Bishop|R:Tennessee|6.9||
Mark Fletcher|R:Miami|6.8||
Justice Haynes|R:Georgia Tech|6.6||
Cam Cook|R:West Virginia|5.4||
Makhi Hughes|R:Houston|5||`,
WR:`Jaxon Smith-Njigba|SEA|22.4|25.3|WR1 of 2026 by almost 60 points.
Ja'Marr Chase|CIN|21.3|19.7|
CeeDee Lamb|DAL|19.8|21.3|
Puka Nacua|LAR|19.6||MCL surgery in November and a pending free agent.
Amon-Ra St. Brown|DET|18.8|18.8|
Justin Jefferson|MIN|18.2|16.6|
Malik Nabers|NYG|17.4|14.8|
Drake London|ATL|16.8|15.8|
Tetairoa McMillan|CAR|16.7|17|
Tee Higgins|CIN|16.3|17.7|
Chris Olave|NO|16.2|16.8|
Zay Flowers|BAL|15.9|17.2|
Christian Watson|GB|15.7|18.2|WR5 overall in a breakout 2026.
Nico Collins|HOU|15.7||
George Pickens|DAL|15.6|15.6|Pending free agent.
Matthew Golden|GB|15.5|17.2|
Carnell Tate|TEN|15.4|15.2|Top-scoring rookie of 2026.
Rome Odunze|CHI|14.6||
Jameson Williams|DET|14.4|14.1|
Rashee Rice|KC|14.3||Pending free agent.
Luther Burden III|CHI|14.2||
Garrett Wilson|NYJ|14.1||
Ladd McConkey|LAC|14||
Emeka Egbuka|TB|13.8||
DeVonta Smith|PHI|13.6||
Parker Washington|JAX|13.4||Knee injury late in 2026; pending free agent.
DJ Moore|BUF|12.6||
Jaylen Waddle|DEN|12.5||
KC Concepcion|CLE|12.3|11|
Jordan Addison|MIN|11.9||
DK Metcalf|PIT|11.8||
Jordyn Tyson|NO|11.6||
A.J. Brown|NE|11.6||
Mike Evans|SF|11.2||
Denzel Boston|CLE|11.2||
Jakobi Meyers|JAX|11.1||
Marvin Harrison Jr.|HOU|11.1||
Brian Thomas Jr.|JAX|11||
Jalen Coker|CAR|11||
Makai Lemon|PHI|10.9||
Josh Downs|KC|10.8||Pending free agent.
Alec Pierce|IND|10.7||Achilles injury cost him 2026; expected ready for 2027.
Khalil Shakir|BUF|10.5||
Terry McLaurin|WAS|10.4||
Stefon Diggs|WAS|10.3||Pending free agent.
Quentin Johnston|LAC|10.2||
Pat Bryant|DEN|10.1||
Wan'Dale Robinson|TEN|10||
Michael Wilson|ARI|9.9||
Omar Cooper Jr.|NYJ|9.9||
Deebo Samuel Sr.|SF|9.8||Pending free agent.
Harrison Wallace III|ARI|9.8||
Jayden Higgins|HOU|9.7||
Davante Adams|LAR|9.6||Hamstring trouble and pending free agency.
Tre Tucker|LV|9.4||
Chris Godwin Jr.|TB|9.3||
Travis Hunter|JAX|9.2||
Michael Pittman Jr.|PIT|9.2||
Elic Ayomanor|TEN|9.1||
Xavier Worthy|KC|9.1||
De'Zhaun Stribling|SF|9||
Courtland Sutton|DEN|9||
Antonio Williams|WAS|8.9||
Jayden Reed|GB|8.8||Neck injury ended his 2026.
Malachi Fields|NYG|8.7||
Ryan Flournoy|DAL|8.5||
Keon Coleman|BUF|8.4||
Germie Bernard|PIT|8.4||
Ricky Pearsall|SF|8.4||
Chris Bell|MIA|8.3||
Caleb Douglas|MIA|8.3||
Adonai Mitchell|NYJ|8.2||
Romeo Doubs|NE|8.2||
Rashid Shaheed|SEA|8.1||
Josh Cameron|JAX|8||
Ja'Kobi Lane|BAL|7.9||
Reggie Virgil|ARI|7.9||
Devaughn Vele|NO|7.8||
Ted Hurst III|TB|7.8||
Konata Mumpfield|LAR|7.8||
Jalen McMillan|TB|7.7||
Xavier Hutchinson|HOU|7.5||
Tank Dell|HOU|7.4||
Mack Hollins|NE|7.3||
Isaac TeSlaa|DET|7.3||
Jerry Jeudy|CLE|7.2||
Zachariah Branch|ATL|7.2||
Tory Horton|SEA|7.1||
Tre Harris|LAC|7.1||
Xavier Restrepo|TEN|7||
Jahan Dotson|ATL|6.9||
Malik Washington|MIA|6.9||
Cooper Kupp|SEA|6.7||
Keenan Allen|SF|6.6||
Skyler Bell|BUF|6.6||
Savion Williams|GB|6.5||
Marvin Mims Jr.|DEN|6.5||
Rashod Bateman|BAL|6.4||
Cyrus Allen|KC|6.4||
Laquon Treadwell|IND|6.3||
Jack Bech|LV|6.3||
Kalif Raymond|CHI|6.2||
Jaylin Noel|HOU|6.1||
Treylon Burks|WAS|6||
Jalen Nailor|LV|6||
DeMario Douglas|NE|6||
Calvin Ridley|TEN|5.9||
Andrei Iosivas|CIN|5.8||
Xavier Legette|CAR|5.8||
Kyle Williams|NE|5.7||
Tez Johnson|TB|5.6||
Roman Wilson|PIT|5.5||
Simi Fehoko|ARI|5.4||
Anthony Gould|IND|5.3||
Kevin Coleman Jr.|MIA|5.3||
Tai Felton|MIN|5.2||
Jordan Whittington|LAR|5.1||
Luke McCaffrey|WAS|4.8||
Arian Smith|NYJ|4.6||
KeAndre Lambert-Smith|LAC|4.6||
Efton Chism III|NE|4.5||
Jeremiah Smith|R:Ohio State|15.2||The clear top prospect of the 2027 class.
Charlie Becker|R:Indiana|11.8||
Nick Marsh|R:Indiana|10.6||
Cam Coleman|R:Texas|10.5||
Jackson Harris|R:LSU|10.3||
KJ Duff|R:Rutgers|9.9||
Reed Harris|R:Arizona State|9.6||
Ryan Wingo|R:Texas|8.6||
Wyatt Young|R:Oklahoma State|8||
Deuce Alexander|R:Ole Miss|7.7||
Mario Craver|R:Texas A&M|7.4||
Duce Robinson|R:Florida State|7||
Bryant Wesco|R:Clemson|6.8||
Omarion Miller|R:Arizona State|6.4||`,
TE:`Trey McBride|ARI|16.2|16.5|TE1 again in 2026.
Brock Bowers|LV|16.1||
Isaiah Likely|NYG|13|14.8|TE2 in his first Giants season.
George Kittle|SF|12.9|14.2|He will be 34 in October 2027.
Tyler Warren|IND|12.8||
Colston Loveland|CHI|12.7||Knee injury in November 2026.
Harold Fannin Jr.|CLE|12.2||
Sam LaPorta|DET|11.9||
Tucker Kraft|GB|11.2||Knee injury ended his 2026.
Kyle Pitts Sr.|ATL|10.4||
Dalton Kincaid|BUF|10.3||
Travis Kelce|KC|9.8||Turns 38 in October 2027, if he keeps playing.
T.J. Hockenson|MIN|9.3||
Kenyon Sadiq|NYJ|9.2||
Brenton Strange|JAX|8.9||
Jake Ferguson|DAL|8.8||
Cade Otton|TB|8.7||
AJ Barner|SEA|8.6||
Gunnar Helm|TEN|8.6||
Oronde Gadsden II|LAC|8.5||
Juwan Johnson|NO|8.3||
Eli Stowers|PHI|8.2||
Dallas Goedert|PHI|8||
Hunter Henry|NE|7.9||
Chig Okonkwo|WAS|7.8||
Pat Freiermuth|PIT|7.7||
Mark Andrews|BAL|7.7||
Dalton Schultz|HOU|7.6||
Colby Parkinson|LAR|7.5||
Terrance Ferguson|LAR|7.4||
Mason Taylor|NYJ|7.2||
Tommy Tremble|CAR|7.1||
Michael Mayer|LV|7||
Darren Waller|CAR|6.8||
David Njoku|LAC|6.8||
Mike Gesicki|CIN|6.6||
Greg Dulcich|MIA|6.4||
Eli Raridon|NE|6.2||
Tyler Higbee|LAR|5.9||
Evan Engram|DEN|5.8||
Noah Fant|NO|5.3||
Charlie Kolar|LAC|5.1||
Dawson Knox|BUF|5||
Darnell Washington|PIT|4.9||
Cade Stover|HOU|4.8||
Noah Gray|KC|4.6||
Mitchell Evans|CAR|4.5||
Ben Sinnott|WAS|4.4||
Elijah Higgins|ARI|4.3||
Luke Schoonmaker|DAL|4||
Brock Wright|DET|3.9||
Drew Sample|CIN|3.7||
Nate Adkins|DEN|3.6||
John Bates|WAS|3.5||
Jamari Johnson|R:Oregon|8.6||
Trey'Dez Green|R:LSU|8.4||
Luke Reynolds|R:Virginia Tech|7.8||
Hayden Hansen|R:Oklahoma|4.6||`,
K:`Brandon Aubrey|DAL|9.8||
Ka'imi Fairbairn|HOU|9.6||
Jason Sanders|NYJ|9.5|10.6|Top-scoring kicker of 2026.
Cam Little|JAX|9.4||
Will Reichard|MIN|9.2||
Cameron Dicker|LAC|9.1||
Jake Bates|DET|9.1||
Chase McLaughlin|TB|9||
Jason Myers|SEA|8.9||
Spencer Shrader|IND|8.8||
Tyler Bass|BUF|8.8||
Evan McPherson|CIN|8.7||
Eddy Pineiro|SF|8.7||
Wil Lutz|DEN|8.6||
Cairo Santos|CHI|8.5||
Chris Boswell|PIT|8.4||
Rams kicker|LAR|8.4||
Chiefs kicker|KC|8.3||
Ravens kicker|BAL|8.3||
Packers kicker|GB|8.2||
Ryan Fitzgerald|CAR|8.1||
Jake Elliott|PHI|8||
Andy Borregales|NE|8||
Commanders kicker|WAS|7.9||
Joey Slye|TEN|7.8||
Falcons kicker|ATL|7.7||
Charlie Smyth|NO|7.6||
Raiders kicker|LV|7.5||
Chad Ryland|ARI|7.4||
Ben Sauls|NYG|7.3||
Riley Patterson|MIA|7.2||
Andre Szmyt|CLE|7.1||`,
DST:`MIN|9|10.3|Top-scoring defense of 2026.
SEA|8.8||
DEN|8.6||
HOU|8.5||
KC|8||
PIT|7.9||
GB|7.8||
SF|7.7||
TB|7.5||
CLE|7.5||
NYJ|7.4||
DET|7.4||Aidan Hutchinson is coming back from a torn ACL.
JAX|7.2||
LAR|7.2||
PHI|7.1||
BUF|7||
BAL|7||
NE|6.9||
WAS|6.8||
CHI|6.7||
NYG|6.6||
LAC|6.6||
IND|6.4||
CIN|6.2||
ATL|6.1||
CAR|6||
NO|6||
LV|5.8||
DAL|5.7||
TEN|5.6||
MIA|5.5||
ARI|5.4||`};
// added later: kept in a second list so ids in saved leagues do not shift
const RAW2={QB:`Brendan Sorsby|R:Texas Tech|11.8||
Drake Lindsey|R:Minnesota|11||
Conner Weigman|R:Houston|10.6||`,
RB:`Quintrevion Wisner|R:Florida State|5||
C.J. Baxter|R:Kentucky|4.8||
Jordan Lyle|R:Miami|4.8||
Peyton Lewis|R:Virginia|4.6||
Aneyas Williams|R:Notre Dame|4.5||
Braylen Russell|R:Arkansas|4.4||
Jason Brown|R:Arizona State|4.3||
James Peoples|R:Penn State|4.2||
Jeremy Payne|R:TCU|4.1||
Chauncey Bowens|R:Georgia|4||
Jerrick Gibson|R:Purdue|3.8||
Chris Johnson Jr.|R:Clemson|3.7||
Jason Patterson|R:Kentucky|3.6||`,
WR:`Kenny Johnson|R:Texas Tech|5||
Trell Harris|R:Oklahoma|4.8||
Chas Nimrod|R:Auburn|4.4||`,
TE:`Jelani Thurman|R:North Carolina|4.2||
Peter Clarke|R:Temple|4||
Eric Olsen|R:Oregon State|3.8||
Kari Ashley|R:TCU|3.6||`};
const RAW3={QB:`Jayden Maiava|R:USC|11.6||`,
RB:`Kendre Miller|NO|5.2||
Brashard Smith|KC|3.4||`,
WR:`Kayshon Boutte|HOU|7.4||Pending free agent.
Chimere Dike|TEN|5.4||
Troy Franklin|DEN|5||
Devontez Walker|BAL|4.6||
Ryan Coleman-Williams|R:Alabama|9.2||Early second-round pick in a December rookie mock.
Junior Sherrill|R:Vanderbilt|7.6||
Collin Dixon|R:Illinois|7||Declared early for the 2027 draft.`};
const P=[];
for(const src of [RAW,RAW2,RAW3])for(const pos of ['QB','RB','WR','TE','K','DST'])if(src[pos])for(const l of src[pos].split('\n')){
  let f=l.split('|');if(pos==='DST')f=[NFL[f[0]]+' defense',...f];
  const r=f[1].startsWith('R:');
  P.push({id:P.length,n:f[0],pos,nfl:r?null:f[1],col:r?f[1].slice(2):null,ppg:+f[2],y26:f[3]?+f[3]:null,note:f[4]||''});
}
// December 2026 update: name:[projection, 2026 points per game, note, breakout reason]
const TWEAK={
'Jeremiyah Love':[14.7,8.9,'Third overall pick in 2026. Ankle injuries sank his rookie year.','A healthy year two with real receiving skill. Analysts call him a buy.'],
'Omar Cooper Jr.':[11.5,11.7,'Played only six games as a rookie.','Scored 11.7 a game when healthy, and the Jets own three high 2027 picks to help him.'],
'Jaxson Dart':[18.4,null,'Left knee surgery ended his 2026.','He was QB4 in his one full game before the injury.'],
'Emeka Egbuka':[14.5,null,'','A down 2026 lowered his price more than his talent.'],
'Sam LaPorta':[12.5,null,'','A bounce-back pick in a top offense.'],
'Jonah Coleman':[14.8,15.8,'Best points per game of any 2026 rookie back.','He averaged 15.8 a game and now opens the year as the lead back.'],
'Bhayshul Tuten':[14,null,'','Year three with the job in his hands.'],
'Luther Burden III':[14.8,null,'','Heading into year three with Caleb Williams throwing to him.'],
'Alec Pierce':[11.3,null,'An Achilles injury cost him 2026; expected ready for 2027.','Cheap after a lost year.'],
'Fernando Mendoza':[17,14.9,'First overall pick of 2026, now the starter.','Already near 15 a game as a rookie, with Bowers and Jeanty around him.'],
'Jordyn Tyson':[12.2,null,'','Early draft pick with room to grow next to Chris Olave.'],
'Caleb Douglas':[9.6,10.1,'','Quietly over 10 a game as a rookie.'],
'Austin Simmons':[14.4,null,'Declared for the 2027 draft and rising up boards.','His stock is climbing as fast as any passer in the class.'],
'Jeremiah Smith':[15.6,null,'Won the 2026 Heisman. He had not declared for the draft as of late December.','The best receiver prospect in years.'],
'Carnell Tate':[15.4,14.3,'Top-scoring rookie of 2026.'],'KC Concepcion':[11.9,10.8,''],'Emmett Johnson':[10.9,10.6,''],'Antonio Williams':[9.5,9.6,''],'Makai Lemon':[9.8,8.2,'Quiet rookie year.'],'Denzel Boston':[10.8,8.8,''],
'Germie Bernard':[8.4,7.8,''],'Malachi Fields':[8.2,7,''],'Eli Raridon':[7.4,7.7,''],'Josh Cameron':[7.4,6.1,''],'Kenyon Sadiq':[8.2,6,''],'Kevin Coleman Jr.':[5.2,4.6,''],'Kaelon Black':[6.9,5.8,''],'Seth McGowan':[5.4,5,''],'Mike Washington Jr.':[6.6,4.3,''],'Ted Hurst III':[7.8,7.6,''],
'Jadarian Price':[9.3,null,'Lost his job to Zach Charbonnet as a rookie. A risky pick.'],'Eli Stowers':[7,null,'Quiet rookie year.'],'Chris Bell':[7.4,null,'Quiet rookie year.'],
"De'Von Achane":[17,null,'Tore his ACL in September 2026, then signed a four-year extension.'],
'Drew Mestemaker':[15.3,null,'Declared for the 2027 draft. The top passer on several boards.'],'Arch Manning':[14.6,null,'Had not declared for the draft as of late December.'],'CJ Carr':[14.6,null,'Had not declared for the draft as of late December.'],'Darian Mensah':[13.8,null,'Had not declared for the draft as of late December.'],
'Jadan Baugh':[12.4,null,'RB1 of a thin 2027 class, though some scouts call him overrated.'],'Ahmad Hardy':[6.4,null,'Only 16 carries in 2026.']};
// 2026 PPR points per game through week 15 for every regular
const Y26='Jahmyr Gibbs 29.5|Jaxon Smith-Njigba 25.3|Puka Nacua 24.8|Ashton Jeanty 16.2|Ja\'Marr Chase 19.7|Bijan Robinson 18.9|Amon-Ra St. Brown 18.8|Tetairoa McMillan 17|CeeDee Lamb 21.3|Josh Allen 24.4|George Pickens 15.6|Chris Olave 16.8|Trey McBride 16.5|Carnell Tate 14.4|Kenneth Walker III 22.8|Zay Flowers 15.9|Matthew Golden 17.2|Brock Bowers 17.8|De\'Von Achane 8.2|Tee Higgins 17.7|Chuba Hubbard 23.5|Bucky Irving 18.3|Justin Jefferson 16.6|James Cook III 18.5|Christian Watson 18.2|Malik Nabers 14.8|Javonte Williams 17.3|Drake London 14.6|Jameson Williams 14|Parker Washington 14.9|Jeremiyah Love 8.9|DeVonta Smith 17.4|Jonah Coleman 15.8|Quinshon Judkins 11.6|Christian McCaffrey 22.4|Luther Burden III 13.6|Rome Odunze 12.8|Nico Collins 14.6|Omarion Hampton 10.2|Jonathan Taylor 17|Kyren Williams 14.3|Chase Brown 13.2|KC Concepcion 10.8|Emeka Egbuka 10.5|Michael Wilson 13.4|Brock Purdy 23.3|RJ Harvey 12.4|Joe Burrow 22.9|Caleb Williams 20.7|Bhayshul Tuten 15.3|Breece Hall 11.6|TreVeyon Henderson 5.6|Ladd McConkey 10.7|D\'Andre Swift 16.5|Tyler Warren 10.1|DJ Moore 13.5|Trevor Lawrence 17.8|Blake Corum 13.8|Drake Maye 18.2|Cam Skattebo 12.4|Kyle Monangai 12.7|Pat Bryant 13.3|Dak Prescott 22|Antonio Williams 9.6|Marvin Harrison Jr. 7.9|Emmett Johnson 10.6|Harold Fannin Jr. 12.5|Garrett Wilson 13.5|Zach Charbonnet 12.3|Patrick Mahomes 17.9|Khalil Shakir 12.3|Makai Lemon 8.2|Isaiah Likely 14.8|Omar Cooper Jr. 11.6|Jordan Love 21.1|Tre Tucker 10.8|Wan\'Dale Robinson 9|Colston Loveland 8.6|Caleb Douglas 10.1|Ollie Gordon II 11.6|Jaylen Warren 13.3|Jordyn Tyson 8.3|Josh Jacobs 15|Davante Adams 17|Dylan Sampson 8.8|Tony Pollard 15.7|Denzel Boston 8.8|Braelon Allen 11.2|Travis Etienne Jr. 11.1|Jadarian Price 6.8|Bryce Young 19.8|Jalen Coker 11.5|Derrick Henry 15.1|Reggie Virgil 10.5|Jacory Croskey-Merritt 10.4|Deebo Samuel Sr. 13.5|Rashee Rice 10.2|Jared Goff 18.3|Ted Hurst III 7.6|Adonai Mitchell 9.2|DK Metcalf 10.1|Alec Pierce 6.1|C.J. Stroud 19.4|Rhamondre Stevenson 14|Keon Coleman 7|Germie Bernard 7.9|Elic Ayomanor 7.6|Jalen Hurts 16|Tyler Allgeier 9.9|Jakobi Meyers 10.5|A.J. Brown 6|Harrison Wallace III 11.7|Woody Marks 8.3|Xavier Worthy 6.4|Jaylen Waddle 9.4|Bo Nix 15.3|Jordan Addison 9.4|Romeo Doubs 8.6|Kyle Pitts Sr. 8.2|Jaylin Noel 9.5|Malik Washington 9.1|Kenneth Gainwell 7.3|George Kittle 14.2|Malachi Fields 7|Ryan Flournoy 9.3|Emanuel Wilson 10.5|Kaelon Black 5.8|Jonathon Brooks 6.3|Josh Downs 8.3|Audric Estime 8.5|Lamar Jackson 15.8|Tre Harris 7.3|Cam Ward 17.1|Devaughn Vele 9.8|Sam LaPorta 9.8|Brian Thomas Jr. 4|Quentin Johnston 7.2|Stefon Diggs 12.3|Dalton Kincaid 9.2|Saquon Barkley 9.2|Rico Dowdle 6.9|Ja\'Kobi Lane 6|Mason Taylor 8|DeMario Douglas 9.1|David Montgomery 9.5|Kimani Vidal 6.2|Jordan Mason 7.7|T.J. Hockenson 11.6|Xavier Hutchinson 8.8|Kayshon Boutte 7.5|Jake Ferguson 6.8|Mike Washington Jr. 4.3|Jack Bech 7.5|Pat Freiermuth 9.4|Josh Cameron 6.1|Chimere Dike 5.1|Troy Franklin 3.3|Baker Mayfield 12.4|Tyrone Tracy Jr. 5.2|Justin Herbert 13.8|Tucker Kraft 8.4|Kenyon Sadiq 6|MarShawn Lloyd 6.1|Aaron Jones Sr. 11.2|AJ Barner 7.1|Sam Darnold 14.5|Eli Raridon 7.7|Tyjae Spears 4.4|Rachaad White 6.9|Xavier Legette 2.8|Chris Bell 4.4|Savion Williams 7.1|Sean Tucker 5.1|Brenton Strange 7.7|Brian Robinson Jr. 8.6|Roman Wilson 6.4|Chris Rodriguez Jr. 6.7|Michael Mayer 8.2|Seth McGowan 5|Jayden Daniels 16.2|Zachariah Branch 4.2|Konata Mumpfield 6.8|Bam Knight 4.6|Justice Hill 9.1|Isaac TeSlaa 4.3|J.K. Dobbins 6.6|Mike Evans 13.2|Cade Otton 7.2|Tommy Tremble 8.6|Michael Pittman Jr. 3.6|Keenan Allen 9.6|Jaxson Dart 13.7|Kaleb Johnson 3|Kevin Coleman Jr. 4.6|Gunnar Helm 6.3|Raheim Sanders 6.5|Dallas Goedert 9|Kendre Miller 5.8|Tyler Shough 16.6|Tez Johnson 4.2|Alvin Kamara 8|Jacoby Brissett 13.7|Hunter Henry 9|Chig Okonkwo 6.5|Jaylen Wright 2.5|Isiah Pacheco 8.7|Juwan Johnson 8.4|Keaton Mitchell 4.3|Terrance Ferguson 6.4|Cyrus Allen 4.1|Brashard Smith 0.7|Courtland Sutton 5.7|Tory Horton 3.9|Oronde Gadsden II 4.3|Jerry Jeudy 6.3|Kyle Williams 3.2|Tank Dell 8.9|Sione Vaki 3.9|Jahan Dotson 7.7|Will Shipley 3|Terry McLaurin 9.2|Ty Johnson 5.4|Dalton Schultz 7.8|Samaje Perine 6.5|Kaytron Allen 2|Colby Parkinson 5.9|Tank Bigsby 3.2|Travis Kelce 13|Trevor Etienne 1.3|Greg Dulcich 7|Devontez Walker 3.9|Jawhar Jordan 6.9|Efton Chism III 5.1|Xavier Restrepo 6|Darnell Washington 6.1|Fernando Mendoza 14.9|Kirk Cousins 17.7|Matthew Stafford 15|Geno Smith 14.2|Jason Sanders 10.6';
// Projection = half my outlook, half what he just did (pulled a little toward average), except where
// injury, age or a new role makes 2026 misleading. Those are set by hand here: [projection, note, breakout reason]
const SET={
'Puka Nacua':[20.8,'24.8 points a game before November knee surgery. Pending free agent.'],"De'Von Achane":[16.6],'Jeremiyah Love':[15],'TreVeyon Henderson':[10.6,'Illness cost him most of the second half of 2026.'],'Omarion Hampton':[13.7,'Only 10.2 a game in a rough 2026.'],
'Bijan Robinson':[20.4],'Chuba Hubbard':[18.4],'Kenneth Walker III':[19.7],'Ashton Jeanty':[17.6],'Christian McCaffrey':[19.3],'Malik Nabers':[16.8],'Ja\'Marr Chase':[21],'Justin Jefferson':[17.7],'Jaxon Smith-Njigba':[23],'CeeDee Lamb':[20.2],
'Jalen Hurts':[17.8],'Jayden Daniels':[19.2],'Lamar Jackson':[19.6],'Drake Maye':[19.4],'Jaxson Dart':[17.4],'Alec Pierce':[10.6],'Brian Thomas Jr.':[8.8,'Fell to 4 points a game in 2026.'],'A.J. Brown':[9.6,'Quiet first year in New England.'],
'Tucker Kraft':[10.4],'Colston Loveland':[11.8],'Sam LaPorta':[11.4],'Emeka Egbuka':[13],'Marvin Harrison Jr.':[10,'Moved to Houston during 2026 after a slow start.'],'Xavier Worthy':[7.8],'Michael Pittman Jr.':[6.4],
'Davante Adams':[11.6,'17 a game when healthy, but he turns 35 in 2027 and is a free agent.'],'Travis Kelce':[9.8],'Derrick Henry':[12.8],'Saquon Barkley':[10.4,'Just 9.2 a game in 2026, with a late neck injury.'],'Jordyn Tyson':[11],'Rashee Rice':[12,'Dipped to 10.2 a game. Pending free agent.'],
'Mike Evans':[10.8],'Kaytron Allen':[5.6],'Trey Benson':[5.2],'Jayden Higgins':[9.2],'Ricky Pearsall':[8],'Chase Brown':[15,'Pending free agent with an ankle injury late in 2026.'],'Tony Pollard':[13.4,'Pending free agent.'],'Zach Charbonnet':[12.4,'Took over in Seattle. Pending free agent.'],
"D'Andre Swift":[14.6,'Strong 2026, but his contract is up.'],'Kyle Monangai':[12.4,'12.7 a game while sharing the job.','D\'Andre Swift can leave in free agency, which would open up the whole backfield.'],
'Michael Wilson':[12.2,'Quietly 13.4 a game in 2026.','Arizona\'s top receiver with Harrison gone.'],'Pat Bryant':[12,'13.3 a game in his second season.','Stepped up in Denver and is still climbing.'],'Josh Downs':[9.4],'Kirk Cousins':[15.4]};
const GONE=['Dante Moore','LaNorris Sellers']; // going back to college for 2027
const ACC={'Joe Burrow':.69,'Josh Allen':.65,'Brock Purdy':.68,'Jared Goff':.68,'Lamar Jackson':.66,'Jayden Daniels':.67,'Dak Prescott':.67,'Drake Maye':.68,'Jordan Love':.65,'Patrick Mahomes':.66,'Jalen Hurts':.66,'Trevor Lawrence':.62,'Caleb Williams':.61,'Bo Nix':.64,'Anthony Richardson':.57,'Justin Herbert':.66,'C.J. Stroud':.64};
const COL={ARI:'#97233f',ATL:'#a71930',BAL:'#3b2a86',BUF:'#1a4fa0',CAR:'#0079b3',CHI:'#1b2f52',CIN:'#c93c0c',CLE:'#7a3a12',DAL:'#1c4a80',DEN:'#c43f10',DET:'#0b6aa3',GB:'#245a48',HOU:'#8e1a2b',IND:'#13447f',JAX:'#00606e',KC:'#c4182f',LAC:'#0a6fa8',LAR:'#1b45a0',LV:'#4a5054',MIA:'#00757c',MIN:'#5a2f8f',NE:'#15325c',NO:'#7d6a3a',NYG:'#1f3a8a',NYJ:'#17604a',PHI:'#07565c',PIT:'#6b5a10',SEA:'#1d4a72',SF:'#a3140f',TB:'#b0201a',TEN:'#33659c',WAS:'#6a1a1a'};
const MOB={'Josh Allen':.9,'Lamar Jackson':1,'Jayden Daniels':1,'Jalen Hurts':1,'Drake Maye':.7,'Caleb Williams':.6,'Jaxson Dart':.9,'Bo Nix':.6,'Kyler Murray':.8,'Malik Willis':1,'Anthony Richardson':1,'LaNorris Sellers':.9,'Arch Manning':.6,'Tyler Shough':.4,'Daniel Jones':.6,'Trevor Lawrence':.5,'Justin Herbert':.4,'Patrick Mahomes':.4,'Trinidad Chambliss':.8};
for(const p of P){const t=TWEAK[p.n];if(t){p.ppg=t[0];if(t[1])p.y26=t[1];if(t[2])p.note=t[2];p.br=t[3]||''}if(GONE.includes(p.n))p.gone=true}
{const y={},M={QB:16,RB:8,WR:8.5,TE:7,K:8.5,DST:7};for(const l of Y26.split('|')){const i=l.lastIndexOf(' ');y[l.slice(0,i)]=+l.slice(i+1)}
for(const p of P){const v=y[p.n],h=SET[p.n];if(v!=null){p.y26=v;p.ppg=+(p.ppg*.5+(v*.9+M[p.pos]*.1)*.5).toFixed(1)}if(h){p.ppg=h[0];if(h[1])p.note=h[1];if(h[2])p.br=h[2]}}}
// how each man really plays, per game: his 2024 to 2026 NFL stats with 2026 counting most, or his college plays if he is a rookie. Small samples lean toward the average.
// QB: attempts, completion %, yards per attempt, INT %, rushes, yards per rush, rush TDs, TD % | RB: carries, yards per carry, 20-yard run %, targets, catch %, yards per catch, rush TD %, catch TD % | WR and TE: targets, catch %, yards per catch, 20-yard catch %, throw depth, TD % | DST: sacks and takeaways against average
const sKey=(pos,n)=>pos+n.toLowerCase().replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g,'').replace(/[^a-z]/g,''),STYLE={};for(const[k,v]of Object.entries({QB:'Josh Allen|29.7|65.5|7.88|2.63|6.7|5.1|0.75|5.46;Joe Burrow|35.6|69.1|7.57|1.7|2.7|3.6|0.24|6;Brock Purdy|30.3|69.5|8.36|2.15|4.1|4.7|0.21|6.77;Caleb Williams|32.7|62.8|7.4|1.69|4.5|4.9|0.19|4.71;Lamar Jackson|24.5|66|8.43|1.75|5.2|5.9|0.19|6.26;Jayden Daniels|27.7|65|7.03|1.77|6.5|5.9|0.21|4.42;Dak Prescott|35|66|7.43|1.89|3.1|4.1|0.29|5.18;Drake Maye|28.4|67.7|8.17|2.75|5.1|4.8|0.24|5.8;Jordan Love|32.6|64.2|7.72|1.97|2.1|3.9|0.18|5.5;Patrick Mahomes|34.2|64.3|7.3|1.92|3.4|5.1|0.16|4.79;Jalen Hurts|28.8|63.2|6.96|1.74|6.3|4.2|0.42|5.11;Trevor Lawrence|31.4|62.6|7.49|2.44|3.7|4.1|0.28|5.22;Bryce Young|32.7|63.5|7.22|1.83|2.2|4|0.14|5.34;Cam Ward|32.2|64.4|6.5|1.49|3.3|4.4|0.26|3.69;C.J. Stroud|34.2|63.8|7.14|1.79|3.1|4.6|0.08|4.8;Justin Herbert|30|64.5|7.18|2.76|4.8|5.4|0.18|4.28;Jared Goff|32.7|68.4|8.01|1.49|2.3|2.1|0.09|5.48;Jaxson Dart|24.9|65.6|6.98|1.68|5.6|5.2|0.39|4.95;Bo Nix|33.9|63.3|6.58|2.05|4.4|3.5|0.2|4.3;Baker Mayfield|31.2|64.6|6.9|2.43|3.3|5.7|0.14|4.54;Fernando Mendoza|26.7|60.9|7.24|1.82|4|5.2|0.27|4.45;Tyler Shough|35.1|65.4|6.64|2.08|4.1|4.7|0.2|4.01;Kirk Cousins|33.3|65.4|7.16|2.73|2.3|1.3|0.12|4.79;Daniel Jones|31.4|62.1|6.55|2.84|3.6|3.5|0.19|3.35;Kyler Murray|29.3|66.4|6.81|2.04|4.7|5.8|0.14|3.98;Anthony Richardson|21.6|57.7|6.78|2.25|5.9|4.9|0.32|4.04;Sam Darnold|28.6|65.6|7.83|2.95|2.1|4.3|0.04|5.68;Michael Penix Jr.|27.9|61.2|7.21|2.69|2.8|3.7|0.12|3.94;Matthew Stafford|34|66.2|7.25|2.15|1.8|1.6|0.02|5.34;Malik Willis|22.9|61.6|7.22|2.31|4.6|5.8|0.3|4.08;Shedeur Sanders|22.3|64.5|7.4|2.68|3.9|5|0.08|4.28;Geno Smith|29.8|67.2|7.38|2.08|2.6|3.3|0.04|4.5;Spencer Rattler|28.2|64.2|6.74|2.56|3.1|5|0.2|4.12;Ty Simpson|29.4|61.7|7.04|1.51|2.9|4.3|0.12|4.1;J.J. McCarthy|25.7|59.4|7.33|2.86|3.6|4.3|0.14|4.02;Jacoby Brissett|34.9|63.6|6.6|2.05|3.1|3.1|0.09|3.76;Carson Beck|26.9|63|7.03|3.15|1.9|4.1|0.12|4.74;Mason Rudolph|20.5|64|7.04|2.33|2.4|3.1|0.13|3.61;Joe Milton III|24.3|60.9|7.15|2.5|3.8|4.7|0.24|4.3;Kedon Slovis|21.2|63.7|7.93|2.99|2|3.9|0.09|5.31;Andy Dalton|26.2|62.2|6.99|2.75|1.7|2.9|0.07|4.69;Kyle McCord|33.6|57.7|6.43|1.96|2.3|4.2|0.19|3.31;Tommy DeVito|24.2|62.8|6.95|2.35|2.7|4|0.06|4.59;Drew Mestemaker|32|62.6|7.4|2.28|2.2|6.1|0.21|5.03;Arch Manning|28|60.1|6.96|2.49|3.5|5.5|0.21|4.37;Dante Moore|25.6|66.2|7.3|1.72|1.9|4.5|0.05|4.94;CJ Carr|26|63.2|7.31|1.56|1.9|3.9|0.18|5.3;Darian Mensah|31.6|68.8|7.31|1.21|2.2|4.9|0.12|5.14;LaNorris Sellers|26.3|58.7|6.93|2.33|6.4|6.5|0.3|4;Austin Simmons|25.8|60.8|7.34|2.04|1.4|3.6|0.05|5.65;Trinidad Chambliss|30.3|60.8|7.06|1.84|4.1|5|0.31|4.27;Brendan Sorsby|27.5|59.4|7.15|1.78|4.9|5.4|0.27|4.2;Drake Lindsey|29.6|57.4|6.6|1.86|1.1|2.3|0.06|3.17;Conner Weigman|27.1|61.3|7.13|1.52|5.8|4.8|0.32|4.94;Jayden Maiava|29.8|62.5|7.27|2.31|1.4|4.4|0.14|4.5;Deshaun Watson|32.2|64.8|7.12|1.55|5.7|4.6|0.19|3.23;Aaron Rodgers|33.7|63|6.56|1.73|1.7|3.4|0.05|4.63;Drew Lock|23.1|67.4|7.61|1.59|2.9|4|0.1|5.32;Jameis Winston|18|59.5|6.84|3.03|2.3|3.2|0.26|4.57;Marcus Mariota|20|63.1|7.44|1.92|3.6|5.7|0.16|4.82;Tyler Huntley|23.2|68.2|6.83|1.59|4|4.8|0.17|4.06;Jalon Daniels|24.1|62.7|6.36|3.21|4.1|5|0.08|4.16;Tanner McKee|24.6|63.2|6.43|2.19|2|4.1|0.06|3.55;Gardner Minshew|24.4|66.4|6.85|2.12|1.7|3.5|0.07|4.43;Case Keenum|29.5|65.1|7.06|2.11|2.8|3.6|0.29|4.5;Carson Wentz|25.2|60.1|6.81|2.49|2.4|3.2|0.07|4.32',
RB:'Jahmyr Gibbs|18.2|5.06|3.6|5.2|81|9|5.79|4.7;Bijan Robinson|17.6|4.78|3.1|4.9|77|8.9|2.96|4.2;Christian McCaffrey|14.8|4.2|1|6|80|9.7|4.34|7.2;Kenneth Walker III|16.6|4.69|3.3|3.4|77|7.5|3.75|6.1;Chuba Hubbard|15.9|4.68|2.2|3.4|80|7.2|4.73|4.9;James Cook III|18.6|4.95|2.7|2.1|78|8|4.38|4.9;Ashton Jeanty|13.6|3.59|1.1|5.3|75|9.5|1.6|7.1;Jonathan Taylor|18.3|4.39|3|3.6|77|7.9|4.25|3.5;De\'Von Achane|13.1|4.84|3.2|4.8|78|7.4|2.86|5.1;Bucky Irving|17.2|4.49|2.8|3.2|83|7.1|3.29|5.2;Chase Brown|12.6|4.21|1.5|5.1|80|6.1|2.24|4.7;Javonte Williams|15.5|4.15|1.6|3.1|79|5.7|4.34|5.5;Omarion Hampton|14.2|4.09|1.8|2.2|83|6.3|3.08|2.9;D\'Andre Swift|14.6|4.13|1.8|3.2|79|8.4|4.61|3.1;Blake Corum|11|5.21|2.8|1.5|72|7.6|3.53|4.1;Tony Pollard|16.8|4.3|2.1|3.1|76|5.9|2.57|3.8;Quinshon Judkins|14.4|3.67|1.6|2.9|80|7.3|2.94|2.1;Jeremiyah Love|12.3|3.85|1.1|2.3|78|5.5|2.39|5.3;Josh Jacobs|15.8|3.89|1.6|3.1|81|7.5|4.23|5.3;Jonah Coleman|13.8|4.04|1.3|3.7|84|7.4|5.49|2.4;Breece Hall|14.4|3.98|1.9|3.5|76|9.1|1.81|4.1;Bhayshul Tuten|12.5|4|1.2|1.8|80|9.1|3.74|8.4;Kyren Williams|13.8|4.48|1.8|3.7|75|6.9|3.95|5;Cam Skattebo|14.6|4.27|1.4|2.8|76|7.9|3.32|3.7;Derrick Henry|17.5|4.54|3.3|1.9|78|6.4|4.92|4.1;Zach Charbonnet|12.5|4.19|2.5|2.1|80|7.1|3.83|4.2;Rhamondre Stevenson|11.9|4.15|2.6|3.3|80|8.4|3.39|5.6;TreVeyon Henderson|9.8|4.5|2.5|1.9|79|7.2|3.59|3.5;Travis Etienne Jr.|12.8|4.19|2.8|3.3|77|6.7|2.48|4.9;Jaylen Warren|13|4.51|2.9|3.5|77|8.6|1.93|3.4;Saquon Barkley|14.1|4.54|3|2.1|76|7.5|3.59|4;Emmett Johnson|6.9|4.32|0.9|2.5|84|11.4|3.24|6.6;Jadarian Price|9.2|3.95|1.8|2.4|75|7.8|2.57|3.3;Jacory Croskey-Merritt|12|4.14|2|1.3|74|7.2|4.14|3.1;RJ Harvey|6.3|3.93|1.7|4.2|86|8.2|3.71|5.7;Kyle Monangai|11.6|4.5|1.8|1.6|73|8.8|4.3|3;David Montgomery|11.1|3.84|1.1|2.2|83|8.1|3.7|3.6;Tyler Allgeier|10.2|4.08|1.8|1.6|84|6.5|2.93|4.9;Braelon Allen|11.6|4.48|2.3|2.1|76|6.7|2.49|2.7;Woody Marks|11.3|3.69|0.8|2.9|70|7.3|1.84|3.9;Jonathon Brooks|6.2|4.11|1.5|1.5|80|9.5|2.45|5.8;Aaron Jones Sr.|12.3|4.21|1|3|76|7.3|2.65|3.8;Rico Dowdle|10.9|4.29|1.7|3|80|6.3|2.14|3;Jordan Mason|11.1|4.33|2.4|1.2|72|5.6|3.32|3.1;Dylan Sampson|5.3|4.04|1.4|3.8|76|8.4|2.41|3.1;Kenneth Gainwell|6.3|4.53|2.7|3.3|80|7.3|2.43|4.1;Kaytron Allen|5.3|3.85|1.4|0.8|78|9|2.32|3.8;Sean Tucker|6.4|4.42|2.1|0.8|73|7.4|5.88|5.1;Tyrone Tracy Jr.|8.5|4.08|1.8|2.3|76|8.1|3.24|5.4;Tyjae Spears|5|4.11|2.5|3.1|85|6.1|2.89|2.3;J.K. Dobbins|11.9|4.17|1.6|1.4|82|5.1|3.3|2.8;Mike Washington Jr.|8.5|4.16|2.9|0.7|71|6.6|1.92|3.8;Rachaad White|7.6|4.24|1.6|2.7|84|7|2.52|5.4;Raheim Sanders|6.5|4.06|1.9|1.7|83|7.1|4.27|3.1;Ollie Gordon II|10.5|4.16|2.2|1.7|80|5.8|2.94|3.3;Jawhar Jordan|9|4.11|2.5|1.8|84|6.1|3|3.5;Kaelon Black|7.9|4.35|2.5|1|74|6.3|3.5|3.5;Justice Hill|4|5.86|6|3.5|77|7.1|4.19|2.8;Keaton Mitchell|4.7|4.22|2.7|1.9|74|6.5|1.97|4.1;Nicholas Singleton|3.2|3.97|1.9|0.6|79|7.3|3|4.1;Emanuel Wilson|10.7|4.24|1.6|1.3|76|8.4|2.61|4.9;Alvin Kamara|7.8|3.74|0.9|3.7|78|6.4|3.05|5;Jaylen Wright|5.7|3.36|1.3|0.9|74|7.4|2.55|3.3;Isiah Pacheco|10.2|4.02|1.1|2|77|7.2|2.07|4.1;Jaydon Blue|6.4|4.06|2.2|0.9|79|7.5|3.19|4.1;Chris Rodriguez Jr.|7.4|4.16|2.6|0.6|77|8.2|5.6|3.6;MarShawn Lloyd|6.5|3.49|1.2|2.1|80|6.9|3.24|4.7;Tank Bigsby|7.1|4.34|1.9|0.8|74|7.1|3.37|3.7;Demond Claiborne|3.2|4.06|1.9|0.9|80|7|3.09|4;Audric Estime|8.6|4.32|2.4|1|83|7.5|4.09|3.4;Samaje Perine|5.7|4.03|1.2|1.7|82|8.5|3.42|4;Adam Randall|10.7|4.18|1.8|3.5|75|7.2|3.05|5.3;Kaleb Johnson|5.8|3.78|2.9|0.7|67|8.5|2.34|4;Ray Davis|3.9|4.03|1.6|0.9|75|8.9|2.2|6.2;Jordan James|4.2|4.19|1.7|0.6|79|7.8|2.82|4.1;Seth McGowan|5.5|4.93|3.3|0.7|80|5.6|3.92|3.7;Brian Robinson Jr.|8.5|4.15|1.1|1.2|77|6.6|4.07|3.1;Will Shipley|4.2|3.87|1.5|1.3|68|7|2.69|3.4;Trey Benson|6.9|4.5|2.6|2.1|80|6.9|2.74|3.6;Ty Johnson|2.1|4.01|1.7|2.3|83|10.1|3.43|3.7;Kimani Vidal|8|4.21|2.1|2.3|73|7.3|2.43|5.1;Josh Williams|4|4.19|2|3|80|9.1|3.16|3.6;Tahj Brooks|3.9|3.92|1.6|0.4|77|7.6|2.69|4.2;Chris Brooks|3|4.32|2.3|1.7|78|7.4|2.34|4.3;Jarquez Hunter|10|4.25|2.1|2.4|78|7.5|3.29|4.2;DJ Giddens|4.5|4.25|1.6|0.7|77|7.6|2.63|4;Trevor Etienne|3.3|3.74|1.9|0.7|83|7|2.45|3.7;Sione Vaki|4.6|4.37|1.2|1.2|82|7.3|1.97|3.1;Devin Neal|7.1|4.06|2|2.2|81|7|3.34|3.6;LeQuint Allen Jr.|1.4|4.14|1.8|1.2|72|6.4|2.9|3.4;Bam Knight|7|4.44|2.7|2|72|7.4|2.63|3.7;Jadan Baugh|14.7|4.22|2|1.8|81|6.7|4.39|2.6;Kewan Lacy|13.5|4.17|2.1|2.7|69|6.3|3.83|2.7;Jamal Roberts|14.4|4.21|1.8|1.9|75|7.3|2.82|4.8;Ahmad Hardy|9.6|4.37|2.8|0.6|78|6.7|3.06|3.9;Isaac Brown|9.2|4.82|4|1.9|81|7.7|4.13|5.8;Dylan Riley|13.8|4.53|3|2.2|79|9.3|3.69|5.5;Wayshawn Parker|9.2|4.39|2.6|2.6|80|8.2|3.7|10.6;Nate Frazier|9.3|4.32|2|1.3|72|7.2|4.55|4;LJ Martin|12.2|4.43|2.2|2.1|78|7.1|2.92|4.2;DeSean Bishop|15.1|4.25|2.3|1.4|78|7.4|3.68|2.9;Mark Fletcher|11.4|4.16|1.6|2.3|74|7.4|4.92|3.8;Justice Haynes|12.3|4.44|3.5|1.8|79|7.1|3.38|6.1;Cam Cook|17.7|4.26|2.4|2.6|71|7.8|2.68|5.2;Makhi Hughes|12|4.25|1.7|1.7|70|7.6|3.42|3.1;Quintrevion Wisner|8.5|4.16|1.5|2.8|76|8.7|1.74|4.7;C.J. Baxter|8.6|4.25|1.6|1.9|74|6.7|4.04|4.7;Jordan Lyle|4.3|4.08|2|1|72|6.9|1.96|5.7;Peyton Lewis|6|4.03|1.6|0.9|74|7.7|4.07|4.1;Aneyas Williams|6.2|4.17|2|1.2|80|8.4|3.32|5.1;Braylen Russell|5.7|3.92|1.6|0.7|80|7.7|3.22|3.5;Jason Brown|6|4.36|3.5|1.4|76|7.4|3.54|4.1;James Peoples|5.9|3.98|1.1|0.9|77|7.4|2.5|5.6;Jeremy Payne|10.4|4.16|1.8|2.5|79|6.5|2.58|3.1;Chauncey Bowens|5.8|4.03|1.5|1.4|85|8.2|5.46|4.8;Jerrick Gibson|4.5|4.06|1.5|0.7|75|7.4|2.64|4;Chris Johnson Jr.|3.9|4.12|2.4|1.1|74|7.6|3.44|4.1;Jason Patterson|6.7|4.31|1.9|1.3|77|7.1|2.75|3.1;Kendre Miller|8.3|3.59|1|1.6|76|6.1|3.07|3.2;Brashard Smith|3.4|4.05|1.7|2.2|76|7.1|2.7|4.1;Austin Ekeler|5.9|4.18|1.5|2.4|77|7.7|2.81|2.6;Kenny Gainwell|6.3|4.53|2.7|3.3|80|7.3|2.43|4.1;Devin Singletary|6.8|3.66|1.8|1.5|82|7|3.09|5.7;Dameon Pierce|8.6|3.83|1.6|2|72|5.4|3.8|3.6;Kyle Juszczyk|0.7|4.11|2|2|77|8.2|3.37|10.2;Roschon Johnson|5.5|3.92|1.4|1.9|79|8.1|3.95|3.2;Elijah Mitchell|6.1|3.97|1.7|3.8|75|6.2|2.77|3.4;George Holani|5.1|3.79|1.3|1.7|79|7.4|3.21|3.2;Pierre Strong|5.6|3.72|1.5|2.6|78|6.9|2.47|3.2;Corey Kiner|6.2|4.23|2.8|0.4|79|7.6|2.22|3.9;Ameer Abdullah|4.5|4.3|2|1.7|83|6.9|2.5|3.7;Jaleel McLaughlin|5.1|4.63|2.2|1.4|77|5.8|3.29|4.1;Salvon Ahmed|5.6|4.85|2.7|1.1|80|7.5|2.75|3.9;Tyler Goodson|5.1|4.16|1.4|1.2|71|6.8|2.25|4;Isaiah Davis|3.7|4.39|2.3|1.7|78|9.1|2.77|3.4;Dylan Laube|3.2|3.89|1.8|1.5|81|6.5|3.99|3.7;Khalil Herbert|3.2|4.08|1.6|2.1|77|6.9|2.84|3.2;Tyler Badie|2.1|4.2|1.8|1.6|75|8.1|2.68|3.1;Emari Demercado|4.3|4.83|2.3|1.6|74|6.4|2.3|4;Lan Larison|2.4|4.04|1.9|1.1|76|7.1|3|6.1;CJ Donaldson|3.5|4.37|1.7|1.6|79|5.6|2.75|3.5;DeeJay Dallas|1.3|4.29|2.1|0.9|83|7.7|3.05|3.9;Najee Harris|9.3|3.92|2|1.3|79|7.6|2.31|3.4',
WR:'Jaxon Smith-Njigba|9.3|72|15.1|22|10.8|11.4;Ja\'Marr Chase|10.6|67|12.7|17|9.9|8.3;CeeDee Lamb|10.2|65|13.3|20|10.5|8;Puka Nacua|11.1|75|11.8|15|8.8|6.6;Amon-Ra St. Brown|9.3|71|11.8|15|8.6|9.3;Justin Jefferson|9.1|63|12.5|17|10|6.6;Malik Nabers|9.1|65|12.1|18|11.5|6.1;Drake London|8.4|63|14.5|21|10.7|6.8;Tetairoa McMillan|7.7|63|14.7|23|11.3|9.9;Tee Higgins|7.3|67|14.7|20|12.4|12.8;Chris Olave|9.3|64|13.5|19|13.1|6.4;Zay Flowers|7.6|67|14.2|21|8.6|6.7;Christian Watson|6.8|63|16.5|28|14.2|13.4;Nico Collins|7.7|64|13.8|20|12|9.2;George Pickens|8.3|63|14.3|23|12.8|8.5;Matthew Golden|7.1|60|15.1|27|13.5|9;Carnell Tate|7.2|66|15.3|20|11.9|7.2;Rome Odunze|6.3|61|15.8|31|14.5|9.2;Jameson Williams|6.1|64|16.5|28|12.8|11.1;Rashee Rice|6.8|70|11.4|14|6.2|6.7;Luther Burden III|5.9|71|13.3|24|7.7|7.9;Garrett Wilson|8|64|12.6|18|10.3|7.3;Ladd McConkey|6|66|13.5|17|10.6|9.1;Emeka Egbuka|7.1|58|11.5|17|10.6|7.4;DeVonta Smith|7.9|63|13.5|18|11.7|9.2;Parker Washington|7|58|14.9|25|12.4|10.1;DJ Moore|6.1|65|13.3|16|11.7|10.9;Jaylen Waddle|6|63|12.5|19|11.5|7.1;KC Concepcion|6.2|67|12.3|19|9|5;Jordan Addison|5.7|59|13.8|21|12.7|8;DK Metcalf|6.8|57|13.7|22|12.4|7.5;Jordyn Tyson|5.6|68|10.3|16|9|5.9;A.J. Brown|7.3|60|13.3|18|11.9|7.8;Mike Evans|6.8|61|14.9|22|13.1|9.6;Denzel Boston|5.4|55|14.8|17|13.4|8.1;Jakobi Meyers|6.9|64|12.2|17|10|5.5;Marvin Harrison Jr.|5.2|58|13.5|20|12.8|11;Brian Thomas Jr.|4.7|54|13.6|18|13.5|9.8;Jalen Coker|5.6|65|13.3|19|10.1|7.8;Makai Lemon|5.5|68|9.9|13|8.1|5.3;Josh Downs|5.9|63|11|14|9|5.8;Alec Pierce|5|59|18.5|27|17.2|10.3;Khalil Shakir|5.9|73|12.6|16|5.8|6.6;Terry McLaurin|6|63|14.3|21|12.9|9.4;Stefon Diggs|6.5|71|11.5|18|8.7|7.9;Quentin Johnston|5.2|57|15.2|25|12|10.3;Pat Bryant|4.8|70|13.3|21|9.7|10.7;Wan\'Dale Robinson|7.3|67|9.3|10|7.4|6.1;Michael Wilson|7.9|60|11.8|16|11.2|6.7;Omar Cooper Jr.|5.1|72|13.7|18|8.4|8.2;Deebo Samuel Sr.|5.4|72|11.8|16|5.4|8.4;Harrison Wallace III|6.4|67|12.8|18|8.3|6.4;Jayden Higgins|4.2|61|12.9|16|11.8|10.6;Davante Adams|8.3|58|14|21|12.6|13.8;Tre Tucker|5.5|59|14.1|20|12.5|10.3;Chris Godwin Jr.|4.9|71|10|11|6.5|4.5;Travis Hunter|3|66|11.3|18|8.4|7.1;Michael Pittman Jr.|5.2|66|10.8|13|9.5|6.7;Elic Ayomanor|4.5|58|13.2|19|11.1|9.8;Xavier Worthy|5|60|11.1|13|11|6.1;De\'Zhaun Stribling|4.2|66|13|15|11.1|6;Courtland Sutton|6.1|55|12.6|19|12|8.4;Antonio Williams|5.1|71|12|18|10.1|7.2;Jayden Reed|4.5|68|12.5|19|9.1|7.6;Malachi Fields|4.7|52|16.3|24|14.1|7.2;Ryan Flournoy|4.7|70|11.6|13|7.9|7.4;Keon Coleman|4.3|60|12.6|21|13.6|10.9;Germie Bernard|5.5|67|10.1|13|7.7|4.3;Ricky Pearsall|5.5|66|13.7|20|12.5|5.8;Chris Bell|3.9|52|12.1|16|12.2|6.4;Caleb Douglas|5.9|56|15.6|23|12.6|8.3;Adonai Mitchell|4.9|49|15.2|24|15.5|8.3;Romeo Doubs|4.8|63|14.3|23|13.1|10.4;Rashid Shaheed|4.2|60|11.7|16|11.4|4.8;Josh Cameron|3.8|65|13.1|20|8.5|9.2;Ja\'Kobi Lane|5.2|57|14.5|24|14.2|4.9;Reggie Virgil|5.1|51|18.3|25|13.8|13.5;Devaughn Vele|5.4|67|11|9|9.9|8.7;Ted Hurst III|4.4|56|13.5|23|12.7|12.4;Konata Mumpfield|3.6|62|13.1|17|11.9|7.3;Jalen McMillan|4.1|58|12.6|17|11.6|10.5;Xavier Hutchinson|4.8|57|11.9|17|10.8|8.3;Tank Dell|5.2|66|13.7|22|11.7|6;Mack Hollins|4.9|67|11.6|15|11.7|6.7;Isaac TeSlaa|2.7|53|15.2|21|10.8|13.4;Jerry Jeudy|5.2|59|12.6|16|11.7|6;Zachariah Branch|3.2|66|11.2|18|8.6|7.1;Tory Horton|3.2|59|12.2|14|10.9|12.1;Tre Harris|4.1|67|12.1|19|10.1|3.6;Xavier Restrepo|4.7|73|9.4|9|6.5|4.4;Jahan Dotson|3.5|53|17.1|24|14.2|8.9;Malik Washington|4.6|69|10|14|8.8|4.9;Cooper Kupp|4.3|68|11.5|13|8.4|10.6;Keenan Allen|6.6|68|10.1|10|8.8|5.3;Skyler Bell|2.5|54|12.9|19|11.4|8.1;Savion Williams|2.7|72|11.2|17|8.9|6.7;Marvin Mims Jr.|3|68|11.3|18|8.2|5.9;Rashod Bateman|3.6|57|14.9|22|13|9.8;Cyrus Allen|2.6|56|14.9|22|13.1|10;Laquon Treadwell|3.6|57|12.5|15|11.9|6.1;Jack Bech|3.4|67|11.7|14|9.1|7.6;Kalif Raymond|4|68|10.7|12|8.4|5.9;Jaylin Noel|3.1|73|14.5|24|10.1|8.8;Treylon Burks|3.2|58|16.5|26|15.2|10.2;Jalen Nailor|3.7|52|12.2|17|11.9|9.8;DeMario Douglas|4.3|68|13.1|20|9.5|8.3;Calvin Ridley|3.9|56|14.8|25|12.2|6.6;Andrei Iosivas|3.7|60|13.3|18|11.2|7.4;Xavier Legette|4.5|56|12.2|19|11.3|7.9;Kyle Williams|1.9|51|18.4|27|17.1|13.6;Tez Johnson|2.8|60|14.6|18|13|9.4;Roman Wilson|3.4|58|14.7|26|14.7|9.6;Simi Fehoko|3.5|53|12.6|19|12.2|8.3;Anthony Gould|3.5|59|15.2|24|10.2|8.1;Kevin Coleman Jr.|3.4|49|12.9|21|13.1|11.5;Tai Felton|3.2|60|11|16|9.4|5.1;Jordan Whittington|2.4|66|11.4|16|8.5|5.4;Luke McCaffrey|2.3|65|13.3|18|11.5|9.5;Arian Smith|1.9|57|11.8|18|11.4|7.3;KeAndre Lambert-Smith|3.3|52|13.7|22|12.3|7.1;Efton Chism III|2.9|69|11.7|16|9.4|9.5;Jeremiah Smith|8.5|68|14.1|17|12.3|12.3;Charlie Becker|5.7|63|15.7|24|14|12.1;Nick Marsh|5.8|54|13.7|17|11.9|10.9;Cam Coleman|4.5|54|13.2|17|11.3|11.1;Jackson Harris|5.9|65|13.6|17|11.7|9.7;KJ Duff|8.2|57|14.7|20|13|10.1;Reed Harris|8.2|57|14.2|21|12.4|9.7;Ryan Wingo|6.2|63|12.2|15|10.3|7.5;Wyatt Young|6.3|65|13.9|20|12|9.2;Deuce Alexander|5.6|63|12.9|15|11|7.3;Mario Craver|6.1|60|11.9|12|9.8|5.8;Duce Robinson|5.5|52|15.4|24|13.8|8.7;Bryant Wesco|6|59|12.1|13|10.1|5;Omarion Miller|6.3|58|12.1|15|10.1|6.2;Kenny Johnson|5.5|58|13.7|20|11.9|6.4;Trell Harris|5.2|65|13.3|17|11.4|6.8;Chas Nimrod|5.8|59|12.8|19|10.8|9.4;Kayshon Boutte|3.5|67|15.6|28|14.3|11.7;Chimere Dike|4.2|70|9.9|14|8.6|6.8;Troy Franklin|3.6|61|11.5|17|13.2|8.1;Devontez Walker|2.1|59|18.2|28|17.8|12.4;Ryan Coleman-Williams|4.6|63|12.7|18|10.8|8.6;Junior Sherrill|7|63|13.2|18|11.3|6.1;Collin Dixon|7.4|62|13|17|11.1|10.2;Darius Cooper|4.1|54|13.2|19|11.9|13.2;Dontayvion Wicks|4.5|60|12.8|15|11.9|7.6;Jordan Watkins|2.9|69|16.9|30|12.6|7.3;Tyquan Thornton|3.6|62|17.9|30|18.3|11.5;Max Hurleman|4.4|67|13.5|22|11.6|8.8;John Metchie III|3.5|66|11.2|13|7.8|7.7;Darnell Mooney|4.3|50|14.5|21|14.5|5.1;Kendrick Bourne|4.5|68|12.1|14|8.6|3.3;Dohnte Meyers|2.7|66|12.1|16|8.4|6.3;Isaiah Williams|3.1|68|10.7|13|8.1|7.5;Demarcus Robinson|3|62|13.5|19|12.7|9.6;Myles Price|3.3|67|9.7|16|8|7.3;Cody White|2.5|56|14.3|23|10.4|13.7;KaVontae Turpin|2.5|59|13.9|19|9.1|8.8;Ryan Miller|2.5|63|15.7|21|11.2|11.8;Zavion Thomas|2.6|66|12.9|18|14.5|8.1;Tutu Atwell|2.8|59|15.5|23|14.6|5.4;Josh Palmer|3.3|56|15.6|24|14.8|8.9;Bryce Lance|3|50|11.1|14|11.8|8.8;Jalen Tolbert|2.9|58|13.9|21|12.1|9.3;Xavier Gipson|1.7|67|11.5|19|9.8|7.5;Ashton Dulin|2.2|52|15.9|28|11.4|8.7;Van Jefferson|3.2|57|12.4|20|12.3|7.8;Colbie Young|2|65|10.7|18|9.1|11.9;Sterling Shepard|3.5|68|10.7|15|9.2|8.9;Isaiah Bond|3.2|53|15.7|27|13.9|5.6;Xavier Smith|2.1|68|13.3|20|10.7|7.7;Derius Davis|1.6|64|11.6|14|11.5|11.9;J. Michael Sturdivant|2.7|62|12.8|18|11.8|9.5;Quez Watkins|3|57|15.9|25|16.4|10.7;Bo Melton|1.9|55|12.1|15|12.8|9.1;Barion Brown|1.4|69|15.8|22|12.6|6.9;Jalen Royals|2.2|60|10.3|13|8.3|8.6;Dyami Brown|3.1|59|12.1|17|13.9|5.6;Brycen Tremayne|2.2|63|13.3|22|11.4|5.3;Andrew Armstrong|2.2|61|14.2|19|11.3|10;Chris Moore|2.7|56|15.6|21|14.4|10.2;Brandin Cooks|3.1|59|11.8|15|12.1|7.9;Elijah Moore|3.3|62|11|18|10.8|4.7;Tylan Wallace|2.1|67|11.6|16|9.9|7.1;Jauan Jennings|4.6|63|11.6|16|10.4|9.6;Ben Skowronek|1.8|67|12.3|21|9.9|10.5;Jalen Brooks|3.8|48|14.2|22|12.8|6.8;Chris Blair|3.2|51|12.2|18|11.8|6.7;Marquise Brown|4|64|12.3|15|11.5|7.9;Olamide Zaccheaus|3.6|57|9.5|10|8|6.1;Jahdae Walker|2.3|61|14|20|13.4|12.4;Deion Burks|1.8|59|11.9|17|13.6|6.2;Skyy Moore|2.2|59|11.1|16|9|6',
TE:'Trey McBride|9.5|74|9.3|9|6.6|7;Brock Bowers|8.1|72|12|16|7.7|8.7;Isaiah Likely|6.3|67|10.8|11|7.7|10.5;George Kittle|6.2|73|12.4|18|7.7|13.9;Tyler Warren|6.8|68|9.1|9|5.7|5;Colston Loveland|5.3|69|10.6|10|7.3|8.3;Harold Fannin Jr.|6.5|72|11.3|15|5.8|7.7;Sam LaPorta|5.6|69|11.2|12|6.4|8;Tucker Kraft|5|70|11.4|12|5.6|9.4;Kyle Pitts Sr.|5.4|70|10.2|11|6.8|8.4;Dalton Kincaid|4.6|72|13|20|8.5|8.1;Travis Kelce|6.5|69|12|14|7|7.1;T.J. Hockenson|5.4|76|9.7|12|6.5|7.1;Kenyon Sadiq|3.2|74|10.5|12|5.5|6.9;Brenton Strange|4.2|78|11|15|7.3|6.1;Jake Ferguson|4.8|74|7.9|5|5|10.2;Cade Otton|5.2|70|9.9|10|6.2|4.1;AJ Barner|3.8|70|9.7|8|4.3|7.3;Gunnar Helm|4|72|8.9|8|6.2|4.8;Oronde Gadsden II|3.5|68|11.1|12|7.8|7.6;Juwan Johnson|5.1|72|10.8|15|6.7|7.1;Eli Stowers|2.9|68|10.5|11|6.1|5.9;Dallas Goedert|5.1|74|10.5|10|6.6|9.9;Hunter Henry|4.7|75|11.3|14|6.8|8.3;Chig Okonkwo|5|68|9.7|11|6.1|3.4;Pat Freiermuth|4.1|77|10.1|11|6.5|10.8;Mark Andrews|4.3|74|9.1|5|7|7.1;Dalton Schultz|5.4|71|9.8|7|6.5|4.8;Colby Parkinson|3.9|76|8.4|8|4.1|7.7;Terrance Ferguson|3.1|62|12.1|19|9.6|11.2;Mason Taylor|4.2|74|9.6|10|6.9|6.9;Tommy Tremble|3.6|73|10|7|4.4|10.9;Michael Mayer|4.5|73|9.9|9|5.7|4.7;Darren Waller|4.1|69|12|12|9.4|13.8;David Njoku|4.8|69|9.4|6|5.5|6.7;Mike Gesicki|3.7|70|11.9|15|9|11.4;Greg Dulcich|4.3|72|10.3|11|5.7|4.5;Eli Raridon|3.4|66|15.1|19|7.1|11.6;Tyler Higbee|4.4|67|10.4|12|7.1|7.5;Evan Engram|4|65|10.1|11|5.5|4.6;Noah Fant|3.4|70|8.8|7|5|10.6;Charlie Kolar|2.6|69|10.5|9|6.2|7.5;Dawson Knox|2.5|69|10|13|6.4|7.7;Darnell Washington|3.1|69|12.2|14|5.6|8.1;Cade Stover|1.9|74|8.6|11|4.7|6.2;Noah Gray|2.8|72|10.3|10|5.3|5.8;Mitchell Evans|2.2|79|10|11|4.7|8.1;Ben Sinnott|2|75|10.3|12|6.3|9.3;Elijah Higgins|2.5|77|9.7|11|4.4|5.6;Luke Schoonmaker|1.9|72|10|9|6.8|5.4;Brock Wright|2.1|73|9|9|4.4|7.5;Drew Sample|2.2|76|7.7|6|2.8|9;Nate Adkins|2|71|8.4|7|4.9|14.1;John Bates|1.8|73|8.9|9|4.7|8.9;Jamari Johnson|4.6|63|10.5|13|6.5|6.6;Trey\'Dez Green|5.8|73|10.3|12|6.4|7.6;Luke Reynolds|5.8|73|9|11|5|6.7;Hayden Hansen|2|72|9.1|9|5.2|8.3;Jelani Thurman|5.2|66|10.2|13|6.3|10.3;Peter Clarke|3.1|71|11.8|19|7.9|8;Eric Olsen|5.1|68|10.1|14|6.1|6.7;Kari Ashley|5.8|74|10|14|6|5.9;Josh Cuevas|3|75|10.9|9|5.6|11.2;Marlin Klein|2.6|77|9.4|11|5.7|10.9;Sam Roush|2.4|75|10.3|9|5.8|5.2;Brevyn Spann-Ford|2.3|70|10.2|11|5.3|6.6;Nate Boerkircher|1.9|71|11.9|12|7.3|9.9;Jack Endries|2.3|75|9.1|10|4.4|7.8;Davis Allen|2.2|73|8.9|9|5.2|11.8;Max Klare|2.4|73|10.9|9|7.2|9.9;Foster Moreau|2.3|74|9.3|11|5.7|12.3;Jonnu Smith|3.4|73|9.3|7|5.4|6.7;Theo Johnson|3.8|62|11.5|14|7.9|9.4;Teagan Quitoriano|2.5|74|9.7|10|6.3|13.2;Matthew Hibner|2.3|72|12.1|18|4.8|7.8;Adam Trautman|2.1|74|10.4|12|5.4|7.4;Ian Thomas|1.8|79|10.2|10|5.3|9.6;Jeremy Ruckert|2.4|77|8.7|8|4.2|6.9;Gavin Bartholomew|3.1|71|9.1|10|6.1|8;Zach Ertz|4.6|69|9.4|9|7.5|7.3;Daniel Bellinger|2.2|68|9.5|8|5.6|7.2;Keleki Latu|2.9|68|12.2|16|7.8|9.9;Cole Kmet|2.8|71|10.3|13|7.3|8;Austin Hooper|2.2|74|10.1|12|6.3|8;Tanner Hudson|2.4|78|8.4|7|5.2|9;Erick All|3.2|78|8.8|8|4.7|5.6;Bauer Sharp|2.2|72|11.3|14|6.6|6.2;Will Kacmarek|1.8|65|9.5|8|5.3|6.2;Ben Yurosek|1.9|76|11|14|6.4|6.1;Luke Farrell|1.7|70|9|7|5.9|9.6;Charlie Woerner|1.7|67|8.6|7|5.2|8;Mo Alie-Cox|1.9|68|9.7|10|5.6|9.5;Blake Whiteheart|1.4|64|10.1|9|6.4|9.8;Eric Saubert|1.7|67|9|9|5.3|9.1;Tyler Conklin|2.2|73|10.3|11|5.6|6.4',
DST:'ARI|0.82|0.95;ATL|0.86|0.88;BAL|1.07|0.85;BUF|1.01|0.91;CAR|0.89|1.14;CHI|1.12|1.11;CIN|1.05|0.98;CLE|1.14|0.91;DAL|0.99|0.75;DEN|1.18|0.91;DET|1.39|0.88;GB|1.09|1.28;HOU|1.12|0.81;IND|1.03|0.78;JAX|0.84|1.11;KC|0.91|0.98;LAC|0.86|1.05;LAR|0.84|1.01;LV|0.89|1.11;MIA|0.76|0.85;MIN|1.30|1.18;NE|0.99|0.98;NO|1.07|0.98;NYG|0.86|1.05;NYJ|1.12|1.01;PHI|0.97|0.75;PIT|1.05|1.11;SEA|1.14|1.08;SF|1.03|1.21;TB|0.86|1.34;TEN|0.89|0.88;WAS|0.84|1.18'}))for(const l of v.split(';')){const f=l.split('|');STYLE[sKey(k,f[0])]=f.slice(1).map(Number)}
// jersey, trim and number colors
const KIT={};for(const x of 'ARI 97233f 101418 ffffff,ATL a71930 0b0b0c ffffff,BAL 2c1a6b c9a227 ffffff,BUF 0d3b8f c8202f ffffff,CAR 0085ca 101418 ffffff,CHI 13233f d9531e ffffff,CIN e8501a 0c0c0d ffffff,CLE 3a1f0f ff5a14 ffffff,DAL 12305f b8c1c9 ffffff,DEN e8531a 0a2244 ffffff,DET 0076b6 b9c2ca ffffff,GB 1f4a3d ffb81c ffffff,HOU 0c2036 b5202f ffffff,IND 0a3a7d ffffff ffffff,JAX 0d7482 d8a63a ffffff,KC d3172e ffb81c ffffff,LAC 1481c9 ffc423 ffffff,LAR 143f94 ffd12e ffd12e,LV 17191c aab2b8 dfe4e8,MIA 0a8a95 f2682a ffffff,MIN 4f2683 ffc52f ffffff,NE 10284a c8202f ffffff,NO 16171a d3bc8d d3bc8d,NYG 14318a b3202f ffffff,NYJ 125740 ffffff ffffff,PHI 0b4a51 b3bcc0 ffffff,PIT 17181b ffb612 ffffff,SEA 0f2747 6bd12c ffffff,SF ad0f12 c9a86a ffffff,TB c8102e 3a332d ffffff,TEN 4b92db c8202f ffffff,WAS 5f1717 ffb81c ffffff'.split(',')){const[t,...c]=x.split(' ');KIT[t]=c.map(y=>'#'+y)}
// real 2026 jersey numbers (nflverse rosters)
const NUM={};for(const x of 'Kandreszmyt 25;Kandyborregales 8;Kbensauls 30;Kblakegrupe 19;Kbrandonaubrey 17;Kbrandonmcmanus 19;Kcairosantos 8;Kcamerondicker 11;Kcamlittle 39;Kchadryland 38;Kcharliesmyth 39;Kchasemclaughlin 4;Kchrisboswell 9;Kdanielcarlson 38;Kdominiczvada 34;Kdrewstevens 19;Keddypineiro 18;Kevanmcpherson 2;Kharrisonbutker 7;Kharrisonmevis 92;Kjakebates 39;Kjakeelliott 4;Kjakemoody 39;Kjasonmyers 5;Kjasonsanders 19;Kjoeyslye 6;Kjustintucker 25;Kkaimifairbairn 15;Kmattgay 14;Knickfolk 6;Krileypatterson 35;Kryanfitzgerald 10;Kspencershrader 3;Ktreysmack 28;Ktylerbass 16;Ktylerloop 33;Kwillreichard 16;Kwillutz 3;Kzanegonzalez 31;QBaaronrodgers 8;QBandydalton 13;QBanthonyrichardson 5;QBbakermayfield 6;QBbonix 10;QBbrockpurdy 13;QBbryceyoung 9;QBcalebwilliams 18;QBcamward 1;QBcarsonbeck 19;QBcarsonwentz 11;QBcasekeenum 11;QBcjstroud 7;QBdakprescott 4;QBdanieljones 6;QBdeshaunwatson 4;QBdrakemaye 10;QBdrewlock 2;QBfernandomendoza 15;QBgardnerminshew 15;QBgenosmith 7;QBjacobybrissett 11;QBjalenhurts 1;QBjalondaniels 10;QBjameiswinston 19;QBjaredgoff 16;QBjaxsondart 6;QBjaydendaniels 5;QBjjmccarthy 18;QBjoeburrow 9;QBjoemilton 14;QBjordanlove 10;QBjoshallen 17;QBjustinherbert 10;QBkedonslovis 15;QBkirkcousins 8;QBkylemccord 14;QBkylermurray 1;QBlamarjackson 8;QBmalikwillis 2;QBmarcusmariota 8;QBmasonrudolph 2;QBmatthewstafford 9;QBmichaelpenix 9;QBpatrickmahomes 15;QBsamdarnold 14;QBshedeursanders 2;QBspencerrattler 2;QBtannermckee 16;QBtommydevito 16;QBtrevorlawrence 16;QBtylerhuntley 5;QBtylershough 6;QBtysimpson 15;RBaaronjones 33;RBadamrandall 23;RBalvinkamara 41;RBameerabdullah 20;RBashtonjeanty 2;RBaudricestime 30;RBaustinekeler 30;RBbamknight 20;RBbhayshultuten 33;RBbijanrobinson 7;RBblakecorum 24;RBbraelonallen 0;RBbrashardsmith 24;RBbreecehall 20;RBbrianrobinson 15;RBbuckyirving 7;RBcamskattebo 44;RBchasebrown 30;RBchrisbrooks 30;RBchrisrodriguez 24;RBchristianmccaffrey 23;RBchubahubbard 30;RBcjdonaldson 43;RBcoreykiner 9;RBdameonpierce 33;RBdandreswift 4;RBdavidmontgomery 32;RBdeejaydallas 31;RBdemondclaiborne 21;RBderrickhenry 22;RBdevinneal 24;RBdevinsingletary 26;RBdevonachane 28;RBdjgiddens 21;RBdylanlaube 23;RBdylansampson 22;RBelijahmitchell 49;RBemanuelwilson 23;RBemaridemercado 21;RBemmettjohnson 10;RBgeorgeholani 36;RBisaiahdavis 32;RBisiahpacheco 10;RBjacorycroskeymerritt 22;RBjadarianprice 8;RBjahmyrgibbs 0;RBjaleelmclaughlin 42;RBjamescook 4;RBjarquezhunter 27;RBjavontewilliams 33;RBjawharjordan 25;RBjaydonblue 30;RBjaylenwarren 30;RBjaylenwright 5;RBjeremiyahlove 4;RBjkdobbins 17;RBjonahcoleman 20;RBjonathantaylor 28;RBjonathonbrooks 25;RBjordanjames 29;RBjordanmason 27;RBjoshjacobs 8;RBjoshwilliams 18;RBjusticehill 43;RBkaelonblack 26;RBkalebjohnson 26;RBkaytronallen 30;RBkeatonmitchell 34;RBkendremiller 31;RBkennethgainwell 1;RBkennethwalker 9;RBkennygainwell 1;RBkhalilherbert 25;RBkimanividal 28;RBkylejuszczyk 44;RBkylemonangai 25;RBkyrenwilliams 23;RBlanlarison 34;RBlequintallen 5;RBmarshawnlloyd 32;RBmikewashington 4;RBnajeeharris 23;RBnicholassingleton 32;RBolliegordon 0;RBomarionhampton 8;RBpierrestrong 22;RBquinshonjudkins 10;RBrachaadwhite 1;RBraheimsanders 23;RBraydavis 7;RBrhamondrestevenson 38;RBricodowdle 13;RBrjharvey 12;RBroschonjohnson 23;RBsalvonahmed 36;RBsamajeperine 34;RBsaquonbarkley 26;RBseantucker 44;RBsethmcgowan 20;RBsionevaki 33;RBtahjbrooks 25;RBtankbigsby 8;RBtonypollard 20;RBtravisetienne 3;RBtreveyonhenderson 32;RBtrevoretienne 23;RBtreybenson 33;RBtyjaespears 2;RBtyjohnson 26;RBtylerallgeier 22;RBtylerbadie 28;RBtylergoodson 32;RBtyronetracy 29;RBwillshipley 28;RBwoodymarks 4;RBzachcharbonnet 26;TEadamtrautman 82;TEajbarner 88;TEaustinhooper 81;TEbauersharp 84;TEbensinnott 82;TEbenyurosek 85;TEblakewhiteheart 86;TEbrentonstrange 85;TEbrevynspannford 89;TEbrockbowers 89;TEbrockwright 89;TEcadeotton 88;TEcadestover 8;TEcharliekolar 88;TEcharliewoerner 89;TEchigokonkwo 85;TEcolbyparkinson 84;TEcolekmet 85;TEcolstonloveland 84;TEdallasgoedert 88;TEdaltonkincaid 86;TEdaltonschultz 86;TEdanielbellinger 82;TEdarnellwashington 80;TEdarrenwaller 88;TEdavidnjoku 83;TEdavisallen 87;TEdawsonknox 88;TEdrewsample 89;TEelijahhiggins 84;TEeliraridon 82;TEelistowers 87;TEerickall 83;TEericsaubert 81;TEevanengram 1;TEfostermoreau 87;TEgavinbartholomew 86;TEgeorgekittle 85;TEgregdulcich 85;TEgunnarhelm 84;TEharoldfannin 44;TEhunterhenry 85;TEianthomas 80;TEisaiahlikely 9;TEjackendries 84;TEjakeferguson 87;TEjeremyruckert 89;TEjohnbates 87;TEjonnusmith 18;TEjoshcuevas 85;TEjuwanjohnson 83;TEkelekilatu 83;TEkenyonsadiq 16;TEkylepitts 8;TElukefarrell 89;TElukeschoonmaker 86;TEmarkandrews 89;TEmarlinklein 83;TEmasontaylor 85;TEmatthewhibner 88;TEmaxklare 86;TEmichaelmayer 87;TEmikegesicki 88;TEmitchellevans 84;TEmoaliecox 81;TEnateadkins 45;TEnateboerkircher 87;TEnoahfant 87;TEnoahgray 83;TEorondegadsden 86;TEpatfreiermuth 88;TEsamlaporta 87;TEsamroush 87;TEtannerhudson 87;TEteaganquitoriano 47;TEterranceferguson 18;TEtheojohnson 84;TEtjhockenson 87;TEtommytremble 82;TEtraviskelce 87;TEtreymcbride 85;TEtuckerkraft 85;TEtylerconklin 83;TEtylerhigbee 89;TEtylerwarren 84;TEwillkacmarek 89;TEzachertz 86;WRadonaimitchell 15;WRajbrown 1;WRalecpierce 14;WRamonrastbrown 14;WRandreiiosivas 80;WRandrewarmstrong 85;WRanthonygould 6;WRantoniowilliams 14;WRariansmith 82;WRashtondulin 16;WRbarionbrown 19;WRbenskowronek 15;WRbomelton 16;WRbrandincooks 84;WRbrianthomas 7;WRbrycelance 18;WRbrycentremayne 87;WRcalebdouglas 7;WRcalvinridley 0;WRcarnelltate 14;WRceedeelamb 88;WRchimeredike 17;WRchrisbell 18;WRchrisblair 19;WRchrisgodwin 14;WRchrismoore 17;WRchrisolave 12;WRchristianwatson 9;WRcodywhite 14;WRcolbieyoung 86;WRcooperkupp 10;WRcourtlandsutton 14;WRcyrusallen 13;WRdariuscooper 80;WRdarnellmooney 17;WRdavanteadams 17;WRdeebosamuel 19;WRdeionburks 80;WRdemarcusrobinson 11;WRdemariodouglas 3;WRdenzelboston 12;WRderiusdavis 12;WRdevaughnvele 14;WRdevontasmith 6;WRdevontezwalker 81;WRdezhaunstribling 7;WRdjmoore 2;WRdkmetcalf 4;WRdohntemeyers 81;WRdontayvionwicks 13;WRdrakelondon 5;WRdyamibrown 6;WReftonchism 86;WRelicayomanor 5;WRelijahmoore 19;WRemekaegbuka 2;WRgarrettwilson 5;WRgeorgepickens 3;WRgermiebernard 17;WRharrisonwallace 83;WRisaacteslaa 18;WRisaiahbond 0;WRisaiahwilliams 18;WRjackbech 18;WRjahandotson 4;WRjahdaewalker 9;WRjakobilane 6;WRjakobimeyers 3;WRjalenbrooks 86;WRjalencoker 18;WRjalenmcmillan 11;WRjalennailor 9;WRjalenroyals 11;WRjalentolbert 1;WRjamarrchase 1;WRjamesonwilliams 1;WRjauanjennings 14;WRjaxonsmithnjigba 11;WRjaydenhiggins 81;WRjaydenreed 11;WRjaylenwaddle 17;WRjaylinnoel 13;WRjerryjeudy 3;WRjmichaelsturdivant 87;WRjohnmetchie 13;WRjordanaddison 3;WRjordanwatkins 17;WRjordanwhittington 88;WRjordyntyson 0;WRjoshcameron 19;WRjoshdowns 12;WRjoshpalmer 5;WRjustinjefferson 18;WRkalifraymond 14;WRkavontaeturpin 9;WRkayshonboutte 14;WRkcconcepcion 1;WRkeandrelambertsmith 84;WRkeenanallen 3;WRkendrickbourne 17;WRkeoncoleman 0;WRkevincoleman 21;WRkhalilshakir 10;WRkonatamumpfield 4;WRkylewilliams 18;WRladdmcconkey 15;WRlaquontreadwell 13;WRlukemccaffrey 15;WRlutherburden 10;WRmackhollins 13;WRmakailemon 9;WRmalachifields 88;WRmaliknabers 1;WRmalikwashington 6;WRmarquisebrown 0;WRmarvinharrison 18;WRmarvinmims 19;WRmatthewgolden 0;WRmaxhurleman 84;WRmichaelpittman 11;WRmichaelwilson 14;WRmikeevans 5;WRmylesprice 4;WRnicocollins 12;WRolamidezaccheaus 14;WRomarcooper 11;WRparkerwashington 11;WRpatbryant 13;WRpukanacua 12;WRquentinjohnston 1;WRquezwatkins 9;WRrasheerice 4;WRrashidshaheed 22;WRrashodbateman 7;WRreggievirgil 82;WRrickypearsall 1;WRromanwilson 14;WRromeodoubs 87;WRromeodunze 15;WRryanflournoy 19;WRryanmiller 11;WRsavionwilliams 83;WRsimifehoko 80;WRskylerbell 13;WRskyymoore 23;WRstefondiggs 3;WRsterlingshepard 87;WRtaifelton 13;WRtankdell 1;WRtedhurst 17;WRteehiggins 5;WRterrymclaurin 17;WRtetairoamcmillan 4;WRtezjohnson 15;WRtoryhorton 15;WRtravishunter 12;WRtreharris 9;WRtretucker 1;WRtreylonburks 13;WRtroyfranklin 11;WRtutuatwell 8;WRtylanwallace 16;WRtyquanthornton 2;WRvanjefferson 12;WRwandalerobinson 4;WRxaviergipson 80;WRxavierhutchinson 19;WRxavierlegette 17;WRxavierrestrepo 87;WRxaviersmith 14;WRxavierworthy 1;WRzachariahbranch 17;WRzavionthomas 13;WRzayflowers 4'.split(';')){const[k,v]=x.split(' ');NUM[k]=v}
// the other players on the field: five blockers by number, then eleven defenders, most snaps in 2026 (nflverse)
const CREW={};for(const x of 'ARI|65,73,72,74,66|Sweat 10,Nolen 97,Lopez 51,Stills 55,Wilson 1,Gibbens 50,Browning 5,Burke 29,Clark 13,Baker 3,Williams 31;ATL|71,63,62,65,70|Thomas 99,Dexter 95,Smith 92,Harrison 96,Daniels 53,Perkins 56,Smith 55,Henderson 26,Terrell 24,Watts 31,Brown 29;BAL|70,74,64,71,79|Green 15,Jones 98,Madubuike 92,Young 9,Smith 0,Simpson 32,Burke 97,Wiggins 2,Humphrey 44,Starks 24,Hamilton 14;BUF|73,64,66,70,79|Chubb 9,Walker 96,Carter 90,Oliver 91,Bernard 8,Williams 42,Parker 99,Igbinosun 21,Benford 47,Bishop 24,Hooker 22;CAR|63,50,77,68,57|Phillips 5,Brown 95,Wharton 98,Umanmielen 3,Lloyd 55,Okereke 58,Dodson 33,Lee 24,Jackson 2,Moehrig 7,Wheatley 20;CHI|58,62,67,73,79|Edwards 53,Jarrett 50,Simmons 99,Sweat 98,Bush 12,Jackson 48,Sewell 44,Johnson 1,Muhammad 24,Thieneman 31,Hicks 22;CIN|75,63,64,66,71|Mafe 53,Lawrence 97,Allen 93,Murphy 99,Carter 49,Knight 44,Bozeman 47,Turner 0,Hill 23,Battle 27,Cook 6;CLE|55,77,74,70,58|Williams 5,Collins 96,Graham 94,Verse 8,Schwesinger 49,Mascarenas-Arnold 42,Reid 59,Ward 21,Campbell 7,Delpit 9,Hickman 33;DAL|78,73,56,52,60|Gary 7,Clark 97,Williams 92,Ezeiruaku 6,James 50,Winters 53,Barham 55,Durant 2,Porter 25,Downs 13,Hooker 24;DEN|72,77,60,74,69|Allen 99,Roach 97,Jones 93,Bonitto 15,Singleton 49,Strnad 40,Tillman 92,Moss 21,McMillian 29,Jones 22,Hufanga 9;DET|76,69,64,70,58|Barnes 55,McNeill 54,Williams 91,Wonnum 98,Moore 8,Nowaske 53,White 45,McCreary 21,Ya-Sin 23,Clark 36,Branch 32;GB|71,77,62,72,79|Van Ness 90,Wyatt 95,McClellan 55,Sorrell 99,Franklin 44,McDuffie 58,Hopper 59,Nixon 25,Cisse 2,Williams 33,McKinney 29;HOU|79,66,63,69,77|Anderson 51,Togiai 72,Rankins 98,To’oTo’o 39,Hansen 35,Woodaz 30,Al-Shaair 0,Lassiter 3,Stingley 24,Bullock 2,Pitre 5;IND|79,71,60,62,75|Latu 97,Adebawore 95,Stewart 90,Key 98,Boettcher 50,Allen 53,Ajiake 58,Ward 7,Walley 27,Bynum 0,Haulcy 25;JAX|70,75,73,76,72|Walker 44,Armstead 91,Orhorhoro 99,Hines-Allen 41,Oluokun 23,Miller 51,Gardeck 47,Brown 1,Lewis 2,Johnson 6,Bates 0;KC|70,76,52,65,77|Tranquill 23,Jones 95,Tonga 92,Karlaftis 56,Bolton 32,Cochrane 43,McDonald 44,Williams 20,Delane 5,Gilman 17,Conner 27;LAC|76,66,60,69,77|Tuipulotu 45,Tart 93,Caldwell 99,Mack 52,Phillips 53,Mesidor 90,Henley 0,Hart 20,Still 4,Molden 2,Jefferson 23;LAR|77,69,65,73,71|Young 0,Fiske 55,Donald 99,Stewart 10,Garrett 95,Speights 48,Bailey 47,McDuffie 22,Wallace 30,Lake 37,Kinchens 5;LV|74,70,65,76,60|Crosby 98,Fatukasi 94,Butler 69,Paye 95,Dean 17,Walker 7,Eichenberg 44,Stokes 5,Johnson 3,Chinn 11,Stukes 31;MIA|52,71,55,77,74|Brooks 20,Grant 78,Cooper 97,Uche 9,Rodriguez 10,Robinson 44,Gay 40,Marshall 4,Brents 8,Taaffe 16,Trader 11;MIN|75,76,64,60,71|Redmond 61,Rodriguez 50,Orange 97,Turner 15,Wilson 55,Cashman 51,Van Noy 17,Murphy 7,Pierre 23,Metellus 44,Smith 22;NE|66,75,55,65,76|Ponder 91,Williams 97,Durden 94,Jones 5,Elliss 53,Spillane 14,Jacas 50,Gonzalez 0,Jones 25,Byard 31,Woodson 4;NO|75,76,78,51,71|Young 99,Broughton 91,Wooden 50,Granderson 96,Elliss 55,Werner 20,Stutsman 28,McKinstry 1,Riley 29,Blackmon 23,Sanker 7;NYG|78,76,60,67,72|Carter 3,Reader 98,Harris 93,Thibodeaux 5,Reese 52,McFadden 41,Edmunds 49,Banks 2,Phillips 22,Holland 8,Washington 24;NYJ|70,66,71,64,61|Bailey 31,Phillips 97,Briggs 91,Enagbare 52,Sherwood 44,Davis 56,McDonald 9,Thomas 1,Stephens 21,Belton 6,Fitzpatrick 29;PHI|68,56,66,69,72|Smith 3,Carter 98,Ojomo 97,Ebiketie 17,Campbell 11,Trotter 54,Hunt 58,Mitchell 27,DeJean 33,Mukuba 24,Epps 29;PIT|76,67,54,74,71|Watt 90,Heyward 97,Benton 95,Highsmith 56,Queen 6,Wilson 41,Herbig 51,Ramsey 5,Dean 35,Brisker 3,Spears-Jennings 28;SEA|67,76,61,53,72|Lawrence 0,Murphy 91,Williams 99,Hall 58,Jones 13,Thomas 32,Nwosu 7,Witherspoon 21,Jobe 29,Love 20,Emmanwori 3;SF|71,75,64,77,76|Greenlaw 57,Odighizuwa 92,Buckner 99,White 56,Warner 54,Dugger 53,Wallow 49,Green 0,Lenoir 2,Brown 27,Sigle 36;TB|78,68,62,69,67|Kancey 94,Vea 50,Nunez-Roches 56,Diaby 0,Anzalone 34,Trotter 45,Bain 3,McCollum 27,Parrish 25,Smith 23,Melifonwu 5;TEN|55,70,51,77,75|Gray 33,Thomas 90,Stackhouse 93,Johnson 11,Hill 53,Barton 50,Faulk 15,Flott 18,Williams 25,Winston 23,Adams 29;WAS|72,75,63,67,74|Chaisson 45,Tuttle 96,Settle 97,Oweh 98,Styles 52,Luvu 4,Armstrong 92,Robertson 2,Amos 23,Reaves 39,Cross 25'.split(';')){const[t,o,d]=x.split('|');CREW[t]={ol:o.split(','),d:d.split(',').map(y=>{const i=y.lastIndexOf(' ');return{n:y.slice(0,i),j:y.slice(i+1)}})}}
if(typeof module!=='undefined')module.exports={CREW,P,NFL,MOB,ACC,COL,STYLE,sKey,KIT,NUM};
