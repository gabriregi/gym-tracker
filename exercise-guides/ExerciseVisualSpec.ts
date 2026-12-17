/**
 * Schema dei dati per ExerciseGuideCard (vedi index.html, sezione "guide visive degli esercizi").
 * L'app è un singolo file HTML senza build TypeScript: questi tipi documentano e fissano il formato
 * di `exercise-visual-specs.json`, che `embed.js` copia dentro index.html tra i marcatori GUIDES.
 */

export type Pt = [x: number, y: number];

export type Equipment = "barbell" | "dumbbell" | "cable" | "machine" | "bodyweight" | "bench" | "bar" | "box";

export type MuscleId =
  | "lats" | "traps" | "rhomboids" | "biceps" | "triceps" | "forearms"
  | "delts_front" | "delts_side" | "delts_rear" | "pecs"
  | "quads" | "glutes" | "hamstrings" | "calves" | "core" | "lowerback";

/** Segmenti del corpo evidenziabili sulla sagoma. */
export type Segment = "torso" | "thigh" | "shin" | "uarm" | "farm";
/** Articolazioni su cui disegnare un cerchio (ventre muscolare). */
export type JointName = "sh" | "hip" | "knee" | "elb" | "wr" | "ank";
/** Articolazioni su cui misurare un angolo. */
export type AngleJoint = "elbow" | "knee" | "hip" | "shoulder";

/**
 * Posa in coordinate del viewBox 120×100 (profilo, il corpo guarda a destra).
 * Gli angoli sono in gradi: 0 = su, 90 = destra, 180 = giù.
 * Gamba: `f` (piede, cinematica inversa) oppure `th`/`sn` (coscia/stinco). Braccio: `w` (polso) oppure `ua`/`fa`.
 */
export interface PoseSpec {
  h: Pt;            // anca
  t: number;        // inclinazione del busto
  hd?: number;      // inclinazione della testa rispetto al busto
  f?: Pt; f2?: Pt;  // piede vicino e lontano
  th?: number; sn?: number;
  w?: Pt;           // polso fissato (es. sbarra delle trazioni)
  ua?: number; fa?: number;
  ks?: 1 | -1; ks2?: 1 | -1; es?: 1 | -1; // lato in cui piegano ginocchio e gomito
  toe?: 0 | 1;
  noarm?: 1;        // non disegnare il braccio (es. bilanciere sulla schiena)
}

export type Role = "primary" | "secondary";

export interface ExerciseVisualSpec {
  id: string;                          // id dell'esercizio in EX (es. "lat")
  equipment: Equipment[];
  view: "side";
  start: PoseSpec;                     // posizione iniziale (disegnata sfumata)
  end: Partial<PoseSpec>;              // cambia solo ciò che si muove (posizione finale, piena)
  scene: {
    lines: string[];                   // elementi fissi: panca, sbarra, sedile ("x,y x,y ...")
    cable?: Pt;                        // ancoraggio del cavo
    implement?: "bar" | "db";
    implementAt?: "wr" | "sh";
  };
  track: { pt: "wr" | "sh" | "hip" | "head" | "ank" | "knee"; bend?: number }[]; // frecce di traiettoria
  angles: { joint: AngleJoint; pose: "start" | "end" }[];                          // angoli chiave
  highlight: ({ seg: Segment; role: Role } | { at: JointName; r: number; role: Role })[];
  muscles: { primary: MuscleId[]; secondary: MuscleId[] };
  steps: { setup: string; path: string; control: string };
  mistake?: string;
}
