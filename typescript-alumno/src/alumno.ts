export class Alumno {
	constructor(
		public nombre: string,
		public edad: number,
		public legajo: number = 0,
	) {}

	esMayorDeEdad(): boolean {
		return this.edad >= 18;
	}
}
