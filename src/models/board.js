export class Board {
    constructor(name,id,icon) {
        this.name = name;
        this.id = id;
        this.icon=icon;
        this.tasks = [];
        this.isActive = false;
    }
    
}