export default class Task {
    constructor(title, id, status = "Backlog") {
        this.title = title;
        this.id = id;
        this.background = null;
        this.tags = [];
        this.status = status; // This is crucial for column filtering
    }
    
    addTag(tag) {
        this.tags.push(tag);
    }
}