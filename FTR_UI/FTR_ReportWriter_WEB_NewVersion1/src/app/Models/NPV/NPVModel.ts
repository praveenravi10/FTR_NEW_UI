import { NPV_ListModel } from './NPV_ListModel';
import { NPV_PropertyModel } from './NPV_PropertyModel';
import { NPV_TotalListModel } from './NPV_TotalListModel';

export class NPVModel {
    constructor() {
        this.NPV_List = [];
        this.NPV_TotalList = [];
        this.NPV_Property = new NPV_PropertyModel();
    }

    public NPV_List: NPV_ListModel[];
    public NPV_TotalList: NPV_TotalListModel[];
    public NPV_Property: NPV_PropertyModel;
}