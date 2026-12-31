import type { LabState } from "../model/types";

// The diagram and the written observations describe the same outcome.
export function fireResult({ brand, loeschmittel }: LabState) {
	if (brand === "fettpfanne") {
		const water = loeschmittel === "wasser";
		let observation = "Das Öl brennt. Halte Abstand zur Pfanne und versuche nie, selbst zu löschen.";
		if (water) observation = "Wasser verdampft schlagartig und reißt brennende Öltropfen mit.";
		if (loeschmittel === "ersticken") {
			observation = "Um die Flammen zu ersticken, müsstest du gefährlich nah an die Pfanne. Bleib weg!";
		}
		if (loeschmittel === "notruf") {
			observation = "Du bist in Sicherheit und hast die Feuerwehr gerufen. Bleib am Telefon und warte auf Rückfragen.";
		}
		return {
			extinguished: false,
			caption: water ? "Gefahr einer Fettexplosion!" : "Nicht selbst löschen!",
			observation,
			guidance: "Bring dich in Sicherheit, warne andere und ruf von einem sicheren Ort 112.",
		};
	}
	if (loeschmittel === "notruf") {
		return {
			extinguished: false,
			caption: "Hilfe im Notfall",
			observation: "Ein Notruf holt Hilfe. Die Flamme im Modell brennt weiter.",
			guidance: "Bei einem echten Brand gehst du in Sicherheit, warnst andere und rufst 112.",
		};
	}
	if (loeschmittel === "wasser" && brand === "kerze") {
		return {
			extinguished: false,
			caption: "Kein Wasser auf heißes Wachs!",
			observation: "Heißes Wachs kann durch Wasser gefährlich spritzen.",
			guidance: "Untersuche im Modell, was ohne Sauerstoffnachschub passiert.",
		};
	}
	if (loeschmittel === "wasser" || loeschmittel === "ersticken") {
		const cooling = loeschmittel === "wasser";
		return {
			extinguished: true,
			caption: cooling ? "Holz abgekühlt" : "Sauerstoff fehlt",
			observation: cooling
				? "Wasser kühlt das Holz unter seine Entzündungstemperatur ab."
				: "Ohne Nachschub reicht der Sauerstoff bald nicht mehr für die Flamme.",
			guidance: "Eine Bedingung für Feuer fehlt. Die Flamme im Modell erlischt.",
		};
	}
	return {
		extinguished: false,
		caption: "Die Flamme brennt",
		observation: "Brennstoff, Sauerstoff und die nötige Wärme sind vorhanden.",
		guidance: "Teste im Modell, was passiert, wenn eine Bedingung fehlt.",
	};
}
