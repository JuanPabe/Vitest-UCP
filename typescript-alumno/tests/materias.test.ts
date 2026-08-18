import { describe, expect, test } from "vitest";
import { Materia } from "../src/materias.js";

describe("Materia", () => {
	test("debe guardar su nombre, año y carrera", () => {
		const materia = new Materia("Matematicas", 1, "Ingenieria Informatica");

		expect(materia.nombre).toBe("Matematicas");
		expect(materia.año).toBe(1);
		expect(materia.carrera).toBe("Ingenieria Informatica");
	});
});
