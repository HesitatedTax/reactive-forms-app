import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";
import { email } from "@angular/forms/signals";


async function sleep (){
  return new Promise(resolve => {
    setTimeout(() =>{
      resolve(true)
    }, 2500);
  })
}


export class FromUtils{

  static namePattern = '^([a-zA-Z]+) ([a-zA-Z]+)$';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';


static getTextError(errors:ValidationErrors){
  for(const key of Object.keys(errors)){
      switch(key){
        case 'required':
          return 'Este campo es requerido';
          
          case 'minlength':
          return `Minimo de ${errors['minlength'].requiredLength} caracteres`

          case 'min':
          return `Valor minimo de ${errors['min'].min}`

          case 'email':
          return  `El valor ingresado no es un correo electronico`

          case 'emailTaken':
          return  `El correo electronico ya esta registrado`

          case 'noStrider':
          return  `No se puede usar el nombre de strider en la app`

          case 'pattern':
          if(errors['pattern'].requiredPattern === FromUtils.emailPattern) {
          return 'El valor ingresado no luce como un correo electronico'
          }
          return 'El error de patron contra expresion regular' 
          


          default:
            return `Error de validacion no controlado ${key}` 

      }
}
return null;
}

static isValidField(form: FormGroup, fieldName: string): boolean | null {
    return (!!form.controls[fieldName].errors && form.controls[fieldName].touched
    );
}

static getFieldError(form: FormGroup, fieldName: string ): string | null{
    if( !form.controls[fieldName]) return null ;
    const errors = form.controls[fieldName].errors ?? {};
  return FromUtils.getTextError(errors);
}
    static isValidFielInArray (formArray: FormArray, index: number){
    return(
      formArray.controls[index].errors && formArray.controls[index].touched
    );
  }
  static getFieldErrorInArray(formArray: FormArray, index: number ): string | null{
    if( formArray.controls.length === 0) return null ;
    const errors = formArray.controls[index].errors ?? {};
      return FromUtils.getTextError(errors);
}

static isFieldOneEqualFieldTwo( field1: string, field2: string){
      return( FormGroup: AbstractControl)=>{
      const field1Value= FormGroup.get(field1)?.value; 
      const field2Value= FormGroup.get(field2)?.value; 
        return field1Value === field2Value ? null:{passwordsNotEqual:true};
    }; 
  } 

static async checkingServerResponse(control: AbstractControl): Promise<ValidationErrors | null> {
    await sleep();
    const formValue = control.value;

    if (formValue === 'hola@mundo.com'){
      return{
        emailTaken: true
      };
    }

    return null;
  }

static notStrider(control: AbstractControl):ValidationErrors|null{
  const value = control.value;
  
  return value === 'strider' ? {noStrider: true }: null;
  
}
}

