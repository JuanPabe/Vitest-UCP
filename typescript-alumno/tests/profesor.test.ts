import { describe, expect, test } from "vitest";
import { Profesor } from "../src/profesores.js";

describe("Profesor", () => {
    test("debe guardar su nombre y legajo", () => {
        const profesor = new Profesor("Carlos", 12345);

        expect(profesor.nombre).toBe("Carlos");
        expect(profesor.legajo).toBe(12345);
    });
});