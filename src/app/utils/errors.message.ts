import { FormGroup } from "@angular/forms";

export const handlerErrorMessage = (form: FormGroup, controlName: string): string =>{
  const control = form.get(controlName);

  if (!control || !control.touched || !control.errors) {
    return '';
  }

  if (control.hasError('required')) {
    return 'Este campo es obligatorio.';
  }

  if (control.hasError('email')) {
    return 'Ingrese un correo electrónico válido.';
  }

  if (control.hasError('minlength')) {
    return `Debe tener al menos ${
      control.errors['minlength'].requiredLength
    } caracteres.`;
  }

  if (control.hasError('maxlength')) {
    return `No puede superar ${
      control.errors['maxlength'].requiredLength
    } caracteres.`;
  }

  return '';
}
