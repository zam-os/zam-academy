// Until version 0.1 every lesson had two levels. Level 1 was the quick check
// and the two cases, level 2 had three or four tasks of its own. These are the
// ids of those tasks. Stored progress may name them, so the list stays as it
// is: a child who finished either level keeps the lesson and its stars.
export const FORMER_LEVEL_2: Record<string, string> = {
	"b5-geraete": "t1 t2 t3 t4",
	"b5-beobachten-vergleichen": "t1 t2 t3",
	"b5-erkenntnisweg": "t1 t2 t3",
	"b5-mikroskop": "t1 t2 t3 t4",
	"b5-modelle-protokolle": "t1 t2 t3",
	"b5-quellen-vortrag": "t1 t2 t3",
	"b5-fakten-bewerten": "t1 t2 t3 t4",
	"b5-kennzeichen-tier": "t1 t2 t3 t4",
	"b5-pflanzen-leben": "t1 t2 t3",
	"b5-zelle-grundbaustein": "t1 t2 t3 t4",
	"b5-organismus-ebenen": "t1 t2 t3",
	"b5-organe-arbeitsteilung": "t1 t2 t3",
	"b5-atmung-kreislauf": "t1 t2 t3 t4",
	"b5-verdauung-nerven": "t1 t2 t3 t4",
	"b5-skelett-wirbelsaeule": "t1 t2 t3",
	"b5-muskeln-gelenke": "t1 t2 t3",
	"b5-gesunderhaltung": "t1 t2 t3",
	"b5-wildtiere": "t1 t2 t3",
	"b5-haustiere-zucht": "t1 t2 t3",
	"b5-nutztiere-haltung": "t1 t2 t3",
	"b5-heimtiere-verantwortung": "t1 t2 t3",
	"b5-bluetenpflanzen-bau": "t1 t2 t3",
	"b5-bluete-vielfalt": "t1 t2 t3",
	"b5-wild-kulturpflanzen": "t1 t2 t3",
	"b5-nutzpflanzen-getreide": "t1 t2 t3 t4",
};
/**
 * The mark of a finished level 1, stored like a solved task. The third
 * required task is newer than that level, so nobody can have solved it there.
 */
export const FORMER_LEVEL_1 = "level-1";
