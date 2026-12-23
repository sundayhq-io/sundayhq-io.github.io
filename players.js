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
if(typeof module!=='undefined')module.exports={P,NFL,MOB,ACC,COL};
