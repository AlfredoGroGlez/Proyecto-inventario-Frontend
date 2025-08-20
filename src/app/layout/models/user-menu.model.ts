export class UserMenu {
    id: number = 0;
    name: string = "";
    route: string = "";
    icon: string = "";
    parent_id: number = 0;
    rol_id: number = 0;
    rol_name: string = "";
    submenus: UserMenu[] = [];
}