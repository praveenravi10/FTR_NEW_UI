import { UserModel } from '../Models/User/UserModel';
import { WebConfigModel } from '../Models/WebConfig/WebConfigModel';
import { UserDetail } from '../Models/UserDetails/Userdetail';

export class SessionHelper {

    constructor() {
        this.UserDetails = new UserModel();
        this.WebConfig = new WebConfigModel();
        this.UserDetail = new UserDetail();
    }

    public UserDetails: UserModel;
    public WebConfig: WebConfigModel;
    public UserDetail: UserDetail;
}