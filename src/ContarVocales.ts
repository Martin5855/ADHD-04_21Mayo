export class ContarVocales {
    // atributos
    //texto que ingresa el usuario
    private texto:string="";
    private contar: number = 0;
    //contiene todos los caracteres que vamos a verificar (vocales)
    private vocales: string = "aeiouAEIOUáéíóúÁÉÍÓÚ";
    //metodos
    //método par asignar (set) texto y método apra obtener (get) el texto ingresado por el usuario
    public getTexto(): string {
        return this.texto;
    }

    public setTexto(texto: string): void {
        this.texto = texto;
    }
    public contarVocales(): number {
        this.contar = 0; // Reiniciar el contador antes de contar las vocales
        for (let letra of this.texto) {
            if (this.vocales.includes(letra)) {
                this.contar+=1;
            }
        }
        return this.contar;
    }

}