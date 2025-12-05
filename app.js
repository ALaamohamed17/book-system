class book{
    constructor(id, title, author, price){
        this.id = id;
        this.price =price;
        this.author = author;
        this.title = title
    }
    displayinfo(){
        return `#${this.id} | ${this.title} - ${this.author} (${this.price}$)`;
    }
}


class bookstore{
    constructor(){
        this.books =[]
    }
    addbook(book){
        this.books.push(book)
    }
    remobebook(id){
        this.books = this.books.filter((b)=>b.id !== id)
    }
    getAlaaBooks(){
        return this.books.map(book => book.displayinfo())
    }
    async fetchBooksFromAPI(){
        const url = "https://jsonplaceholder.typicode.com/posts";
        const response = await fetch(url);
        const data = await response.json();

        const apibook = data.slice(0,5).map(item=> 
            new book(item.id , item.title ,"unknown" , 10)
        );
        return apibook
    }
}


async function main() {
   const bookstore =new bookstore()

   const b1 = new Book(1, "Learn JS", "Alaa", 50);
  const b2 = new Book(2, "HTML Mastery", "Sara", 40);
  const b3 = new Book(3, "CSS Guide", "Mona", 30);
  
 bookstore.addbook(b1)
   store.addBook(b2);
  store.addBook(b3);

   console.log(" Manual Books:");
  console.log(store.getAllBooks());


 const apiBooks = bookstore.fetchBooksFromAPI()
 apiBooks.forEach(b => {
    bookstore.addBook(b)
 });
 console.log(" After Adding API Books:");
  console.log(bookstore.getAllBooks());
}
main()