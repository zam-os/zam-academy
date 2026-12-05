import type { Database, QueryExecResult, SqlJsStatic } from "sql.js";

const SCHEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE buch (
  buch_id INTEGER PRIMARY KEY,
  titel TEXT NOT NULL,
  kategorie TEXT NOT NULL
);
CREATE TABLE person (
  person_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
INSERT INTO buch VALUES
  (1, 'Stadt aus Papier', 'Roman'),
  (2, 'Spuren im Wald', 'Sachbuch'),
  (3, 'Roboter in der Pause', 'Roman'),
  (4, 'Sterne über Bayern', 'Sachbuch');
INSERT INTO person VALUES (1, 'Mina'), (2, 'Cem'), (3, 'Jo');
`;

const INITIAL_LOANS = `
INSERT INTO ausleihe VALUES
  (101, 1, 1, 'offen'),
  (102, 1, 2, 'zurück'),
  (103, 2, 2, 'offen'),
  (104, 3, 1, 'offen'),
  (105, 2, 3, 'zurück');
`;

export type Reference = "book" | "person";
const TARGETS = { book: "buch(buch_id)", person: "person(person_id)" };

export function loanSchema(bookTarget: Reference, personTarget: Reference): string {
  return `CREATE TABLE ausleihe (
  ausleihe_id INTEGER PRIMARY KEY,
  buch_id INTEGER NOT NULL REFERENCES ${TARGETS[bookTarget]},
  person_id INTEGER NOT NULL REFERENCES ${TARGETS[personTarget]},
  status TEXT NOT NULL CHECK (status IN ('offen', 'zurück'))
);`;
}

export function openLibrary(sqlite: SqlJsStatic, schema = loanSchema("book", "person")): Database {
  const db = new sqlite.Database();
  try {
    db.run(SCHEMA + schema + INITIAL_LOANS);
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

export const JOIN_BOOKS = "FROM ausleihe AS a\nJOIN buch AS b ON a.buch_id = b.buch_id";
const JOIN_PEOPLE = "JOIN person AS p ON a.person_id = p.person_id";
export const LOAN_REPORT = `SELECT a.ausleihe_id, b.titel, a.status\n${JOIN_BOOKS}`;
const FULL_REPORT = `SELECT a.ausleihe_id, b.titel, p.name, a.status\n${JOIN_BOOKS}\n${JOIN_PEOPLE}`;
const INSERT_LOAN = "INSERT INTO ausleihe VALUES ($id, $book, $person, 'offen');";
const GENRES = [null, "Roman", "Sachbuch"] as const;
const STATUSES = [null, "offen", "zurück"] as const;
export type GenreIndex = 0 | 1 | 2;
export type StatusIndex = 0 | 1 | 2;

export function readLibrary(db: Database, view: "books" | "people" | "loans" | "report"): QueryExecResult {
  const statements = {
    books: "SELECT * FROM buch ORDER BY buch_id;",
    people: "SELECT * FROM person ORDER BY person_id;",
    loans: "SELECT * FROM ausleihe ORDER BY ausleihe_id;",
    report: `${FULL_REPORT}\nORDER BY a.ausleihe_id;`,
  };
  return db.exec(statements[view])[0];
}

export interface LoanFilter {
  genre: GenreIndex;
  status: StatusIndex;
  operator?: "AND" | "OR";
}

/** The query structure comes from the lab controls. Data values go into bindings. */
export function prepareReport(filter: LoanFilter): {
  sql: string;
  bindings: Record<string, string>;
} {
  const clauses: string[] = [];
  const bindings: Record<string, string> = {};
  const genre = GENRES[filter.genre];
  const status = STATUSES[filter.status];
  if (genre) {
    clauses.push("b.kategorie = $kategorie");
    bindings.$kategorie = genre;
  }
  if (status) {
    clauses.push("a.status = $status");
    bindings.$status = status;
  }
  const where = clauses.length ? "\nWHERE " + clauses.join(` ${filter.operator ?? "AND"} `) : "";
  return { sql: `${LOAN_REPORT}${where}\nORDER BY a.ausleihe_id;`, bindings };
}

export function filterLoans(db: Database, filter: LoanFilter) {
  const query = prepareReport(filter);
  const statement = db.prepare(query.sql, query.bindings);
  try {
    const columns = statement.getColumnNames();
    const values: QueryExecResult["values"] = [];
    while (statement.step()) values.push(statement.get());
    return { ...query, result: { columns, values } };
  } finally {
    statement.free();
  }
}

/** Every attempt uses a new copy so that the same lab settings always show the same result. */
export function tryLoan(sqlite: SqlJsStatic, id: number, book: number, person: number, schema?: string) {
  const db = openLibrary(sqlite, schema);
  try {
    let outcome: "inserted" | "duplicate" | "missing-reference";
    try {
      db.run(INSERT_LOAN, { $id: id, $book: book, $person: person });
      outcome = "inserted";
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message.includes("UNIQUE constraint failed")) outcome = "duplicate";
      else if (message.includes("FOREIGN KEY constraint failed")) outcome = "missing-reference";
      else throw error;
    }
    return { outcome, result: readLibrary(db, "loans") };
  } finally {
    db.close();
  }
}
