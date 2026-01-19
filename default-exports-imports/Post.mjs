export default class Post {
    constructor(title, content){
        this.title = title
        this.content = content
    }

    publish(){
        console.log(`Publishing Post: ${this.title, this.content}`)
    }
}