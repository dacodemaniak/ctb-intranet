import { FormControl, FormGroup, Validators } from "@angular/forms";
import { HomeContentModel } from "../model/home-content-model";

export class HomeContentFormBuilder {

    private _model: Partial<HomeContentModel>
    private _form: FormGroup

    public constructor(
        model: Partial<HomeContentModel>
    ) {
        this._model = model
    }

    build(): FormGroup {
        this._form = new FormGroup({})

        let control: FormControl = new FormControl()

        control.setValue(this._model.title)
        control.setValidators([
            Validators.required
        ])
        this._form.addControl('title', control)

        control = new FormControl(
            this._model.content,
            [
                Validators.required
            ]
        )
        this._form.addControl('content', control)

        control = new FormControl(
            this._model.figure.uniqueName,
            [
                Validators.required
            ]
        )
        this._form.addControl('figure', control)
        return this._form
    }
}
