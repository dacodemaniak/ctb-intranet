import { HomeContentModel } from "./home-content-model"

export class HomeContentTransformer {
    private _content: any

    constructor(content: any) {
        this._content = content
    }

    toHomeDisplay(): Partial<HomeContentModel> {
        const partial: Partial<HomeContentModel> =  {
            date: new Date(this._content.date),
            title: this._content.title,
            content: this._content.content
        }
        if (this._content.figure) {
            partial.figure!.uniqueName = this._content.figure.uniqueName
        }

        return partial
    }
}
